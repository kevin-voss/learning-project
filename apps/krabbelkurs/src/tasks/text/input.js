import { esc, isText, isTexts, same } from '../shared.js'

export const type = 'input'
export const title = 'Eintippen'
export const hint = 'Tipp deine Antwort ein. Groß oder klein ist egal.'

const isDigits = (text) => /^\d+$/.test(text)

function tidy(line) {
  // Phones like to type curly quotes and long minus signs.
  const text = line.replace(/[“”„]/g, '"').replace(/[‘’‚]/g, "'").trim().replace(/\s+/g, ' ').toLowerCase()
  const bare = text.length > 1 && text.endsWith('.') ? text.slice(0, -1).trimEnd() : text
  return /^[+−–-]?\d+([.,]\d+)?$/.test(bare) ? bare.replace(',', '.').replace(/^[−–]/, '-') : bare
}
export function tidyLines(text) {
  const lines = String(text ?? '').split(/\r?\n/).map(tidy)
  while (lines.length && !lines.at(-1)) lines.pop()
  return lines
}

export function validate({ answer, accept, lines = 1 }) {
  if (!isText(answer)) return ['answer must be a text']
  const bad = []
  if (accept !== undefined && !isTexts(accept)) bad.push('accept needs texts')
  if (!Number.isInteger(lines) || lines < 1 || lines > 12) bad.push('lines must be a number from 1 to 12')
  else if (tidyLines(answer).length > lines) bad.push('answer has more lines than the field')
  return bad
}
export const solution = (task) => task.answer
export function mistake(task) {
  let text = isDigits(task.answer) ? '7' : 'falsch'
  while (grade(task, text)) text += text.at(-1)
  return text
}
export function grade(task, answer) {
  const given = tidyLines(answer)
  return [task.answer, ...(task.accept ?? [])].some((text) => same(tidyLines(text), given))
}

// Enter in the one-line field sends a bubbling "check" event, so a round can treat it like "Prüfen".
export function mount(task, el, { ready }) {
  const { answer, mono, lines = 1 } = task
  const multi = lines > 1
  const settings = 'autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Deine Antwort"'
  const digits = isDigits(answer)
  el.innerHTML = `<div class="reply">${multi
    ? `<textarea class="console" rows="${lines}" wrap="off" ${settings} placeholder="Ausgabe …"></textarea>`
    : `<input type="text" class="num${digits ? '' : ' wide'}${digits || mono ? ' code' : ''}" ${digits ? 'inputmode="numeric"' : ''} enterkeyhint="done" ${settings} placeholder="?">`}</div>`
  const box = el.firstChild
  const field = box.firstChild
  field.oninput = () => ready(field.value.trim() !== '')
  field.onkeydown = (event) => {
    if (event.key !== 'Enter' || event.isComposing || multi || !field.value.trim()) return
    event.preventDefault()
    field.dispatchEvent(new CustomEvent('check', { bubbles: true }))
  }
  return {
    answer: () => field.value,
    fill(text) { field.value = text; field.oninput() },
    reveal(ok) {
      field.disabled = true
      box.classList.add(ok ? 'right' : 'wrong')
      if (!ok) box.insertAdjacentHTML('afterend', `<div class="model"><b>Richtig ist:</b>${multi ? `<pre>${esc(answer)}</pre>` : `<span class="${digits || mono ? 'code' : ''}">${esc(answer)}</span>`}</div>`)
    },
  }
}
