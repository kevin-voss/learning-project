export const type = 'parity'
export const title = 'Kipp-Bit'
export const hint = 'Hell sind die Prüfbits. In jeder Zeile und Spalte soll die Zahl der Einsen gerade sein. Tippe das gekippte Bit an.'

const cells = (task) => task.grid.flatMap((row) => [...row].map(Number))
// Numbers of the rows and columns with an odd count of ones.
const odd = (grid) => {
  const count = (list) => list.filter((bit) => bit === '1').length % 2
  return {
    rows: grid.flatMap((row, i) => (count([...row]) ? [i] : [])),
    columns: [...grid[0]].flatMap((_, i) => (count(grid.map((row) => row[i])) ? [i] : [])),
  }
}

export function validate(task) {
  const { grid } = task
  if (!Array.isArray(grid) || grid.length < 3 || grid.length > 7) return ['grid must have 3 to 7 rows']
  if (!grid.every((row) => typeof row === 'string' && /^[01]{3,6}$/.test(row) && row.length === grid[0].length)) return ['every row must have the same 3 to 6 signs, 0 or 1']
  const { rows, columns } = odd(grid)
  return rows.length === 1 && columns.length === 1 ? [] : [`exactly one row and one column must be odd, found rows [${rows}] and columns [${columns}]`]
}
export function solution(task) {
  const { rows, columns } = odd(task.grid)
  return rows[0] * task.grid[0].length + columns[0]
}
export function mistake(task) {
  const wide = task.grid[0].length
  const right = solution(task)
  return right % wide === wide - 1 ? right - 1 : right + 1
}
export const grade = (task, answer) => answer === solution(task)

export function mount(task, el, { ready, play }) {
  const wide = task.grid[0].length
  const bits = cells(task)
  const where = (i) => `Zeile ${Math.floor(i / wide) + 1}, Spalte ${(i % wide) + 1}`
  const check = (i) => i % wide === wide - 1 || i >= bits.length - wide
  let picked = -1
  el.innerHTML = `<div class="parity" style="--cols:${wide}">${bits.map((bit, i) => `<button data-i="${i}" class="${check(i) ? 'par' : ''}" aria-label="${where(i)}: ${bit}${check(i) ? ', Prüfbit' : ''}">${bit}</button>`).join('')}</div><p class="legend" aria-live="polite"></p>`
  const buttons = [...el.querySelectorAll('button')]
  const pick = (i) => {
    picked = i
    buttons.forEach((button, at) => { button.classList.toggle('sel', at === i); button.setAttribute('aria-pressed', at === i) })
    ready(true)
  }
  el.onclick = (event) => {
    const button = event.target.closest('[data-i]')
    if (button) { play('tap'); pick(Number(button.dataset.i)) }
  }
  return {
    answer: () => picked,
    fill: pick,
    reveal(ok) {
      const right = solution(task)
      buttons.forEach((button, i) => {
        if (Math.floor(i / wide) === Math.floor(right / wide) || i % wide === right % wide) button.classList.add('ray')
      })
      if (!ok) buttons[picked].classList.replace('sel', 'wrong')
      buttons[right].classList.remove('sel')
      buttons[right].classList.add('right')
      buttons[right].insertAdjacentHTML('beforeend', '<i>✓</i>')
      if (!ok) buttons[picked].insertAdjacentHTML('beforeend', '<i>✗</i>')
      el.querySelector('.legend').textContent = `In Zeile ${Math.floor(right / wide) + 1} und Spalte ${(right % wide) + 1} ist die Zahl der Einsen ungerade. Dort, wo sie sich kreuzen, gehört eine ${1 - bits[right]} hin.`
    },
  }
}
