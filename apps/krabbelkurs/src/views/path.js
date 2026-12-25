// A subject's path: one stop per topic, an exam at the end, Semi walking along it.
import { app, store, today } from '../app/app.js'
import { creature } from '../app/draw/creature.js'
import { foe } from '../app/draw/foe.js'
import { semiTop } from '../app/draw/semi.js'
import { $, calm, move, play, wait } from '../app/ui.js'
import { longDate, between } from '../core/dates.js'
import { levelOf, LEVELS, missingFor, nextTopic, readiness } from '../core/progress.js'
import { BOSS, bossRound, SIZE, skipRound, topicRound } from '../core/round.js'
import { esc } from '../tasks/shared.js'
import { drawHud } from './desk.js'
import { openExam } from './dialogs/exam.js'
import { stageOf } from './game/album.js'

const STEP = 138
let subject = null
let road = null

function drawSide() {
  const state = store.read()
  const ready = readiness(state, subject)
  const talk = subject.kind === 'talk'
  const days = subject.exam ? between(today(), subject.exam.date) : null
  const time = subject.exam?.time ? `, ${subject.exam.time} Uhr` : ''
  const date = subject.exam ? `${longDate(subject.exam.date)}${time}${days >= 0 ? ` (${days === 0 ? 'heute' : days === 1 ? 'morgen' : `in ${days} Tagen`})` : ' (vorbei)'}` : 'Termin noch nicht eingetragen'
  $('#side').innerHTML = `<span class="tape">${esc(app.course.title)}</span><h1>${esc(subject.name)}</h1><p>${esc(subject.tagline)}</p>
    <dl><div><dt>${talk ? 'Vortragsreife' : 'Klausurreife'}</dt><dd><div class="ready"><b>${ready} %</b></div><div class="ruler"><i style="width:${ready}%"></i></div></dd></div>
    <div><dt>${talk ? 'Vortrag' : 'Klausur'}</dt><dd>${esc(date)}${subject.exam && !subject.exam.confirmed ? '<small>Aus dem Kalender. Bitte prüfen.</small>' : ''}<button class="link" id="exam">${subject.exam ? 'Termin ändern' : 'Termin eintragen'}</button></dd></div>
    <div><dt>Drei Striche pro Thema</dt><dd>Verstehen, üben, Klausurniveau</dd></div></dl>
    <nav class="switcher" aria-label="Fächer">${app.course.subjects.map((item) => `<button data-subject="${item.id}" ${item === subject ? 'aria-current="page"' : ''}>${esc(item.name)}</button>`).join('')}</nav>`
}

// The line between two stops, drawn in the style of the subject.
function segment([x0, y0], [x1, y1]) {
  if (subject.way === 'straight') return `L${x1} ${y1}`
  if (subject.way === 'pcb') {
    const slant = Math.min(Math.abs(x1 - x0), y1 - y0)
    const rest = (y1 - y0 - slant) / 2
    return `L${x0} ${y0 + rest} L${x0 + Math.sign(x1 - x0) * slant} ${y0 + rest + slant} L${x1} ${y0 + rest + slant} L${x1} ${y1}`
  }
  const middle = (y0 + y1) / 2
  return `C${x0} ${middle} ${x1} ${middle} ${x1} ${y1}`
}
function drawRoad() {
  const box = $('#road')
  const state = store.read()
  const { topics } = subject
  const now = nextTopic(state, subject)
  const width = box.clientWidth || Math.min(innerWidth - 32, 760)
  const center = width / 2
  const swing = Math.min(width * 0.29, 200)
  const points = [[center, 10], ...topics.map((_, i) => [center + swing * Math.sin(i * 1.05 + 0.5), 96 + i * STEP]), [center, 146 + topics.length * STEP]]
  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  const lengths = []
  let line = `M${points[0]}`
  for (let i = 1; i < points.length; i += 1) {
    line += segment(points[i - 1], points[i])
    probe.setAttribute('d', line)
    lengths.push(probe.getTotalLength())
  }
  const height = points.at(-1)[1] + 100
  const stops = topics.map((topic, i) => {
    const [x, y] = points[i + 1]
    const side = x > center ? 'left' : 'right'
    const level = levelOf(state, topic)
    const kind = i === now ? 'now' : level > 0 || i < now ? 'past' : 'todo'
    return `<div class="stop ${kind} ${level === 3 ? 'gold' : ''}" style="left:${x}px;top:${y}px"><button class="node" data-stop="${i}" aria-label="${esc(topic.title)}, Stufe ${level} von 3">${i + 1}</button><div class="label ${side}" style="--lw:${Math.min(200, (side === 'left' ? x : width - x) - 60)}px"><span>${esc(topic.title)}</span><div class="pips" aria-hidden="true">${[1, 2, 3].map((n) => `<i class="${level >= n ? 'on' : ''}"></i>`).join('')}</div></div></div>`
  })
  const [bossX, bossY] = points.at(-1)
  box.style.height = `${height}px`
  box.innerHTML = `<svg width="${width}" height="${height}" aria-hidden="true"><path class="way dim" d="${line}"/><path class="way full" d="${line}"/></svg>${stops.join('')}<div class="stop boss" style="left:${bossX}px;top:${bossY}px"><button class="node" data-stop="boss">${subject.kind === 'talk' ? 'General&shy;probe' : `Probe&shy;klausur ${BOSS.minutes} Min`}</button>${beaten(state) ? '<span class="trophy" title="Bestanden">★</span>' : ''}</div><div id="crawler">${semiTop(app.look())}</div>`
  road = { path: $('.full', box), lengths, total: lengths.at(-1), points, width, now }
  crawlTo(stopAt(now))
}
const beaten = (state) => state.bosses[subject.id]?.score >= BOSS.pass * 100
const stopAt = (i) => Math.max(0, road.lengths[Math.min(i, road.lengths.length - 1)] - 66)
function crawlTo(length) {
  const from = road.path.getPointAtLength(length)
  const to = road.path.getPointAtLength(length + 3)
  $('#crawler').style.transform = `translate(${from.x}px, ${from.y}px) rotate(${(Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI + 90}deg)`
  road.path.style.strokeDasharray = `${length} ${road.total + 50}`
}
function crawl(from, to) {
  const crawler = $('#crawler')
  if (calm || document.hidden) return crawlTo(to)
  crawlTo(from)
  crawler.classList.add('walking')
  const start = performance.now() + 500
  const frame = (time) => {
    if (!crawler.isConnected) return
    const part = Math.min(1, Math.max(0, (time - start) / 2100))
    crawlTo(from + (to - from) * (part < 0.5 ? 2 * part * part : 1 - (2 - 2 * part) ** 2 / 2))
    if (part < 1) requestAnimationFrame(frame)
    else crawler.classList.remove('walking')
  }
  requestAnimationFrame(frame)
}

// Options: from = the thing on the desk that was tapped, was = the stop before the last round.
export async function openPath(next, { show, from, was }) {
  subject = next
  const world = $('#world')
  world.className = `screen k-${subject.theme}`
  world.hidden = false
  $('#hud').hidden = false
  drawHud()
  drawSide()
  drawRoad()
  const top = $('#road').getBoundingClientRect().top + world.scrollTop
  world.scrollTop = road.now ? top + road.points[Math.min(road.now + 1, road.points.length - 1)][1] - innerHeight * 0.52 : 0
  if (from && !calm) {
    const box = from.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const timing = { duration: 800, easing: 'cubic-bezier(.6,0,.2,1)' }
    world.style.zIndex = 5
    $('#desk').style.transformOrigin = `${x}px ${y}px`
    move(world, [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(150vmax at ${x}px ${y}px)` }], timing)
    move($('#desk'), [{ transform: 'scale(1)' }, { transform: 'scale(2.2)' }], timing)
    await wait(780)
    world.style.zIndex = ''
    if (subject !== next || location.hash !== `#/fach/${next.id}`) return
  }
  show('world')
  if (was !== undefined && was < road.now) crawl(stopAt(was), stopAt(road.now))
}

let opener
function openStop(button) {
  opener = button
  const state = store.read()
  const ready = readiness(state, subject)
  const box = document.createElement('div')
  box.className = 'pop'
  let run
  if (button.dataset.stop === 'boss') {
    const talk = subject.kind === 'talk'
    const papers = subject.papers.map((url) => `<a class="link" href="${esc(url)}" target="_blank" rel="noopener">Große Übungsklausur öffnen</a>`).join('')
    const best = state.bosses[subject.id]
    box.innerHTML = `<div class="who">${foe(subject.theme, beaten(state) ? 'down' : 'idle')}<h2>${talk ? 'Generalprobe' : 'Endgegner'}</h2></div>${best ? `<p><b>Dein bester Versuch: ${best.score} %</b></p>` : ''}<p>${SIZE.boss} Aufgaben auf Klausurniveau, ${BOSS.minutes} Minuten, Auflösung erst am Schluss. Gut machbar ab 70 % Reife, du bist bei ${ready} %.</p><button class="btn ${ready < 70 ? 'quiet' : ''}">${ready < 70 ? 'Trotzdem antreten' : 'Antreten'}</button>${papers}`
    run = () => app.start({ kind: 'boss', ids: bossRound(state, subject), subject: subject.id })
  } else {
    const i = Number(button.dataset.stop)
    const topic = subject.topics[i]
    const level = levelOf(state, topic)
    const canSkip = level < 2
    const stage = stageOf(state, topic)
    const missing = missingFor(state, topic)
    box.innerHTML = `<div class="who">${creature(topic.id, stage)}<div><h2>${esc(topic.title)}</h2><small>${stage ? `Hier wohnt ${esc(topic.bug)}` : 'Hier wohnt jemand. Klopf an.'}</small></div></div><p>${level < 3 ? `Noch ${missing} ${missing === 1 ? 'richtige Antwort' : 'richtige Antworten'} bis „${LEVELS[level]}“ geschafft ist.` : 'Alle drei Stufen geschafft. Auffrischen schadet nie.'}</p><button class="btn" data-run="topic">Los geht’s</button>${canSkip ? `<button class="btn quiet" data-run="skip">Kann ich schon</button><p class="tiny">${SIZE.skip} Fragen ohne zweiten Versuch. Mit 4 richtigen sind Stufe 1 und 2 erledigt.</p>` : ''}`
    run = (kind) => app.start({ kind, ids: kind === 'skip' ? skipRound(state, topic) : topicRound(state, topic), subject: subject.id, topic: topic.id, was: nextTopic(state, subject) })
  }
  box.addEventListener('click', (event) => { const go = event.target.closest('.btn'); if (go) run(go.dataset.run) })
  const stop = button.parentElement
  const x = parseFloat(stop.style.left)
  const y = parseFloat(stop.style.top)
  const width = Math.min(310, innerWidth * 0.86)
  box.style.left = `${Math.max(0, Math.min(road.width - width, x - width / 2))}px`
  $('#road').append(box)
  box.style.top = `${button.dataset.stop === 'boss' ? y - 78 - box.offsetHeight : y + 52}px`
  box.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
  $('.btn', box).focus({ preventScroll: true })
}

export function initPath() {
  $('#side').addEventListener('click', (event) => {
    const other = event.target.closest('[data-subject]')
    if (other && other.dataset.subject !== subject.id) app.go(`#/fach/${other.dataset.subject}`, { from: other })
    if (event.target.closest('#exam')) openExam(subject, () => { drawSide() })
  })
  $('#world').addEventListener('click', (event) => {
    if (event.target.closest('.pop')) return
    const old = $('.pop')
    old?.remove()
    const button = event.target.closest('[data-stop]')
    if (!button) return
    play('tap')
    openStop(button)
  })
  $('#world').addEventListener('keydown', (event) => { 
    if (event.key !== 'Escape' || !$('.pop')) return
    $('.pop').remove()
    opener?.focus({ preventScroll: true })
  })
  let timer
  let width = innerWidth
  addEventListener('resize', () => {
    if (innerWidth === width) return // phones fire this when the address bar moves
    width = innerWidth
    clearTimeout(timer)
    timer = setTimeout(() => { if (!$('#world').hidden) drawRoad() }, 150)
  })
}
