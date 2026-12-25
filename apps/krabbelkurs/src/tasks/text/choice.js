import { esc, isText, isTexts, shuffled } from '../shared.js'

export const type = 'choice'
export const title = 'Auswahl'
export const hint = 'Genau eine Antwort stimmt.'

export function validate({ options, correct, notes }) {
  if (!isTexts(options, 2, 6)) return ['options needs 2 to 6 texts']
  const bad = []
  if (new Set(options).size < options.length) bad.push('options must all be different')
  if (!Number.isInteger(correct) || !isText(options[correct])) bad.push('correct must be the position of an option')
  if (notes !== undefined && !(Array.isArray(notes) && notes.length === options.length && notes.every((note) => typeof note === 'string'))) bad.push('notes needs one text per option')
  return bad
}
export const solution = (task) => task.correct
export const mistake = (task) => (task.correct + 1) % task.options.length
export const grade = (task, answer) => answer === task.correct

export function mount(task, el, { ready, play, random }) {
  const { options, correct, notes = [], mono } = task
  let chosen = null
  el.innerHTML = `<div class="opts">${shuffled([...options.keys()], random).map((i) => `<button type="button" class="opt${mono ? ' code' : ''}" value="${i}" aria-pressed="false"><span>${esc(options[i])}</span></button>`).join('')}</div>`
  const buttons = [...el.querySelectorAll('.opt')]
  const choose = (index) => {
    chosen = index
    for (const button of buttons) {
      button.classList.toggle('sel', Number(button.value) === index)
      button.setAttribute('aria-pressed', Number(button.value) === index)
    }
    ready(true)
  }
  for (const button of buttons) button.onclick = () => { play('tap'); choose(Number(button.value)) }
  return {
    answer: () => chosen,
    fill: choose,
    reveal() {
      for (const button of buttons) {
        const index = Number(button.value)
        if (index !== correct && index !== chosen) continue
        button.classList.remove('sel')
        button.classList.add(index === correct ? 'right' : 'wrong')
        if (notes[index]) button.firstChild.insertAdjacentHTML('beforeend', `<small>${esc(notes[index])}</small>`)
      }
    },
  }
}
