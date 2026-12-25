import { esc, isTexts, same, shuffled } from '../shared.js'

export const type = 'tokens'
export const title = 'Formel bauen'
export const hint = 'Tippe die Plättchen der Reihe nach an. Noch ein Tipp nimmt eins zurück. Nicht alle passen.'

const spare = (tiles, used) => { const rest = [...tiles]; for (const text of used) { const at = rest.indexOf(text); if (at < 0) return null; rest.splice(at, 1) } return rest }

export function validate(task) {
  const problems = []
  if (!isTexts(task.tiles, 3, 16)) return ['tiles must be 3 to 16 texts']
  if (!Array.isArray(task.answers) || !task.answers.length) return ['answers is missing']
  task.answers.forEach((answer, i) => {
    if (!isTexts(answer, 2)) return problems.push(`answer ${i} must have at least 2 tiles`)
    const rest = spare(task.tiles, answer)
    if (!rest) problems.push(`answer ${i} needs tiles that are not there`)
    else if (!rest.length) problems.push('at least one tile must be a decoy')
  })
  return problems
}

export const solution = (task) => [...task.answers[0]]
export function mistake(task) {
  const right = task.answers[0]
  const [decoy] = spare(task.tiles, right)
  return [[...right.slice(0, -1), decoy], [...right].reverse(), [...right, decoy], right.slice(0, -1), right.slice(0, 1)].find((answer) => !grade(task, answer))
}
export const grade = (task, answer) => task.answers.some((right) => same(answer, right))

const size = (text) => (text.length > 12 ? 'long' : '')

export function mount(task, el, { ready, play, random }) {
  const order = shuffled(task.tiles, random)
  if (task.answers.some((answer) => same(order.slice(0, answer.length), answer))) order.reverse()
  el.innerHTML = '<div class="tiles line" role="group" aria-label="Deine Formel"></div><div class="tiles pool0" role="group" aria-label="Plättchen"></div>'
  const [line, pool] = el.children
  const tiles = order.map((text, i) => {
    const button = document.createElement('button')
    button.className = `tile ${size(text)}`
    button.dataset.i = i
    button.textContent = text
    return button
  })
  pool.append(...tiles)
  const laid = () => [...line.children]
  const update = () => ready(laid().length > 1)
  const back = (tile) => pool.insertBefore(tile, [...pool.children].find((other) => Number(other.dataset.i) > Number(tile.dataset.i)) ?? null)
  el.onclick = (event) => {
    const tile = event.target.closest('button')
    if (!tile) return
    const focused = document.activeElement === tile
    if (tile.parentNode === line) back(tile)
    else line.append(tile)
    if (focused) tile.focus({ preventScroll: true })
    play('click')
    update()
  }
  return {
    answer: () => laid().map((tile) => tile.textContent),
    fill(answer) {
      laid().forEach(back)
      for (const text of answer) line.append([...pool.children].find((tile) => tile.textContent === text))
      update()
    },
    reveal(ok) {
      const mine = laid().map((tile) => tile.textContent)
      const hits = (answer) => answer.filter((text, i) => mine[i] === text).length
      const right = [...task.answers].sort((a, b) => hits(b) - hits(a))[0]
      laid().forEach((tile, i) => tile.classList.add(ok || mine[i] === right[i] ? 'right' : 'wrong'))
      if (!ok) pool.innerHTML = `<p>Richtig ist:</p>${right.map((text) => `<span class="tile right ${size(text)}">${esc(text)}</span>`).join('')}`
    },
  }
}
