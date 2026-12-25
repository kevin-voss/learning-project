// The extras of a day: Semi's errand, the cookie tin, the stamp minute, and the week against past weeks.
import { between, plus } from '../dates.js'
import { dayOf, emptyDay } from '../progress.js'

export const QUEST_PAY = 30
const QUESTS = [
  { id: 'reihe', title: '5 Richtige am Stück', goal: 5, now: (d) => d.best },
  { id: 'treffer', title: '10 auf Anhieb richtig', goal: 10, now: (d) => d.right },
  { id: 'sauber', title: 'Eine Runde ohne Fehler, ab 5 Fragen', goal: 1, now: (d) => d.perfect },
  { id: 'stempel', title: '12 Treffer in der Stempelstunde', goal: 12, now: (d) => d.blitz },
  { id: 'wechsel', title: 'Zwei verschiedene Runden', goal: 2, now: (d) => Object.keys(d.kinds).length },
]
// The same errand all day, on every device.
export function questOf(state, key) {
  const quest = QUESTS[(((between('2026-01-01', key) * 3) % QUESTS.length) + QUESTS.length) % QUESTS.length]
  const entry = state.days[key] ?? emptyDay()
  const now = Math.min(quest.goal, quest.now(entry))
  return { id: quest.id, title: quest.title, goal: quest.goal, now, done: now >= quest.goal, paid: entry.quest > 0 }
}
export function claimQuest(state, key) {
  const quest = questOf(state, key)
  if (!quest.done || quest.paid) return 0
  dayOf(state, key).quest = QUEST_PAY
  return QUEST_PAY
}

// The tin opens once a day, when the note is ticked off. How much is inside is a surprise; it is never empty.
export const tinReady = (state, plan, key) => plan.every((item) => item.done) && state.days[key]?.rounds > 0 && !state.days[key].tin
export function openTin(state, key, random = Math.random) {
  const entry = dayOf(state, key)
  if (!entry.tin) entry.tin = random() < 0.12 ? 150 : 20 + 5 * Math.floor(random() * 9)
  return entry.tin
}

// The stamp minute pays little and proves nothing: it never touches levels or bugs, and it does not light the lamp.
export const BLITZ_PAY = 1
export function recordBlitz(state, score, key) {
  const before = bestBlitz(state)
  const entry = dayOf(state, key)
  const crumbs = Math.max(0, score - entry.blitz) * BLITZ_PAY // only what beats today's best pays
  entry.crumbs += crumbs
  entry.blitz = Math.max(entry.blitz, score)
  return { crumbs, before, record: score > before }
}
export const bestBlitz = (state) => Math.max(0, ...Object.values(state.days).map((entry) => entry.blitz))

export const monday = (key) => plus(key, -((new Date(`${key}T12:00:00`).getDay() + 6) % 7))
// This week and the ones before, newest first.
export function weeks(state, today, many = 5) {
  return Array.from({ length: many }, (_, back) => {
    const from = plus(monday(today), -7 * back)
    const days = Array.from({ length: 7 }, (_, i) => ({ key: plus(from, i), ...(state.days[plus(from, i)] ?? emptyDay()) }))
    const sum = (name) => days.reduce((total, entry) => total + entry[name], 0)
    return { from, days, lit: days.filter((entry) => entry.rounds > 0).length, right: sum('right'), freed: sum('freed'), best: Math.max(...days.map((entry) => entry.best)) }
  })
}
