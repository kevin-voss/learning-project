// Badges. All of them are worked out from the saved facts; only the day she got one is stored.
import { between } from '../dates.js'
import { levelOf, readiness, streak } from '../progress.js'
import { BOSS } from '../round.js'
import { bestBlitz } from './day.js'

export function factsOf(state, course, today) {
  const days = Object.values(state.days)
  const lit = Object.keys(state.days).filter((key) => state.days[key].rounds > 0).sort()
  const sum = (name) => days.reduce((total, entry) => total + entry[name], 0)
  const topics = course.subjects.flatMap((subject) => subject.topics)
  const seen = new Set(Object.keys(state.answers))
  return {
    rounds: sum('rounds'), freed: sum('freed'), perfect: sum('perfect'),
    lamp: streak(state, today).best,
    run: Math.max(0, ...days.map((entry) => entry.best)),
    tins: days.filter((entry) => entry.tin > 0).length,
    blitz: bestBlitz(state),
    gold: topics.filter((topic) => levelOf(state, topic) === 3).length,
    skips: Object.keys(state.skips).length,
    subjects: course.subjects.filter((subject) => subject.topics.some((topic) => topic.tasks.some((task) => seen.has(task.id)))).length,
    allSubjects: course.subjects.length,
    half: Math.max(0, ...course.subjects.map((subject) => readiness(state, subject))),
    bosses: Object.values(state.bosses).filter((boss) => boss.score >= BOSS.pass * 100).length,
    fights: Object.values(state.fights).filter((fight) => fight.won).length,
    pause: Math.max(0, ...lit.slice(1).map((key, i) => between(lit[i], key) - 1)),
  }
}

// mark = what is printed in the middle of the stamp.
export const BADGES = [
  { id: 'start', mark: '1', title: 'Es werde Licht', text: 'Die erste Runde geschafft', done: (f) => f.rounds >= 1 },
  { id: 'woche', mark: '7', title: 'Eine Woche Strom', text: '7 Tage Lampe am Stück', done: (f) => f.lamp >= 7 },
  { id: 'monat', mark: '30', title: 'Dauerbrenner', text: '30 Tage Lampe am Stück', done: (f) => f.lamp >= 30 },
  { id: 'hundert', mark: '100', title: 'Kundin des Jahres', text: '100 Tage Lampe. Die Stadtwerke danken', done: (f) => f.lamp >= 100 },
  { id: 'zurueck', mark: '↩', title: 'Zurück ohne Attest', text: 'Nach einer Woche Pause wieder da', done: (f) => f.pause >= 7 },
  { id: 'zehn', mark: '×10', title: 'Lauf, Käfer, lauf', text: '10 Richtige am Stück', done: (f) => f.run >= 10 },
  { id: 'sauber', mark: '0', title: 'Fehlerfreies Formular', text: 'Eine Runde ab 5 Fragen ganz ohne Fehler', done: (f) => f.perfect >= 1 },
  { id: 'freiflug', mark: '↗', title: 'Erster Freiflug', text: 'Einen Bug aus dem Glas befreit', done: (f) => f.freed >= 1 },
  { id: 'schwarm', mark: '25', title: 'Schwarm-Beauftragte', text: '25 Bugs befreit', done: (f) => f.freed >= 25 },
  { id: 'rundgang', mark: '6/6', title: 'Rundgang durchs Haus', text: 'In jedem Fach etwas beantwortet', done: (f) => f.subjects >= f.allSubjects },
  { id: 'gold', mark: '★', title: 'Reif fürs Klausurheft', text: 'Ein Thema auf Klausurniveau', done: (f) => f.gold >= 1 },
  { id: 'halb', mark: '50%', title: 'Halbzeit', text: 'Ein Fach zur Hälfte klausurreif', done: (f) => f.half >= 50 },
  { id: 'dienstweg', mark: '»', title: 'Dienstweg verkürzt', text: 'Eine Abkürzung bestanden', done: (f) => f.skips >= 1 },
  { id: 'gegner', mark: 'K.O.', title: 'Umgekrabbelt', text: 'Einen Wochengegner besiegt', done: (f) => f.fights >= 1 },
  { id: 'boss', mark: '20 Min', title: 'Endgegner? Nie gehört', text: 'Eine Probeklausur bestanden', done: (f) => f.bosses >= 1 },
  { id: 'stempel', mark: '25×', title: 'Stempelarm', text: '25 Treffer in einer Stempelstunde', done: (f) => f.blitz >= 25 },
  { id: 'keks', mark: '7×', title: 'Krümelmonster im Amt', text: '7 Keksdosen geöffnet', done: (f) => f.tins >= 7 },
]
export const badgeOf = (id) => BADGES.find((badge) => badge.id === id)

// Writes down what is new and returns it.
export function earn(state, course, today) {
  const facts = factsOf(state, course, today)
  const fresh = BADGES.filter((badge) => !state.badges[badge.id] && badge.done(facts))
  for (const badge of fresh) state.badges[badge.id] = today
  return fresh
}
