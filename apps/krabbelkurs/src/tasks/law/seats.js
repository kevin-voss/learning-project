import { esc, isText } from '../shared.js'

export const type = 'seats'
export const title = 'Plenum'
export const hint = 'Stell ein, wie viele Stimmen es mindestens braucht. Mit − und + geht es genau.'

const RULES = { 'members-majority': (total) => Math.floor(total / 2) + 1, 'two-thirds': (total) => Math.ceil((total * 2) / 3) }
const WAY = {
  'members-majority': (total) => `Die Hälfte von ${total} ist ${String(total / 2).replace('.', ',')}. Mehr als die Hälfte sind ${solution({ total, rule: 'members-majority' })}.`,
  'two-thirds': (total) => (total % 3 ? `${total} · 2 : 3 ist rund ${((total * 2) / 3).toFixed(1).replace('.', ',')}. Aufgerundet` : `${total} · 2 : 3`) + ` sind ${solution({ total, rule: 'two-thirds' })}.`,
}

export function validate(task) {
  const problems = []
  if (!Number.isInteger(task.total) || task.total < 9 || task.total > 1000) problems.push('total must be a number from 9 to 1000')
  if (!Object.hasOwn(RULES, task.rule)) problems.push('rule must be members-majority or two-thirds')
  if (task.label !== undefined && (!isText(task.label) || task.label.length > 40)) problems.push('label must be a text of up to 40 characters')
  return problems
}

export const solution = (task) => RULES[task.rule](task.total)
export const mistake = (task) => solution(task) - 1
export const grade = (task, answer) => answer === solution(task)

// Seats in half-circles, evenly spaced, sorted from left to right.
export function places(total) {
  const inner = 88
  const depth = 108
  const rows = Math.max(3, Math.round(0.5 + Math.sqrt(0.25 + (total * depth) / 446)))
  const radius = Array.from({ length: rows }, (_, row) => inner + (row * depth) / (rows - 1))
  const sum = radius.reduce((a, b) => a + b)
  const count = radius.map((r) => Math.round((total * r) / sum))
  count[rows - 1] += total - count.reduce((a, b) => a + b)
  const seats = radius.flatMap((r, row) => Array.from({ length: count[row] }, (_, i) => ({ turn: (i + 0.5) / count[row], r })))
  seats.sort((a, b) => a.turn - b.turn || a.r - b.r)
  const size = Math.min(11, (depth / (rows - 1)) * 0.4)
  return { size, seats: seats.map(({ turn, r }) => [210 - r * Math.cos(Math.PI * turn), 208 - r * Math.sin(Math.PI * turn)]) }
}

export function mount(task, el, { ready, play }) {
  const { size, seats } = places(task.total)
  const goal = solution(task)
  let votes = Math.round(task.total * 0.38)
  el.innerHTML = `<svg class="board plenum" style="--ar:${420 / 246}" viewBox="0 0 420 246" aria-hidden="true">
    ${seats.map(([x, y]) => `<circle class="seat" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size.toFixed(1)}"/>`).join('')}
    <text class="count" x="210" y="204"></text><text class="mine" x="210" y="150"></text><text x="210" y="238">${esc(task.label ?? 'Ja-Stimmen')} · ${task.total} Sitze</text></svg>
    <div class="slide"><button class="small" data-step="-1" aria-label="Eine Stimme weniger">−</button><input type="range" min="0" max="${task.total}" aria-label="Ja-Stimmen"><button class="small" data-step="1" aria-label="Eine Stimme mehr">+</button></div><p class="result" aria-live="polite"></p>`
  const dots = [...el.querySelectorAll('.seat')]
  const range = el.querySelector('input')
  const count = el.querySelector('.count')
  const draw = () => {
    dots.forEach((dot, i) => dot.classList.toggle('on', i < votes))
    count.textContent = votes
    range.value = votes
  }
  const set = (next) => { votes = Math.max(0, Math.min(task.total, next)); draw(); ready(true) }
  range.oninput = () => set(Number(range.value))
  el.onclick = (event) => {
    const button = event.target.closest('[data-step]')
    if (button) { play('tap'); set(votes + Number(button.dataset.step)) }
  }
  draw()
  return {
    answer: () => votes,
    fill: set,
    reveal(ok) {
      dots.forEach((dot, i) => { dot.classList.toggle('on', i < goal - 1); dot.classList.toggle('gold', i === goal - 1) })
      dots[goal - 1].setAttribute('r', Math.max(size * 1.25, 7))
      dots[goal - 1].parentNode.insertBefore(dots[goal - 1], count)
      count.textContent = goal
      if (!ok) el.querySelector('.mine').textContent = `✗ du: ${votes}`
      el.querySelector('.result').textContent = `${ok ? '✓ ' : ''}${WAY[task.rule](task.total)} Der goldene Sitz entscheidet.`
    },
  }
}
