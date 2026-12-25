import assert from 'node:assert/strict'
import { test } from 'node:test'
import { between, day, plus } from '../../src/core/dates.js'
import { bugs, dueBugs, levelOf, nextTopic, readiness, recordAnswer, recordRound, streak, totalCrumbs } from '../../src/core/progress.js'
import { bossRound, bugRound, dailyPlan, indexOf, mixedRound, topicRound } from '../../src/core/round.js'
import { clean, createStore, empty, fromBackup, KEY, merge, toBackup } from '../../src/core/store.js'

const types = ['choice', 'stamp', 'order', 'match']
const topic = (id, n = 6) => ({ id, title: id, tasks: [1, 2, 3].flatMap((level) => Array.from({ length: n }, (_, i) => ({ id: `${id}/${level}-${i}`, level, type: types[i % types.length] }))) })
const course = { subjects: [{ id: 'a', topics: [topic('a1'), topic('a2')], exam: { date: '2027-01-05' } }, { id: 'b', topics: [topic('b1')] }] }
const index = indexOf(course)
const noon = (key) => new Date(`${key}T12:00:00`)
const memory = () => { const map = new Map(); return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, String(v)), map } }

test('days survive daylight saving', () => {
  assert.equal(plus('2027-03-27', 1), '2027-03-28')
  assert.equal(plus('2027-03-28', 1), '2027-03-29')
  assert.equal(between('2026-12-27', '2027-01-21'), 25)
})

test('a bug leaves after right answers on days 1, 3 and 7', () => {
  const state = empty()
  recordAnswer(state, 'a1/1-0', false, true, noon('2026-12-01'))
  assert.equal(state.answers['a1/1-0'].due, '2026-12-02')
  recordAnswer(state, 'a1/1-0', true, false, noon('2026-12-01'))
  assert.equal(state.answers['a1/1-0'].due, '2026-12-02', 'second try changes nothing')
  assert.equal(dueBugs(state, index, '2026-12-01').length, 0)
  assert.deepEqual(bugRound(state, index, '2026-12-02'), ['a1/1-0'])
  recordAnswer(state, 'a1/1-0', true, true, noon('2026-12-02'))
  assert.equal(state.answers['a1/1-0'].due, '2026-12-05')
  recordAnswer(state, 'a1/1-0', true, true, noon('2026-12-03'))
  assert.equal(state.answers['a1/1-0'].step, 1, 'early practice does not shorten the wait')
  recordAnswer(state, 'a1/1-0', true, true, noon('2026-12-05'))
  assert.equal(state.answers['a1/1-0'].due, '2026-12-12')
  recordAnswer(state, 'a1/1-0', true, true, noon('2026-12-12'))
  assert.equal(bugs(state, index, '2026-12-12').length, 0)
})

test('levels need 80 percent, in order, and the shortcut covers two', () => {
  const state = empty()
  const first = course.subjects[0].topics[0]
  for (let i = 0; i < 4; i += 1) recordAnswer(state, `a1/1-${i}`, true, true)
  assert.equal(levelOf(state, first), 0)
  recordAnswer(state, 'a1/1-4', true, true)
  assert.equal(levelOf(state, first), 1)
  assert.equal(nextTopic(state, course.subjects[0]), 1)
  assert.equal(readiness(state, course.subjects[0]), 17)
  state.skips.a2 = '2026-12-01'
  assert.equal(levelOf(state, course.subjects[0].topics[1]), 2)
})

test('two bulbs save two missed days, a third ends the streak', () => {
  const state = empty()
  for (const key of ['2026-12-01', '2026-12-02', '2026-12-05']) recordRound(state, 'topic', noon(key))
  assert.deepEqual(streak(state, '2026-12-05'), { count: 3, lit: true, bulbs: 0, best: 3, total: 3, spared: ['2026-12-03', '2026-12-04'] })
  assert.equal(streak(state, '2026-12-06').count, 3, 'today is not missed yet')
  assert.equal(streak(state, '2026-12-07').count, 0)
  assert.equal(streak(state, '2026-12-30').best, 3, 'the longest streak stays')
  assert.deepEqual(streak(empty(), '2026-12-05'), { count: 0, lit: false, bulbs: 2, best: 0, total: 0, spared: [] })
})

test('rounds have no doubles, start with new tasks and mix types', () => {
  const state = empty()
  const round = topicRound(state, course.subjects[0].topics[0])
  assert.equal(new Set(round).size, round.length)
  assert.ok(round.length >= 6 && round.every((id) => id.startsWith('a1/1-')))
  const mixed = mixedRound(state, course, '2026-12-27')
  assert.equal(new Set(mixed).size, 8)
  assert.ok(mixed.filter((id) => id.startsWith('a')).length > mixed.filter((id) => id.startsWith('b')).length, 'exam soon gets more')
  assert.ok(bossRound(state, course.subjects[0]).every((id) => /\/3-/.test(id)))
})

test('after a level is done the next round moves up', () => {
  const state = empty()
  for (let i = 0; i < 6; i += 1) recordAnswer(state, `a1/1-${i}`, true, true)
  assert.ok(topicRound(state, course.subjects[0].topics[0]).filter((id) => id.startsWith('a1/2-')).length >= 6)
})

test('the daily note ticks off what is done', () => {
  const state = empty()
  assert.deepEqual(dailyPlan(state, course, index, '2026-12-27').map((item) => item.kind), ['topic', 'mixed'])
  recordAnswer(state, 'b1/1-0', false, true, noon('2026-12-26'))
  recordRound(state, 'mixed', noon('2026-12-27'))
  const plan = dailyPlan(state, course, index, '2026-12-27')
  assert.deepEqual(plan.map((item) => [item.kind, item.done]), [['bugs', false], ['topic', false], ['mixed', true]])
})

test('saving, damaged data and yesterday copy', () => {
  const storage = memory()
  let today = '2026-12-01'
  const store = createStore(storage, () => today)
  store.update((state) => { recordRound(state, 'topic', noon(today)) })
  today = '2026-12-02'
  store.update((state) => { recordRound(state, 'topic', noon(today)) })
  storage.setItem(KEY, '{broken')
  assert.equal(Object.keys(store.read().days).length, 1, 'falls back to the copy')
  assert.deepEqual(clean({ version: 1, answers: { x: { at: 'nope' } }, days: { nope: {} }, settings: { reminders: { goal: 9999 } } }), empty())
})

test('keeps going in memory when the browser refuses to save', () => {
  const store = createStore({ getItem: () => null, setItem: () => { throw new Error('full') } }, () => '2026-12-01')
  store.update((state) => { recordRound(state, 'topic', noon('2026-12-01')) })
  assert.equal(store.saved, false)
  assert.equal(store.read().days['2026-12-01'].rounds, 1)
})

test('backup round trip and merge', () => {
  const phone = empty()
  const laptop = empty()
  recordAnswer(phone, 'a1/1-0', false, true, noon('2026-12-01'))
  recordRound(phone, 'topic', noon('2026-12-01'))
  recordAnswer(laptop, 'a1/1-0', true, true, noon('2026-12-02'))
  recordRound(laptop, 'topic', noon('2026-12-02'))
  const both = merge(phone, fromBackup(toBackup(laptop)))
  assert.equal(both.answers['a1/1-0'].ok, true)
  assert.equal(streak(both, '2026-12-02').count, 2)
  assert.equal(totalCrumbs(both), 10)
  assert.equal(fromBackup('hello'), null)
  assert.equal(day(noon('2026-12-01')), '2026-12-01')
})

test('a newer save is never overwritten, and a failed save does not swallow another tab', () => {
  const data = new Map([[KEY, JSON.stringify({ version: 2, future: true })]])
  let full = false
  const storage = { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => { if (full) throw new Error('full'); data.set(key, value) } }
  const newer = createStore(storage, () => '2026-12-27')
  newer.update((state) => { recordAnswer(state, 'a', true, true) })
  assert.equal(JSON.parse(data.get(KEY)).version, 2)
  assert.equal(newer.saved, false)

  data.clear()
  const one = createStore(storage, () => '2026-12-27')
  const two = createStore(storage, () => '2026-12-27')
  full = true
  one.update((state) => { recordAnswer(state, 'one', true, true) })
  full = false
  two.update((state) => { recordAnswer(state, 'two', true, true) })
  one.update((state) => { recordAnswer(state, 'three', true, true) })
  assert.deepEqual(Object.keys(two.read().answers).sort(), ['one', 'three', 'two'])
})
