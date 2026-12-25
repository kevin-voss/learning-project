// One round: ask, check, explain. What went wrong comes back at the end of the round.
import { app, store, today } from '../app/app.js'
import { semiFace } from '../app/art.js'
import { $, $$, calm, pick, play, toast } from '../app/ui.js'
import { levelOf, WAIT, recordAnswer } from '../core/progress.js'
import { BOSS } from '../core/round.js'
import { TYPES } from '../tasks/index.js'
import { esc } from '../tasks/shared.js'
import { showFinish } from './finish.js'

const PRAISE = ['Sitzt wie ein Semikolon.', 'Kompiliert beim ersten Mal.', 'Das war klausurreif.', 'Krabbelstark!', 'Semi nickt anerkennend.', 'Sauber. Weitermachen.']
const COMFORT = ['Knapp daneben.', 'Bug gefunden!', 'Passiert den besten Käfern.', 'Fast. Schau mal hier.']
let round = null
let show = null
export const inRound = () => round !== null

// Strict rounds (practice exam, shortcut) give no second try. The exam also explains only at the end.
export function startRound(options, showScreen) {
  show = showScreen
  const queue = options.ids.filter((id) => app.index.has(id)).map((id) => ({ id, again: false }))
  round = { ...options, queue, total: queue.length, done: 0, first: 0, crumbs: 0, caught: 0, freed: 0, run: 0, wrong: [], strict: options.kind === 'boss' || options.kind === 'skip', silent: options.kind === 'boss' }
  const topic = options.topic && app.subject(options.subject).topics.find((item) => item.id === options.topic)
  round.levelBefore = topic ? levelOf(store.read(), topic) : 0
  if (round.kind === 'boss') round.end = Date.now() + BOSS.minutes * 60000
  $('#timer').hidden = round.kind !== 'boss'
  if (round.end) { tick(); round.timer = setInterval(tick, 1000) }
  show('lesson')
  next()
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
  round = null
}
function finish() {
  const result = round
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
function next() {
  round.view?.destroy?.()
  round.view = null
  trail()
  if (!round.queue.length) return finish()
  const { id, again } = round.queue[0]
  const { task, subject } = app.index.get(id)
  const type = TYPES[task.type]
  const card = $('#card')
  $('#lesson').className = `screen k-${subject.theme}`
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
  const hadBug = Boolean(store.read().answers[item.id]?.due)
  const state = store.update((saved) => { round.crumbs += recordAnswer(saved, item.id, ok, first) })
  const bug = state.answers[item.id]
  if (ok && first) round.first += 1
  if (!ok && first) { round.caught += 1; round.wrong.push(item.id) }
  if (ok || round.strict) round.done += 1
  else round.queue.push({ id: item.id, again: true })
  round.run = ok ? round.run + 1 : 0
  if (round.silent) { play('tap'); return next() }

  let note = ''
  if (!ok) note = `${topic.bug} sitzt jetzt im Bug-Glas. Wiedersehen morgen.`
  else if (first && hadBug && !bug.due) { note = `${topic.bug} ist frei und fliegt davon.`; round.freed += 1 }
  else if (first && hadBug && bug.due > today()) note = `${topic.bug} meldet sich in ${WAIT[bug.step]} Tagen wieder.`

  play(ok ? 'right' : 'wrong')
  round.view.reveal(ok)
  $('#body').classList.add('locked')
  $$('#body button, #body input, #body textarea').forEach((field) => { field.disabled = true })
  trail()
  const title = ok ? (round.run === 3 ? 'Drei am Stück!' : round.run === 7 ? 'Sieben am Stück. Für jeden meiner Punkte eine.' : pick(PRAISE)) : pick(COMFORT)
  $('#foot').className = `foot ${ok ? 'ok' : 'no'}`
  $('#footin').innerHTML = `${semiFace(ok ? 'happy' : 'sad')}<div class="msg"><b>${title}</b>${esc(task.why)}<small>${esc(task.source)}${note ? `<br>${esc(note)}` : ''}</small></div><button class="btn" id="next">Weiter</button>`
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
