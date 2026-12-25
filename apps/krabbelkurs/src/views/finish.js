// After a round: the receipt, the lamp cord, what she won, and for strict rounds and fights the result.
import { app, store, today } from '../app/app.js'
import { afterRound } from '../app/device/push.js'
import { creature } from '../app/draw/creature.js'
import { foe } from '../app/draw/foe.js'
import { $, $$, burst, burstFrom, buzz, countUp, move, play, wait } from '../app/ui.js'
import { earn } from '../core/game/badges.js'
import { claimQuest, questOf, tinReady } from '../core/game/day.js'
import { fightOf, fightRound, recordFight } from '../core/game/fight.js'
import { rankOf } from '../core/game/status.js'
import { levelOf, LEVELS, missingFor, recordRound, streak, totalCrumbs } from '../core/progress.js'
import { BOSS, dailyPlan, topicRound } from '../core/round.js'
import { esc } from '../tasks/shared.js'
import { line } from './game/lines.js'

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
  if (round.fight) {
    const { foe: who, won, left } = round.fight
    if (!won && round.beaten) return { passed: false, title: `${who.name} war diesmal stärker`, text: 'Dein Sieg von dieser Woche bleibt trotzdem stehen.' }
    return { passed: won, title: `${who.name} ${won ? 'ist besiegt' : 'steht noch'}`, text: won ? 'Nächsten Montag kommt jemand Neues.' : `${left === 1 ? 'Es fehlte noch 1 Punkt' : `Es fehlten noch ${left} Punkte`} bis zum Umfallen. Verloren hast du nichts, und bis Sonntag ist Zeit.` }
  }
  return null
}
// The practice exam shows its opponent only now, so nothing gives away an answer before the end.
function duel(round, outcome) {
  if (!round.fight && round.kind !== 'boss') return ''
  const theme = round.fight?.foe.theme ?? app.subject(round.subject).theme
  const left = round.fight ? round.fight.left / round.fight.power : Math.max(0, 1 - round.first / NEEDED.boss(round.total))
  return `<div class="duel" data-left="${Math.round(left * 100)}">${foe(theme, outcome.passed ? 'down' : 'gloat')}<div class="life"><i style="width:100%"></i></div></div>`
}
// Everything she won in this round, as one list. No boxes to click away.
function gainsOf({ round, golden, quest, badges, before, after, tin }) {
  const gains = round.flown.map((id) => { const { topic: from } = app.index.get(id); return [creature(from.id, 1), `${from.bug} ist frei`, 'Dreimal gewusst. Der Fehler ist Geschichte.', 'fly'] })
  for (const topic of golden) gains.push([creature(topic.id, 3), `${topic.bug} glänzt jetzt golden`, 'Schau ins Album.', 'slam'])
  if (quest) gains.push(['<b class="mark">✓</b>', 'Semis Auftrag erledigt', `+${quest} Krümel`])
  for (const badge of badges) gains.push([`<b class="mark ink">${esc(badge.mark)}</b>`, `Neuer Stempel: ${badge.title}`, badge.text, 'slam'])
  if (after.at > before.at) gains.push(['<b class="mark star">★</b>', `Semi wird befördert: ${after.title}`, 'Mit Urkunde, ohne Gehalt.', 'slam'])
  if (tin) gains.push(['<b class="mark star">!</b>', 'Zettel abgehakt', 'Auf dem Schreibtisch steht eine Keksdose.'])
  return gains.map(([picture, title, text, how = ''], at) => `<li class="${how}" style="--at:${at}"><span class="pic">${picture}</span><span><b>${esc(title)}</b><small>${esc(text)}</small></span></li>`).join('')
}
// What a second button starts, and what makes it tempting. It never replaces "Fertig".
function again(round, state, topic) {
  if (round.fight && !round.fight.won) return { label: 'Revanche', text: '', start: () => ({ kind: 'fight', ids: fightRound(store.read(), app.course, app.index, today()) }) }
  if (!topic || levelOf(state, topic) === 3) return null
  const missing = missingFor(state, topic)
  return { label: 'Gleich weiter', text: `Noch ${missing === 1 ? 'eine richtige Antwort' : `${missing} richtige Antworten`} bis Stufe „${LEVELS[levelOf(state, topic)]}“`, start: () => ({ kind: 'topic', ids: topicRound(store.read(), topic), subject: round.subject, topic: topic.id, was: round.was }) }
}

export function showFinish(round, show) {
  const old = store.read()
  const before = streak(old, today())
  const rankBefore = rankOf(totalCrumbs(old) - round.crumbs - round.quest)
  const topic = round.topic && app.subject(round.subject).topics.find((item) => item.id === round.topic)
  round.beaten = round.fight && fightOf(old, round.fight.day)?.won
  const outcome = result(round)
  const asked = round.fight ? round.first + round.caught : round.total // a fight can end early
  let { quest } = round // most errands are paid during the round
  let badges = []
  const state = store.update((saved) => {
    recordRound(saved, round.kind, new Date(), { perfect: asked >= 5 && round.first === asked })
    if (round.kind === 'skip' && outcome.passed) saved.skips[round.topic] = today()
    if (round.fight) recordFight(saved, round.fight.day, round.fight.dealt, round.fight.won)
    if (round.kind === 'boss') {
      const score = Math.round((100 * round.first) / round.total)
      if (!(saved.bosses[round.subject]?.score >= score)) saved.bosses[round.subject] = { score, at: new Date().toISOString() }
    }
    quest += claimQuest(saved, today())
    badges = earn(saved, app.course, today())
  })
  const lamp = streak(state, today())
  const fresh = !before.lit
  const level = topic ? levelOf(state, topic) : 0
  round.levelUp = topic && level > round.levelBefore ? level : 0
  const { rounds } = state.days[today()]
  const errand = questOf(state, today())
  const golden = [...round.levels].filter(([own, was]) => was < 3 && levelOf(state, own) === 3).map(([own]) => own)
  const gains = gainsOf({ round, golden, quest, badges, before: rankBefore, after: rankOf(totalCrumbs(state)), tin: tinReady(state, dailyPlan(state, app.course, app.index, today()), today()) })
  const more = again(round, state, topic)
  const title = fresh ? 'Runde geschafft. Zieh an der Schnur!' : outcome?.title ?? (round.levelUp ? `Stufe „${LEVELS[level - 1]}“ geschafft` : 'Die Lampe brennt schon. Fleißig!')
  const lines = [
    `<li>${round.strict ? 'Richtig' : 'Auf Anhieb richtig'} <b>${round.first} von ${asked}</b></li>`,
    round.best > 2 ? `<li>Längste Serie <b>${round.best} am Stück</b></li>` : '',
    `<li>Krümel <b id="won">+${round.crumbs}</b></li>`,
    round.levelUp ? `<li>${esc(topic.title)} <b>Stufe ${level} von 3</b></li>` : '',
    round.freed ? `<li>Bugs befreit <b>${round.freed}</b></li>` : '',
    `<li>Neue Bugs im Glas <b>${round.caught}</b></li>`,
    errand.paid ? '' : `<li>Auftrag: ${esc(errand.title)} <b>${errand.now}/${errand.goal}</b></li>`,
  ].join('')
  const text = outcome ? `${outcome.title}. ${outcome.text}` : round.caught ? 'Was heute danebenging, kommt morgen, nach 3 und nach 7 Tagen wieder.' : 'Fehlerfrei. Semi verlangt einen Keks.'
  const review = round.silent && round.wrong.length ? `<details class="review"><summary>${round.wrong.length} ${round.wrong.length === 1 ? 'Aufgabe' : 'Aufgaben'} zum Nachlesen</summary><ol>${round.wrong.map((id) => { const { task } = app.index.get(id); return `<li><b>${esc(task.statement ?? task.prompt)}</b>${esc(task.why)}<small>${esc(task.source)}</small></li>` }).join('')}</ol></details>` : ''
  const quiet = !state.settings.sound && Object.keys(state.days).length <= 2
  const screen = $('#finish')
  screen.className = fresh ? 'screen' : 'screen on'
  screen.innerHTML = `<div class="cone"></div><div class="fin">${LAMP}<div class="days">${fresh ? before.count : lamp.count}</div><h2 id="finishtitle" tabindex="-1" aria-live="polite">${esc(title)}</h2>${duel(round, outcome)}<ul class="receipt">${lines}<li class="last">${esc(text)}</li></ul>${gains && `<ul class="gains">${gains}</ul>`}${review}<div class="go"><button class="btn light" id="finishgo">${fresh ? 'Lampe anmachen' : 'Fertig'}</button>${more ? `<button class="btn more" id="more">${more.label}</button>` : ''}</div>${more?.text ? `<p class="lure">${esc(more.text)}</p>` : ''}${rounds >= 3 ? `<p class="lure">${esc(line('rest').replace('%n', rounds))}</p>` : ''}${quiet ? '<button class="link" id="loud">Ton anmachen? Macht mehr Spaß.</button>' : ''}</div>`
  show('finish')
  screen.scrollTop = 0
  let on = !fresh
  const leave = () => {
    const options = round.was === undefined ? {} : { was: round.was }
    app.go(round.back, options)
  }
  // One thing after the other, each with its own sound.
  const celebrate = async () => {
    countUp($('#won'), round.crumbs, 0, (n) => `+${n}`)
    const fight = $('.duel', screen)
    if (fight) {
      requestAnimationFrame(() => { $('i', fight).style.width = `${fight.dataset.left}%` })
      await wait(800)
      if (!fight.isConnected || screen.hidden) return
      play(outcome.passed ? 'win' : 'lose')
      if (outcome.passed) burstFrom(fight, 46)
    } else if (outcome?.passed || round.levelUp) play('win')
    for (const item of $$('.gains li', screen)) {
      await wait(360)
      if (!item.isConnected || screen.hidden) return
      item.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      const big = item.classList.contains('slam')
      play(big ? 'stamp' : 'right')
      if (big) { buzz(40); burstFrom($('.pic', item), 12) }
    }
    if (gains && screen.isConnected && !screen.hidden) $('.go', screen)?.scrollIntoView({ block: 'end', behavior: 'smooth' })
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
    $('#finishgo').textContent = 'Fertig'
    burst(innerWidth / 2, 170, 46)
    celebrate()
  }
  $('.pend', screen).onclick = pull
  $('.pend', screen).onkeydown = (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pull() } }
  $('#finishgo').onclick = () => (on ? leave() : pull())
  if (more) $('#more').onclick = () => app.start(more.start())
  if (quiet) $('#loud').onclick = () => { app.sound(true); $('#loud').remove() }
  $('#finishgo').focus({ preventScroll: true })
  if (on) celebrate()
  afterRound()
}
