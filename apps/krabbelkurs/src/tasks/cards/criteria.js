import { esc, isText, isTexts, same } from '../shared.js'

export const type = 'criteria'
export const title = 'Fall prüfen'
export const hint = 'Geh den Fall Punkt für Punkt durch.'

export function validate({ case: story, criteria, answer, stamps }) {
  const bad = []
  if (!isText(story)) bad.push('case is missing')
  if (!isTexts(criteria, 2, 7)) bad.push('criteria needs 2 to 7 texts')
  else if (!Array.isArray(answer) || answer.length !== criteria.length || !answer.every((value) => typeof value === 'boolean')) bad.push('answer needs true or false per criterion')
  if (stamps !== undefined && !isTexts(stamps, 2, 2)) bad.push('stamps needs 2 texts')
  return bad
}
export const solution = (task) => [...task.answer]
export const mistake = (task) => task.answer.map((value, i) => (i ? value : !value))
export const grade = (task, answer) => same(answer, task.answer)

export function mount(task, el, { ready, play }) {
  const { criteria, stamps = ['VERWALTUNGSAKT', 'KEIN VA'] } = task
  const values = criteria.map(() => null)
  el.innerHTML = `<div class="desk0"><span>${esc(task.case)}</span><span class="seal">${stamps.map((text) => `<span class="imprint ghost" aria-hidden="true">${esc(text)}</span>`).join('')}<span class="fresh" role="status"></span></span></div><ul class="crit">${criteria.map((text, i) => `<li><span>${esc(text)}</span><span class="seg" role="group" aria-label="${esc(text)}"><button type="button" data-i="${i}" data-v="1">Ja</button><button type="button" data-i="${i}" data-v="">Nein</button></span></li>`).join('')}</ul>`
  const seal = el.querySelector('.fresh') // the ghosts keep the space free
  const buttons = [...el.querySelectorAll('.seg button')]
  const imprint = (list) => {
    const all = list.every(Boolean)
    seal.innerHTML = `<span class="imprint ${all ? 'yes' : 'no'}">${esc(stamps[all ? 0 : 1])}</span>`
  }
  const draw = () => {
    for (const button of buttons) button.setAttribute('aria-pressed', values[button.dataset.i] === Boolean(button.dataset.v))
    const full = !values.includes(null)
    if (full) imprint(values)
    ready(full)
  }
  for (const button of buttons) {
    button.onclick = () => {
      values[button.dataset.i] = Boolean(button.dataset.v)
      play(values.includes(null) ? 'tap' : 'click')
      draw()
    }
  }
  draw()
  return {
    answer: () => [...values],
    fill(answer) {
      answer.forEach((value, i) => { values[i] = value })
      draw()
    },
    reveal() {
      el.querySelectorAll('.crit li').forEach((line, i) => {
        const hit = values[i] === task.answer[i]
        line.classList.add(hit ? 'right' : 'wrong')
        if (!hit) line.firstChild.insertAdjacentHTML('beforeend', `<small>Richtig: <b>${task.answer[i] ? 'Ja' : 'Nein'}</b></small>`)
      })
      imprint(task.answer)
    },
  }
}
