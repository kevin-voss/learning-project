import { esc, isTexts, same, shuffled } from '../shared.js'

export const type = 'matrix'
export const title = 'Vier Felder'
export const hint = 'Zieh jeden Zettel in sein Feld, oder tippe erst den Zettel und dann das Feld an.'

export function validate({ columns, rows, names, items }) {
  const bad = []
  if (!isTexts(columns, 2, 2)) bad.push('columns needs 2 texts')
  if (!isTexts(rows, 2, 2)) bad.push('rows needs 2 texts')
  if (!isTexts(names, 4, 4)) bad.push('names needs 4 texts')
  if (!Array.isArray(items) || items.length < 2 || items.length > 8 || !items.every((item) => Array.isArray(item) && isTexts([item[0]]) && [0, 1, 2, 3].includes(item[1]))) bad.push('items needs 2 to 8 entries [text, cell from 0 to 3]')
  else if (new Set(items.map((item) => item[0])).size < items.length) bad.push('items must all be different')
  return bad
}
export const solution = (task) => task.items.map((item) => item[1])
export const mistake = (task) => solution(task).map((cell, i) => (i ? cell : (cell + 1) % 4))
export const grade = (task, answer) => same(answer, solution(task))

// Dragging for all card types. A short press stays a normal click on the part.
export function dragging(root, selector, { move, drop }) {
  let held = null
  let moved = false
  const now = (event) => ({ part: held.part, x: event.clientX, y: event.clientY, dx: event.clientX - held.x, dy: event.clientY - held.y })
  root.addEventListener('pointerdown', (event) => {
    if (held) return
    moved = false
    const part = event.target.closest(selector)
    if (!part || part.disabled || event.button) return
    held = { part, id: event.pointerId, x: event.clientX, y: event.clientY }
    part.setPointerCapture(event.pointerId)
  })
  root.addEventListener('pointermove', (event) => {
    if (event.pointerId !== held?.id) return
    const at = now(event)
    moved ||= Math.hypot(at.dx, at.dy) > 7
    if (moved) move(at)
  })
  const end = (event) => {
    if (event.pointerId !== held?.id) return
    const at = now(event)
    held = null
    if (moved) drop({ ...at, cancelled: event.type === 'pointercancel' })
  }
  root.addEventListener('pointerup', end)
  root.addEventListener('pointercancel', end)
  // The browser sends a click after a drag as well. Keyboard clicks have detail 0.
  root.addEventListener('click', (event) => { if (moved && event.detail) event.stopPropagation() }, true)
}
export const under = ({ x, y }, selector) => document.elementsFromPoint(x, y).find((node) => node.matches(selector))

export function mount(task, el, { ready, play, random }) {
  const { columns, rows, names, items } = task
  const at = items.map(() => null)
  let picked = null
  const cell = (k) => `<div class="cell" data-cell="${k}"><button type="button" class="drop" aria-label="Hier ablegen: ${esc(columns[k % 2])}, ${esc(rows[k >> 1])}"></button></div>`
  el.innerHTML = `<div class="sorting"><div class="matrix"><span class="corner"></span><span>${esc(columns[0])}</span><span>${esc(columns[1])}</span><span class="row">${esc(rows[0])}</span>${cell(0)}${cell(1)}<span class="row">${esc(rows[1])}</span>${cell(2)}${cell(3)}</div><div class="pool">${shuffled([...items.keys()], random).map((i) => `<button type="button" class="gut" data-item="${i}" aria-pressed="false">${esc(items[i][0])}</button>`).join('')}</div></div>`
  const root = el.firstChild
  const pool = root.querySelector('.pool')
  const cells = [...root.querySelectorAll('.cell')]
  const chips = [...pool.children]
  const chipOf = (i) => chips.find((chip) => Number(chip.dataset.item) === i)

  const draw = () => {
    for (const chip of chips) {
      const i = Number(chip.dataset.item)
      const home = at[i] === null ? pool : cells[at[i]]
      if (chip.parentElement !== home) home.append(chip)
      chip.classList.toggle('sel', picked === i)
      chip.setAttribute('aria-pressed', picked === i)
    }
    root.classList.toggle('aiming', picked !== null)
    ready(!at.includes(null))
  }
  const lay = (i, k) => {
    at[i] = k
    picked = null
    play('click')
    draw()
  }
  for (const chip of chips) {
    chip.onclick = () => {
      const i = Number(chip.dataset.item)
      if (picked !== null && picked !== i && at[i] !== null) return lay(picked, at[i])
      play('tap')
      picked = picked === i ? null : i
      draw()
    }
  }
  cells.forEach((box, k) => { box.querySelector('.drop').onclick = () => { if (picked !== null) lay(picked, k) } })

  const aim = (box) => cells.forEach((other) => other.classList.toggle('hot', other === box))
  dragging(root, '.gut', {
    move(drag) {
      drag.part.style.transform = `translate(${drag.dx}px, ${drag.dy}px) rotate(3deg)`
      drag.part.classList.add('flying')
      aim(under(drag, '.cell'))
    },
    drop(drag) {
      const box = drag.cancelled ? null : under(drag, '.cell')
      drag.part.style.transform = ''
      drag.part.classList.remove('flying')
      aim(null)
      if (!drag.cancelled) lay(Number(drag.part.dataset.item), box ? Number(box.dataset.cell) : null)
    },
  })
  draw()
  return {
    answer: () => [...at],
    fill(answer) {
      answer.forEach((k, i) => { at[i] = k })
      picked = null
      draw()
    },
    reveal() {
      picked = null
      draw()
      cells.forEach((box, k) => box.insertAdjacentHTML('afterbegin', `<em>${esc(names[k])}</em>`))
      items.forEach(([text, goal], i) => {
        const hit = at[i] === goal
        chipOf(i).classList.add(hit ? 'right' : 'wrong')
        if (!hit) cells[goal].insertAdjacentHTML('beforeend', `<span class="gut miss">${esc(text)}<small>gehört hierher</small></span>`)
      })
    },
  }
}
