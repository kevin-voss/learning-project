// What the saved facts mean: bugs, levels, readiness, streak. No screen code here.
import { between, day, plus } from './dates.js'

export const WAIT = [1, 3, 7] // a bug comes back after 1, 3 and 7 days
export const LEVELS = ['Verstehen', 'Üben', 'Klausurniveau']
const ENOUGH = 0.8

// What one day counts. right = right on the first try, best = longest run of right answers (a mistake put right in the same round counts),
// perfect = rounds without a mistake, tin and quest = extra crumbs, blitz = best score.
export const COUNTS = ['rounds', 'crumbs', 'answered', 'right', 'best', 'perfect', 'freed', 'blitz', 'tin', 'quest']
export const emptyDay = () => ({ ...Object.fromEntries(COUNTS.map((name) => [name, 0])), kinds: {} })
export function dayOf(state, key) {
  return (state.days[key] ??= emptyDay())
}

// Old mistakes pay most, things she already knows pay least. So easy repeats are no shortcut.
export const PAY = { due: 20, fresh: 10, second: 5, known: 3 }

// first = first try in this round. A second try earns crumbs but proves nothing.
export function recordAnswer(state, id, ok, first, now = new Date()) {
  const today = day(now)
  const entry = dayOf(state, today)
  const old = state.answers[id]
  const crumbs = !ok ? 0 : !first ? PAY.second : old?.due && old.due <= today ? PAY.due : old?.ok ? PAY.known : PAY.fresh
  entry.crumbs += crumbs
  entry.answered += 1
  if (first) {
    if (ok) entry.right += 1
    const a = (state.answers[id] ??= { right: 0, wrong: 0, ok: false, at: now.toISOString() })
    a[ok ? 'right' : 'wrong'] += 1
    a.ok = ok
    a.at = now.toISOString()
    if (!ok) Object.assign(a, { step: 0, due: plus(today, WAIT[0]) })
    else if (a.due && a.due <= today) {
      if (a.step + 1 < WAIT.length) Object.assign(a, { step: a.step + 1, due: plus(today, WAIT[a.step + 1]) })
      else { delete a.step; delete a.due; entry.freed += 1 }
    }
  }
  const goal = state.settings.reminders.goal
  state.activity.since = (state.activity.since ?? 0) + 1
  if (state.activity.since >= goal) Object.assign(state.activity, { since: 0, goalAt: now.toISOString() })
  return crumbs
}

// The longest run counts as soon as it happens, also when she leaves the round.
export function recordRun(state, run, now = new Date()) {
  const entry = dayOf(state, day(now))
  entry.best = Math.max(entry.best, run)
}
export function recordRound(state, kind, now = new Date(), { perfect = false } = {}) {
  const entry = dayOf(state, day(now))
  entry.rounds += 1
  if (perfect) entry.perfect += 1
  entry.kinds[kind] = (entry.kinds[kind] ?? 0) + 1
}

export function bugs(state, index, today) {
  return Object.entries(state.answers)
    .filter(([id, a]) => a.due && index.has(id))
    .map(([id, a]) => ({ id, step: a.step, due: a.due, days: Math.max(0, between(today, a.due)) }))
    .sort((a, b) => a.due.localeCompare(b.due) || a.id.localeCompare(b.id))
}
export const dueBugs = (state, index, today) => bugs(state, index, today).filter((bug) => bug.days === 0)

function levelDone(state, topic, level) {
  const tasks = topic.tasks.filter((task) => task.level === level)
  return tasks.length > 0 && tasks.filter((task) => state.answers[task.id]?.ok).length / tasks.length >= ENOUGH
}
// 0 to 3 levels, in order. The shortcut counts as the first two.
export function levelOf(state, topic) {
  let reached = 0
  while (reached < 3 && ((reached < 2 && state.skips[topic.id]) || levelDone(state, topic, reached + 1))) reached += 1
  return reached
}
// How many more right answers the next level needs. 0 when all three are done.
export function missingFor(state, topic) {
  const level = levelOf(state, topic) + 1
  const tasks = topic.tasks.filter((task) => task.level === level)
  return Math.max(0, Math.ceil(tasks.length * ENOUGH) - tasks.filter((task) => state.answers[task.id]?.ok).length)
}
export function readiness(state, subject) {
  const reached = subject.topics.reduce((sum, topic) => sum + levelOf(state, topic), 0)
  return Math.round((100 * reached) / (3 * subject.topics.length))
}
// Next stop: first bring every topic to level 1, then to 2, then to 3.
export function nextTopic(state, subject) {
  for (let level = 1; level <= 3; level += 1) {
    const at = subject.topics.findIndex((topic) => levelOf(state, topic) < level)
    if (at >= 0) return at
  }
  return subject.topics.length
}

// The lamp: one finished round lights a day. Two spare bulbs cover missed days;
// every seventh lit day gives one back.
// best and total never go down. spared = missed days a bulb covered.
export function streak(state, today) {
  const lit = Object.keys(state.days).filter((key) => key <= today && state.days[key].rounds > 0).sort()
  let run = 0
  let best = 0
  let bulbs = 2
  const spared = []
  if (lit.length) {
    for (let key = lit[0]; key <= today; key = plus(key, 1)) {
      if (state.days[key]?.rounds > 0) {
        run += 1
        best = Math.max(best, run)
        if (run % 7 === 0) bulbs = Math.min(2, bulbs + 1)
      } else if (key !== today) {
        if (run === 0) continue
        if (bulbs > 0) { bulbs -= 1; spared.push(key) } else { run = 0; bulbs = 2 }
      }
    }
  }
  return { count: run, lit: (state.days[today]?.rounds ?? 0) > 0, bulbs, best, total: lit.length, spared }
}
export const totalCrumbs = (state) => Object.values(state.days).reduce((sum, entry) => sum + entry.crumbs + entry.tin + entry.quest, 0)
