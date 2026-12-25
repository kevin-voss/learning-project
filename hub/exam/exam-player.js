// Practice exam player. Drafts and completion history stay in this browser.
import {
  emptySlot, examProblem, formatTime, loadAll, saveAll, slotOf, saveCompletion,
  remainingTime, reconcileTimer, isAnswered, needsAssessment, scoreExam, earnedPoints,
} from './exam.js'
import { el, button, questionCard } from './ui/controls.js'

function attemptId() {
  return globalThis.crypto?.randomUUID?.() || `attempt-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function newAttempt(mode, minutes, questionIds) {
  return {
    ...emptySlot(), id: attemptId(), mode, started: true, startedAt: new Date().toISOString(),
    leftMs: minutes * 60 * 1000, ...(questionIds ? { questionIds } : {}),
  }
}

export function boot() {
  if (typeof document === 'undefined') return
  const player = document.getElementById('exam-player')
  if (!player?.dataset.src) return
  // The clock changes every second. Avoid announcing the entire player on each tick.
  player.setAttribute('aria-live', 'off')
  const anchor = player.dataset.anchor || 'exam'
  let exam
  let root
  let slot
  let tick = 0

  function stopTick() {
    if (tick) clearInterval(tick)
    tick = 0
  }

  function questions() {
    return slot.mode === 'retry' ? exam.questions.filter((q) => slot.questionIds?.includes(q.id)) : exam.questions
  }

  function selectSlot() {
    slot = root.activeRetry && root.retry ? root.retry : root
  }

  function persist() {
    const all = loadAll()
    all[anchor] = root
    saveAll(all)
    if (slot.submitted) {
      slot.completedAt ||= new Date().toISOString()
      const result = scoreExam(questions(), slot)
      saveCompletion(anchor, {
        id: slot.id, examId: exam.id, mode: slot.mode,
        startedAt: slot.startedAt, completedAt: slot.completedAt, ...result,
      })
    }
  }

  function finish() {
    slot.paused = true
    slot.submitted = true
    persist()
    render()
  }

  // Check before every edit as well as on the clock, so a suspended tab cannot edit after expiry.
  function expired() {
    if (!reconcileTimer(slot)) return false
    persist()
    render()
    return true
  }

  function update(action) {
    if (expired()) return
    action()
    persist()
  }

  async function open() {
    player.replaceChildren(el('p', null, 'Übungsklausur wird geladen…'))
    try {
      const response = await fetch(player.dataset.src)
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
    const all = loadAll()
    root = slotOf(all, anchor)
    selectSlot()
    if (slot.started) {
      // Existing drafts predate attempt IDs and timestamps.
      slot.id ||= attemptId()
      slot.startedAt ||= new Date().toISOString()
      if (slot.mode === 'exam' && slot.home && !slot.paused && !slot.submitted) {
        slot.leftMs = remainingTime(slot)
        slot.paused = true
      }
      reconcileTimer(slot)
      persist()
    }
    render(false)
  }

  function render(focus = true) {
    stopTick()
    selectSlot()
    if (reconcileTimer(slot)) persist()
    player.replaceChildren()
    if (!slot.started || slot.home) lobby()
    else if (slot.submitted) review()
    else if (slot.mode === 'exam') timed()
    else practice()
    if (focus) {
      const title = player.querySelector('h3')
      if (title) {
        title.tabIndex = -1
        title.focus({ preventScroll: true })
      }
    }
  }

  function heading(kicker) {
    player.append(el('p', 'exam-kicker', kicker), el('h3', null, exam.title))
  }

  function start(mode) {
    root = newAttempt(mode, exam.durationMinutes)
    selectSlot()
    persist()
    render()
    player.scrollIntoView({ block: 'start' })
  }

  function reset() {
    if (slot.mode === 'retry') {
      if (!confirm('Wiederholungsentwurf verwerfen? Die ursprüngliche Review bleibt erhalten.')) return
      delete root.retry
      root.activeRetry = false
    } else {
      if (!confirm('Neuen Versuch vorbereiten? Der aktuelle Entwurf und seine Wiederholung werden ersetzt. Abgeschlossene Ergebnisse bleiben gespeichert.')) return
      root = emptySlot()
    }
    selectSlot()
    persist()
    render()
  }

  function lobby() {
    heading(player.dataset.subject || exam.subject || 'Übungsklausur')
    const bits = [
      exam.examDate ? `Klausurtermin · ${exam.examDate}` : 'Klausurtermin noch nicht eingetragen',
      `${exam.durationMinutes} Minuten`, exam.maxPoints ? `${exam.maxPoints} Punkte` : '',
      `${exam.questions.length} Aufgaben`,
    ].filter(Boolean)
    player.append(el('p', 'exam-meta', bits.join(' · ')))
    if (exam.aids) player.append(el('p', 'exam-hint', `Hilfsmittel · ${exam.aids}`))
    if (slot.started) {
      const actions = el('div', 'exam-actions')
      actions.append(button(slot.submitted ? 'Review öffnen' : 'Weitermachen', null, () => {
        slot.home = false
        persist()
        render()
      }), button(slot.mode === 'retry' ? 'Wiederholung verwerfen' : 'Neuen Versuch vorbereiten', 'exam-quiet', reset))
      if (slot.mode === 'retry') actions.append(button('Zur ursprünglichen Review', 'exam-quiet', () => {
        root.activeRetry = false
        selectSlot()
        persist()
        render()
      }))
      player.append(actions)
      return
    }
    const modes = el('div', 'exam-modes')
    for (const [mode, title, description, label] of [
      ['exam', 'Klausurmodus', 'Bearbeite die ganze Klausur mit Zeitlimit. Play startet die Uhr.', 'Klausur starten'],
      ['practice', 'Übungsmodus', 'Prüfe jede Aufgabe einzeln in deinem Tempo.', 'Üben starten'],
    ]) {
      const card = el('div', 'exam-mode')
      card.append(el('h4', null, title), el('p', null, description), button(label, null, () => start(mode)))
      modes.append(card)
    }
    player.append(modes)
  }

  function goHome() {
    if (expired()) return
    if (slot.mode === 'exam' && !slot.submitted) {
      slot.leftMs = remainingTime(slot)
      slot.paused = true
    }
    slot.home = true
    persist()
    render()
  }

  function map() {
    const map = el('div', 'exam-map')
    map.setAttribute('aria-label', 'Aufgabenauswahl')
    questions().forEach((q, index) => {
      const mark = button(String(q.number || index + 1), null, () => update(() => {
        slot.cursor = index
        render()
      }))
      if (index === slot.cursor) {
        mark.classList.add('is-current')
        mark.setAttribute('aria-current', 'step')
      }
      if (isAnswered(q, slot) || slot.paper?.[q.id] || (slot.mode !== 'exam' && slot.checked[q.id])) mark.classList.add('is-done')
      if (slot.flags[q.id]) mark.classList.add('is-flag')
      mark.setAttribute('aria-label', `Aufgabe ${q.number || index + 1}`)
      map.append(mark)
    })
    return map
  }

  function timed() {
    heading('Klausurmodus')
    const bar = el('div', 'exam-bar')
    const clock = el('span', 'exam-timer', formatTime(remainingTime(slot)))
    clock.setAttribute('role', 'timer')
    clock.setAttribute('aria-label', 'Verbleibende Zeit')
    bar.append(clock, button(slot.paused ? 'Play' : 'Pause', null, () => {
      if (expired()) return
      if (slot.paused) {
        slot.paused = false
        slot.runningSince = Date.now()
      } else {
        slot.leftMs = remainingTime(slot)
        slot.paused = true
      }
      persist()
      render()
    }), button('Zur Übersicht', 'exam-quiet', goHome))
    player.append(bar)
    if (slot.paused) {
      player.append(el('p', 'exam-hint', 'Pausiert. Die Aufgaben werden erst nach Play angezeigt.'))
      return
    }
    player.append(map())
    card(false)
    navigation(false)
    tick = setInterval(() => {
      if (expired()) return
      const left = remainingTime(slot)
      clock.textContent = formatTime(left)
      clock.classList.toggle('is-low', left < 300000)
    }, 1000)
  }

  function practice() {
    heading(slot.mode === 'retry' ? 'Gezielt wiederholen' : 'Übungsmodus')
    player.append(button('Zur Übersicht', 'exam-quiet', goHome), map())
    card(Boolean(slot.checked[questions()[slot.cursor]?.id]))
    navigation(true)
  }

  function card(reveal) {
    const q = questions()[slot.cursor]
    if (!q) return
    player.append(questionCard(q, slot, reveal, update, render))
  }

  function navigation(isPractice) {
    const q = questions()[slot.cursor]
    if (!q) return
    const actions = el('div', 'exam-actions')
    actions.append(button(slot.flags[q.id] ? 'Markierung lösen' : 'Markieren', 'exam-quiet', () => update(() => {
      slot.flags[q.id] = !slot.flags[q.id]
      render()
    })))
    if (isPractice && !slot.checked[q.id]) {
      const check = button('Prüfen', null, () => {
        if (!isAnswered(q, slot) && !slot.paper?.[q.id]) return
        update(() => { slot.checked[q.id] = true; render() })
      })
      // Enable after typing or selecting an answer without replacing the input.
      check.disabled = !isAnswered(q, slot) && !slot.paper?.[q.id]
      const sync = () => { check.disabled = !isAnswered(q, slot) && !slot.paper?.[q.id] }
      const card = player.querySelector('.exam-card')
      card?.addEventListener('input', sync)
      card?.addEventListener('change', sync)
      // The card listeners run before these bubbling events.
      actions.append(check)
    }
    if (slot.cursor > 0) actions.append(button('Zurück', 'exam-quiet', () => update(() => { slot.cursor--; render() })))
    if (slot.cursor < questions().length - 1) {
      actions.append(button('Weiter', null, () => update(() => { slot.cursor++; render() })))
    }
    if (isPractice && slot.cursor === questions().length - 1) actions.append(button('Zur Review', null, finish))
    if (!isPractice) actions.append(button('Abgeben', 'exam-quiet', () => {
      if (expired()) return
      if (confirm('Klausur jetzt abgeben und Review öffnen?')) finish()
    }))
    player.append(actions)
  }

  function review() {
    heading('Review')
    const qs = questions()
    const result = scoreExam(qs, slot)
    player.append(el('p', 'exam-banner', `${result.points} von ${result.maxPoints} Punkten.`))
    if (result.pendingIds.length) {
      player.append(el('p', 'exam-hint', `${result.pendingIds.length} Aufgaben warten auf deine Selbsteinschätzung.`))
    } else if (exam.passPoints && slot.mode !== 'retry') {
      player.append(el('p', 'exam-banner', result.points >= exam.passPoints
        ? 'Punktgrenze erreicht.' : 'Noch unter der Punktgrenze.'))
    }
    const list = el('ul', 'exam-summary')
    qs.forEach((q, index) => {
      const row = el('li')
      row.append(button(`Aufgabe ${q.number || index + 1}`, null, () => update(() => {
        slot.cursor = index
        render()
      })), el('span', 'status', needsAssessment(q, slot) ? 'Selbsteinschätzung offen'
        : `${earnedPoints(q, slot)} / ${q.points} Punkte`))
      list.append(row)
    })
    player.append(list)
    card(true)
    const actions = el('div', 'exam-actions')
    const retryIds = qs.filter((q) => slot.flags[q.id] ||
      (!needsAssessment(q, slot) && earnedPoints(q, slot) < q.points)).map((q) => q.id)
    if (retryIds.length && slot.mode !== 'retry') {
      actions.append(button('Schwache und markierte Aufgaben üben', null, () => {
        if (root.retry && !root.retry.submitted && !confirm('Den bisherigen Wiederholungsentwurf ersetzen?')) return
        root.retry = newAttempt('retry', exam.durationMinutes, retryIds)
        root.activeRetry = true
        selectSlot()
        persist()
        render()
      }))
    }
    if (slot.mode === 'retry') {
      actions.append(button('Zur ursprünglichen Review', 'exam-quiet', () => {
        root.activeRetry = false
        selectSlot()
        persist()
        render()
      }))
    } else {
      actions.append(button('Zur Übersicht', 'exam-quiet', goHome), button('Neuen Versuch vorbereiten', 'exam-quiet', reset))
    }
    player.append(actions)
  }

  open()
}

boot()
