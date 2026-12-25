// Which tasks come next. Everything random goes through `random`, so tests can fix it.
import { between } from './dates.js'
import { dueBugs, levelOf, nextTopic } from './progress.js'

export const SIZE = { topic: 7, mixed: 8, bugs: 10, skip: 5, boss: 15 }
export const BOSS = { minutes: 20, pass: 0.8 }

export function indexOf(course) {
  const index = new Map()
  for (const subject of course.subjects) for (const topic of subject.topics) for (const task of topic.tasks) index.set(task.id, { task, topic, subject })
  return index
}

export function shuffle(list, random = Math.random) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

// New first, then last wrong, then the ones not seen for longest.
function byNeed(state, tasks, random) {
  const rank = (task) => { const a = state.answers[task.id]; return !a ? 0 : a.ok ? Date.parse(a.at) : 1 }
  return shuffle(tasks, random).sort((a, b) => rank(a) - rank(b))
}

// Takes from the front, but not more than two of one task type while others are left.
function varied(tasks, size) {
  const picked = []
  const rest = []
  const used = {}
  for (const task of tasks) {
    if (picked.length < size && (used[task.type] ?? 0) < 2) { picked.push(task); used[task.type] = (used[task.type] ?? 0) + 1 } else rest.push(task)
  }
  return [...picked, ...rest.slice(0, Math.max(0, size - picked.length))]
}
// The same type twice in a row feels like a form. Swap in a different one where possible.
function spread(tasks) {
  const out = [...tasks]
  for (let i = 1; i < out.length; i += 1) {
    if (out[i].type !== out[i - 1].type) continue
    const j = out.findIndex((task, at) => at > i && task.type !== out[i - 1].type)
    if (j > 0) [out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
const finish = (tasks, size) => spread(varied(tasks, size)).map((task) => task.id)

export function topicRound(state, topic, random = Math.random) {
  const level = Math.min(3, levelOf(state, topic) + 1)
  const need = byNeed(state, topic.tasks.filter((task) => task.level === level), random)
  const open = need.filter((task) => !state.answers[task.id]?.ok)
  const done = need.filter((task) => state.answers[task.id]?.ok)
  const others = byNeed(state, topic.tasks.filter((task) => task.level < level), random)
  return finish([...varied(open, SIZE.topic), ...done, ...others], SIZE.topic)
}
export function skipRound(state, topic, random = Math.random) {
  return finish(byNeed(state, topic.tasks.filter((task) => task.level >= 2), random), SIZE.skip)
}
export const bugRound = (state, index, today) => dueBugs(state, index, today).slice(0, SIZE.bugs).map((bug) => bug.id)

// Exam soon = more tasks from that subject. Without a date a subject counts as far away.
export function weight(subject, today) {
  if (!subject.exam?.date) return 1
  const days = between(today, subject.exam.date)
  return days < 0 ? 0.3 : days <= 7 ? 4 : days <= 21 ? 2.5 : 1.5
}
export function mixedRound(state, course, today, random = Math.random) {
  const pools = course.subjects.map((subject) => {
    const reach = Math.min(subject.topics.length, nextTopic(state, subject) + 1)
    const started = subject.topics.filter((topic, at) => at < reach || topic.tasks.some((task) => state.answers[task.id]))
    const tasks = started.flatMap((topic) => topic.tasks.filter((task) => task.level <= levelOf(state, topic) + 1))
    return { weight: weight(subject, today), tasks: byNeed(state, tasks, random), taken: 0 }
  }).filter((pool) => pool.tasks.length)
  const picked = []
  while (picked.length < SIZE.mixed && pools.some((pool) => pool.tasks.length)) {
    const pool = pools.filter((p) => p.tasks.length).sort((a, b) => a.taken / a.weight - b.taken / b.weight || random() - 0.5)[0]
    const types = new Set(picked.map((task) => task.type))
    const at = Math.max(0, pool.tasks.findIndex((task) => !types.has(task.type)))
    picked.push(...pool.tasks.splice(at, 1))
    pool.taken += 1
  }
  return spread(picked).map((task) => task.id)
}
export function bossRound(state, subject, random = Math.random) {
  const topics = shuffle(subject.topics, random).map((topic) => byNeed(state, topic.tasks.filter((task) => task.level === 3), random))
  const picked = []
  while (picked.length < SIZE.boss && topics.some((tasks) => tasks.length)) for (const tasks of topics) if (tasks.length && picked.length < SIZE.boss) picked.push(tasks.shift())
  return spread(picked).map((task) => task.id)
}

// The note on the desk: at most three things.
export function dailyPlan(state, course, index, today) {
  const kinds = state.days[today]?.kinds ?? {}
  const due = dueBugs(state, index, today).length
  const last = (subject) => Math.max(0, ...subject.topics.flatMap((topic) => topic.tasks.map((task) => Date.parse(state.answers[task.id]?.at ?? 0))))
  const open = course.subjects.filter((subject) => nextTopic(state, subject) < subject.topics.length)
  const subject = (open.length ? open : course.subjects).toSorted((a, b) => weight(b, today) - weight(a, today) || last(a) - last(b))[0]
  const topic = subject.topics[Math.min(nextTopic(state, subject), subject.topics.length - 1)]
  const plan = []
  if (due || kinds.bugs) plan.push({ kind: 'bugs', count: due, done: due === 0, minutes: Math.max(1, Math.round(Math.min(due, SIZE.bugs) * 0.7)) })
  plan.push({ kind: 'topic', subject: subject.id, topic: topic.id, done: Boolean(kinds.topic), minutes: 5 })
  plan.push({ kind: 'mixed', done: Boolean(kinds.mixed), minutes: 6 })
  return plan
}
