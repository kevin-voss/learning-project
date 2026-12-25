import { esc, isBits, same } from '../shared.js'

export const type = 'truth'
export const title = 'Wahrheitstafel'
export const hint = 'Tippe in die Felder, um zwischen 0 und 1 zu wechseln.'

// Small parser for infix formulas, also used by venn.js. ops: { sign: strength }.
// Gives nested lists [sign, left, right], ['¬', inside], or a name. Throws on mistakes.
export function parse(text, ops, { not = '', right = [], mixed = true } = {}) {
  const signs = [...text].filter((sign) => sign.trim())
  let at = 0
  const atom = () => {
    const sign = signs[at++]
    if (sign === undefined) throw new Error('the formula ends too early')
    if (not && sign === not) return [not, atom()]
    if (sign === '(') {
      const inside = level(1)
      if (signs[at++] !== ')') throw new Error('a bracket is not closed')
      return inside
    }
    if (!/^\p{L}$/u.test(sign)) throw new Error(`unexpected ${sign}`)
    return sign
  }
  const top = Math.max(...Object.values(ops))
  const level = (strength) => {
    if (strength > top) return atom()
    let left = level(strength + 1)
    let last = ''
    while (ops[signs[at]] === strength) {
      const sign = signs[at++]
      if (!mixed && last && last !== sign) throw new Error(`${last} and ${sign} need brackets`)
      last = sign
      left = [sign, left, level(right.includes(sign) ? strength : strength + 1)]
    }
    return left
  }
  const tree = level(1)
  if (at < signs.length) throw new Error(`unexpected ${signs[at]}`)
  return tree
}
export const names = (tree) => (Array.isArray(tree) ? [...new Set(tree.slice(1).flatMap(names))] : [tree])

const OPS = { '∧': 4, '∨': 3, '⊕': 3, '→': 2, '↔': 1 }
const read = (task) => parse(task.formula, OPS, { not: '¬', right: ['→'] })
const RUN = { '¬': (a) => 1 - a, '∧': (a, b) => a & b, '∨': (a, b) => a | b, '⊕': (a, b) => a ^ b, '→': (a, b) => (1 - a) | b, '↔': (a, b) => 1 - (a ^ b) }
const run = (tree, values) => (Array.isArray(tree) ? RUN[tree[0]](...tree.slice(1).map((part) => run(part, values))) : values[tree])

// Rows count up in binary: 00, 01, 10, 11.
const rows = (task) => Array.from({ length: 2 ** task.vars.length }, (_, row) => task.vars.map((_, i) => (row >> (task.vars.length - 1 - i)) & 1))

export function validate(task) {
  const { vars, formula } = task
  if (!Array.isArray(vars) || vars.length < 2 || vars.length > 3 || !vars.every((name) => /^\p{L}$/u.test(name)) || new Set(vars).size < vars.length) return ['vars must be 2 or 3 different letters']
  if (typeof formula !== 'string') return ['formula is missing']
  try {
    const used = names(read(task))
    const problems = used.filter((name) => !vars.includes(name)).map((name) => `${name} is not in vars`)
    return [...problems, ...vars.filter((name) => !used.includes(name)).map((name) => `${name} is not used in the formula`)]
  } catch (error) { return [`formula: ${error.message}`] }
}

export function solution(task) {
  const tree = read(task)
  return rows(task).map((row) => run(tree, Object.fromEntries(task.vars.map((name, i) => [name, row[i]]))))
}
export const mistake = (task) => solution(task).map((bit, i, all) => (i === all.length - 1 ? 1 - bit : bit))
export const grade = (task, answer) => isBits(answer) && same(answer, solution(task))

export function mount(task, el, { ready, play }) {
  const lines = rows(task)
  let values = lines.map(() => null)
  const say = (row) => row.map((bit, i) => `${task.vars[i]} ${bit}`).join(', ')
  el.innerHTML = `<table class="truth ${lines.length > 4 ? 'long' : ''}"><thead><tr>${task.vars.map((name) => `<th scope="col">${esc(name)}</th>`).join('')}<th scope="col" class="formula">${esc(task.formula)}</th></tr></thead><tbody>${lines.map((row, i) => `<tr>${row.map((bit) => `<td>${bit}</td>`).join('')}<td><button data-i="${i}"></button></td></tr>`).join('')}</tbody></table>`
  const buttons = [...el.querySelectorAll('button')]
  const draw = () => {
    buttons.forEach((button, i) => {
      button.textContent = values[i] ?? '?'
      button.classList.toggle('open', values[i] === null)
      button.setAttribute('aria-label', `Ergebnis für ${say(lines[i])}: ${values[i] ?? 'noch offen'}`)
    })
    ready(!values.includes(null))
  }
  el.onclick = (event) => {
    const button = event.target.closest('[data-i]')
    if (!button) return
    const i = Number(button.dataset.i)
    values[i] = values[i] === 1 ? 0 : 1
    play('tap')
    draw()
  }
  draw()
  return {
    answer: () => [...values],
    fill(answer) { values = [...answer]; draw() },
    reveal() {
      const right = solution(task)
      buttons.forEach((button, i) => {
        const ok = values[i] === right[i]
        button.classList.add(ok ? 'right' : 'wrong')
        button.innerHTML = ok ? `${right[i]} <i>✓</i>` : `<i>✗</i> <s>${values[i]}</s> ${right[i]}`
        button.setAttribute('aria-label', `${say(lines[i])}: ${ok ? 'richtig' : 'falsch'}, Ergebnis ${right[i]}`)
      })
    },
  }
}
