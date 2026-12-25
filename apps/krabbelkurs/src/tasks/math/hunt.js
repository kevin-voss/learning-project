import { esc, isTexts, shuffled } from '../shared.js'

export const type = 'hunt'
export const title = 'Keksjagd'
export const hint = 'Tippe alle passenden Kekse an. Ab dem ersten Keks brennt die Lunte.'

export function validate(task) {
  if (!isTexts(task.items, 8, 12)) return ['items must be 8 to 12 texts']
  if (!isTexts(task.targets, 1)) return ['targets is missing']
  const problems = []
  if (new Set(task.items).size < task.items.length) problems.push('an item is there twice')
  if (new Set(task.targets).size < task.targets.length) problems.push('a target is there twice')
  problems.push(...task.targets.filter((text) => !task.items.includes(text)).map((text) => `${text} is not in items`))
  problems.push(...task.items.filter((text) => text.length > 20).map((text) => `${text} is longer than 20 characters`))
  if (task.items.length - task.targets.length < 2) problems.push('at least 2 items must be wrong')
  if (task.seconds !== undefined && !(task.seconds >= 10 && task.seconds <= 120)) problems.push('seconds must be 10 to 120')
  return problems
}

export const solution = (task) => [...task.targets]
export const mistake = (task) => [...task.targets.slice(1), task.items.find((text) => !task.targets.includes(text))]
export const grade = (task, answer) => answer.length === task.targets.length && task.targets.every((text) => answer.includes(text))

export function mount(task, el, { ready, play, calm, random }) {
  const items = shuffled(task.items, random)
  const longest = Math.max(...items.map((text) => text.length))
  const seconds = task.seconds ?? 25
  let got = new Set()
  let timer
  el.innerHTML = `<div class="field0 ${longest > 5 ? 'wide' : ''} ${calm ? 'still' : ''}">${items.map((text, i) => `<button class="cookie0 ${text.length > 9 ? 'long' : text.length > 3 ? 'mid' : ''}" data-i="${i}" aria-pressed="false" style="--d:-${(i * 0.7).toFixed(1)}s">${esc(text)}</button>`).join('')}</div><div class="fuse" style="--burn:${seconds}s"><i></i></div><p class="legend" aria-live="polite">${seconds} Sekunden</p>`
  const cookies = [...el.querySelectorAll('.cookie0')]
  const fuse = el.querySelector('.fuse')
  const note = el.querySelector('.legend')
  const draw = () => {
    cookies.forEach((cookie, i) => { const on = got.has(items[i]); cookie.classList.toggle('got', on); cookie.setAttribute('aria-pressed', on) })
    ready(got.size > 0)
  }
  const light = () => {
    fuse.classList.add('run')
    note.textContent = 'Die Lunte brennt!'
    timer = setTimeout(() => { note.textContent = 'Zeit um, aber kein Stress: Such in Ruhe zu Ende.' }, seconds * 1000)
  }
  el.onclick = (event) => {
    const cookie = event.target.closest('.cookie0')
    if (!cookie) return
    if (!timer) light()
    const text = items[cookie.dataset.i]
    if (!got.delete(text)) got.add(text)
    play('tap')
    draw()
  }
  return {
    answer: () => [...got],
    fill(answer) { got = new Set(answer); draw() },
    reveal() {
      clearTimeout(timer)
      fuse.classList.add('out')
      el.querySelector('.field0').classList.add('still')
      cookies.forEach((cookie, i) => {
        const needed = task.targets.includes(items[i])
        if (!needed && !got.has(items[i])) return
        const kind = !needed ? 'wrong' : got.has(items[i]) ? 'right' : 'miss'
        cookie.classList.add(kind)
        cookie.insertAdjacentHTML('beforeend', `<small>${{ wrong: '✗', right: '✓', miss: 'fehlt' }[kind]}</small>`)
      })
      note.textContent = `${task.targets.filter((text) => got.has(text)).length} von ${task.targets.length} gefunden`
    },
    destroy() { clearTimeout(timer) },
  }
}
