import { esc, isText, isTexts } from '../shared.js'

export const type = 'trace'
export const title = 'Schreibtischtest'
export const hint = 'Führ den Code im Kopf aus und trag nach jedem Durchlauf den neuen Wert ein.'

// `line` counts from 0, like every other position in the content.
export function validate({ listing, line, variable, first, steps, answer }) {
  const bad = []
  if (!Array.isArray(listing) || !listing.length || !listing.every((text) => typeof text === 'string')) bad.push('listing needs lines of code')
  else if (!Number.isInteger(line) || !isText(listing[line])) bad.push('line must be the position of a line of code, counted from 0')
  if (!isText(variable)) bad.push('variable is missing')
  if (!isText(first)) bad.push('first must be a text')
  if (!isTexts(steps, 1, 8)) bad.push('steps needs 1 to 8 texts')
  else if (!isTexts(answer, steps.length, steps.length)) bad.push('answer needs one text per step')
  return bad
}
export const solution = (task) => [...task.answer]
export const mistake = (task) => task.answer.map((value, i) => (i ? value : `${value.trim()}0`))
export const grade = (task, answer) => Array.isArray(answer) && answer.length === task.answer.length && answer.every((value, i) => sameValue(value, task.answer[i]))

// "5, 8,3" and "5 8 3" are the same list. In other texts a comma counts, only extra spaces do not.
function tidy(value) {
  const text = String(value).replace(/[[\]{}]/g, ' $& ').trim().replace(/\s+/g, ' ')
  const parts = text.split(/ ?, ?| /)
  return parts.every((part) => /^(-?\d+([.]\d+)?|true|false|[a-z]|[[\]{}])$/i.test(part)) ? parts.join(' ') : text
}
const sameValue = (a, b) => tidy(a) === tidy(b)

export function mount(task, el, { ready, play }) {
  const { listing, line, variable, first, steps } = task
  let values = []
  const digits = task.answer.every((value) => /^\d+$/.test(value.trim()))
  el.innerHTML = `<div class="desktest"><pre>${listing.map((text, i) => `<span${i === line ? ' class="cur"' : ''}>${esc(text) || ' '}</span>`).join('')}</pre><div class="watch"><div class="varbox"><small>Durchlauf</small><span class="lap"></span></div><div class="varbox"><small>${esc(variable)}</small><span class="hist" aria-live="polite"></span></div><form class="enter"><input type="text" ${digits ? 'inputmode="numeric"' : ''} enterkeyhint="next" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Neuer Wert von ${esc(variable)}" placeholder="neuer Wert"><button class="btn">Weiter</button></form><button type="button" class="small undo">Letzten Wert löschen</button></div></div>`
  const [lap, hist] = el.querySelectorAll('.varbox span')
  const form = el.querySelector('form')
  const field = form.firstChild
  const undo = el.querySelector('.undo')

  const draw = () => {
    const all = [first, ...values]
    const full = values.length === steps.length
    lap.textContent = full ? 'fertig' : `${steps[values.length]} (${values.length + 1} von ${steps.length})`
    hist.innerHTML = all.map((value, i) => (i < all.length - 1 ? `<s>${esc(value)}</s> ` : `<span>${esc(value)}</span>`)).join('')
    form.hidden = full
    undo.disabled = !values.length
    ready(full)
  }
  form.onsubmit = (event) => {
    event.preventDefault()
    const value = field.value.trim()
    if (value) {
      values.push(value)
      field.value = ''
      play('click')
      draw()
    }
    (form.hidden ? undo : field).focus({ preventScroll: true })
  }
  undo.onclick = () => {
    field.value = values.pop()
    play('tap')
    draw()
    field.focus({ preventScroll: true })
  }
  draw()
  return {
    answer: () => [...values],
    fill(answer) {
      values = [...answer]
      draw()
    },
    reveal() {
      const rows = steps.map((step, i) => {
        const hit = sameValue(values[i] ?? '', task.answer[i])
        return `<li class="${hit ? 'right' : 'wrong'}"><small>${esc(step)}</small><b>${esc(values[i] ?? '–')}</b>${hit ? '' : `<span>richtig: <b>${esc(task.answer[i])}</b></span>`}</li>`
      })
      el.querySelector('.watch').innerHTML = `<div class="varbox"><small>${esc(variable)} nach jedem Durchlauf</small><ol class="laps">${rows.join('')}</ol></div>`
    },
  }
}
