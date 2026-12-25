// The desk: today's note, the things for each subject, the lamp, and Semi walking around.
import { app, store, today } from '../app/app.js'
import { art, semiTop } from '../app/art.js'
import { install, installWay } from '../app/device/offline.js'
import { $, $$, calm, move, pick, play, toast } from '../app/ui.js'
import { between, longDate } from '../core/dates.js'
import { dueBugs, readiness, streak, totalCrumbs } from '../core/progress.js'
import { bugRound, dailyPlan, mixedRound, topicRound } from '../core/round.js'
import { esc } from '../tasks/shared.js'
import { openJar } from './dialogs/jar.js'
import { openReminders } from './dialogs/reminders.js'
import { openSemesters } from './dialogs/semesters.js'

const thing = ({ area, id, art: picture, name, meta, flag = '', tilt }) => `<button class="thing" style="grid-area:${area};--r:${tilt}deg" data-thing="${id}">${flag && `<span class="flag">${flag}</span>`}<svg viewBox="0 0 200 160" aria-hidden="true">${picture}</svg><span class="tape">${name}</span><span class="meta">${meta}</span></button>`
const soon = (days) => (days === 0 ? 'heute' : days === 1 ? 'morgen' : `in ${days} Tagen`)

function planText(item) {
  if (item.kind === 'bugs') return item.done ? ['Bugs gefangen', 'Fehler von früher'] : [`${item.count} ${item.count === 1 ? 'Bug' : 'Bugs'} fangen`, 'Fehler von früher']
  if (item.kind === 'mixed') return ['Gemischte Runde', 'Alle Fächer durcheinander']
  const subject = app.subject(item.subject)
  return [subject.topics.find((topic) => topic.id === item.topic).title, `${subject.name}, nächster Halt`]
}
function run(item) {
  const state = store.read()
  if (item.kind === 'bugs') {
    const ids = bugRound(state, app.index, today())
    return ids.length ? app.start({ kind: 'bugs', ids }) : toast('Heute ist kein Bug fällig. Genieß die Ruhe.')
  }
  if (item.kind === 'mixed') return app.start({ kind: 'mixed', ids: mixedRound(state, app.course, today()) })
  const subject = app.subject(item.subject)
  const topic = subject.topics.find((entry) => entry.id === item.topic)
  return app.start({ kind: 'topic', ids: topicRound(state, topic), subject: subject.id, topic: topic.id })
}

let plan = []
export function drawHud() {
  const state = store.read()
  const lamp = streak(state, today())
  $$('.streak').forEach((item) => { item.textContent = lamp.count })
  $$('.streakword').forEach((item) => { item.textContent = lamp.count === 1 ? 'Tag' : 'Tage' })
  $('#crumbs').textContent = totalCrumbs(state).toLocaleString('de-DE')
  document.body.classList.toggle('lit', lamp.lit)
  return lamp
}
export function drawDesk() {
  if (!app.course) return
  const state = store.read()
  const now = today()
  const lamp = drawHud()
  const due = dueBugs(state, app.index, now).length
  const { reminders } = state.settings
  $('#things').innerHTML = app.course.subjects.map((subject) => {
    const days = subject.exam ? between(now, subject.exam.date) : -1
    return thing({ area: subject.theme, id: subject.id, art: art[subject.theme], name: esc(subject.name), meta: `${readiness(state, subject)} % ${subject.kind === 'talk' ? 'vortragsreif' : 'klausurreif'}`, flag: days >= 0 ? `Klausur ${soon(days)}` : '', tilt: subject.tilt })
  }).join('')
    + thing({ area: 'jar', id: 'jar', art: art.jar, name: 'Bug-Glas', meta: due ? `${due} heute fällig` : 'Heute nichts fällig', tilt: 2 })
    + thing({ area: 'phone', id: 'phone', art: art.phone.replace('{time}', reminders.on ? reminders.evening : 'aus'), name: 'Erinnern', meta: reminders.on ? `Alle ${reminders.every} Stunden` : 'Noch aus', tilt: 0 })
  plan = dailyPlan(state, app.course, app.index, now)
  $('#tasks').innerHTML = plan.map((item, at) => {
    const [title, text] = planText(item)
    return `<li class="${item.done ? 'done' : ''}"><button data-task="${at}"><span class="tick"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10l5 6 9-13" fill="none" stroke="#14272c" stroke-width="3.500" stroke-linecap="round"/></svg></span><span><b>${esc(title)}</b><small>${esc(text)}</small></span><span>${item.done ? 'fertig' : `${item.minutes} Min`}</span></button></li>`
  }).join('')
  const open = plan.find((item) => !item.done)
  $('#date').textContent = store.saved ? longDate(now) : 'Achtung: Dieser Browser speichert gerade nichts.'
  $('#headline').textContent = !open ? 'Alles erledigt. Leg dich hin.' : lamp.lit ? 'Lampe an. Der Rest ist Bonus.' : 'Heute reicht eine Runde'
  $('#go').textContent = !open ? 'Trotzdem noch eine' : lamp.lit ? 'Weiterkrabbeln' : 'Loskrabbeln'
  $('#lampstate').textContent = lamp.lit ? 'Brennt. Bis morgen!' : 'Heute brennt sie noch nicht.'
  $('#semester').textContent = app.course.title
  const way = installWay()
  $('#install').hidden = !way
  $('#install').textContent = way === 'steps' ? 'Zuerst auf den Home-Bildschirm legen' : 'Als App installieren'
  requestAnimationFrame(settle)
}

const explainLamp = () => {
  const { count, lit, bulbs } = streak(store.read(), today())
  const spare = bulbs === 0 ? 'Keine Ersatzbirne mehr da.' : bulbs === 1 ? 'Eine Ersatzbirne liegt bereit.' : 'Zwei Ersatzbirnen liegen bereit.'
  toast(lit ? `Tag ${count}. Die Lampe brennt, du darfst gehen. ${spare}` : `Eine Runde am Tag, dann brennt die Lampe. ${spare} Sie springt ein, wenn du einen Tag verpasst.`)
}

// Semi walks to whatever the mouse looks at.
const at = { x: 0, y: 0, angle: 0, toX: 0, toY: 0, running: false, placed: false }
const place = () => { $('#walker').style.transform = `translate(${at.x}px, ${at.y}px) rotate(${at.angle}deg)` }
function walkTo(x, y) {
  Object.assign(at, { toX: x, toY: y })
  if (calm || document.hidden) { Object.assign(at, { x, y }); return place() }
  if (!at.running) { at.running = true; $('#walker').classList.add('walking'); requestAnimationFrame(step) }
}
function step() {
  const dx = at.toX - at.x
  const dy = at.toY - at.y
  const distance = Math.hypot(dx, dy)
  if (distance < 4 || $('#desk').hidden) { at.running = false; $('#walker').classList.remove('walking'); return }
  const wanted = (Math.atan2(dy, dx) * 180) / Math.PI + 90
  at.angle += ((((wanted - at.angle) % 360) + 540) % 360 - 180) * 0.18
  const speed = Math.min(7, distance * 0.12 + 1.2, distance)
  at.x += (dx / distance) * speed
  at.y += (dy / distance) * speed
  place()
  requestAnimationFrame(step)
}
function settle() {
  if ($('#desk').hidden) return
  const note = $('.note').getBoundingClientRect()
  const top = $('#top').getBoundingClientRect()
  const x = note.right - top.left - 26
  const y = note.top - top.top + 8
  if (!at.placed) Object.assign(at, { x: x - 90, y, angle: 90, placed: true })
  walkTo(x, y)
}
function say(text) {
  $('.speech')?.remove()
  const bubble = document.createElement('div')
  bubble.className = 'speech'
  bubble.textContent = text
  bubble.style.left = `${Math.max(8, Math.min(at.x + 18, $('#top').clientWidth - 230))}px`
  bubble.style.top = `${Math.max(66, at.y - 70)}px`
  $('#top').append(bubble)
  setTimeout(() => bubble.remove(), 2800)
}

export function initDesk() {
  $('#walker').innerHTML = semiTop
  $('#things').addEventListener('click', (event) => {
    const button = event.target.closest('[data-thing]')
    if (!button) return
    play('tap')
    const { thing: id } = button.dataset
    if (id === 'jar') openJar()
    else if (id === 'phone') openReminders()
    else app.go(`#/fach/${id}`, { from: button })
  })
  $('#tasks').addEventListener('click', (event) => {
    const button = event.target.closest('[data-task]')
    if (button) run(plan[button.dataset.task])
  })
  $('#go').onclick = () => run(plan.find((item) => !item.done) ?? { kind: 'mixed' })
  $('#install').onclick = () => (installWay() === 'steps' ? openReminders() : install())
  $('#lamp').onclick = $('#streakchip').onclick = explainLamp
  $('#drawer').onclick = openSemesters
  $('#things').addEventListener('pointerover', (event) => {
    const button = event.target.closest('.thing')
    if (!button || event.pointerType === 'touch') return
    const box = button.getBoundingClientRect()
    const top = $('#top').getBoundingClientRect()
    walkTo(box.left - top.left + 14, box.top - top.top + box.height * 0.56)
  })
  const tickle = () => {
    say(pick(['Hey! Das kitzelt.', 'Ich bin kein Fehler. Ich bin ein Feature.', 'Mir fehlt nie ein Semikolon.', 'Sechs Beine, null Ausreden.', 'Ich habe Punkte. Du sammelst Krümel. Fair.']))
    move($('#walker').firstElementChild, [{ transform: 'rotate(0) scale(1)' }, { transform: 'rotate(200deg) scale(1.4)' }, { transform: 'rotate(360deg) scale(1)' }], { duration: 600 })
  }
  $('#walker').onclick = tickle
  $('#walker').onkeydown = (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); tickle() } }
  addEventListener('resize', settle)
  document.fonts?.ready.then(settle)
}
