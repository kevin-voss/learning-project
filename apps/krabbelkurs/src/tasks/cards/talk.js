import { esc, isTexts } from '../shared.js'

export const type = 'talk'
export const title = 'Laut antworten'
export const hint = 'Antworte laut, ohne Notizen. Das ist weniger peinlich als am Prüfungstag.'

export function validate({ points, seconds }) {
  const bad = []
  if (!isTexts(points, 2, 8)) bad.push('points needs 2 to 8 texts')
  if (seconds !== undefined && !(Number.isInteger(seconds) && seconds >= 10 && seconds <= 600)) bad.push('seconds must be a number from 10 to 600')
  return bad
}
export const solution = (task) => task.points.map(() => true)
export const mistake = (task) => task.points.map(() => false)
export const grade = (task, answer) => Array.isArray(answer) && answer.length === task.points.length && answer.filter((said) => said === true).length * 3 >= answer.length * 2

export function mount(task, el, { ready, play }) {
  const { points, seconds = 60 } = task
  const time = (left) => `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
  let timer = 0
  el.innerHTML = `<div class="talk"><div class="clock" role="timer">${time(seconds)}</div><button type="button" class="btn">Stoppuhr starten</button></div>`
  const clock = el.querySelector('.clock')
  const button = el.querySelector('.btn')
  const boxes = () => [...el.querySelectorAll('input')]

  const showPoints = () => {
    clearInterval(timer)
    el.innerHTML = `<p class="ask" tabindex="-1">Ehrlich abhaken: Was hast du gesagt?</p><div class="checks">${points.map((point) => `<label><input type="checkbox"><span>${esc(point)}</span></label>`).join('')}</div>`
    ready(true)
  }
  const finish = () => {
    play('click')
    showPoints()
    el.firstChild.focus({ preventScroll: true })
  }
  button.onclick = () => {
    if (timer) return finish()
    play('tap')
    button.textContent = 'Fertig geredet'
    const end = Date.now() + seconds * 1000
    timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      clock.textContent = time(left)
      if (!left) finish()
    }, 200)
  }
  return {
    answer: () => (boxes().length ? boxes().map((box) => box.checked) : points.map(() => false)),
    fill(answer) {
      showPoints()
      boxes().forEach((box, i) => { box.checked = answer[i] })
    },
    reveal() {
      const said = boxes().filter((box) => box.checked).length
      for (const box of boxes()) box.parentElement.classList.add(box.checked ? 'right' : 'wrong')
      const ask = el.querySelector('.ask')
      if (ask) ask.textContent = `${said} von ${points.length} Punkten gesagt. Nötig waren ${Math.ceil(points.length * 2 / 3)}.`
    },
    destroy: () => clearInterval(timer),
  }
}
