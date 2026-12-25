// One round: ask, check, explain. What went wrong comes back at the end of the round.
import { app, store, today } from '../app/app.js'
import { semiFace } from '../app/draw/semi.js'
import { $, $$, burstFrom, buzz, calm, move, play, toast } from '../app/ui.js'
import { between, day } from '../core/dates.js'
import { claimQuest } from '../core/game/day.js'
import { levelOf, recordAnswer, recordRun } from '../core/progress.js'
import { BOSS } from '../core/round.js'
import { TYPES } from '../tasks/index.js'
import { esc } from '../tasks/shared.js'
import { showFinish } from './finish.js'
import { line } from './game/lines.js'
import { calmRing, closeRing, openRing, strike } from './ring.js'

let carry = { run: 0, kept: 0 } // the run goes on in the next round
let round = null
let show = null
export const inRound = () => round !== null

// Strict rounds (practice exam, shortcut) give no second try. The exam also explains only at the end.
export function startRound(options, showScreen) {
  show = showScreen
  const queue = options.ids.filter((id) => app.index.has(id)).map((id) => ({ id, again: false }))
  round = { ...options, queue, total: queue.length, done: 0, first: 0, crumbs: 0, caught: 0, freed: 0, ...carry, best: 0, quest: 0, misses: 0, flown: [], wrong: [], strict: options.kind === 'boss' || options.kind === 'skip', silent: options.kind === 'boss' }
  const topic = options.topic && app.subject(options.subject).topics.find((item) => item.id === options.topic)
  round.levelBefore = topic ? levelOf(store.read(), topic) : 0
  round.levels = new Map(queue.map(({ id }) => app.index.get(id).topic).map((own) => [own, levelOf(store.read(), own)]))
  if (round.kind === 'boss') round.end = Date.now() + BOSS.minutes * 60000
  $('#timer').hidden = round.kind !== 'boss'
  if (round.end) { tick(); round.timer = setInterval(tick, 1000) }
  drawRun()
  show('lesson')
  if (round.kind !== 'fight') return next()
  // He makes his entrance before the first question, not beside it.
  const own = round
  openRing(round.total)
  trail()
  $('#card').className = 'card waiting'
  $('#footin').innerHTML = ''
  setTimeout(() => { if (round === own) next() }, 1700)
}
function tick() {
  const left = Math.max(0, Math.ceil((round.end - Date.now()) / 1000))
  $('#timer').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
  if (left > 0) return
  if (!round.done) {
    const { back } = round
    leaveRound()
    app.go(back)
    return toast('Die Zeit ist um, ohne eine Antwort. Der Endgegner wartet.')
  }
  for (const item of round.queue) if (!round.wrong.includes(item.id)) round.wrong.push(item.id)
  round.late = true
  finish()
}
export function leaveRound() {
  clearInterval(round?.timer)
  round?.view?.destroy?.()
  closeRing()
  if (round) carry = { run: round.run, kept: round.kept }
  round = null
}
function finish() {
  const result = { ...round, fight: closeRing() }
  leaveRound()
  showFinish(result, show)
}

function trail() {
  const part = (round.done / round.total) * 100
  $('#eaten').style.left = `${part}%`
  $('#mini').style.left = `${part}%`
  $('#crumbtrail').setAttribute('aria-valuenow', round.done)
  $('#crumbtrail').setAttribute('aria-valuemax', round.total)
}
// The run of right answers. A mistake puts it aside; answering the same question right later brings it back.
const heat = () => (round.run >= 10 ? 'heat3' : round.run >= 5 ? 'heat2' : round.run >= 3 ? 'heat1' : '')
function drawRun() {
  const box = $('#run')
  box.hidden = round.silent || round.run < 2
  box.className = `combo ${heat()}`
  box.textContent = `×${round.run}`
  box.setAttribute('aria-label', `${round.run} am Stück`)
  if (!box.hidden) move(box, [{ transform: 'scale(1.7) rotate(-12deg)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.3,1.5,.5,1)' })
}
function countRun(ok, first) {
  const saved = ok && !first && round.kept > 0
  if (ok) { round.run += 1 + (first ? 0 : round.kept); if (!first) round.kept = 0 } else { round.kept += round.run; round.run = 0; round.misses += 1 }
  round.best = Math.max(round.best, round.run)
  return saved
}
function titleOf(ok, first, saved) {
  if (!ok) return round.misses === 3 ? line('third') : line('comfort')
  if (saved) return `Serie gerettet: ${round.run} am Stück!`
  if (!first) return line('second')
  return { 3: 'Drei am Stück!', 5: 'Fünf am Stück! Es wird warm.', 7: 'Sieben am Stück. Für jeden meiner Punkte eine.', 10: 'Zehn! Semi braucht eine Sonnenbrille.', 15: 'Fünfzehn. Das ist nicht mehr erlaubt.' }[round.run] ?? line('praise')
}

function next() {
  round.view?.destroy?.()
  round.view = null
  trail()
  if (!round.queue.length) return finish()
  const { id, again } = round.queue[0]
  const { task, subject } = app.index.get(id)
  const type = TYPES[task.type]
  const card = $('#card')
  $('#lesson').className = `screen k-${subject.theme} ${round.silent ? '' : heat()}`
  calmRing()
  card.className = 'card'
  void card.offsetWidth // restarts the slide-in
  card.className = 'card in'
  const hint = task.hint ?? type.hint
  card.innerHTML = `<span class="tape">${esc(subject.name)}: ${again ? 'zweiter Versuch' : esc(type.title)}</span>${task.code ? `<pre tabindex="0">${esc(task.code)}</pre>` : ''}<h2 tabindex="-1">${esc(task.prompt)}</h2>${hint ? `<p class="hint">${esc(hint)}</p>` : ''}<div id="body"></div>`
  $('#foot').className = 'foot'
  $('#footin').innerHTML = '<button class="btn" id="check" disabled>Prüfen</button>'
  const button = $('#check')
  button.onclick = check
  round.view = type.mount(task, $('#body'), { ready: (on) => { button.disabled = !on }, play, calm, random: Math.random })
  $('#stage').scrollTop = 0
  $('h2', card).focus({ preventScroll: true })
}

function check() {
  const item = round.queue.shift()
  const { task, topic } = app.index.get(item.id)
  const ok = TYPES[task.type].grade(task, round.view.answer())
  const first = !item.again
  const old = store.read().answers[item.id]
  const hadBug = Boolean(old?.due)
  const oldBug = hadBug && day(new Date(old.at)) < today() // not one she made a minute ago
  const saved = countRun(ok, first)
  let earned = 0
  const state = store.update((saved) => { earned = recordAnswer(saved, item.id, ok, first); recordRun(saved, round.run); round.quest += claimQuest(saved, today()) })
  round.crumbs += earned
  const bug = state.answers[item.id]
  if (ok && first) round.first += 1
  if (!ok && first) { round.caught += 1; round.wrong.push(item.id) }
  if (ok || round.strict) round.done += 1
  else round.queue.push({ id: item.id, again: true })
  const free = ok && first && hadBug && !bug.due
  if (free) { round.freed += 1; round.flown.push(item.id) }
  if (round.silent) { play('tap'); return next() }

  let note = ''
  if (!ok) note = `${topic.bug} sitzt jetzt im Bug-Glas. Wiedersehen morgen.`
  else if (free) note = `${topic.bug} ist frei und fliegt davon.`
  else if (first && hadBug && bug.due > today()) { const days = between(today(), bug.due); note = `${topic.bug} meldet sich ${days === 1 ? 'morgen' : `in ${days} Tagen`} wieder.` }

  const down = round.kind === 'fight' && strike(ok, first, oldBug)
  if (down) round.queue = []
  play(ok ? 'right' : 'wrong', round.run - 1)
  buzz(ok ? 15 : [20, 60, 20])
  drawRun()
  round.view.reveal(ok)
  $('#body').classList.add('locked')
  $$('#body button, #body input, #body textarea').forEach((field) => { field.disabled = true })
  trail()
  const title = down ? 'Umgekrabbelt!' : titleOf(ok, first, saved)
  $('#foot').className = `foot ${ok ? 'ok' : 'no'}`
  $('#footin').innerHTML = `${semiFace(!ok ? 'sad' : round.run >= 5 ? 'wow' : 'happy', app.look())}<div class="msg"><b>${title}</b>${esc(task.why)}<small>${esc(task.source)}${note ? `<br>${esc(note)}` : ''}</small></div><button class="btn" id="next">Weiter</button>`
  if (earned) {
    const plus = document.createElement('span')
    plus.className = 'plus'
    plus.textContent = `+${earned}`
    $('#footin').append(plus)
    burstFrom($('#footin .face'), round.run >= 5 ? 18 : 8)
  }
  $('#next').onclick = next
  $('#next').focus({ preventScroll: true })
}

export function initRound() {
  $('#quit').onclick = () => {
    const { back } = round
    leaveRound()
    app.go(back)
  }
  // Enter checks when the focus is not on something that uses Enter itself.
  $('#lesson').addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.target.closest('button, a, textarea, [role=button], svg')) return
    const button = $('#check')
    if (button && !button.disabled) { event.preventDefault(); button.click() }
  })
}
