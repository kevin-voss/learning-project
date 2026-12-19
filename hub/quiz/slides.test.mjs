import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { questionProblem, slideImageUrl } from './quiz.js'

const root = fileURLToPath(new URL('../..', import.meta.url))
const quizzes = join(root, 'students/becky/staatsrecht/quizzes')

test('slide URLs use the correct page group and reject invalid paths', () => {
  assert.equal(slideImageUrl('staatsrecht', 5), '/hub/quiz/slides/staatsrecht/001-005/page-005.webp')
  assert.equal(slideImageUrl('staatsrecht', 6), '/hub/quiz/slides/staatsrecht/006-010/page-006.webp')
  assert.equal(slideImageUrl('../other', 1), '')
  assert.equal(slideImageUrl('staatsrecht', 0), '')
})

test('slide references must be nonempty lists of distinct positive page numbers', () => {
  const question = {
    id: 'q', prompt: 'Question?', explain: 'Explanation.',
    options: [
      { id: 'a', text: 'A', correct: true, why: 'Right.' },
      { id: 'b', text: 'B', correct: false, why: 'Wrong.' },
    ],
  }
  for (const slidePages of [[], [0], [1, 1], ['2'], [-1]]) {
    assert.match(questionProblem({ ...question, slidePages }), /slide pages/)
  }
  assert.equal(questionProblem({ ...question, slidePages: [1, 2] }), '')
})

test('every Staatsrecht question has existing slide images', () => {
  const folders = readdirSync(quizzes).filter((name) => name.startsWith('quiz-'))
  assert.ok(folders.length > 0)
  for (const folder of folders) {
    const quiz = JSON.parse(readFileSync(join(quizzes, folder, 'quiz.json'), 'utf8'))
    assert.equal(quiz.slideSource, 'staatsrecht', folder)
    for (const question of quiz.questions) {
      assert.equal(questionProblem(question), '', `${folder}: ${question.id}`)
      assert.ok(question.slidePages?.length, `${folder}: ${question.id}`)
      for (const page of question.slidePages) {
        const url = slideImageUrl(quiz.slideSource, page)
        assert.ok(existsSync(join(root, url)), `${folder}: ${question.id}, page ${page}`)
      }
    }
  }
})
