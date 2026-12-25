import { earnedPoints, isAnswered } from '../exam.js'

export function el(tag, className, text) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text != null) node.textContent = text
  return node
}

export function button(label, className, action) {
  const node = el('button', className, label)
  node.type = 'button'
  node.addEventListener('click', action)
  return node
}

function toggle(label, checked, action) {
  const wrap = el('label', 'exam-option')
  const input = document.createElement('input')
  input.type = 'checkbox'
  input.checked = checked
  input.addEventListener('change', () => action(input.checked))
  wrap.append(input, el('span', null, label))
  return wrap
}

export function questionCard(question, slot, reveal, update, refresh) {
  const card = el('section', 'exam-card')
  const title = `Aufgabe ${question.number || question.id} · ${question.points} Punkte`
  card.append(el('h4', 'exam-prompt', title), el('p', 'exam-prompt', question.prompt))
  if (question.code) card.append(el('pre', 'exam-code', question.code))
  if (question.type === 'single' || question.type === 'multi') {
    const field = el('fieldset', 'exam-options')
    field.append(el('legend', null, question.type === 'multi' ? 'Wähle jede richtige Antwort.' : 'Wähle eine Antwort.'))
    for (const option of question.options) {
      const picks = Array.isArray(slot.answers[question.id]) ? slot.answers[question.id] : []
      const picked = picks.includes(option.id)
      const label = el('label', 'exam-option')
      if (reveal && option.correct && picked) label.classList.add('is-right')
      else if (reveal && option.correct) label.classList.add('is-missed')
      else if (reveal && picked) label.classList.add('is-wrong')
      const input = document.createElement('input')
      input.type = question.type === 'multi' ? 'checkbox' : 'radio'
      input.name = question.id
      input.value = option.id
      input.checked = picked
      input.disabled = reveal
      input.addEventListener('change', () => update(() => {
        slot.answers[question.id] = [...field.querySelectorAll('input:checked')].map((node) => node.value)
      }))
      const body = el('span', 'exam-option-body', option.text)
      if (reveal) body.append(el('span', 'exam-why', option.why))
      label.append(input, body)
      field.append(label)
    }
    card.append(field)
  } else {
    const label = el('label', null, question.type === 'code' ? 'Dein Code' : 'Deine Antwort')
    const area = document.createElement('textarea')
    area.className = 'exam-answer'
    area.value = typeof slot.answers[question.id] === 'string' ? slot.answers[question.id] : ''
    area.disabled = reveal
    area.addEventListener('input', () => update(() => { slot.answers[question.id] = area.value }))
    label.append(area)
    card.append(label)
    if (!reveal) {
      card.append(toggle('Ich habe diese Aufgabe auf Papier bearbeitet.', Boolean(slot.paper?.[question.id]), (checked) => update(() => {
        slot.paper ||= {}
        slot.paper[question.id] = checked
      })))
    }
  }
  if (reveal) {
    const box = el('div', 'exam-explain')
    if (question.type === 'text' || question.type === 'code') {
      box.append(el('h4', null, 'Musterantwort'), el('pre', 'exam-code', question.sample))
      if (!isAnswered(question, slot) && !slot.paper?.[question.id]) {
        box.append(toggle('Ich habe diese Aufgabe auf Papier bearbeitet.', false, (checked) => {
          update(() => { slot.paper ||= {}; slot.paper[question.id] = checked; delete slot.self[question.id] })
          refresh()
        }))
      }
      if (isAnswered(question, slot) || slot.paper?.[question.id]) {
        box.append(el('p', null, 'Vergleiche deine Antwort mit der Musterantwort und bewerte sie selbst.'))
        if (question.rubric?.length) {
          question.rubric.forEach((part, index) => {
            const values = Array.isArray(slot.self[question.id]) ? slot.self[question.id] : []
            box.append(toggle(`${part.text} (${part.points} Punkte)`, values[index] === true, (checked) => {
              update(() => {
                const current = Array.isArray(slot.self[question.id]) ? slot.self[question.id] : []
                const next = question.rubric.map((_, i) => current[i] === true)
                next[index] = checked
                slot.self[question.id] = next
                slot.selfDone ||= {}
                slot.selfDone[question.id] = false
              })
            }))
          })
          const finish = el('button', null, 'Bewertung abschließen')
          finish.type = 'button'
          finish.addEventListener('click', () => {
            update(() => { slot.selfDone ||= {}; slot.selfDone[question.id] = true })
            refresh()
          })
          box.append(finish)
        } else {
          const field = el('fieldset', 'exam-options')
          field.append(el('legend', null, 'Selbsteinschätzung'))
          for (const [label, value] of [['Antwort passt', true], ['Noch üben', false]]) {
            const choice = el('label', 'exam-option')
            const input = document.createElement('input')
            input.type = 'radio'
            input.name = `self-${question.id}`
            input.checked = slot.self[question.id] === value
            input.addEventListener('change', () => { update(() => { slot.self[question.id] = value }); refresh() })
            choice.append(input, el('span', null, label))
            field.append(choice)
          }
          box.append(field)
        }
      }
    }
    box.append(el('p', null, `Punkte für diese Aufgabe · ${earnedPoints(question, slot)} / ${question.points}`))
    box.append(el('h4', null, 'Mehr dazu'), el('p', null, question.explain))
    card.append(box)
  }
  return card
}
