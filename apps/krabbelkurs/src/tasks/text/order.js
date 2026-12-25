import { esc, isTexts, same, shuffled } from '../shared.js'

export const type = 'order'
export const title = 'Reihenfolge'
export const hint = 'Tippe die Teile der Reihe nach an. Noch mal tippen legt ein Teil zurück.'

// Shuffled, but never in the given order (unless all entries are equal).
export function scrambled(list, random) {
  const out = shuffled(list, random)
  return same(out, list) ? [...out.slice(1), out[0]] : out
}

export function validate({ items, extra, indent }) {
  if (!isTexts(items, 3, 6)) return ['items needs 3 to 6 texts']
  const bad = []
  if (new Set(items).size < 2) bad.push('items are all the same')
  if (extra !== undefined && !(isTexts(extra) && !extra.some((text) => items.includes(text)))) bad.push('extra needs texts that are not in items')
  if (indent !== undefined && !(Array.isArray(indent) && indent.length === items.length && indent.every((step) => [0, 1, 2, 3, 4].includes(step)))) bad.push('indent needs one number from 0 to 4 per item')
  return bad
}
export const solution = (task) => [...task.items]
export function mistake({ items }) {
  const at = items.findIndex((text, i) => text !== items[i + 1])
  return items.map((text, i) => (i === at ? items[at + 1] : i === at + 1 ? items[at] : text))
}
export const grade = (task, answer) => same(answer, task.items)

export function mount(task, el, { ready, play, random }) {
  const { items, extra = [], indent = [], mono } = task
  const texts = scrambled(items, random)
  for (const text of extra) texts.splice(Math.floor(random() * (texts.length + 1)), 0, text)
  el.innerHTML = `<ol class="slots">${items.map((_, i) => `<li style="--in:${indent[i] ?? 0}"></li>`).join('')}</ol><div class="pool">${texts.map((text) => `<button type="button" class="opt${mono ? ' code' : ''}" value="${esc(text)}"><span>${esc(text)}</span></button>`).join('')}</div>`
  const [slots, pool] = el.children
  const parts = [...pool.children]
  let out = []

  const draw = () => {
    [...slots.children].forEach((slot, i) => {
      if (!out[i]) slot.innerHTML = '<span class="hole"></span>'
      else if (slot.firstChild !== out[i]) slot.replaceChildren(out[i])
    })
    pool.replaceChildren(...parts.filter((part) => !out.includes(part)))
    ready(out.length === items.length)
  }
  const tap = (part) => {
    const placed = out.includes(part)
    if (!placed && out.length === items.length) return
    out = placed ? out.filter((other) => other !== part) : [...out, part]
    play('tap')
    draw()
    // Moving a button drops the focus, so keyboard users continue at the next part.
    const next = !placed && out.length < items.length ? pool.firstChild : part
    next.focus({ preventScroll: true })
  }
  for (const part of parts) part.onclick = () => tap(part)
  draw()
  return {
    answer: () => out.map((part) => part.value),
    fill(answer) {
      out = []
      for (const text of answer) out.push(parts.find((part) => part.value === text && !out.includes(part)))
      draw()
    },
    reveal() {
      out.forEach((part, i) => {
        const hit = part.value === items[i]
        part.classList.add(hit ? 'right' : 'wrong')
        if (!hit) part.firstChild.insertAdjacentHTML('beforeend', `<small>Richtig: <b>${esc(items[i])}</b></small>`)
      })
    },
  }
}
