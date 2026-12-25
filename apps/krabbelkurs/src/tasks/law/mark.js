import { esc, isText, same } from '../shared.js'

export const type = 'mark'
export const title = 'Textmarker'
export const hint = 'Tippe ein Wort an, dann kommt der Textmarker.'

const SIGN = '[^\\p{L}\\p{N}]*'
const EDGES = new RegExp(`^(${SIGN})(.*?)(${SIGN})$`, 'su')

// Cuts the text into words and the signs around them. Only words get an index.
// chunks = parts without a space between them, so that "(Volk)," stays together.
export function read(text) {
  const words = []
  const chunks = [[]]
  for (const piece of text.match(/\{[^{}]*\}|\s+|[^\s{}]+/g) ?? []) {
    if (/^\s/.test(piece)) { chunks.push([]); continue }
    const [, inner, label] = /^\{([^|]*)\|(.*)\}$/s.exec(piece) ?? [null, piece, '']
    const [, before, word, after] = EDGES.exec(inner)
    const chunk = chunks.at(-1)
    if (before) chunk.push({ sign: before })
    if (word) { chunk.push({ at: words.length }); words.push({ word, label: label.trim() }) }
    if (after) chunk.push({ sign: after })
  }
  return { words, chunks: chunks.filter((chunk) => chunk.length) }
}

export function validate(task) {
  if (!isText(task.law)) return ['law is missing']
  if (!isText(task.text)) return ['text is missing']
  const problems = []
  const rest = task.text.replace(/\{[^{}|]+\|[^{}|]+\}/g, '')
  if (/[{}]/.test(rest)) problems.push('braces must look like {word|label}')
  for (const [, word, label] of task.text.matchAll(/\{([^{}|]+)\|([^{}|]+)\}/g)) {
    if (/\s/.test(word.trim()) || !/[\p{L}\p{N}]/u.test(word)) problems.push(`one word per brace: ${word}`)
    if (!label.trim() || label.length > 30) problems.push(`label must have 1 to 30 characters: ${label}`)
  }
  if (/[\p{L}\p{N}]\{|\}[\p{L}\p{N}]/u.test(task.text)) problems.push('a brace must hold the whole word')
  const { words } = read(task.text)
  const marked = words.filter((item) => item.label).length
  if (!marked) problems.push('no word to mark')
  if (words.length - marked < 2) problems.push('too few other words')
  return problems
}

export const solution = (task) => read(task.text).words.flatMap((item, at) => (item.label ? [at] : []))
export function mistake(task) {
  const { words } = read(task.text)
  return [...solution(task).slice(1), words.findIndex((item) => !item.label)].sort((a, b) => a - b)
}
export const grade = (task, answer) => same([...answer].sort((a, b) => a - b), solution(task))

export function mount(task, el, { ready, play }) {
  const { words, chunks } = read(task.text)
  let on = new Set()
  const show = (part) => (part.sign ? `<span>${esc(part.sign)}</span>` : `<button data-i="${part.at}" aria-pressed="false">${esc(words[part.at].word)}</button>`)
  el.innerHTML = `<div class="law"><small>${esc(task.law)}</small>${chunks.map((chunk) => `<span class="chunk">${chunk.map(show).join('')}</span>`).join(' ')}</div>`
  const buttons = [...el.querySelectorAll('button')]
  const draw = () => {
    buttons.forEach((button, at) => { button.classList.toggle('on', on.has(at)); button.setAttribute('aria-pressed', on.has(at)) })
    ready(on.size > 0)
  }
  el.onclick = (event) => {
    const button = event.target.closest('[data-i]')
    if (!button) return
    const at = Number(button.dataset.i)
    if (!on.delete(at)) on.add(at)
    play('tap')
    draw()
  }
  return {
    answer: () => [...on].sort((a, b) => a - b),
    fill(answer) { on = new Set(answer); draw() },
    reveal() {
      buttons.forEach((button, at) => {
        const { label } = words[at]
        if (!label && !on.has(at)) return
        const kind = !label ? 'wrong' : on.has(at) ? 'right' : 'miss'
        const note = document.createElement('rt')
        note.className = kind
        note.textContent = { wrong: '✗', right: `✓\u00a0${label}`, miss: `fehlt:\u00a0${label}` }[kind]
        button.classList.add(kind)
        const ruby = document.createElement('ruby')
        button.replaceWith(ruby)
        ruby.append(button, note)
      })
    },
  }
}
