// What every view shares: the course, the saved progress, and the way from screen to screen.
import { day } from '../core/dates.js'
import { lookOf } from '../core/game/status.js'
import { indexOf } from '../core/round.js'
import { createStore } from '../core/store.js'

let storage
try { storage = window.localStorage } catch { storage = { getItem: () => null, setItem: () => { throw new Error('no storage') } } }

export const today = () => day(new Date())
export const store = createStore(storage, today)
export const app = {
  course: null,
  index: null,
  go: () => {}, // set in main.js
  start: () => {}, // set in main.js
  blitz: () => {}, // set in main.js
  sound: () => {}, // set in main.js
  look: () => lookOf(store.read()), // what Semi wears
  subject: (id) => app.course.subjects.find((subject) => subject.id === id),
}

// Her own exam dates replace the ones from the course file.
export function applyExams() {
  const own = store.read().settings.exams
  for (const subject of app.course.subjects) {
    subject.plannedExam ??= subject.exam ?? null
    subject.exam = own[subject.id] ? { ...own[subject.id], confirmed: true } : subject.plannedExam
  }
}

export async function loadCourse() {
  const answer = await fetch('/content/semester-1.json')
  if (!answer.ok) throw new Error(`Course file: ${answer.status}`)
  app.course = await answer.json()
  app.index = indexOf(app.course)
  applyExams()
}
