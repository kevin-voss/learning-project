// Reminders on this device: permission, push subscription, and booking the next ones.
import { day } from '../../core/dates.js'
import { planReminders } from '../../core/reminders/plan.js'
import { app, store } from '../app.js'

const KEY = 'krabbelkurs:becky:push'
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {} } catch { return {} } }
const write = (value) => { try { localStorage.setItem(KEY, JSON.stringify(value)) } catch { /* reminders just stay off */ } }

export const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
export const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
const canPush = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window

// The reminders that have already arrived today, from what was booked before.
const arrived = ({ booked = [], sent = [] }, now = new Date()) => [...sent, ...booked].filter((at) => new Date(at) <= now && day(new Date(at)) === day(now))
export const nextReminders = () => planReminders(store.read(), new Date(), arrived(read()).length)

let publicKey
async function loadKey() {
  if (publicKey) return true
  const answer = await fetch('/api/key')
  if (!answer.ok) return false
  publicKey = (await answer.json()).key
  return true
}
// → 'install' | 'unsupported' | 'offline' | 'not-set-up' | 'blocked' | 'off' | 'on'
export async function status() {
  if (isApple && !isInstalled()) return 'install'
  if (!canPush() || !(await navigator.serviceWorker.getRegistration())) return 'unsupported'
  if (Notification.permission === 'denied') return 'blocked'
  try { if (!(await loadKey())) return 'not-set-up' } catch { return 'offline' }
  const worker = await navigator.serviceWorker.ready
  return store.read().settings.reminders.on && (await worker.pushManager.getSubscription()) ? 'on' : 'off'
}

async function subscribe() {
  const worker = await navigator.serviceWorker.ready
  const bytes = Uint8Array.from(atob(publicKey.replaceAll('-', '+').replaceAll('_', '/')), (sign) => sign.charCodeAt(0))
  const old = await worker.pushManager.getSubscription()
  if (old && old.options.applicationServerKey && String(new Uint8Array(old.options.applicationServerKey)) !== String(bytes)) await old.unsubscribe()
  const slow = new Promise((_, fail) => setTimeout(() => fail(new Error('Push service does not answer')), 20000))
  return Promise.race([worker.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes }), slow])
}
// Must run directly in a tap: iPhones only show the permission question then.
export async function switchOn() {
  if ((await Notification.requestPermission()) !== 'granted') return false
  await subscribe()
  store.update((state) => { state.settings.reminders.on = true })
  return book()
}
export async function switchOff() {
  store.update((state) => { state.settings.reminders.on = false })
  const booked = await book()
  const worker = await navigator.serviceWorker.ready
  await (await worker.pushManager.getSubscription())?.unsubscribe()
  return booked
}

async function send(extra = []) {
  const state = store.read()
  const saved = read()
  const sent = arrived(saved)
  const plan = planReminders(state, new Date(), sent.length)
  const reminders = [...extra, ...plan].map(({ kind, at, left }) => ({ kind, at, left: Math.min(50, left) }))
  const worker = await navigator.serviceWorker.ready
  let subscription = (await worker.pushManager.getSubscription())?.toJSON()
  // Browsers sometimes drop a subscription. With her permission still there, a new one needs no question.
  if (!subscription && reminders.length && Notification.permission === 'granted' && (await loadKey())) subscription = (await subscribe()).toJSON()
  if (!subscription && reminders.length) return false
  const device = saved.device ?? [...crypto.getRandomValues(new Uint8Array(16))].map((byte) => byte.toString(16).padStart(2, '0')).join('')
  // The counter goes up before sending. If an answer gets lost, the next booking still clears this one.
  const turn = (saved.turn ?? 0) + 1
  const known = saved.known ?? 0 // the last booking the server confirmed, however long ago
  write({ ...saved, device, turn, at: Date.now(), ok: false })
  const answer = await fetch('/api/remind', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ device, turn, known, tone: state.settings.tone, subscription, reminders }), keepalive: true })
  if (answer.ok) write({ device, turn, known: turn, at: Date.now(), ok: true, booked: plan.map(({ at }) => at), sent })
  return answer.ok
}

let line = Promise.resolve()
// One booking after the other, never two at once.
export function book(extra) {
  line = line.then(() => send(extra)).catch(() => false)
  return line
}
export const sendTest = () => book([{ kind: 'test', at: new Date(Date.now() + 5000).toISOString(), left: 1 }])

export function afterRound() {
  if (canPush() && store.read().settings.reminders.on) book()
}
// Opening the app counts as being there, so the "not seen" reminder moves. Not more than every 15 minutes.
export function afterOpening() {
  navigator.clearAppBadge?.().catch(() => {})
  if (canPush() && store.read().settings.reminders.on && Notification.permission !== 'granted') {
    store.update((state) => { state.settings.reminders.on = false })
    book()
    return 'lost'
  }
  const { at = 0, ok = false } = read()
  if (canPush() && app.course && store.read().settings.reminders.on && (!ok || Date.now() - at > 15 * 60000)) book()
}
