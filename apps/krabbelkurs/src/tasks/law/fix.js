import { esc, isText, isTexts, onPress, same, shuffled } from '../shared.js'

export const type = 'fix'
export const title = 'Rotstift'
export const hint = 'Such die eine falsche Stelle, tippe sie an und wähl dann den Ersatz.'

const choices = (task) => task.parts.flatMap((part, at) => (Array.isArray(part) ? [at] : []))

export function validate(task) {
  if (!Array.isArray(task.parts)) return ['parts is missing']
  const problems = []
  task.parts.forEach((part, at) => {
    if (Array.isArray(part) ? !isTexts(part, 2, 4) : !isText(part)) problems.push(`part ${at} must be a text or 2 to 4 texts`)
    else if (Array.isArray(part) && new Set(part).size < part.length) problems.push(`part ${at} has the same text twice`)
  })
  if (choices(task).length < 3) problems.push('at least 3 parts need options, or there is nothing to search')
  const [at, option] = Array.isArray(task.answer) ? task.answer : []
  if (!Array.isArray(task.parts[at])) problems.push('answer must point to a part with options')
  else if (!Number.isInteger(option) || option < 1 || option >= task.parts[at].length) problems.push('the option in answer must be 1 or higher and exist')
  return problems
}

export const solution = (task) => [...task.answer]
export const mistake = (task) => [choices(task).find((at) => at !== task.answer[0]), 1]
export const grade = (task, answer) => same(answer, task.answer)

// No space before closing signs and after opening ones.
const join = (parts, plain) => parts.reduce((html, part, at) => {
  const tight = at === 0 || /^[\s.,;:!?)\]“»]/.test(plain[at]) || /[\s(\[„«]$/.test(plain[at - 1])
  return html + (tight ? '' : ' ') + part
}, '')

export function mount(task, el, { ready, play, random }) {
  let at = -1
  let option = 0
  const order = task.parts.map((part) => (Array.isArray(part) ? shuffled(part.slice(1).map((_, i) => i + 1), random) : []))
  el.innerHTML = `<div class="${task.lines ? 'fixcode' : 'fixtext'}"></div><div class="fixes" aria-live="polite"></div>`
  const [text, tray] = el.children
  const spot = (html, i, kind = '') => `<span class="part ${kind} ${task.lines || task.parts[i][0].length > 4 ? '' : 'short'}" data-i="${i}" role="button" tabindex="0" aria-pressed="${i === at}">${html}</span>`
  const show = (inside) => {
    const plain = task.parts.map((part, i) => (Array.isArray(part) ? part[i === at ? option : 0] : part))
    const html = task.parts.map((part, i) => (Array.isArray(part) ? inside(part, i, esc(plain[i])) : task.lines ? `<span class="part fixed">${esc(part)}</span>` : esc(part)))
    text.innerHTML = task.lines ? html.join('') : join(html, plain)
  }
  const draw = (focus) => {
    show((part, i, html) => spot(html, i, i === at ? 'sel' : ''))
    tray.innerHTML = at < 0
      ? `<p>${task.lines ? 'Tippe auf die verdächtige Zeile.' : 'Tippe auf die falsche Stelle.'}</p>`
      : `<p>Ersetzen durch:</p><div class="pool">${order[at].map((i) => `<button class="opt ${task.lines ? 'code' : ''} ${option === i ? 'sel' : ''}" data-c="${i}" aria-pressed="${option === i}">${esc(task.parts[at][i].trim())}</button>`).join('')}</div>`
    if (focus) el.querySelector(focus)?.focus({ preventScroll: true })
    ready(at >= 0 && option > 0)
  }
  const press = (event) => {
    if (el.classList.contains('locked')) return
    const target = event.target.closest('[data-c], [data-i]')
    if (!target) return
    play('tap')
    if (target.dataset.c) { option = Number(target.dataset.c); return draw(`[data-c="${option}"]`) }
    const next = Number(target.dataset.i)
    at = next === at ? -1 : next
    option = 0
    draw(`[data-i="${next}"]`)
  }
  el.onclick = press
  el.onkeydown = onPress(press)
  draw()
  return {
    answer: () => [at, option],
    fill(answer) { [at, option] = answer; draw() },
    reveal(ok) {
      const [goal, right] = task.answer
      show((part, i, html) => {
        if (i === goal) return spot(`<s>${esc(part[0].trimEnd())}</s>${task.lines ? '\n' : ' '}${esc(part[right])} ✓`, i, 'right')
        return i === at ? spot(`${esc(part[0])} ✗`, i, 'wrong') : spot(html, i)
      })
      const mine = at === goal ? `Dein Ersatz „${task.parts[at][option].trim()}“ passt nicht.` : `„${task.parts[at][0].trim()}“ war in Ordnung.`
      tray.innerHTML = `<p>${ok ? '✓ Fehler gefunden und ersetzt.' : `✗ ${esc(mine)}`}</p>`
    },
  }
}
