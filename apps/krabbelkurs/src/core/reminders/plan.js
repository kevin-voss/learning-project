// Which reminders to book after an activity. Every new activity replaces the whole list,
// so nothing rings after she has already studied. The server needs no memory for this.
import { day, plus } from '../dates.js'

const HOUR = 3600000
const GAP = 2 * HOUR // never two reminders closer than this
const PER_DAY = 3
const LIMIT = 6.9 * 24 * HOUR // the free delivery plan keeps a message for 7 days

const at = (key, hour, minute = 0) => new Date(`${key}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00`)

export function outsideQuiet(date, { quietFrom, quietTo }) {
  const key = day(date)
  if (date.getHours() < quietTo) return at(key, quietTo)
  if (date.getHours() >= quietFrom) return at(plus(key, 1), quietTo)
  return date
}

// sent: how many reminders have already arrived today.
export function planReminders(state, now = new Date(), sent = 0) {
  const settings = state.settings.reminders
  if (!settings.on) return []
  const today = day(now)
  const [hour, minute] = settings.evening.split(':').map(Number)
  const since = state.activity.since ?? 0
  const goalAt = state.activity.goalAt ? new Date(state.activity.goalAt) : now
  // Opened without learning: at least an hour of peace, and after a missed portion the full wait again.
  const next = goalAt.getTime() + settings.every * HOUR
  const goalTime = new Date(next > now.getTime() ? Math.max(next, now.getTime() + HOUR) : now.getTime() + settings.every * HOUR)
  const wishes = [
    { kind: 'goal', time: goalTime, left: Math.max(1, settings.goal - since) },
    { kind: 'away', time: new Date(now.getTime() + settings.away * HOUR), left: settings.goal },
  ]
  if (!(state.days[today]?.rounds > 0)) wishes.push({ kind: 'lamp', time: at(today, hour, minute), left: settings.goal })
  // Ignored reminders get rarer, not louder: tomorrow, day 3, day 6, then silence.
  wishes.push({ kind: 'lamp', time: at(plus(today, 1), hour, minute), left: settings.goal })
  for (const days of [3, 6]) wishes.push({ kind: 'back', time: at(plus(today, days), hour, minute), left: settings.goal })

  const strength = { goal: 0, away: 1, lamp: 2, back: 2 }
  const planned = wishes
    .map((wish) => ({ ...wish, time: outsideQuiet(wish.time, settings) }))
    .filter((wish) => wish.time > now && wish.time - now < LIMIT)
    .sort((a, b) => a.time - b.time)
  const kept = []
  for (const wish of planned) {
    const last = kept.at(-1)
    if (!last || wish.time - last.time >= GAP) kept.push(wish)
    else if (strength[wish.kind] > strength[last.kind]) kept[kept.length - 1] = wish
  }
  // Too many for one day: the stronger ones stay.
  const allowed = kept.filter((wish) => {
    const key = day(wish.time)
    const better = kept.filter((other) => day(other.time) === key && (strength[other.kind] > strength[wish.kind] || (strength[other.kind] === strength[wish.kind] && other.time < wish.time)))
    return better.length < PER_DAY - (key === today ? sent : 0)
  })
  return allowed.map(({ kind, time, left }) => ({ kind, at: time.toISOString(), left }))
}
