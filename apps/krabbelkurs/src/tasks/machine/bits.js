import { esc, isText } from '../shared.js'

export const type = 'bits'
export const title = 'Binärschalter'
export const hint = 'Leg die Schalter um. Über jedem steht, wie viel er zählt.'

const toBits = (value) => [...value.toString(2).padStart(8, '0')].map(Number)
const toValue = (bits) => parseInt(bits.join(''), 2)

export function validate(task) {
  const problems = []
  if (!Number.isInteger(task.value) || task.value < 0 || task.value > 255) problems.push('value must be a whole number from 0 to 255')
  if (task.show !== undefined && (!isText(task.show) || task.show.length > 24)) problems.push('show must be a text of up to 24 characters')
  return problems
}
export const solution = (task) => task.value
export const mistake = (task) => task.value ^ 1
export const grade = (task, answer) => answer === task.value

export function mount(task, el, { ready, play }) {
  const show = String(task.show ?? task.value)
  // All switches start on one side, never at the solution.
  let bits = toBits(task.value === 0 ? 255 : 0)
  el.innerHTML = `<p class="goal ${show.length > 9 ? 'long' : ''}">${esc(show)}</p><div class="bits">${bits.map((_, i) => `<button class="bit" role="switch" data-i="${i}" aria-label="Schalter ${2 ** (7 - i)}"><span>${2 ** (7 - i)}</span><u></u><b></b></button>`).join('')}</div><p class="legend" aria-live="polite"></p>`
  const buttons = [...el.querySelectorAll('.bit')]
  const draw = () => buttons.forEach((button, i) => {
    button.classList.toggle('on', bits[i] === 1)
    button.setAttribute('aria-checked', bits[i] === 1)
    button.querySelector('b').textContent = bits[i]
  })
  el.onclick = (event) => {
    const button = event.target.closest('.bit')
    if (!button) return
    bits[button.dataset.i] ^= 1
    play('click')
    draw()
    ready(true)
  }
  draw()
  return {
    answer: () => toValue(bits),
    fill(answer) { bits = toBits(answer); draw(); ready(true) },
    reveal(ok) {
      const right = toBits(task.value)
      buttons.forEach((button, i) => {
        if (bits[i] !== right[i]) button.classList.add('wrong')
        else if (bits[i]) button.classList.add('right')
        button.querySelector('b').innerHTML = bits[i] === right[i] ? `${bits[i]}${bits[i] ? '<i>✓</i>' : ''}` : `<s>${bits[i]}</s> ${right[i]}<i>✗</i>`
      })
      const sum = right.flatMap((bit, i) => (bit ? [2 ** (7 - i)] : [])).join(' + ') || '0'
      el.querySelector('.legend').textContent = `${sum}${sum.includes('+') ? ` = ${task.value}` : ''}${ok ? '' : `. Bei dir stand ${toValue(bits)}.`}`
    },
  }
}
