// Exam player UI. Validation and grading stay in exam.js.

import { emptySlot, examProblem, formatTime, gradeChoice, loadAll, saveAll, slotOf } from './exam.js'

function el(tag, className, text) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text != null) node.textContent = text
  return node
}

function button(label, className, onClick) {
  const node = el('button', className, label)
  node.type = 'button'
  node.addEventListener('click', onClick)
  return node
}

export function boot() {
  if (typeof document === 'undefined') return
  const player = document.getElementById('exam-player')
  if (!player?.dataset.src) return

  const item = {
    anchor: player.dataset.anchor || 'exam',
    subject: player.dataset.subject || '',
    src: player.dataset.src,
  }

  let exam = null
  let tick = 0

  open()

  async function open() {
    player.replaceChildren(el('p', null, 'Übungsklausur wird geladen…'))
    try {
      const response = await fetch(item.src)
      if (!response.ok) throw new Error(String(response.status))
      exam = await response.json()
    } catch {
      player.replaceChildren(el('p', null, 'Diese Übungsklausur konnte nicht geladen werden.'))
      return
    }
    const problem = examProblem(exam)
    if (problem) {
      player.replaceChildren(el('p', null, 'Diese Übungsklausur muss noch korrigiert werden.'), el('p', null, problem))
      return
    }
    render()
  }

  function stored() {
    const all = loadAll()
    return { all, slot: slotOf(all, item.anchor) }
  }

  function save(slot) {
    const all = loadAll()
    all[item.anchor] = slot
    saveAll(all)
  }

  function remaining(slot) {
    if (slot.mode !== 'exam' || slot.paused || slot.submitted) return slot.leftMs
    return Math.max(0, slot.leftMs - (Date.now() - (slot.runningSince || Date.now())))
  }

  function stopTick() {
    if (tick) clearInterval(tick)
    tick = 0
  }

  function startTick() {
    stopTick()
    tick = setInterval(() => {
      const { slot } = stored()
      if (slot.mode !== 'exam' || slot.paused || slot.submitted || slot.home) return stopTick()
      if (remaining(slot) <= 0) {
        slot.leftMs = 0
        slot.paused = true
        slot.submitted = true
        save(slot)
        stopTick()
        render()
        return
      }
      const clock = player.querySelector?.('.exam-timer')
      if (clock) {
        clock.textContent = formatTime(remaining(slot))
        clock.classList.toggle('is-low', remaining(slot) < 5 * 60 * 1000)
      }
    }, 250)
  }

  function render() {
    const { slot } = stored()
    if (!slot.started || slot.home) return renderLobby(slot)
    if (slot.submitted) return renderReview(slot)
    if (slot.mode === 'practice') return renderPractice(slot)
    return renderExam(slot)
  }

  function renderLobby(slot) {
    stopTick()
    player.replaceChildren()
    player.append(el('p', 'exam-kicker', item.subject || exam.subject || 'Übungsklausur'))
    player.append(el('h3', null, exam.title))
    const bits = [
      exam.examDate ? `Klausurtermin: ${exam.examDate}` : 'Klausurtermin: noch nicht im Kalender',
      `${exam.durationMinutes} Minuten`,
      exam.maxPoints ? `${exam.maxPoints} ${exam.maxPoints === 1 ? 'Punkt' : 'Punkte'}` : '',
      `${exam.questions.length} Aufgaben`,
    ].filter(Boolean)
    player.append(el('p', 'exam-meta', bits.join(' · ')))
    if (exam.aids) player.append(el('p', 'exam-hint', `Hilfsmittel: ${exam.aids}`))
    if (slot.started) {
      const resume = el('div', 'exam-resume')
      resume.append(el('p', null, slot.submitted
        ? 'Die Review dieses Versuchs ist gespeichert.'
        : `Gespeicherter Stand: ${slot.mode === 'practice' ? 'Übungsmodus' : 'Klausurmodus'}, Aufgabe ${slot.cursor + 1}.`))
      resume.append(button(slot.submitted ? 'Review öffnen' : 'Weitermachen', null, () => {
        slot.home = false
        if (slot.mode === 'exam' && !slot.submitted) slot.paused = true
        save(slot)
        render()
      }))
      resume.append(button('Neu starten', 'exam-quiet', () => resetAttempt()))
      player.append(resume)
      return
    }
    const modes = el('div', 'exam-modes')
    modes.append(modeCard('Klausurmodus', 'Ganze Klausur. Play startet den Timer. Pause hält ihn an. Am Ende kommt die Review.', 'Klausur starten', () => start('exam')))
    modes.append(modeCard('Übungsmodus', 'Eine Aufgabe nach der anderen. Du prüfst sofort und gehst in deinem Tempo weiter.', 'Üben starten', () => start('practice')))
    player.append(modes)
  }

  function modeCard(title, text, label, onClick) {
    const card = el('div', 'exam-mode')
    card.append(el('h4', null, title), el('p', null, text), button(label, null, onClick))
    return card
  }

  function start(mode) {
    const slot = emptySlot()
    slot.mode = mode
    slot.started = true
    slot.paused = true
    slot.leftMs = exam.durationMinutes * 60 * 1000
    save(slot)
    render()
    player.scrollIntoView({ block: 'start' })
  }

  function resetAttempt() {
    if (!confirm('Diesen Versuch löschen und neu beginnen?')) return
    const all = loadAll()
    delete all[item.anchor]
    saveAll(all)
    render()
  }

  function goHome(slot) {
    if (slot.mode === 'exam' && !slot.submitted) {
      slot.leftMs = remaining(slot)
      slot.paused = true
    }
    slot.home = true
    save(slot)
    render()
  }

  function renderExam(slot) {
    player.replaceChildren()
    player.append(el('p', 'exam-kicker', 'Klausurmodus'))
    player.append(el('h3', null, exam.title))
    player.append(toolbar(slot, true))
    player.append(questionMap(slot, false))
    player.append(questionCard(slot, exam.questions[slot.cursor], false))
    player.append(nav(slot, false))
    if (!slot.paused) startTick()
    else stopTick()
  }

  function renderPractice(slot) {
    stopTick()
    player.replaceChildren()
    player.append(el('p', 'exam-kicker', 'Übungsmodus'))
    player.append(el('h3', null, exam.title))
    player.append(toolbar(slot, false))
    player.append(el('p', 'exam-progress', `Aufgabe ${slot.cursor + 1} von ${exam.questions.length}`))
    player.append(questionMap(slot, true))
    const question = exam.questions[slot.cursor]
    player.append(questionCard(slot, question, Boolean(slot.checked[question.id])))
    player.append(nav(slot, true))
  }

  function toolbar(slot, examMode) {
    const bar = el('div', 'exam-bar')
    if (examMode) {
      const left = remaining(slot)
      const clock = el('span', `exam-timer${slot.paused ? ' is-paused' : ''}${left < 5 * 60 * 1000 ? ' is-low' : ''}`, formatTime(left))
      clock.setAttribute('aria-live', 'polite')
      bar.append(clock)
      if (slot.paused) bar.append(el('span', 'exam-paused', 'Pausiert'))
      bar.append(button(slot.paused ? 'Play' : 'Pause', null, () => togglePause(slot)))
      bar.append(button('Abgeben', 'exam-quiet', () => submit(slot)))
    }
    bar.append(button('Zur Übersicht', 'exam-quiet', () => goHome(slot)))
    return bar
  }

  function togglePause(slot) {
    if (slot.paused) {
      slot.paused = false
      slot.runningSince = Date.now()
    } else {
      slot.leftMs = remaining(slot)
      slot.paused = true
    }
    save(slot)
    render()
  }

  function submit(slot) {
    if (!confirm('Klausur jetzt abgeben und Review öffnen?')) return
    slot.leftMs = remaining(slot)
    slot.paused = true
    slot.submitted = true
    save(slot)
    render()
  }

  function questionMap(slot, practice) {
    const map = el('div', 'exam-map')
    exam.questions.forEach((question, index) => {
      const mark = button(String(index + 1), null, () => {
        slot.cursor = index
        save(slot)
        render()
      })
      if (index === slot.cursor) mark.classList.add('is-current')
      if (answered(slot, question) || (practice && slot.checked[question.id])) mark.classList.add('is-done')
      if (slot.flags[question.id]) mark.classList.add('is-flag')
      mark.setAttribute('aria-label', `Aufgabe ${index + 1}`)
      map.append(mark)
    })
    return map
  }

  function markCurrent(slot, question) {
    const mark = player.querySelector('.exam-map button.is-current')
    if (!mark) return
    mark.classList.toggle('is-done', Boolean(answered(slot, question) || slot.checked[question.id]))
  }

  function answered(slot, question) {
    const value = slot.answers[question.id]
    if (question.type === 'text' || question.type === 'code') return typeof value === 'string' && value.trim()
    return Array.isArray(value) && value.length
  }

  function questionCard(slot, question, reveal) {
    const card = el('section', 'exam-card')
    card.append(el('p', 'exam-prompt', `${question.number ? `Aufgabe ${question.number}` : question.id} · ${question.points} ${question.points === 1 ? 'Punkt' : 'Punkte'}\n${question.prompt}`))
    if (question.code) card.append(el('pre', 'exam-code', question.code))
    if (question.type === 'single' || question.type === 'multi') card.append(choiceFields(slot, question, reveal))
    else card.append(textField(slot, question, reveal))
    if (reveal) card.append(explainBox(slot, question))
    return card
  }

  function choiceFields(slot, question, reveal) {
    const field = el('fieldset', 'exam-options')
    const picks = Array.isArray(slot.answers[question.id]) ? slot.answers[question.id] : []
    field.append(el('p', 'exam-hint', question.type === 'multi' ? 'Wähle jede richtige Antwort.' : 'Wähle eine Antwort.'))
    for (const option of question.options) {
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
      input.addEventListener('change', () => {
        slot.answers[question.id] = [...field.querySelectorAll('input:checked')].map((node) => node.value)
        save(slot)
        markCurrent(slot, question)
      })
      const body = el('span', 'exam-option-body')
      body.append(el('span', null, option.text))
      if (reveal) body.append(el('span', 'exam-why', option.why))
      label.append(input, body)
      field.append(label)
    }
    return field
  }

  function textField(slot, question, reveal) {
    const wrap = el('div')
    const area = document.createElement('textarea')
    area.className = 'exam-answer'
    area.value = typeof slot.answers[question.id] === 'string' ? slot.answers[question.id] : ''
    area.disabled = reveal
    area.placeholder = question.type === 'code' ? 'Schreibe deinen Code hier.' : 'Schreibe deine Antwort hier.'
    area.addEventListener('input', () => {
      slot.answers[question.id] = area.value
      save(slot)
      markCurrent(slot, question)
    })
    wrap.append(area)
    return wrap
  }

  function explainBox(slot, question) {
    const box = el('div', 'exam-explain')
    if (question.type === 'single' || question.type === 'multi') {
      const right = gradeChoice(question, slot.answers[question.id])
      box.append(el('p', `exam-banner ${right ? 'is-right' : 'is-wrong'}`, right ? 'Richtig.' : 'Noch nicht.'))
    } else {
      box.append(el('h4', null, 'Musterantwort'))
      box.append(el('pre', 'exam-code', question.sample))
      const row = el('div', 'exam-actions')
      row.append(button('Meine Antwort passt', slot.self[question.id] === true ? null : 'exam-quiet', () => {
        slot.self[question.id] = true
        save(slot)
        render()
      }))
      row.append(button('Noch üben', slot.self[question.id] === false ? null : 'exam-quiet', () => {
        slot.self[question.id] = false
        save(slot)
        render()
      }))
      box.append(row)
    }
    box.append(el('h4', null, 'Mehr dazu'), el('p', null, question.explain))
    return box
  }

  function nav(slot, practice) {
    const actions = el('div', 'exam-actions')
    const question = exam.questions[slot.cursor]
    actions.append(button(slot.flags[question.id] ? 'Markierung lösen' : 'Markieren', 'exam-quiet', () => {
      slot.flags[question.id] = !slot.flags[question.id]
      save(slot)
      render()
    }))
    if (practice && !slot.checked[question.id]) {
      actions.append(button('Prüfen', null, () => {
        slot.checked[question.id] = true
        save(slot)
        render()
      }))
    }
    if (slot.cursor > 0) actions.append(button('Zurück', 'exam-quiet', () => go(slot, -1)))
    if (slot.cursor < exam.questions.length - 1) actions.append(button('Weiter', null, () => go(slot, 1)))
    if (practice && slot.cursor === exam.questions.length - 1) {
      actions.append(button('Zur Review', null, () => {
        slot.submitted = true
        save(slot)
        render()
      }))
    }
    return actions
  }

  function go(slot, delta) {
    const next = slot.cursor + delta
    if (next < 0 || next >= exam.questions.length) return
    slot.cursor = next
    save(slot)
    render()
  }

  function score(slot) {
    let earned = 0
    let possible = 0
    for (const question of exam.questions) {
      possible += question.points
      if (question.type === 'single' || question.type === 'multi') {
        if (gradeChoice(question, slot.answers[question.id])) earned += question.points
      } else if (slot.self[question.id] === true) earned += question.points
    }
    return { earned, possible }
  }

  function renderReview(slot) {
    stopTick()
    const { earned, possible } = score(slot)
    player.replaceChildren()
    player.append(el('p', 'exam-kicker', 'Review'))
    player.append(el('h3', null, exam.title))
    player.append(el('p', 'exam-banner', `${earned} von ${possible} Punkten.`))
    if (exam.passPoints) {
      player.append(el('p', earned >= exam.passPoints ? 'exam-banner is-right' : 'exam-banner is-wrong',
        earned >= exam.passPoints ? 'Bestanden nach der Punktgrenze dieser Klausur.' : 'Noch unter der Punktgrenze dieser Klausur.'))
    }
    const openText = exam.questions.filter((question) => (question.type === 'text' || question.type === 'code') && slot.self[question.id] !== true && slot.self[question.id] !== false)
    if (openText.length) {
      player.append(el('p', 'exam-hint', `${openText.length} Schreibaufgaben warten noch auf deine Selbsteinschätzung.`))
    }
    const list = el('ul', 'exam-summary')
    exam.questions.forEach((question, index) => {
      const row = el('li')
      row.append(button(`Aufgabe ${question.number || index + 1}`, null, () => {
        slot.cursor = index
        save(slot)
        render()
      }))
      const ok = question.type === 'text' || question.type === 'code'
        ? slot.self[question.id] === true
        : gradeChoice(question, slot.answers[question.id])
      row.append(el('span', ok ? 'status done' : 'status', ok ? 'Richtig' : 'Noch nicht'))
      list.append(row)
    })
    player.append(list)
    const question = exam.questions[slot.cursor] || exam.questions[0]
    player.append(questionCard(slot, question, true))
    const actions = el('div', 'exam-actions')
    actions.append(button('Zur Übersicht', 'exam-quiet', () => goHome(slot)))
    actions.append(button('Nochmal von vorn', 'exam-quiet', () => resetAttempt()))
    player.append(actions)
  }
}

boot()
