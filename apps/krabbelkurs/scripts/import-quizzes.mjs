// Lecture quizzes (students/becky/staatsrecht/quizzes) → tasks of type "choice".
// Run after a quiz changed: npm run import
// corrections.json leaves out questions ("skip") or option notes ("no-notes") that a review found wrong.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const from = resolve(import.meta.dirname, '../../../students/becky/staatsrecht/quizzes')
const target = resolve(import.meta.dirname, '../content/semester-1/staatsrecht/lecture-quizzes.json')
const pages = (question) => { const list = [question.slidePages ?? []].flat(); return list.length ? `, Folie ${list.join(' und ')}` : '' }
const corrections = JSON.parse(readFileSync(resolve(import.meta.dirname, '../content/semester-1/corrections.json'), 'utf8'))
const topics = {}
for (const folder of readdirSync(from).filter((name) => /^quiz-\d\d-/.test(name)).sort()) {
  const topic = `staatsrecht-${folder.slice(5, 7)}`
  const quiz = JSON.parse(readFileSync(join(from, folder, 'quiz.json'), 'utf8'))
  topics[topic] = quiz.questions.map((question, at) => ({
    id: `${topic}/${question.id}`,
    type: 'choice',
    level: 2 + (at % 2), // half practice, half exam level
    prompt: question.prompt,
    options: question.options.map((option) => option.text),
    correct: question.options.findIndex((option) => option.correct),
    ...(corrections[`${topic}/${question.id}`]?.what === 'no-notes' ? {} : { notes: question.options.map((option) => option.why ?? '') }),
    why: question.explain,
    source: `Vorlesungsquiz ${Number(folder.slice(5, 7))}${pages(question)}`,
  })).filter((task) => corrections[task.id]?.what !== 'skip')
}
writeFileSync(target, `${JSON.stringify({ topics }, null, 1)}\n`)
console.log(`${Object.values(topics).flat().length} questions from ${Object.keys(topics).length} quizzes`)
