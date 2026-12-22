// Practice exams on students/<student>/<subject>/klausuren/exams/exam-NN-…/.
// The page has <div id="exam-player" data-src="exam.json" data-anchor="…">.
// Progress stays in this browser under learning-project:exam.
// The player UI lives in exam-player.js.

const TYPES = new Set(['single', 'multi', 'text', 'code'])
const KEY = 'learning-project:exam'

export function loadAll() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || '{}')
    return value && typeof value === 'object' ? value : {}
  } catch {
    return {}
  }
}

export function saveAll(value) {
  try { localStorage.setItem(KEY, JSON.stringify(value)) } catch { /* private mode */ }
}

export function emptySlot() {
  return {
    mode: '', started: false, submitted: false, paused: true, home: false,
    leftMs: 0, cursor: 0, answers: {}, flags: {}, checked: {}, self: {},
  }
}

export function slotOf(all, anchor) {
  if (!all[anchor] || typeof all[anchor] !== 'object') all[anchor] = emptySlot()
  const slot = all[anchor]
  for (const key of ['answers', 'flags', 'checked', 'self']) {
    if (!slot[key] || typeof slot[key] !== 'object') slot[key] = {}
  }
  return slot
}

export function examProblem(exam) {
  if (!exam || typeof exam !== 'object') return 'is not an object'
  if (typeof exam.id !== 'string' || !exam.id.trim()) return 'needs an id'
  if (typeof exam.title !== 'string' || !exam.title.trim()) return 'needs a title'
  if (!Number.isFinite(exam.durationMinutes) || exam.durationMinutes < 1) return 'needs durationMinutes'
  if (!Array.isArray(exam.questions) || !exam.questions.length) return 'needs questions'
  const ids = new Set()
  for (const [index, question] of exam.questions.entries()) {
    const problem = questionProblem(question)
    if (problem) return `question ${index + 1} ${problem}`
    if (ids.has(question.id)) return `has two questions with id ${question.id}`
    ids.add(question.id)
  }
  return ''
}

export function questionProblem(question) {
  if (!question || typeof question !== 'object') return 'is not an object'
  if (typeof question.id !== 'string' || !question.id.trim()) return 'needs an id'
  if (!TYPES.has(question.type)) return 'needs type single, multi, text or code'
  if (typeof question.prompt !== 'string' || !question.prompt.trim()) return 'needs a prompt'
  if (typeof question.explain !== 'string' || !question.explain.trim()) return 'needs an explain'
  if (!Number.isFinite(question.points) || question.points < 0) return 'needs points'
  if (question.type === 'text' || question.type === 'code') {
    if (typeof question.sample !== 'string' || !question.sample.trim()) return 'needs a sample answer'
    return ''
  }
  if (!Array.isArray(question.options) || question.options.length < 2) return 'needs at least two options'
  const ids = new Set()
  let correct = 0
  for (const option of question.options) {
    if (!option || typeof option.id !== 'string' || !option.id.trim()) return 'has an option with no id'
    if (ids.has(option.id)) return `has two options with id ${option.id}`
    ids.add(option.id)
    if (typeof option.text !== 'string' || !option.text.trim()) return `option ${option.id} needs text`
    if (typeof option.why !== 'string' || !option.why.trim()) return `option ${option.id} needs a why`
    if (typeof option.correct !== 'boolean') return `option ${option.id} needs correct true or false`
    if (option.correct) correct += 1
  }
  if (!correct) return 'needs a right option'
  if (question.type === 'single' && correct !== 1) return 'single needs exactly one right option'
  return ''
}

export function gradeChoice(question, picks) {
  const correct = (question?.options ?? []).filter((option) => option.correct).map((option) => option.id).sort()
  const chosen = [...new Set(picks ?? [])].sort()
  return chosen.length === correct.length && chosen.every((id, index) => id === correct[index])
}

export function formatTime(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
