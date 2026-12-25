// The opponent of the week: ten questions from old mistakes and older topics. Losing costs nothing.
import { between } from '../dates.js'
import { bugs } from '../progress.js'
import { mixedRound, shuffle } from '../round.js'
import { monday } from './day.js'

export const FIGHT = 10
export const HIT = { crit: 4, hit: 2, late: 1 }
// theme picks the drawing. Each one has an entrance, taunts for a miss, groans for a hit, and last words.
export const FOES = [
  { theme: 'staat', name: 'Der Paragrafenreiter', enter: 'Ich reite ein. Gemäß Absatz 3.', taunts: ['Einspruch! Stattgegeben. Von mir.', 'Das steht so nirgends. Ich habe nachgesehen.', 'Frist versäumt, Pferd gewinnt.'], ouch: ['Nicht der Kommentar!', 'Mein schöner Absatz!', 'Das war verhältnismäßig hart.'], down: 'Ich gehe in Revision. Zu Fuß.' },
  { theme: 'informatik', name: 'Kurzschluss-Kurt', enter: 'Bzzt. Ich bin geladen.', taunts: ['Undefinierter Zustand. Bei dir.', 'Hast du es mal mit Ausschalten versucht?', 'Null. Nicht Eins. Null.'], ouch: ['Au, mein Flipflop!', 'Bit gekippt!', 'Wer hat da geerdet?'], down: 'Sicherung raus. Gute Nacht.' },
  { theme: 'mathe', name: 'Die böse Wurzel', enter: 'Zieh mich doch.', taunts: ['Trivial. Für mich.', 'Der Beweis bleibt dem Leser überlassen.', 'Knapp daneben ist auch eine Menge.'], ouch: ['Das war nicht rational!', 'Ich werde gekürzt!', 'Widerspruch!'], down: 'Was zu beweisen war. Leider.' },
  { theme: 'java', name: 'Der NullPointer', enter: 'Ich zeige auf nichts. Und auf dich.', taunts: ['Exception in thread "Becky".', 'Hier fehlt ein Semikolon. Oder alles.', 'Endlosschleife? Ich habe Zeit.'], ouch: ['Wer fängt mich ab?!', 'catch! Nein, aua!', 'Mein Stack!'], down: 'Process finished with exit code 0.' },
  { theme: 'verwaltung', name: 'Formular 08/15-B', enter: 'Bitte in dreifacher Ausfertigung verlieren.', taunts: ['Dafür bin ich nicht zuständig.', 'Es fehlt Anlage C. Es fehlt immer Anlage C.', 'Bitte ziehen Sie eine Nummer.'], ouch: ['Nicht lochen!', 'Mein Durchschlag!', 'Das gibt einen Vermerk!'], down: 'Vorgang abgeschlossen. Ablage P.' },
  { theme: 'polizei', name: 'Der Rückfrager', enter: 'Eine kurze Rückfrage. Oder neun.', taunts: ['Und die Rechtsgrundlage?', 'Können Sie das genauer ausführen?', 'Folie 16 habe ich nicht verstanden.'], ouch: ['Das … war eine gute Antwort.', 'Keine weiteren Fragen? Doch!', 'Moment, ich notiere.'], down: 'Danke. Das beantwortet alles.' },
]
export const foeOf = (key) => FOES[((between('2026-01-05', monday(key)) / 7) % FOES.length + FOES.length) % FOES.length]
export const powerOf = (questions) => Math.round(questions * 1.6)
export const fightOf = (state, key) => state.fights[monday(key)] ?? null
// He shows up once there is something to repeat.
export const fightOpen = (state, index) => Object.keys(state.answers).filter((id) => index.has(id)).length >= FIGHT

export function fightRound(state, course, index, today, random = Math.random) {
  const open = bugs(state, index, today).map((bug) => bug.id) // due ones first
  const old = shuffle(Object.keys(state.answers).filter((id) => index.has(id) && !state.answers[id].due), random)
    .sort((a, b) => state.answers[a].at.slice(0, 10).localeCompare(state.answers[b].at.slice(0, 10)))
  const ids = [...open.slice(0, 6), ...old, ...open.slice(6), ...mixedRound(state, course, today, random)]
  return shuffle([...new Set(ids)].slice(0, FIGHT), random)
}
// damage: a first right answer hits, an old mistake put right hits double, a second try still scratches.
export const damage = (ok, first, wasBug) => (!ok ? 0 : !first ? HIT.late : wasBug ? HIT.crit : HIT.hit)
export function recordFight(state, key, score, won) {
  const old = fightOf(state, key)
  if (!old || (won && !old.won) || score > old.score) state.fights[monday(key)] = { score: Math.max(score, old?.score ?? 0), won: won || Boolean(old?.won) }
}
