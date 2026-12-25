// Progress on this device. Only facts are stored; streak, levels and due bugs are calculated.
import { COUNTS } from './progress.js'

export const KEY = 'krabbelkurs:becky:v1'
const COPY = `${KEY}:copy`
const HEAD = 'KRABBELKURS 1'
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/
const DATE = /^\d{4}-\d{2}-\d{2}$/

export const DEFAULTS = {
  tone: 'frech',
  sound: false,
  look: { hat: '', shell: 'rot' }, // what Semi wears
  exams: {}, // subject id → { date, time }, when she changed a date
  reminders: { on: false, every: 4, goal: 5, away: 8, evening: '18:30', quietFrom: 21, quietTo: 9 },
}

export const empty = () => ({ version: 1, answers: {}, days: {}, skips: {}, bosses: {}, fights: {}, badges: {}, bought: {}, activity: {}, settings: structuredClone(DEFAULTS) })

const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value)
const isTime = (value) => typeof value === 'string' && !Number.isNaN(Date.parse(value))
const count = (value) => (Number.isFinite(value) && value > 0 ? Math.floor(value) : 0)
const entries = (value, keep) => Object.fromEntries(Object.entries(isObject(value) ? value : {}).filter(([key, item]) => key !== '__proto__' && isObject(item) && keep(key, item)))

// Anything read from storage or a backup file goes through here, so a damaged entry never reaches a screen.
export function clean(raw) {
  const state = empty()
  if (!isObject(raw)) return state
  for (const [id, a] of Object.entries(entries(raw.answers, (_, item) => isTime(item.at)))) {
    state.answers[id] = { right: count(a.right), wrong: count(a.wrong), ok: a.ok === true, at: a.at }
    if (DATE.test(a.due) && [0, 1, 2].includes(a.step)) Object.assign(state.answers[id], { step: a.step, due: a.due })
  }
  for (const [key, d] of Object.entries(entries(raw.days, (name) => DATE.test(name)))) {
    const kinds = Object.fromEntries(Object.entries(isObject(d.kinds) ? d.kinds : {}).map(([kind, n]) => [kind, count(n)]))
    state.days[key] = { ...Object.fromEntries(COUNTS.map((name) => [name, count(d[name])])), kinds }
  }
  for (const part of ['skips', 'badges', 'bought']) state[part] = Object.fromEntries(Object.entries(isObject(raw[part]) ? raw[part] : {}).filter(([key, date]) => key !== '__proto__' && DATE.test(date)))
  for (const [key, fight] of Object.entries(entries(raw.fights, (name) => DATE.test(name)))) state.fights[key] = { score: count(fight.score), won: fight.won === true }
  state.bosses = entries(raw.bosses, (_, item) => isTime(item.at) && Number.isFinite(item.score))
  if (isObject(raw.activity)) {
    for (const key of ['openedAt', 'goalAt']) if (isTime(raw.activity[key])) state.activity[key] = raw.activity[key]
    state.activity.since = count(raw.activity.since)
  }
  if (isObject(raw.settings)) {
    const { tone, sound, look, reminders } = raw.settings
    if (['nett', 'frech', 'amt'].includes(tone)) state.settings.tone = tone
    state.settings.sound = sound === true
    if (isObject(look)) for (const slot of ['hat', 'shell']) if (/^[a-z]{0,20}$/.test(look[slot])) state.settings.look[slot] = look[slot]
    for (const [id, exam] of Object.entries(entries(raw.settings.exams, (_, item) => DATE.test(item.date)))) {
      state.settings.exams[id] = { date: exam.date, time: TIME.test(exam.time) ? exam.time : '' }
    }
    if (isObject(reminders)) {
      const own = state.settings.reminders
      own.on = reminders.on === true
      for (const [key, min, max] of [['every', 2, 12], ['goal', 1, 50], ['away', 4, 48], ['quietFrom', 18, 24], ['quietTo', 5, 12]]) {
        if (Number.isInteger(reminders[key]) && reminders[key] >= min && reminders[key] <= max) own[key] = reminders[key]
      }
      if (TIME.test(reminders.evening)) own.evening = reminders.evening
    }
  }
  return state
}

function parse(text) {
  try {
    const value = JSON.parse(text)
    return isObject(value) && value.version === 1 ? clean(value) : null
  } catch {
    return null
  }
}

// Written by a newer version of the app: never overwrite that.
const isNewer = (text) => { try { return JSON.parse(text)?.version > 1 } catch { return false } }

export function createStore(storage, today) {
  let memory = null // used when the browser refuses to save (private mode)
  const get = (key) => { try { return storage.getItem(key) } catch { return null } }
  const read = () => memory ?? parse(get(KEY)) ?? parse(get(COPY)) ?? empty()
  return {
    read,
    get saved() { return memory === null },
    // Reads the newest saved state first, so two open tabs do not overwrite each other.
    update(change) {
      const stored = parse(get(KEY))
      const state = memory && stored ? merge(memory, stored) : read()
      const next = change(state) ?? state
      try {
        const before = storage.getItem(KEY)
        if (isNewer(before)) throw new Error('Saved by a newer version')
        if (before && parse(before) && storage.getItem(`${COPY}:day`) !== today()) {
          storage.setItem(COPY, before)
          storage.setItem(`${COPY}:day`, today())
        }
        storage.setItem(KEY, JSON.stringify(next))
        memory = null
      } catch {
        memory = next
      }
      return next
    },
  }
}

// Two devices: the newer answer wins, and every day from both sides counts.
export function merge(mine, theirs) {
  const result = structuredClone(mine)
  for (const [id, answer] of Object.entries(theirs.answers)) {
    if (!result.answers[id] || Date.parse(answer.at) > Date.parse(result.answers[id].at)) result.answers[id] = answer
  }
  for (const [key, other] of Object.entries(theirs.days)) {
    const own = result.days[key]
    if (!own) { result.days[key] = other; continue }
    for (const field of COUNTS) own[field] = Math.max(own[field], other[field])
    for (const [kind, n] of Object.entries(other.kinds)) own.kinds[kind] = Math.max(own.kinds[kind] ?? 0, n)
  }
  for (const part of ['skips', 'badges', 'bought']) for (const [id, date] of Object.entries(theirs[part])) if (!result[part][id] || date < result[part][id]) result[part][id] = date
  for (const [key, fight] of Object.entries(theirs.fights)) if (!result.fights[key] || fight.score > result.fights[key].score) result.fights[key] = fight
  for (const [id, boss] of Object.entries(theirs.bosses)) if (!result.bosses[id] || boss.score > result.bosses[id].score) result.bosses[id] = boss
  result.settings.exams = { ...theirs.settings.exams, ...mine.settings.exams }
  return result
}

export const toBackup = (state) => `${HEAD}\n${JSON.stringify(state)}`
export function fromBackup(text) {
  const [head, ...rest] = String(text).replace(/^\uFEFF/, '').split(/\r?\n/)
  return head.trim() === HEAD ? parse(rest.join('\n')) : null
}
