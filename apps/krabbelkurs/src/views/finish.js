// After a round: the receipt, the lamp cord, and for strict rounds the result.
import { app, store, today } from '../app/app.js'
import { afterRound } from '../app/device/push.js'
import { $, calm, move, pick, play, wait } from '../app/ui.js'
import { levelOf, LEVELS, recordRound, streak } from '../core/progress.js'
import { BOSS } from '../core/round.js'
import { esc } from '../tasks/shared.js'

const NEEDED = { skip: 4, boss: (total) => Math.ceil(total * BOSS.pass) }
const LAMP = '<svg class="pend" viewBox="0 0 230 236" role="button" tabindex="0" aria-label="Lampe anziehen"><path d="M115 0v62" stroke="#0b1b1f" stroke-width="7"/><path d="M92 62h46l58 82H34Z" fill="#ffd25a"/><path class="glass" d="M78 144h74a37 32 0 0 1-74 0Z"/><path d="M34 144h162v10H34z" fill="#d9a92c"/><g class="cord"><path d="M172 152v52" stroke="#fff" stroke-width="4"/><circle cx="172" cy="212" r="12" fill="#ea4530"/><rect x="140" y="140" width="64" height="90" fill="transparent"/></g></svg>'

function result(round) {
  const good = round.first
  if (round.kind === 'skip') {
    const passed = good >= NEEDED.skip
    return { passed, title: passed ? 'Abkürzung geschafft' : 'Die Abkürzung war noch zu steil', text: passed ? 'Stufe 1 und 2 sind erledigt. Weiter auf Klausurniveau.' : `${good} von ${round.total}, ${NEEDED.skip} braucht es. Der normale Weg ist aber auch schön.` }
  }
  if (round.kind === 'boss') {
    const need = NEEDED.boss(round.total)
    const passed = good >= need
    return { passed, title: passed ? 'Endgegner besiegt' : 'Der Endgegner steht noch', text: `${good} von ${round.total} richtig, geschafft ab ${need}.${round.late ? ' Die Zeit war um.' : ''}` }
  }
  return null
}

export function showFinish(round, show) {
  const before = streak(store.read(), today())
  const topic = round.topic && app.subject(round.subject).topics.find((item) => item.id === round.topic)
  const outcome = result(round)
  const levelBefore = round.levelBefore
  const state = store.update((saved) => {
    recordRound(saved, round.kind)
    if (round.kind === 'skip' && outcome.passed) saved.skips[round.topic] = today()
    if (round.kind === 'boss') {
      const score = Math.round((100 * round.first) / round.total)
      if (!(saved.bosses[round.subject]?.score >= score)) saved.bosses[round.subject] = { score, at: new Date().toISOString() }
    }
  })
  const lamp = streak(state, today())
  const fresh = !before.lit
  const level = topic ? levelOf(state, topic) : 0
  const levelUp = topic && level > levelBefore
  const title = fresh ? 'Runde geschafft. Zieh an der Schnur!' : outcome?.title ?? (levelUp ? `Stufe „${LEVELS[level - 1]}“ geschafft` : 'Die Lampe brennt schon. Fleißig!')
  const lines = [
    `<li>${round.strict ? 'Richtig' : 'Auf Anhieb richtig'} <b>${round.first} von ${round.total}</b></li>`,
    `<li>Krümel <b>+${round.crumbs}</b></li>`,
    levelUp ? `<li>${esc(topic.title)} <b>Stufe ${level} von 3</b></li>` : '',
    round.freed ? `<li>Bugs befreit <b>${round.freed}</b></li>` : '',
    `<li>Neue Bugs im Glas <b>${round.caught}</b></li>`,
  ].join('')
  const text = outcome ? `${outcome.title}. ${outcome.text}` : round.caught ? 'Was heute danebenging, kommt morgen, nach 3 und nach 7 Tagen wieder.' : 'Fehlerfrei. Semi verlangt einen Keks.'
  const review = round.silent && round.wrong.length ? `<details class="review"><summary>${round.wrong.length} ${round.wrong.length === 1 ? 'Aufgabe' : 'Aufgaben'} zum Nachlesen</summary><ol>${round.wrong.map((id) => { const { task } = app.index.get(id); return `<li><b>${esc(task.statement ?? task.prompt)}</b>${esc(task.why)}<small>${esc(task.source)}</small></li>` }).join('')}</ol></details>` : ''
  const screen = $('#finish')
  screen.className = fresh ? 'screen' : 'screen on'
  screen.innerHTML = `<div class="cone"></div><div class="fin">${LAMP}<div class="days">${fresh ? before.count : lamp.count}</div><h2 id="finishtitle" tabindex="-1" aria-live="polite">${esc(title)}</h2><ul class="receipt">${lines}<li class="last">${esc(text)}</li></ul>${review}<button class="btn light" id="finishgo">${fresh ? 'Lampe anmachen' : 'Weiter'}</button></div>`
  show('finish')
  screen.scrollTop = 0
  let on = !fresh
  const leave = () => {
    const options = round.was === undefined ? {} : { was: round.was }
    app.go(round.back, options)
  }
  const pull = async () => {
    if (on) return
    on = true
    screen.classList.add('pulled')
    await wait(170)
    play('click')
    screen.classList.replace('pulled', 'on')
    const days = $('.days', screen)
    days.textContent = lamp.count
    move(days, [{ transform: 'scale(.6)' }, { transform: 'scale(1.15)' }, { transform: 'none' }], { duration: 550, easing: 'ease-out' })
    $('#finishtitle').textContent = lamp.count === 1 ? 'Tag Licht. Morgen sind es zwei.' : 'Tage Licht am Stück'
    $('#finishgo').textContent = 'Weiter'
    rain()
  }
  $('.pend', screen).onclick = pull
  $('.pend', screen).onkeydown = (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pull() } }
  $('#finishgo').onclick = () => (on ? leave() : pull())
  $('#finishgo').focus({ preventScroll: true })
  afterRound()
}

function rain() {
  if (calm) return
  for (let i = 0; i < 46; i += 1) {
    const crumb = document.createElement('i')
    const size = 6 + Math.random() * 12
    crumb.style.cssText = `position:fixed;z-index:9;left:50%;top:170px;width:${size}px;height:${size * 0.8}px;border-radius:40% 60% 55% 45%;background:${pick(['#c98b4b', '#e2ad6e', '#5a2f14', '#ffd25a'])};pointer-events:none`
    document.body.append(crumb)
    const x = (Math.random() - 0.5) * innerWidth * 0.9
    crumb.animate([{ transform: 'none' }, { transform: `translate(${x * 0.6}px,${-60 - Math.random() * 90}px) rotate(200deg)`, offset: 0.25, easing: 'ease-in' }, { transform: `translate(${x}px,${innerHeight}px) rotate(700deg)` }], { duration: 1500 + Math.random() * 1200, easing: 'ease-out' }).onfinish = () => crumb.remove()
  }
}
