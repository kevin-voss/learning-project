// Cards for the stamp minute: short claims made from the stamp and swipe tasks. They never change her progress.
import { shuffled } from '../../tasks/shared.js'

export const ENOUGH = 40 // below this, first-level cards of other topics help out
export const LONGEST = { text: 100, all: 120 } // letters she can read in a few seconds

// "keine Tautologie" and "Fehler" are poor claims: stamping them "Quatsch" would be a double no.
const NO = /\b(nicht|kein\w*|kaum|weder|ohne|falsch|false|fehler)\b/i
const FLIPPED = /\b(niemand|verfehlt)\b/i // the question itself is a no
const VAGUE = /^O\(| oder / // O(log n) is also O(n), and "Planung oder Ziel" is no single answer
const VERB = /^(kompiliert|läuft|wird) ?/
const ADJECTIVE = /^(?!.*en$)[a-zäöüß][a-zäöüß ]*ℕ?$/ // "prim", "immer gerade", "in ℕ", but not "tauschen"

function claim(item, bin) {
  if (VERB.test(bin)) return `${item} ${bin}`
  if (ADJECTIVE.test(bin)) return `${item} ist ${bin}`
  return `${item}${/[→⇒]/.test(item) ? ':' : ' →'} ${bin}`
}
const fits = (text, context) => text.length <= LONGEST.text && text.length + context.length <= LONGEST.all

// What she has to know before the claim makes sense. Pure instructions go, and so does "Grundrecht oder Staatsziel?".
function setting(prompt, bins = []) {
  const kept = prompt.split(/(?<=[.?!])\s+/).filter((part) => !/^(Sortiere|Achte|Vorsicht)/.test(part)).join(' ')
  const rest = bins.reduce((text, bin) => text.replace(bin, ''), kept)
  return /^(oder|[\s,?.])*$/.test(rest) ? '' : kept
}
function fromStamp(task) {
  const source = task.prompt.match(/\blaut [^?]+/)?.[0]
  const context = source ? `L${source.slice(1)}` : task.prompt.replace(/\s*Stimmt [^?]*\?/, '')
  return fits(task.statement, context) ? [{ id: task.id, context, truth: task.truth, texts: { [task.truth]: task.statement } }] : []
}
// An item of a "no" bin can only be claimed wrongly. All others can go either way, so truth stays open.
function fromSwipe(task, random) {
  const good = task.bins.filter((bin) => !NO.test(bin))
  if (!good.length || FLIPPED.test(task.prompt) || task.bins.some((bin) => VAGUE.test(bin))) return []
  const context = setting(task.prompt, task.bins)
  return task.items.flatMap(([item, at], i) => {
    const own = task.bins[at]
    const [other] = shuffled(good.filter((bin) => bin !== own), random)
    const texts = { ...(good.includes(own) && { true: claim(item, own) }), ...(other && { false: claim(item, other) }) }
    if (!Object.values(texts).every((text) => fits(text, context))) return []
    return [{ id: `${task.id}#${i}`, context, truth: texts.true && texts.false ? null : Boolean(texts.true), texts, answer: own }]
  })
}
function fromTopic(subject, topic, random, level = 3) {
  return topic.tasks.filter((task) => task.level <= level && !task.code).flatMap((task) => {
    const cards = task.type === 'stamp' ? fromStamp(task) : task.type === 'swipe' ? fromSwipe(task, random) : []
    return cards.map((card) => ({ ...card, why: task.why, source: task.source, subject: subject.name, theme: subject.theme }))
  })
}

export const taskOf = (card) => card.id.split('#')[0]
// Keeps the order as far as possible, but never deals two cards of one task in a row.
function apart(cards) {
  const left = [...cards]
  const count = new Map()
  for (const card of left) count.set(taskOf(card), (count.get(taskOf(card)) ?? 0) + 1)
  const out = []
  while (left.length) {
    const last = out.length ? taskOf(out.at(-1)) : ''
    const crowd = [...count].find(([task, many]) => task !== last && many * 2 > left.length)?.[0]
    const at = left.findIndex((card) => (crowd ? taskOf(card) === crowd : taskOf(card) !== last))
    const [card] = left.splice(Math.max(0, at), 1)
    count.set(taskOf(card), count.get(taskOf(card)) - 1)
    out.push(card)
  }
  return out
}

export function blitzCards(state, course, random = Math.random) {
  const topics = course.subjects.flatMap((subject) => subject.topics.map((topic, at) => ({ subject, topic, at, started: topic.tasks.some((task) => state.answers[task.id]) })))
  const own = topics.filter((item) => item.started).flatMap(({ subject, topic }) => fromTopic(subject, topic, random))
  const extra = []
  for (const { subject, topic } of topics.filter((item) => !item.started).sort((a, b) => a.at - b.at)) {
    if (own.length + extra.length >= ENOUGH) break
    extra.push(...fromTopic(subject, topic, random, 1))
  }
  const cards = [...shuffled(own, random), ...shuffled(extra, random)]
  // The open ones fill up whatever is missing for half true, half false.
  const open = shuffled(cards.filter((card) => card.truth === null), random)
  const missing = Math.round(cards.length / 2) - cards.filter((card) => card.truth).length
  open.forEach((card, i) => { card.truth = i < missing })
  return apart(cards).map(({ texts, answer, ...card }) => ({ ...card, text: texts[card.truth], answer: card.truth ? '' : answer ?? '' }))
}
