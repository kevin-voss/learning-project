// Validation, scoring and local storage for practice exams.
const TYPES = new Set(['single', 'multi', 'text', 'code'])
const KEY = 'learning-project:exam'
export const HISTORY_KEY = 'learning-project:exam:history:v1'

function read(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '{}')
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {}
  } catch { return {} }
}

function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode */ }
}

export function loadAll() { return read(KEY) }
export function saveAll(value) { write(KEY, value) }
export function loadHistory() { return read(HISTORY_KEY) }

export function saveCompletion(anchor, record) {
  const history = loadHistory()
  const records = Array.isArray(history[anchor]) ? history[anchor] : []
  history[anchor] = [record, ...records.filter((item) => item.id !== record.id)].slice(0, 30)
  write(HISTORY_KEY, history)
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
  for (const key of ['answers', 'flags', 'checked', 'self', 'paper', 'selfDone']) {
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
  const total = exam.questions.reduce((sum, question) => sum + question.points, 0)
  if (exam.maxPoints != null && exam.maxPoints !== total) return 'maxPoints must equal the sum of question points'
  if (exam.passPoints != null && (!Number.isFinite(exam.passPoints) || exam.passPoints < 0 || exam.passPoints > total)) {
    return 'passPoints must be within the available points'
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
  if (question.topic != null && (typeof question.topic !== 'string' || !question.topic.trim())) return 'needs a valid topic'
  if (question.rubric != null) {
    if (!Array.isArray(question.rubric) || !question.rubric.length ||
      question.rubric.some((part) => !part || !Number.isSafeInteger(part.points) || part.points < 1 ||
        typeof part.text !== 'string' || !part.text.trim()) ||
      question.rubric.reduce((sum, part) => sum + part.points, 0) !== question.points) {
      return 'needs a rubric with positive integer points summing to question points'
    }
  }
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
  if (correct === question.options.length) return 'needs a wrong option'
  if (question.type === 'single' && correct !== 1) return 'single needs exactly one right option'
  return ''
}

export function gradeChoice(question, picks) {
  const correct = (question?.options ?? []).filter((option) => option.correct).map((option) => option.id).sort()
  const chosen = [...new Set(picks ?? [])].sort()
  return correct.length === chosen.length && correct.every((id, index) => id === chosen[index])
}

export function isAnswered(question, slot) {
  const value = slot.answers[question.id]
  if (question.type === 'text' || question.type === 'code') return typeof value === 'string' && Boolean(value.trim())
  return Array.isArray(value) && value.length > 0
}

// A paper answer must be explicitly confirmed before it can earn points.
export function earnedPoints(question, slot) {
  if (!isAnswered(question, slot) && !slot.paper?.[question.id]) return 0
  if (question.type === 'single' || question.type === 'multi') {
    return gradeChoice(question, slot.answers[question.id]) ? question.points : 0
  }
  const self = slot.self[question.id]
  if (question.rubric?.length && Array.isArray(self)) {
    return question.rubric.reduce((sum, part, index) => sum + (self[index] === true ? part.points : 0), 0)
  }
  return self === true ? question.points : 0
}

export function needsAssessment(question, slot) {
  if (question.type !== 'text' && question.type !== 'code') return false
  if (!isAnswered(question, slot) && !slot.paper?.[question.id]) return false
  if (question.rubric?.length) return !slot.selfDone?.[question.id]
  return typeof slot.self[question.id] !== 'boolean'
}

export function scoreExam(questions, slot) {
  let points = 0
  let maxPoints = 0
  const missedIds = []
  const pendingIds = []
  const topics = new Set()
  for (const question of questions) {
    maxPoints += question.points
    if (needsAssessment(question, slot)) {
      pendingIds.push(question.id)
      continue
    }
    const earned = earnedPoints(question, slot)
    points += earned
    if (earned < question.points) {
      missedIds.push(question.id)
      if (question.topic) topics.add(question.topic)
    }
  }
  return { points, maxPoints, missedIds, topics: [...topics], pendingIds }
}

export function remainingTime(slot, now = Date.now()) {
  if (slot.mode !== 'exam' || slot.paused || slot.submitted) return Math.max(0, slot.leftMs || 0)
  return Math.max(0, (slot.leftMs || 0) - Math.max(0, now - (slot.runningSince || now)))
}

// Call on load before rendering or changing a timer. An elapsed attempt is submitted.
export function reconcileTimer(slot, now = Date.now()) {
  if (slot.mode !== 'exam' || slot.paused || slot.submitted) return false
  if (remainingTime(slot, now) > 0) return false
  slot.leftMs = 0
  slot.paused = true
  slot.submitted = true
  return true
}

export function formatTime(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
