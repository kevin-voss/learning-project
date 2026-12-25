import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readCourse } from '../../scripts/course.mjs'
import { blitzCards, ENOUGH, LONGEST, taskOf } from '../../src/core/game/blitz.js'
import { recordBlitz } from '../../src/core/game/day.js'
import { empty } from '../../src/core/store.js'

const { course } = readCourse()
const topics = course.subjects.flatMap((subject) => subject.topics)
const tasks = new Map(topics.flatMap((topic) => topic.tasks.map((task) => [task.id, { task, topic }])))
const topicOf = (card) => tasks.get(taskOf(card)).topic
const having = (...started) => { const state = empty(); for (const topic of started) state.answers[topic.tasks[0].id] = { ok: true }; return state }
// The same numbers in every run, so a failure can be repeated.
const dice = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
const all = () => blitzCards(having(...topics), course, dice(7))

test('the real course gives plenty of short, complete cards', () => {
  const cards = all()
  assert.ok(cards.length > 300, `only ${cards.length}`)
  assert.equal(new Set(cards.map((card) => card.id)).size, cards.length)
  for (const card of cards) {
    for (const key of ['id', 'text', 'why', 'source', 'subject', 'theme']) assert.ok(typeof card[key] === 'string' && card[key].trim(), `${card.id}: ${key}`)
    assert.equal(typeof card.truth, 'boolean', card.id)
    assert.ok(card.text.length <= LONGEST.text && card.text.length + card.context.length <= LONGEST.all, `${card.id} is too long`)
    assert.doesNotMatch(card.text + card.context, /<\/?[a-z][^>]*>|&\w+;|undefined|null/i, card.id)
  }
})

test('every card says what its task says', () => {
  for (const card of [1, 2, 3].flatMap((seed) => blitzCards(having(...topics), course, dice(seed)))) {
    const { task } = tasks.get(taskOf(card))
    assert.ok(!task.code, card.id)
    if (task.type === 'stamp') { assert.deepEqual([card.text, card.truth], [task.statement, task.truth]); continue }
    const [item, at] = task.items[card.id.split('#')[1]]
    assert.ok(card.text.startsWith(item), card.id)
    assert.equal(card.text.endsWith(` ${task.bins[at]}`), card.truth, `${card.id}: ${card.text}`)
    assert.equal(card.answer, card.truth ? '' : task.bins[at])
  }
})

test('about half is true, also for a beginner', () => {
  for (const cards of [all(), blitzCards(empty(), course, dice(3)), blitzCards(having(topics[0]), course, dice(4))]) {
    const part = cards.filter((card) => card.truth).length / cards.length
    assert.ok(part > 0.4 && part < 0.6, `${part}`)
  }
})

test('started topics come first, others only help out with level 1', () => {
  const state = having(topics[1])
  const cards = blitzCards(state, course, dice(5))
  const own = cards.filter((card) => topicOf(card) === topics[1])
  assert.ok(own.length > 0 && cards.length >= ENOUGH)
  assert.ok(cards.slice(0, own.length).filter((card) => topicOf(card) === topics[1]).length >= own.length / 2)
  for (const card of cards) if (topicOf(card) !== topics[1]) assert.equal(tasks.get(taskOf(card)).task.level, 1, card.id)
  const half = topics.slice(0, 15)
  assert.ok(blitzCards(having(...half), course, dice(6)).every((card) => half.includes(topicOf(card))), 'enough of her own')
})

test('never two cards of one task in a row, and another order next time', () => {
  for (let seed = 1; seed < 40; seed += 1) {
    for (const state of [empty(), having(topics[seed % topics.length]), having(...topics)]) {
      const cards = blitzCards(state, course, dice(seed))
      cards.forEach((card, i) => assert.ok(!i || taskOf(card) !== taskOf(cards[i - 1]), `${seed}: ${card.id}`))
    }
  }
  assert.notDeepEqual(blitzCards(empty(), course, dice(1)).map((card) => card.id), blitzCards(empty(), course, dice(2)).map((card) => card.id))
})

test('a claim is a plain sentence where the word allows it, and poor ones stay out', () => {
  const swipe = (id, prompt, bins, extra = {}) => ({ id, type: 'swipe', level: 1, prompt, bins, items: [['51', 0], ['53', 1]], why: 'w', source: 's', ...extra })
  const small = (...list) => ({ subjects: [{ name: 'M', theme: 'mathe', topics: [{ id: 't', tasks: list }] }] })
  const texts = (...list) => blitzCards(empty(), small(...list), dice(9)).map((card) => card.text)
  assert.ok(texts(swipe('a', 'Prim?', ['zusammengesetzt', 'prim'])).every((text) => /^5[13] ist (prim|zusammengesetzt)$/.test(text)))
  assert.deepEqual(texts(swipe('a', 'Prim?', ['keine Primzahl', 'Primzahl'])).sort(), ['51 → Primzahl', '53 → Primzahl'], 'no double no')
  assert.deepEqual(texts(swipe('a', 'Prim?', ['A', 'B'], { code: 'x' }), swipe('b', 'Was darf niemand?', ['A', 'B']), swipe('c', 'W'.repeat(120), ['A', 'B']), swipe('d', 'Wie?', ['O(n)', 'O(log n)'])), [])
})

test('the score changes crumbs and record, nothing else', () => {
  const state = having(topics[0])
  const answers = structuredClone(state.answers)
  assert.deepEqual(recordBlitz(state, 12, '2026-12-27'), { crumbs: 12, before: 0, record: true })
  assert.deepEqual(state.answers, answers)
  assert.equal(state.days['2026-12-27'].rounds, 0)
})
