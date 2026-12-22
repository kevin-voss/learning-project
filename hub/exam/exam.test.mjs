import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { examProblem, formatTime, gradeChoice, questionProblem } from './exam.js'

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
