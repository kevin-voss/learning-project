import { same } from '../shared.js'

export const type = 'bars'
export const title = 'Sortieren von Hand'
export const hint = 'Tippe zwei Balken an, dann tauschen sie den Platz. Bei Bubble Sort gehen nur Nachbarn.'

const swapped = (list, a, b) => list.map((value, i) => (i === a ? list[b] : i === b ? list[a] : value))

// The numbers after that many passes, ascending order.
export function after(numbers, sort, pass) {
  let list = [...numbers]
  for (let round = 0; round < pass; round += 1) {
    if (sort === 'bubble') {
      for (let i = 0; i + 1 < list.length - round; i += 1) if (list[i] > list[i + 1]) list = swapped(list, i, i + 1)
    } else if (sort === 'selection') {
      list = swapped(list, round, list.indexOf(Math.min(...list.slice(round))))
    } else {
      const [value] = list.splice(round + 1, 1)
      const at = list.findIndex((other, i) => i > round || other > value)
      list.splice(at < 0 ? list.length : at, 0, value)
    }
  }
  return list
}

export function validate({ numbers, sort, pass }) {
  const bad = []
  if (!Array.isArray(numbers) || numbers.length < 4 || numbers.length > 6 || !numbers.every((n) => Number.isInteger(n) && n >= 1 && n <= 9) || new Set(numbers).size < numbers.length) bad.push('numbers needs 4 to 6 different numbers from 1 to 9')
  if (!['bubble', 'selection', 'insertion'].includes(sort)) bad.push('sort must be bubble, selection or insertion')
  if (!Number.isInteger(pass) || pass < 1 || pass >= numbers?.length) bad.push('pass must be 1 or more and less than the count of numbers')
  if (!bad.length && same(after(numbers, sort, pass), numbers)) bad.push('nothing moves up to this pass')
  return bad
}
export const solution = (task) => after(task.numbers, task.sort, task.pass)
export function mistake(task) {
  const goal = solution(task)
  const wrong = swapped(goal, 0, 1)
  return same(wrong, task.numbers) ? swapped(goal, 1, 2) : wrong
}
export const grade = (task, answer) => same(answer, solution(task))

export function mount(task, el, { ready, play, calm }) {
  const { numbers, sort } = task
  let list = [...numbers]
  let past = []
  let picked = null
  el.innerHTML = `<div class="barbox" style="--n:${numbers.length}">${numbers.map(() => '<button type="button" class="bar"><span></span></button>').join('')}</div><div class="tool"><button type="button" class="small undo">Rückgängig</button><button type="button" class="small reset">Von vorn</button></div>`
  const box = el.firstChild
  const bars = [...box.children]
  const [undo, reset] = el.querySelectorAll('.small')

  const draw = () => {
    bars.forEach((bar, i) => {
      bar.firstChild.textContent = list[i]
      bar.style.setProperty('--h', list[i])
      bar.setAttribute('aria-label', `${list[i]}, Platz ${i + 1} von ${list.length}`)
      bar.setAttribute('aria-pressed', picked === i)
      bar.classList.toggle('sel', picked === i)
    })
    undo.disabled = reset.disabled = !past.length
    ready(!same(list, numbers))
  }
  // The buttons stay in place, so quick taps and the keyboard hit the right spot. Only the picture inside slides.
  const change = (next) => {
    const from = next.map((value) => bars[list.indexOf(value)].offsetLeft)
    list = next
    picked = null
    draw()
    if (!calm) bars.forEach((bar, i) => { if (from[i] !== bar.offsetLeft) bar.firstChild.animate([{ transform: `translateX(${from[i] - bar.offsetLeft}px)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.3, 1.3, .5, 1)' }) })
  }
  bars.forEach((bar, i) => {
    bar.onclick = () => {
      const swap = picked !== null && picked !== i && (sort !== 'bubble' || Math.abs(picked - i) === 1)
      play(swap ? 'click' : 'tap')
      if (swap) {
        past.push(list)
        return change(swapped(list, picked, i))
      }
      picked = picked === i ? null : i
      draw()
    }
  })
  undo.onclick = () => { play('tap'); change(past.pop()) }
  reset.onclick = () => { play('tap'); past = []; change([...numbers]) }
  draw()
  return {
    answer: () => [...list],
    fill(answer) {
      past = [[...numbers]]
      change([...answer])
    },
    reveal(ok) {
      const goal = solution(task)
      picked = null
      draw()
      el.lastChild.hidden = true
      bars.forEach((bar, i) => {
        const hit = list[i] === goal[i]
        bar.classList.add(hit ? 'right' : 'wrong')
        bar.setAttribute('aria-label', `${bar.getAttribute('aria-label')}, ${hit ? 'richtig' : 'falsch'}`)
      })
      if (!ok) box.insertAdjacentHTML('afterend', `<p class="bargoal">Richtig ist:</p><ol class="barrow" style="--n:${goal.length}">${goal.map((n) => `<li>${n}</li>`).join('')}</ol>`)
    },
  }
}
