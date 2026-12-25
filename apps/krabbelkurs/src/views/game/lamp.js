// Behind the lamp: the last weeks as a wall of little lights, the spare bulbs, and this week against her own past weeks.
import { store, today } from '../../app/app.js'
import { openDialog } from '../../app/ui.js'
import { longDate } from '../../core/dates.js'
import { weeks } from '../../core/game/day.js'
import { streak } from '../../core/progress.js'

const GOALS = [3, 7, 14, 30, 50, 100, 200, 365]
const NAMES = ['Diese Woche', 'Letzte Woche', 'Vor 2 Wochen', 'Vor 3 Wochen', 'Vor 4 Wochen']
const BULB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="glass" d="M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2Z"/><path fill="#14272c" d="M8.500 18.500h7v2h-7zM10 21.500h4V23h-4z"/></svg>'

export function openLamp() {
  const state = store.read()
  const now = today()
  const { count, lit, bulbs, best, total, spared } = streak(state, now)
  const goal = GOALS.find((days) => days > count) ?? count + 100
  const past = weeks(state, now)
  const wall = past.toReversed().flatMap((week) => week.days).map(({ key, rounds }) => {
    const how = key > now ? 'later' : rounds > 0 ? 'on' : spared.includes(key) ? 'spare' : 'off'
    const text = { later: 'kommt noch', on: 'Lampe an', spare: 'Ersatzbirne', off: 'aus' }[how]
    return `<li class="${how} ${key === now ? 'now' : ''}" title="${longDate(key)}: ${text}"><span class="sr">${longDate(key)}: ${text}</span>${BULB}<small aria-hidden="true">${Number(key.slice(8))}</small></li>`
  }).join('')
  const top = Math.max(1, ...past.map((week) => week.right))
  const [week, ...older] = past
  const record = Math.max(0, ...older.map((item) => item.right))
  const verdict = week.right > record && record > 0 ? 'Beste Woche seit einem Monat. Du überholst dich gerade selbst.' : record > week.right ? `Noch ${record - week.right + 1} bis zur besten Woche des Monats. Nur gegen dich, ohne Liga.` : 'Hier misst du dich nur mit dir selbst.'
  openDialog('Deine Lampe', `<div class="lampfacts"><span><b>${count}</b>${count === 1 ? 'Tag' : 'Tage'} am Stück</span><span><b>${best}</b>längste Serie</span><span><b>${total}</b>Lerntage gesamt</span></div>
    <p>${lit ? 'Heute brennt sie schon.' : 'Eine Runde, dann brennt sie heute.'} ${count ? `Nächstes Ziel: ${goal} Tage.` : total ? 'Die alte Serie ist vorbei, deine Lerntage bleiben.' : ''}</p>
    ${count ? `<div class="goalbar" role="img" aria-label="${count} von ${goal} Tagen"><i style="width:${(100 * count) / goal}%"></i></div>` : ''}
    <ul class="wall" aria-label="Die letzten fünf Wochen">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((name) => `<li class="head" aria-hidden="true">${name}</li>`).join('')}${wall}</ul>
    <p class="spares">${[1, 2].map((n) => `<span class="${bulbs >= n ? 'full' : ''}">${BULB}</span>`).join('')}<span>${bulbs === 0 ? 'Keine Ersatzbirne mehr da.' : bulbs === 1 ? 'Eine Ersatzbirne liegt bereit.' : 'Zwei Ersatzbirnen liegen bereit.'} Sie springen ein, wenn du einen Tag verpasst. Alle 7 Tage kommt eine dazu.</span></p>
    <h3>Du gegen dich</h3><p>${verdict}</p>
    <ul class="versus">${past.map((item, at) => `<li class="${at ? '' : 'mine'}"><span>${NAMES[at]}</span><div><i style="width:${(100 * item.right) / top}%"></i></div><b>${item.right}</b><small>${item.lit}/7 Tage${item.freed ? `, ${item.freed} ${item.freed === 1 ? 'Bug' : 'Bugs'} frei` : ''}</small></li>`).join('')}</ul><p class="tiny">Gezählt wird, was auf Anhieb richtig war.</p>`)
}
