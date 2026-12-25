// Semi's career and wardrobe. Both run on crumbs, so on effort. They never say how much she knows.
import { totalCrumbs } from '../progress.js'

export const RANKS = [
  [0, 'Krümel auf Probe'],
  [100, 'Aktenkrabbler'],
  [300, 'Stempelkissen-Bändiger'],
  [700, 'Formular-Flüsterer'],
  [1300, 'Käfer im gehobenen Dienst'],
  [2200, 'Oberkrabbelrat'],
  [3500, 'Leiter der Keksabteilung'],
  [5000, 'Ministerialkäfer'],
  [7000, 'Staatssekretär für Krümel'],
  [9500, 'Bundeskrabbelkanzler'],
  [13000, 'Käfer auf Lebenszeit'],
]
export function rankOf(total) {
  let at = 0
  while (RANKS[at + 1]?.[0] <= total) at += 1
  const next = RANKS[at + 1]
  return { at, title: RANKS[at][1], next: next?.[1] ?? null, missing: next ? next[0] - total : 0, part: next ? (total - RANKS[at][0]) / (next[0] - RANKS[at][0]) : 1 }
}

// price = crumbs, badge = comes with that badge and cannot be bought.
export const WARDROBE = [
  { id: 'party', slot: 'hat', name: 'Partyhut', price: 80 },
  { id: 'pudel', slot: 'hat', name: 'Pudelmütze', price: 150 },
  { id: 'kaffee', slot: 'hat', name: 'Kaffeetasse', price: 250 },
  { id: 'bauhelm', slot: 'hat', name: 'Bauhelm', price: 350 },
  { id: 'poempel', slot: 'hat', name: 'Pömpel', price: 500 },
  { id: 'dienst', slot: 'hat', name: 'Dienstmütze', price: 800 },
  { id: 'zylinder', slot: 'hat', name: 'Zylinder', price: 1200 },
  { id: 'propeller', slot: 'hat', name: 'Propellermütze', price: 2000 },
  { id: 'birne', slot: 'hat', name: 'Glühbirne', badge: 'woche' },
  { id: 'doktor', slot: 'hat', name: 'Doktorhut', badge: 'gold' },
  { id: 'krone', slot: 'hat', name: 'Krone', badge: 'boss' },
  { id: 'rot', slot: 'shell', name: 'Klassisch rot', price: 0 },
  { id: 'grau', slot: 'shell', name: 'Behördengrau', price: 120 },
  { id: 'marker', slot: 'shell', name: 'Textmarker', price: 300 },
  { id: 'nacht', slot: 'shell', name: 'Nachtschicht', price: 600 },
  { id: 'disco', slot: 'shell', name: 'Disco', price: 1500 },
  { id: 'gold', slot: 'shell', name: 'Vergoldet', badge: 'monat' },
]
export const itemOf = (id) => WARDROBE.find((item) => item.id === id)
export const owns = (state, item) => item.price === 0 || Boolean(state.bought[item.id]) || Boolean(item.badge && state.badges[item.badge])
// Buying lowers the wallet, never the rank. Two merged devices may have spent the same crumbs: then it is just empty.
export const wallet = (state) => Math.max(0, totalCrumbs(state) - Object.keys(state.bought).reduce((sum, id) => sum + (itemOf(id)?.price ?? 0), 0))

export function buy(state, id, today) {
  const item = itemOf(id)
  if (!item?.price || owns(state, item) || wallet(state) < item.price) return false
  state.bought[id] = today
  wear(state, id)
  return true
}
// Tapping the hat she already wears takes it off. A shell stays on.
export function wear(state, id) {
  const item = itemOf(id)
  if (!item || !owns(state, item)) return
  const { look } = state.settings
  look[item.slot] = item.slot === 'hat' && look.hat === id ? '' : id
}
export function lookOf(state) {
  const { hat, shell } = state.settings.look
  const has = (id) => itemOf(id) && owns(state, itemOf(id))
  return { hat: has(hat) ? hat : '', shell: has(shell) ? shell : 'rot' }
}
