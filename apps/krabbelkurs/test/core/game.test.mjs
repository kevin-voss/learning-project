import assert from 'node:assert/strict'
import { test } from 'node:test'
import { plus } from '../../src/core/dates.js'
import { BADGES, earn } from '../../src/core/game/badges.js'
import { claimQuest, monday, openTin, questOf, recordBlitz, tinReady, weeks } from '../../src/core/game/day.js'
import { damage, FIGHT, fightOf, fightOpen, fightRound, FOES, foeOf, powerOf, recordFight } from '../../src/core/game/fight.js'
import { buy, lookOf, rankOf, RANKS, wallet, WARDROBE, wear } from '../../src/core/game/status.js'
import { bugs, dayOf, dueBugs, missingFor, PAY, recordAnswer, recordRound, recordRun, totalCrumbs } from '../../src/core/progress.js'
import { indexOf } from '../../src/core/round.js'
import { clean, empty, fromBackup, merge, toBackup } from '../../src/core/store.js'
import { readCourse } from '../../scripts/course.mjs'

const { course } = readCourse()
const index = indexOf(course)
const noon = (key) => new Date(`${key}T12:00:00`)
const ids = [...index.keys()]

test('fixing an old mistake pays most, repeating a known answer pays least', () => {
  const state = empty()
  assert.equal(recordAnswer(state, 'a', true, true, noon('2026-12-01')), PAY.fresh)
  assert.equal(recordAnswer(state, 'a', true, true, noon('2026-12-01')), PAY.known)
  assert.equal(recordAnswer(state, 'b', false, true, noon('2026-12-01')), 0)
  assert.equal(recordAnswer(state, 'b', true, false, noon('2026-12-01')), PAY.second)
  assert.equal(recordAnswer(state, 'b', true, true, noon('2026-12-02')), PAY.due)
  assert.ok(PAY.due > PAY.fresh && PAY.fresh > PAY.second && PAY.second > PAY.known)
  assert.deepEqual([state.days['2026-12-01'].right, state.days['2026-12-01'].answered], [2, 4])
})

test('a freed bug is counted on the day it leaves', () => {
  const state = empty()
  recordAnswer(state, 'a', false, true, noon('2026-12-01'))
  for (const key of ['2026-12-02', '2026-12-05', '2026-12-12']) recordAnswer(state, 'a', true, true, noon(key))
  assert.equal(state.days['2026-12-12'].freed, 1)
  assert.equal(state.days['2026-12-05'].freed, 0)
})

test('missingFor counts down to the next level', () => {
  const state = empty()
  const topic = course.subjects[0].topics[0]
  const first = topic.tasks.filter((task) => task.level === 1)
  const need = missingFor(state, topic)
  assert.ok(need > 0 && need <= first.length)
  recordAnswer(state, first[0].id, true, true)
  assert.equal(missingFor(state, topic), need - 1)
  for (const task of topic.tasks) recordAnswer(state, task.id, true, true)
  assert.equal(missingFor(state, topic), 0)
})

test('ranks rise with crumbs and never fall when she buys something', () => {
  assert.ok(RANKS.every(([from], i) => i === 0 || from > RANKS[i - 1][0]))
  assert.equal(rankOf(0).at, 0)
  assert.equal(rankOf(RANKS.at(-1)[0] + 5).next, null)
  const state = empty()
  dayOf(state, '2026-12-01').crumbs = 200
  assert.equal(buy(state, 'poempel', '2026-12-01'), false, 'too expensive')
  assert.equal(buy(state, 'krone', '2026-12-01'), false, 'only with its badge')
  assert.equal(buy(state, 'party', '2026-12-01'), true)
  assert.equal(buy(state, 'party', '2026-12-01'), false, 'not twice')
  assert.deepEqual([wallet(state), totalCrumbs(state), lookOf(state).hat], [120, 200, 'party'])
  wear(state, 'party')
  assert.equal(lookOf(state).hat, '', 'a second tap takes it off')
  wear(state, 'gold')
  assert.equal(lookOf(state).shell, 'rot', 'cannot wear what she does not own')
  assert.ok(WARDROBE.filter((item) => item.badge).every((item) => BADGES.some((badge) => badge.id === item.badge)))
})

test('the errand is the same all day, changes over the week, and pays once', () => {
  const state = empty()
  const seen = new Set(Array.from({ length: 5 }, (_, i) => questOf(state, plus('2026-12-01', i)).id))
  assert.equal(seen.size, 5)
  const key = Array.from({ length: 5 }, (_, i) => plus('2026-12-01', i)).find((date) => questOf(state, date).id === 'reihe')
  assert.equal(claimQuest(state, key), 0)
  recordRun(state, 6, noon(key))
  assert.equal(claimQuest(state, key), 30)
  assert.equal(claimQuest(state, key), 0)
  assert.equal(totalCrumbs(state), 30)
})

test('the cookie tin opens once a day, after the whole note, and is never empty', () => {
  const state = empty()
  const key = '2026-12-01'
  assert.equal(tinReady(state, [{ done: true }], key), false, 'not without a round')
  recordRound(state, 'topic', noon(key))
  assert.equal(tinReady(state, [{ done: true }, { done: false }], key), false)
  assert.equal(tinReady(state, [{ done: true }], key), true)
  const won = openTin(state, key, () => 0.5)
  assert.ok(won >= 20 && won <= 60)
  assert.equal(openTin(state, key, () => 0), won, 'no second try')
  assert.equal(tinReady(state, [{ done: true }], key), false)
  assert.equal(openTin(empty(), key, () => 0), 150)
})

test('the stamp minute touches no level, bug or lamp, and only a better score pays', () => {
  const state = empty()
  assert.deepEqual(recordBlitz(state, 12, '2026-12-01'), { crumbs: 12, before: 0, record: true })
  assert.deepEqual(recordBlitz(state, 9, '2026-12-01'), { crumbs: 0, before: 12, record: false })
  assert.equal(recordBlitz(state, 15, '2026-12-01').crumbs, 3)
  assert.deepEqual([state.answers, state.days['2026-12-01'].rounds], [{}, 0])
})

test('weeks start on Monday and add up', () => {
  assert.equal(monday('2026-12-27'), '2026-12-21')
  assert.equal(monday('2026-12-21'), '2026-12-21')
  const state = empty()
  recordAnswer(state, 'a', true, true, noon('2026-12-21'))
  recordAnswer(state, 'b', true, true, noon('2026-12-20'))
  recordRound(state, 'topic', noon('2026-12-21'))
  const [now, last] = weeks(state, '2026-12-27')
  assert.deepEqual([now.right, now.lit, last.right, last.lit], [1, 1, 1, 0])
})

test('the opponent stays for a week, then the next one comes', () => {
  assert.equal(foeOf('2026-12-21'), foeOf('2026-12-27'))
  assert.equal(new Set(Array.from({ length: 6 }, (_, i) => foeOf(plus('2026-12-21', 7 * i)).name)).size, FOES.length)
  assert.deepEqual(FOES.map((who) => who.theme).sort(), course.subjects.map((subject) => subject.theme).sort())
})

test('a fight brings back old mistakes first, without doubles', () => {
  const state = empty()
  const today = '2026-12-21'
  assert.equal(fightOpen(state, index), false)
  const wrong = ids.slice(0, 4)
  for (const id of wrong) recordAnswer(state, id, false, true, noon('2026-12-10'))
  for (const id of ids.slice(4, 30)) recordAnswer(state, id, true, true, noon('2026-12-10'))
  assert.equal(fightOpen(state, index), true)
  assert.equal(dueBugs(state, index, today).length, 4)
  const round = fightRound(state, course, index, today)
  assert.equal(round.length, FIGHT)
  assert.equal(new Set(round).size, FIGHT)
  assert.ok(wrong.every((id) => round.includes(id)))
  assert.ok(round.every((id) => state.answers[id]), 'only things she has seen')
})

test('four mistakes, all put right, still win; losing keeps the best try', () => {
  const power = powerOf(FIGHT)
  assert.ok(6 * damage(true, true, false) + 4 * damage(true, false, true) >= power)
  assert.ok(5 * damage(true, true, false) + 5 * damage(true, false, true) < power)
  const state = empty()
  recordFight(state, '2026-12-22', 9, false)
  recordFight(state, '2026-12-23', 4, false)
  assert.deepEqual(fightOf(state, '2026-12-27'), { score: 9, won: false })
  recordFight(state, '2026-12-24', 16, true)
  recordFight(state, '2026-12-25', 3, false)
  assert.equal(fightOf(state, '2026-12-27').won, true)
  assert.equal(fightOf(state, '2026-12-28'), null)
})

test('badges come once and stay', () => {
  const state = empty()
  assert.deepEqual(earn(state, course, '2026-12-01'), [])
  recordRound(state, 'topic', noon('2026-12-01'), { perfect: true })
  assert.deepEqual(earn(state, course, '2026-12-01').map((badge) => badge.id), ['start', 'sauber'])
  assert.deepEqual(earn(state, course, '2026-12-01'), [])
  recordRound(state, 'topic', noon('2026-12-10'))
  assert.deepEqual(earn(state, course, '2026-12-10').map((badge) => badge.id), ['zurueck'])
  assert.equal(new Set(BADGES.map((badge) => badge.id)).size, BADGES.length)
})

test('old saves still load, and two devices merge without losing or doubling rewards', () => {
  const old = clean({ version: 1, days: { '2026-12-01': { rounds: 2, crumbs: 70, answered: 9, kinds: { topic: 2 } } } })
  assert.deepEqual([totalCrumbs(old), old.days['2026-12-01'].tin, old.settings.look], [70, 0, { hat: '', shell: 'rot' }])
  const phone = empty()
  const laptop = empty()
  for (const state of [phone, laptop]) dayOf(state, '2026-12-01').crumbs = 200
  dayOf(phone, '2026-12-01').tin = 40
  dayOf(laptop, '2026-12-01').tin = 40
  buy(phone, 'pudel', '2026-12-02')
  buy(laptop, 'party', '2026-12-03')
  earn(phone, course, '2026-12-02')
  recordFight(laptop, '2026-12-22', 16, true)
  const both = merge(phone, fromBackup(toBackup(laptop)))
  assert.equal(totalCrumbs(both), 240)
  assert.deepEqual(Object.keys(both.bought).sort(), ['party', 'pudel'])
  assert.equal(wallet(both), 10)
  assert.equal(fightOf(both, '2026-12-22').won, true)
  assert.deepEqual(clean({ version: 1, badges: { x: 'nope' }, bought: [], fights: { bad: {} }, settings: { look: { hat: '<b>', shell: 7 } } }), empty())
  assert.equal(bugs(both, index, '2026-12-22').length, 0)
})
