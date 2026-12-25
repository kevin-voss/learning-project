import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  examProblem, formatTime, gradeChoice, questionProblem, emptySlot, earnedPoints,
  scoreExam, needsAssessment, remainingTime, reconcileTimer, saveCompletion, loadHistory,
} from './exam.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..')

test('choice grading needs the exact right set', () => {
  const question = {
    type: 'multi',
    options: [
      { id: 'a', correct: true },
      { id: 'b', correct: false },
      { id: 'c', correct: true },
    ],
  }
  assert.equal(gradeChoice(question, ['c', 'a']), true)
  assert.equal(gradeChoice(question, ['a']), false)
})

test('timer text is mm:ss', () => {
  assert.equal(formatTime(90 * 60 * 1000), '90:00')
  assert.equal(formatTime(65000), '01:05')
})

test('question types reject incomplete items', () => {
  assert.equal(questionProblem({ id: 'q1', type: 'single', prompt: 'X?', explain: 'Y', points: 2, options: [
    { id: 'a', text: 'A', correct: true, why: 'yes' },
    { id: 'b', text: 'B', correct: false, why: 'no' },
  ] }), '')
  assert.match(questionProblem({ id: 'q1', type: 'text', prompt: 'X?', explain: 'Y', points: 2 }), /sample/)
})

function examFiles(dir, files = []) {
  if (!existsSync(dir)) return files
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) examFiles(path, files)
    else if (entry.name === 'exam.json') files.push(path)
  }
  return files
}

test('every exam.json on disk is playable', () => {
  const files = examFiles(join(ROOT, 'students'))
  for (const file of files) {
    const exam = JSON.parse(readFileSync(file, 'utf8'))
    assert.equal(examProblem(exam), '', file)
  }
})

const written = {
  id: 'written', type: 'text', topic: 'Logik', prompt: 'Begründe.', explain: 'Begründung.',
  sample: 'Muster.', points: 5,
  rubric: [{ points: 2, text: 'Regel' }, { points: 3, text: 'Anwendung' }],
}

test('rubric points must be positive integers and match the question', () => {
  assert.equal(questionProblem(written), '')
  assert.match(questionProblem({ ...written, rubric: [{ points: 4, text: 'Regel' }] }), /rubric/)
  assert.match(questionProblem({ ...written, rubric: [{ points: 0, text: 'Regel' }] }), /rubric/)
})

test('blank answers earn no points even when self-awarded', () => {
  const slot = emptySlot()
  slot.self.written = true
  const plain = { ...written, rubric: undefined }
  assert.equal(earnedPoints(plain, slot), 0)
  slot.paper = { written: true }
  assert.equal(earnedPoints(plain, slot), 5)
})

test('partial written answers require an explicit completed self-check', () => {
  const slot = emptySlot()
  slot.answers.written = 'Eine Regel'
  slot.self.written = [true, false]
  assert.equal(needsAssessment(written, slot), true)
  assert.deepEqual(scoreExam([written], slot), {
    points: 0, maxPoints: 5, missedIds: [], topics: [], pendingIds: ['written'],
  })
  slot.selfDone = { written: true }
  assert.deepEqual(scoreExam([written], slot), {
    points: 2, maxPoints: 5, missedIds: ['written'], topics: ['Logik'], pendingIds: [],
  })
})

test('running clocks reconcile on reload and submit at expiry', () => {
  const slot = { ...emptySlot(), mode: 'exam', paused: false, leftMs: 10000, runningSince: 1000 }
  assert.equal(remainingTime(slot, 4000), 7000)
  assert.equal(reconcileTimer(slot, 4000), false)
  assert.equal(reconcileTimer(slot, 11000), true)
  assert.equal(slot.submitted, true)
  assert.equal(slot.leftMs, 0)
  assert.equal(slot.paused, true)
})

test('paused clocks retain their remaining time', () => {
  const slot = { ...emptySlot(), mode: 'exam', leftMs: 5000, runningSince: 1000 }
  assert.equal(remainingTime(slot, 99999), 5000)
  assert.equal(reconcileTimer(slot, 99999), false)
})

test('completion history updates the same attempt and retains earlier attempts', () => {
  const store = new Map()
  globalThis.localStorage = {
    getItem: (key) => store.get(key),
    setItem: (key, value) => store.set(key, value),
  }
  try {
    saveCompletion('exam-becky-math-exam-01', { id: 'a', points: 2 })
    saveCompletion('exam-becky-math-exam-01', { id: 'b', points: 3 })
    saveCompletion('exam-becky-math-exam-01', { id: 'a', points: 4 })
    assert.deepEqual(loadHistory()['exam-becky-math-exam-01'], [
      { id: 'a', points: 4 }, { id: 'b', points: 3 },
    ])
  } finally { delete globalThis.localStorage }
})

test('rubric changes preserve other selections without rerendering', async () => {
  class Element {
    constructor(tag) {
      this.tag = tag
      this.children = []
      this.events = {}
      this.classList = { add() {} }
    }
    append(...children) { this.children.push(...children) }
    addEventListener(name, callback) { this.events[name] = callback }
    find(predicate) {
      return this.children.flatMap((child) => [
        ...(predicate(child) ? [child] : []), ...child.find(predicate),
      ])
    }
  }
  globalThis.document = { createElement: (tag) => new Element(tag) }
  const store = new Map()
  globalThis.localStorage = { getItem: (key) => store.get(key), setItem: (key, value) => store.set(key, value) }
  try {
    const { questionCard } = await import('./ui/controls.js')
    const slot = emptySlot()
    slot.answers.written = 'Antwort'
    let refreshes = 0
    const card = questionCard(written, slot, true, (action) => action(), () => { refreshes++ })
    const checks = card.find((node) => node.tag === 'input' && node.type === 'checkbox')
    assert.equal(checks.length, 2)
    function change(index, checked) {
      checks[index].checked = checked
      checks[index].events.change()
    }
    change(0, true)
    change(1, true)
    assert.deepEqual(slot.self.written, [true, true])
    change(0, false)
    assert.deepEqual(slot.self.written, [false, true])
    change(0, true)
    change(1, false)
    assert.deepEqual(slot.self.written, [true, false])
    assert.deepEqual(scoreExam([written], slot).pendingIds, ['written'])
    const finish = card.find((node) => node.tag === 'button')[0]
    finish.events.click()
    assert.equal(refreshes, 1)
    const result = scoreExam([written], slot)
    assert.equal(result.points, 2)
    assert.deepEqual(result.pendingIds, [])
    saveCompletion('test', { id: 'one', ...result })
    assert.equal(loadHistory().test[0].points, 2)
    change(1, true)
    assert.deepEqual(scoreExam([written], slot).pendingIds, ['written'])
    finish.events.click()
    saveCompletion('test', { id: 'one', ...scoreExam([written], slot) })
    assert.equal(loadHistory().test.length, 1)
    assert.equal(loadHistory().test[0].points, 5)
  } finally {
    delete globalThis.document
    delete globalThis.localStorage
  }
})
