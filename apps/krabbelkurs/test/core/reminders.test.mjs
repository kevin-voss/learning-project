import assert from 'node:assert/strict'
import { test } from 'node:test'
import { planReminders } from '../../src/core/reminders/plan.js'
import { recordAnswer, recordRound } from '../../src/core/progress.js'
import { empty } from '../../src/core/store.js'

const active = (now, answers = 5) => {
  const state = empty()
  state.settings.reminders.on = true
  for (let i = 0; i < answers; i += 1) recordAnswer(state, `t/${i}`, true, true, now)
  if (answers) recordRound(state, 'topic', now)
  return state
}
const local = (iso) => { const d = new Date(iso); return `${d.getDate()}. ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }
const show = (list) => list.map((r) => `${r.kind} ${local(r.at)}`)

test('off means nothing is booked', () => assert.deepEqual(planReminders(empty()), []))

test('goal after 4 hours, away after 8, then rarer', () => {
  const now = new Date('2026-12-27T10:00:00')
  assert.deepEqual(show(planReminders(active(now), now)), ['goal 27. 14:00', 'away 27. 18:00', 'lamp 28. 18:30', 'back 30. 18:30', 'back 2. 18:30'])
})

test('a half-finished goal asks for the rest only', () => {
  const now = new Date('2026-12-27T10:00:00')
  assert.equal(planReminders(active(now, 3), now)[0].left, 2)
})

test('nothing during quiet hours, and nothing doubled the next morning', () => {
  const now = new Date('2026-12-27T19:00:00')
  assert.deepEqual(show(planReminders(active(now), now)), ['away 28. 09:00', 'lamp 28. 18:30', 'back 30. 18:30', 'back 2. 18:30'])
})

test('only opened today: the evening lamp reminder is there', () => {
  const now = new Date('2026-12-27T12:00:00')
  const list = planReminders(active(now, 0), now)
  assert.ok(show(list).includes('lamp 27. 18:30') || show(list).includes('lamp 27. 20:00'))
})

test('every plan keeps its distance, stays awake-time and within seven days', () => {
  for (let hour = 0; hour < 24; hour += 1) {
    for (const answers of [0, 2, 5, 11]) {
      const now = new Date(2026, 11, 27, hour, 17)
      const list = planReminders(active(now, answers), now)
      assert.ok(list.length >= 3 && list.length <= 6)
      const perDay = {}
      list.forEach((r, i) => {
        const time = new Date(r.at)
        assert.ok(time.getHours() >= 9 && (time.getHours() < 21), `${hour}h: ${local(r.at)}`)
        assert.ok(time - now < 7 * 86400000 && time > now)
        if (i) assert.ok(time - new Date(list[i - 1].at) >= 2 * 3600000)
        perDay[time.getDate()] = (perDay[time.getDate()] ?? 0) + 1
      })
      assert.ok(Math.max(...Object.values(perDay)) <= 3)
    }
  }
})

test('opening the app again and again without learning never gives more than three a day', () => {
  for (const learned of [null, '2026-12-26T12:00:00', '2026-12-27T09:00:00']) {
    const state = learned ? active(new Date(learned)) : active(new Date('2026-12-27T08:00:00'), 0)
    let now = new Date('2026-12-27T09:01:00')
    const rang = []
    while (now.getDate() === 27) {
      const next = new Date(planReminders(state, now, rang.length)[0].at)
      if (next.getDate() !== 27) break
      rang.push(next)
      now = new Date(next.getTime() + 120000) // she taps it and closes the app again
    }
    assert.ok(rang.length <= 3, `${learned}: ${rang.map((time) => local(time)).join(', ')}`)
  }
})
