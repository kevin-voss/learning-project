// Shared by the functions in api/. Holds no data: every booked message carries what it needs.
import { KINDS, TONES } from '../src/core/reminders/messages.js'

const DAY = 86400000
export const LIMITS = { messages: 8, ahead: 7 * DAY, body: 16_384, labels: 30 }

// Only real push services. Without this list the server could be used to call any address.
const HOSTS = [/^fcm\.googleapis\.com$/, /^([a-z0-9-]+\.)*push\.apple\.com$/, /^([a-z0-9-]+\.)*push\.services\.mozilla\.com$/, /^([a-z0-9-]+\.)*notify\.windows\.com$/]
const KEY = /^[A-Za-z0-9_-]+={0,2}$/

export const json = (status, body, headers = {}) => Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } })

export function config(env = process.env) {
  const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT, QSTASH_TOKEN, QSTASH_CURRENT_SIGNING_KEY, QSTASH_NEXT_SIGNING_KEY } = env
  const all = [VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT, QSTASH_TOKEN, QSTASH_CURRENT_SIGNING_KEY, QSTASH_NEXT_SIGNING_KEY]
  if (all.some((value) => !value)) return null
  const host = env.APP_URL || (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`)
  return {
    vapid: { subject: VAPID_SUBJECT, publicKey: VAPID_PUBLIC_KEY, privateKey: VAPID_PRIVATE_KEY },
    token: QSTASH_TOKEN,
    signing: { currentSigningKey: QSTASH_CURRENT_SIGNING_KEY, nextSigningKey: QSTASH_NEXT_SIGNING_KEY },
    url: host ? host.replace(/\/$/, '') : null,
  }
}

export function subscription(value) {
  try {
    const { endpoint, keys } = value
    const url = new URL(endpoint)
    const fine = url.protocol === 'https:' && !url.port && !url.username && endpoint.length <= 1000 && HOSTS.some((host) => host.test(url.hostname))
    if (!fine || !KEY.test(keys.p256dh) || !KEY.test(keys.auth) || keys.p256dh.length > 120 || keys.auth.length > 60) return null
    return { endpoint, keys: { p256dh: keys.p256dh, auth: keys.auth } }
  } catch {
    return null
  }
}

const isLeft = (value) => Number.isInteger(value) && value >= 1 && value <= 50
export function readJob(value) {
  const target = subscription(value?.subscription)
  if (!target || !KINDS.includes(value.kind) || typeof value.tone !== 'string' || !Object.hasOwn(TONES, value.tone) || !isLeft(value.left)) return null
  return { subscription: target, kind: value.kind, tone: value.tone, left: value.left }
}

// Every booking has its own label: device id plus a counter. The next booking cancels the last one
// that was confirmed and everything tried since, because an answer can get lost on the way.
// Cancelling runs in the background, so a new booking must never share a label with an old one.
export const label = (device, turn) => `${device}-${turn}`
export function olderLabels(device, turn, known = 0) {
  const turns = new Set(known ? [known] : [])
  for (let old = turn - 1; old >= 1 && turns.size < LIMITS.labels && (old > known || turn - old <= 5); old -= 1) turns.add(old)
  return [...turns].map((old) => label(device, old))
}

// What the app may ask for: up to eight reminders within a week, under its own random device id.
export function readRequest(value, now = Date.now()) {
  const { device, turn, known = 0, tone, reminders, subscription: target } = value ?? {}
  if (typeof device !== 'string' || !/^[0-9a-f]{32}$/.test(device) || !Number.isInteger(turn) || turn < 1 || turn > 1e9) return null
  if (!Number.isInteger(known) || known < 0 || known >= turn || typeof tone !== 'string') return null
  if (!Array.isArray(reminders) || reminders.length > LIMITS.messages) return null
  const jobs = []
  for (const reminder of reminders) {
    const job = readJob({ kind: reminder?.kind, left: reminder?.left, tone, subscription: target })
    const time = typeof reminder?.at === 'string' ? Date.parse(reminder.at) : NaN
    if (!job || Number.isNaN(time) || time < now - 60000 || time > now + LIMITS.ahead) return null
    jobs.push({ job, notBefore: Math.floor(Math.max(time, now) / 1000) })
  }
  return { device, turn, known, jobs }
}

// The address the queue calls. It is also part of the signature, so both functions need the same one.
export const sendUrl = (settings, request) => `${settings.url ?? new URL(request.url).origin}/api/send`

export async function readBody(request) {
  const text = await request.text()
  if (text.length > LIMITS.body) return { text: '', value: null }
  try { return { text, value: JSON.parse(text) } } catch { return { text, value: null } }
}
