import { esc, isTexts, same, shuffled } from '../shared.js'
import { dragging, under } from './matrix.js'

export const type = 'swipe'
export const title = 'Posteingang'
export const hint = 'Wisch den Brief zum richtigen Fach, oder tippe auf das Fach.'

export function validate({ bins, items }) {
  if (!isTexts(bins, 2, 3)) return ['bins needs 2 or 3 texts']
  if (!Array.isArray(items) || items.length < 4 || items.length > 7 || !items.every((item) => Array.isArray(item) && isTexts([item[0]]) && Number.isInteger(item[1]) && item[1] >= 0 && item[1] < bins.length)) return ['items needs 4 to 7 entries [text, bin]']
  const bad = []
  if (new Set(bins).size < bins.length) bad.push('bins must all be different')
  if (new Set(items.map((item) => item[0])).size < items.length) bad.push('items must all be different')
  if (new Set(items.map((item) => item[1])).size < 2) bad.push('items all belong in the same bin')
  return bad
}
export const solution = (task) => task.items.map((item) => item[1])
export const mistake = (task) => solution(task).map((bin, i) => (i ? bin : (bin + 1) % task.bins.length))
export const grade = (task, answer) => same(answer, solution(task))

export function mount(task, el, { ready, play, random }) {
  const { bins, items } = task
  const pile = shuffled([...items.keys()], random) // which item comes when
  let laid = [] // bins, in the order of the pile
  el.innerHTML = `<div class="mail"><div class="inbox" aria-live="polite"></div><div class="bins n${bins.length}">${bins.map((name, k) => `<button type="button" class="bin" data-bin="${k}"><b>${esc(name)}</b><span class="slips"></span></button>`).join('')}</div><div class="tool"><button type="button" class="small undo">Letzten Brief zurückholen</button></div></div>`
  const root = el.firstChild
  const [inbox, , tool] = root.children
  const undo = tool.firstChild
  const trays = [...root.querySelectorAll('.bin')]

  const draw = (marked = false) => {
    const next = pile[laid.length]
    inbox.innerHTML = next === undefined
      ? '<p class="emptybox">Posteingang leer. Feierabend!</p>'
      : `${laid.length + 1 < pile.length ? '<div class="letter under"></div>' : ''}<div class="letter top0">${esc(items[next][0])}</div>`
    trays.forEach((tray, k) => {
      tray.lastChild.innerHTML = laid.map((bin, i) => {
        if (bin !== k) return ''
        const [text, goal] = items[pile[i]]
        const hit = goal === k
        return `<span class="slip${marked ? (hit ? ' right' : ' wrong') : ''}">${esc(text)}${marked && !hit ? `<em>gehört zu: ${esc(bins[goal])}</em>` : ''}</span>`
      }).join('')
    })
    undo.disabled = !laid.length
    ready(next === undefined)
  }
  const drop = (bin) => {
    if (laid.length === pile.length) return
    laid.push(bin)
    play('click')
    draw()
  }
  trays.forEach((tray, k) => { tray.onclick = () => drop(k) })
  undo.onclick = () => { laid.pop(); play('tap'); draw() }

  // Dropped on a bin, or swiped far enough: left, right, and down for the middle one.
  const target = (drag) => {
    const tray = under(drag, '.bin')
    if (tray) return trays.indexOf(tray)
    if (bins.length === 3 && drag.dy > 60 && drag.dy > Math.abs(drag.dx) * 0.8) return 1
    return Math.abs(drag.dx) > 70 ? (drag.dx < 0 ? 0 : bins.length - 1) : -1
  }
  const aim = (bin) => trays.forEach((tray, k) => tray.classList.toggle('hot', k === bin))
  dragging(root, '.top0', {
    move(drag) {
      drag.part.style.transform = `translate(${drag.dx}px, ${drag.dy}px) rotate(${drag.dx / 14}deg)`
      aim(target(drag))
    },
    drop(drag) {
      const bin = drag.cancelled ? -1 : target(drag)
      aim(-1)
      if (bin < 0) drag.part.style.transform = ''
      else drop(bin)
    },
  })
  draw()
  return {
    answer: () => items.map((_, i) => laid[pile.indexOf(i)] ?? null),
    fill(answer) {
      laid = pile.map((i) => answer[i])
      draw()
    },
    reveal() {
      draw(true)
      tool.hidden = true
      const hits = laid.filter((bin, i) => bin === items[pile[i]][1]).length
      inbox.innerHTML = `<p class="emptybox">${hits} von ${items.length} Briefen liegen richtig.</p>`
      inbox.classList.add('done')
    },
  }
}
