// Stempelstunde: 60 seconds, a pile of forms, two stamps. A guessing game, so it never calls recordAnswer or recordRound.
import { app, store, today } from '../../app/app.js'
import { semiFace } from '../../app/draw/semi.js'
import { $, burst, burstFrom, buzz, calm, countUp, move, play } from '../../app/ui.js'
import { earn } from '../../core/game/badges.js'
import { blitzCards, taskOf } from '../../core/game/blitz.js'
import { bestBlitz, claimQuest, recordBlitz } from '../../core/game/day.js'
import { dragging } from '../../tasks/cards/matrix.js'
import { esc } from '../../tasks/shared.js'

const TIME = 60000
const BONUS = 3000
const EVERY = 5 // right ones in a row for the bonus
const READ = 1200 // how long the right answer stays, also when calm
const LOCK = 170 // a double tap must not stamp the next form unread
const WORD = { true: 'Stimmt', false: 'Quatsch' }
const CHEERS = ['Läuft!', 'Das Kissen glüht!', 'Stempelfieber!', 'Der Tisch wackelt!', 'Amtlich verrückt!']
const VERDICTS = [
  [1, 'Null Treffer. Das Formular hat gewonnen.'],
  [6, 'Der Stempel war wohl noch im Schongang.'],
  [12, 'Solide. In manchen Ämtern ist das ein Wochenpensum.'],
  [20, 'Flott! Die Schlange am Schalter klatscht leise.'],
  [30, 'Das Stempelkissen raucht. Bitte einmal lüften.'],
  [40, 'Semi hat vorsichtshalber den Brandschutz angerufen.'],
  [Infinity, 'Alles weggestempelt. Das Amt schließt mangels Papier.'],
]
const STAMP = '<svg class="bz-tool" viewBox="0 0 100 110" aria-hidden="true"><circle cx="50" cy="22" r="21" fill="#d08a45"/><path d="M36 34h28q-6 22 6 42H30q12-20 6-42Z" fill="#b87333"/><path d="M42 14q6-6 13-3" stroke="#f0b878" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="10" y="74" width="80" height="20" rx="5" fill="#14272c"/><rect class="ink" x="14" y="94" width="72" height="9" rx="2"/></svg>'
const CLOSE = '<button type="button" class="close" aria-label="Stempelstunde beenden">×</button>'

let game = null
export const inBlitz = () => game !== null

export function startBlitz({ back }, show) {
  leaveBlitz()
  game = { back }
  document.addEventListener('keydown', onKey)
  document.addEventListener('visibilitychange', onHide)
  welcome()
  show('blitz')
  $('#blitz h1').focus({ preventScroll: true })
}
export function leaveBlitz() {
  if (!game) return
  halt()
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('visibilitychange', onHide)
  game = null
}
function goBack() {
  const { back } = game
  leaveBlitz()
  app.go(back)
}
function halt() {
  clearInterval(game.clock)
  clearTimeout(game.later)
  clearTimeout(game.bubble)
  game.phase = ''
}
// A real timeout: wait() returns at once when calm, but reading takes everybody the same time.
const later = (run, ms) => { clearTimeout(game.later); game.later = setTimeout(run, ms) }

function screen(name, html) {
  const box = $('#blitz')
  box.className = `screen bz-${name}`
  box.innerHTML = html
  box.scrollTop = 0
  $('.close', box).onclick = goBack
  return box
}

function welcome() {
  const best = bestBlitz(store.read())
  const box = screen('start', `<div class="bz-bar">${CLOSE}</div><div class="bz-mid"><div class="bz-sheet"><span class="tape">Vordruck 08/15</span>${semiFace('smug', app.look())}<h1 tabindex="-1">Stempelstunde</h1><p>60 Sekunden, ein Stapel Formulare. Stimmt die Aussage oder ist sie Quatsch? Stempel drauf, nächstes Blatt.</p><ul><li><b>5 richtige am Stück</b> bringen 3 Sekunden extra.</li><li><b>Tippen, wischen</b> oder die Pfeiltasten: links Quatsch, rechts Stimmt.</li><li><b>Nur zum Spaß:</b> Stufen, Bugs und Lampe bleiben, wie sie sind.</li></ul><p class="bz-best">${best ? `Dein Rekord: <b>${best}</b>` : 'Noch kein Rekord. Leicht zu schlagen.'}</p><button type="button" class="btn bz-go">Stempelkissen auf!</button></div></div>`)
  $('.bz-go', box).onclick = begin
}

function begin() {
  halt()
  Object.assign(game, { phase: 'count', score: 0, run: 0, top: 0, left: TIME, wrong: [], cards: [], card: null, paper: null, dealt: 0, shown: null, said: '', locked: true })
  const box = screen('play', `<div class="bz-bar">${CLOSE}<div class="bz-clock" role="timer" aria-label="Sekunden übrig"><b>60</b><i class="bz-plus" hidden></i></div><div class="bz-score"><b>0</b><span>Treffer</span></div></div>
    <div class="bz-left" aria-hidden="true"><i></i></div>
    <div class="bz-run" aria-hidden="true"><span class="bz-dots">${'<i></i>'.repeat(EVERY)}</span><span class="bz-row"></span></div>
    <div class="bz-pile"><i class="bz-under"></i><i class="bz-under"></i><div class="bz-count"></div>${STAMP}</div>
    <div class="bz-keys"><button type="button" class="btn no" data-truth="false"><span aria-hidden="true">←</span> Quatsch</button><button type="button" class="btn yes" data-truth="true">Stimmt <span aria-hidden="true">→</span></button></div>
    <p class="bz-say" role="status"></p>`)
  for (const key of box.querySelectorAll('.bz-keys .btn')) key.onclick = () => press(key.dataset.truth === 'true')
  const aim = (dx) => (Math.abs(dx) < 70 ? null : dx > 0)
  dragging(box, '.bz-paper', {
    move({ part, dx, dy }) {
      if (part !== game?.paper || game.locked) return
      part.style.transform = `translate(${dx}px, ${dy * 0.4}px) rotate(${dx / 16}deg)`
      part.dataset.aim = aim(dx) ?? ''
    },
    drop({ part, dx, cancelled }) {
      if (part !== game?.paper || game.locked) return
      part.dataset.aim = ''
      if (cancelled || aim(dx) === null) part.style.transform = ''
      else press(aim(dx))
    },
  })
  drawRun()
  countIn(3)
}
function countIn(n) {
  const box = $('.bz-count')
  if (!n) { Object.assign(game, { phase: 'play', locked: false }); box.remove(); next(); return tickOn() }
  box.textContent = n
  play('count')
  move(box, [{ transform: 'scale(2.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.3,1.5,.5,1)' })
  later(() => countIn(n - 1), 420)
}

function tickOn() {
  clearInterval(game.clock)
  if (document.hidden) return
  game.last = performance.now()
  game.clock = setInterval(tick, 100)
}
function tick() {
  const now = performance.now()
  game.left -= now - game.last
  game.last = now
  drawClock()
  if (game.left <= 0) timeUp()
}
function drawClock() {
  const seconds = Math.max(0, Math.ceil(game.left / 1000))
  $('.bz-left i').style.transform = `scaleX(${Math.min(1, Math.max(0, game.left / TIME))})`
  if (seconds === game.shown) return
  game.shown = seconds
  $('.bz-clock b').textContent = seconds
  const hot = seconds <= 10
  $('#blitz').classList.toggle('hot', hot)
  if (!hot || !seconds) return
  play('count')
  const size = 1.2 + (10 - seconds) * 0.05
  move($('.bz-clock b'), [{ transform: `scale(${size}) rotate(${seconds % 2 ? 7 : -7}deg)` }, { transform: 'none' }], { duration: 420, easing: 'ease-out' })
}
// Out of sight the clock stands still.
function onHide() {
  if (game.phase !== 'play') return
  if (!document.hidden) return tickOn()
  if (game.clock) tick()
  clearInterval(game?.clock)
}
function onKey(event) {
  const truth = { ArrowRight: true, ArrowLeft: false }[event.key]
  if (game.phase !== 'play' || $('#dialog').open) return
  if (truth === undefined) { if (event.repeat && event.key === 'Enter') event.preventDefault(); return }
  event.preventDefault()
  if (!event.repeat) press(truth)
}

function drawRun(cheer = '') {
  const full = game.run && game.run % EVERY === 0 ? EVERY : game.run % EVERY
  $('.bz-dots').childNodes.forEach((dot, i) => dot.classList.toggle('on', i < full))
  $('.bz-row').textContent = cheer || (game.run > 1 ? `${game.run} am Stück` : `Noch ${EVERY - full} bis +3 Sekunden`)
  $('.bz-run').classList.toggle('big', game.run >= EVERY)
}
function next() {
  if (!game.cards.length) {
    game.cards = blitzCards(store.read(), app.course)
    if (game.card && taskOf(game.cards[0]) === taskOf(game.card)) game.cards.push(game.cards.shift())
  }
  const card = game.cards.shift()
  const paper = document.createElement('div')
  game.dealt += 1
  paper.className = `bz-paper k-${card.theme}${card.text.length > 70 ? ' long' : ''}${/[;={}]|\(\)/.test(card.text) ? ' code' : ''}`
  const body = esc(card.text).replace(/ → ([^→]+)$/, ' <b class="bz-goes"><span aria-hidden="true">→</span> $1</b>')
  paper.innerHTML = `<div class="bz-head"><span>${esc(card.subject)}</span><small>Nr. ${String(game.dealt).padStart(3, '0')}</small></div>${card.context ? `<p class="bz-context">${esc(card.context)}</p>` : ''}<p class="bz-text">${body}</p><div class="bz-field"><small>Nur vom Amt auszufüllen</small></div>`
  Object.assign(game, { card, paper })
  $('.bz-tool').before(paper)
  move(paper, [{ transform: 'translateY(10px) scale(.96)' }, { transform: 'none' }], { duration: 140, easing: 'ease-out' })
  say(`${game.said} ${card.context} ${card.text}`)
  game.said = ''
}
const say = (text) => { $('.bz-say').textContent = text.trim() }
const print = (truth) => $('.bz-field', game.paper).insertAdjacentHTML('beforeend', `<span class="imprint ${truth ? 'yes' : 'no'}">${WORD[truth].toUpperCase()}</span>`)

function press(truth) {
  if (game?.phase !== 'play' || game.locked) return
  const { card, paper } = game
  const ok = truth === card.truth
  game.locked = true
  slam(truth)
  if (!ok) return miss(card, paper)
  print(truth)
  hit(truth, paper)
}
function slam(truth) {
  play('stamp')
  const tool = $('.bz-tool')
  tool.classList.toggle('yes', truth)
  move(tool, [{ transform: 'translateY(-150px) rotate(14deg)', opacity: 1 }, { transform: 'none', opacity: 1, offset: 0.25 }, { transform: 'translateY(4px) scale(1.08, .9)', opacity: 1, offset: 0.4 }, { transform: 'translateY(-170px) rotate(-10deg)', opacity: 0 }], { duration: 260, easing: 'ease-in' })
  move($('.bz-pile'), [{ transform: 'none' }, { transform: 'translateY(7px)', offset: 0.35 }, { transform: 'none' }], { duration: 170 })
  const key = $(`.bz-keys .${truth ? 'yes' : 'no'}`)
  move(key, [{ transform: 'scale(.92)' }, { transform: 'none' }], { duration: 160 })
}
function hit(truth, paper) {
  game.score += 1
  game.run += 1
  game.top = Math.max(game.top, game.run)
  game.said = 'Richtig.'
  play('right', game.run - 1)
  buzz(12)
  const count = $('.bz-score b')
  count.textContent = game.score
  move(count, [{ transform: 'scale(1.5) rotate(-6deg)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' })
  if (game.run % EVERY === 0) bonus()
  else drawRun()
  // Without the flight she needs a moment to see her stamp.
  if (calm) return later(() => { paper.remove(); next(); game.locked = false }, LOCK)
  fly(paper, truth)
  next()
  later(() => { game.locked = false }, LOCK)
}
function fly(paper, truth) {
  paper.classList.add('gone')
  const from = paper.style.transform || 'none'
  const side = truth ? 1 : -1
  paper.animate([{ transform: from }, { transform: from, offset: 0.3 }, { transform: `translate(${side * (innerWidth / 2 + 420)}px, ${-40 - Math.random() * 90}px) rotate(${side * (18 + Math.random() * 22)}deg)` }], { duration: 330, easing: 'ease-in' }).onfinish = () => paper.remove()
}
function bonus() {
  game.left += BONUS
  drawClock()
  play('tin')
  buzz([15, 30, 15])
  drawRun(CHEERS[Math.min(game.run / EVERY, CHEERS.length) - 1])
  game.said = 'Richtig. 3 Sekunden extra.'
  const plus = $('.bz-plus')
  plus.textContent = '+3 Sek.'
  plus.hidden = false
  move(plus, [{ transform: 'translateX(40px) scale(.4)' }, { transform: 'scale(1.25) rotate(-6deg)', offset: 0.4 }, { transform: 'none' }], { duration: 380, easing: 'ease-out' })
  clearTimeout(game.bubble)
  game.bubble = setTimeout(() => { plus.hidden = true; if (game.phase === 'play' && game.run % EVERY === 0) drawRun() }, READ)
  burstFrom($('.bz-clock'), 14)
}
function miss(card, paper) {
  game.run = 0
  game.wrong.push(card)
  play('wrong')
  buzz([30, 40, 30])
  drawRun()
  paper.style.transform = ''
  paper.classList.add('bad')
  print(card.truth)
  const right = card.truth ? 'Das stimmt.' : 'Das ist Quatsch.'
  $('.bz-field small', paper).innerHTML = card.answer ? `Richtig wäre: <b>${esc(card.answer)}</b>` : `<b>${right}</b>`
  say(`Falsch. ${right} ${card.answer ? `Richtig wäre: ${card.answer}` : ''}`)
  later(() => {
    if (calm) paper.remove()
    else {
      paper.classList.add('gone')
      paper.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(90px) scale(.9)', opacity: 0 }], { duration: 180, easing: 'ease-in' }).onfinish = () => paper.remove()
    }
    next()
    game.locked = false
  }, READ)
}

function timeUp() {
  halt()
  game.phase = 'over'
  let paid
  store.update((saved) => { paid = recordBlitz(saved, game.score, today()); paid.quest = claimQuest(saved, today()); paid.badges = earn(saved, app.course, today()) })
  play(paid.record ? 'win' : 'tin')
  buzz(60)
  $('.bz-pile').insertAdjacentHTML('beforeend', '<div class="bz-over"><span>Feierabend!</span></div>')
  move($('.bz-over span'), [{ transform: 'rotate(-20deg) scale(3)', opacity: 0 }, { transform: 'rotate(-6deg)', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.6,0,.9,.5)' })
  say('Feierabend!')
  later(() => ending(paid), 1000) // long enough that a late tap hits nothing
}
function ending({ crumbs, before, record, quest, badges }) {
  const { score, wrong, top } = game
  game.phase = 'end'
  const verdict = wrong.length > score && score ? 'Viel gestempelt, wenig gelesen. Sehr amtlich.' : VERDICTS.find(([below]) => score < below)[1]
  const mood = record ? 'wow' : score < 6 ? 'sleep' : score < 20 ? 'happy' : 'smug'
  const pay = crumbs ? `+${crumbs}` : '0'
  const extra = [quest ? `Semis Auftrag erledigt: +${quest} Krümel` : '', ...badges.map((badge) => `Neuer Stempel: ${badge.title}`)].filter(Boolean).map((text) => `<p class="bz-extra">${esc(text)}</p>`).join('')
  const list = wrong.filter((card, i) => wrong.findIndex((other) => other.id === card.id && other.text === card.text) === i)
  const item = (card) => `<li>${card.context ? `<small>${esc(card.context)}</small>` : ''}<b>${esc(card.text)}</b><span class="bz-truth ${card.truth ? 'yes' : 'no'}">${WORD[card.truth]}${card.answer ? `, richtig wäre: ${esc(card.answer)}` : ''}</span><p>${esc(card.why)}</p><small>${esc(card.source)}</small></li>`
  const box = screen('end', `<div class="bz-bar">${CLOSE}</div><div class="bz-mid"><div class="bz-sheet">${semiFace(mood, app.look())}<h1 tabindex="-1"><b class="bz-total">${score}</b> Treffer</h1>${record ? `<span class="imprint yes bz-record">${before ? 'NEUER REKORD' : 'ERSTER REKORD'}</span>` : ''}<p class="bz-verdict">${esc(verdict)}</p><dl><div><dt>${record ? 'Vorher' : 'Rekord'}</dt><dd>${before}</dd></div><div><dt>Am Stück</dt><dd>${top}</dd></div><div><dt>Krümel</dt><dd>${pay}</dd></div></dl>${crumbs || !score ? '' : '<p class="bz-hint">Krümel gibt es nur für das, was deinen besten Versuch von heute schlägt.</p>'}${extra}<div class="bz-two"><button type="button" class="btn bz-again">Nochmal</button><button type="button" class="btn bz-home">Zum Schreibtisch</button></div></div>
    ${list.length ? `<section class="bz-list"><h2>Falsch gestempelt: ${list.length}</h2><ol>${list.map(item).join('')}</ol></section>` : score ? '<p class="bz-clean">Kein einziger Fehlstempel. Semi ist fast ein bisschen misstrauisch.</p>' : ''}</div>`)
  $('.bz-again', box).onclick = begin
  $('.bz-home', box).onclick = goBack
  $('h1', box).focus({ preventScroll: true })
  countUp($('.bz-total', box), score)
  if (record) burst(innerWidth / 2, innerHeight * 0.3, 46)
}
