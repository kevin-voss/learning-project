// The ring above the question: the opponent of the week, his life bar, and what he shouts.
import { today } from '../app/app.js'
import { foe } from '../app/draw/foe.js'
import { $, burstFrom, buzz, move, play } from '../app/ui.js'
import { damage, foeOf, HIT, powerOf } from '../core/game/fight.js'
import { line } from './game/lines.js'

let ring = null
export function openRing(questions) {
  const who = foeOf(today())
  ring = { day: today(), who, power: powerOf(questions), left: powerOf(questions) }
  $('#ring').hidden = false
  $('#ring').innerHTML = `<div class="foebox"></div><div class="foelife"><b>${who.name}</b><div class="life" role="progressbar" aria-label="Kraft von ${who.name}" aria-valuemin="0" aria-valuemax="${ring.power}"><i></i></div><p class="shout" aria-live="polite"></p></div>`
  draw('gloat', who.enter)
  move($('#ring .foebox'), [{ transform: 'translateX(-140px) rotate(-30deg)' }, { transform: 'translateX(12px) rotate(8deg)' }, { transform: 'none' }], { duration: 650, easing: 'ease-out' })
}
function draw(mood, text) {
  $('#ring .foebox').innerHTML = foe(ring.who.theme, mood)
  $('#ring .life i').style.width = `${(100 * ring.left) / ring.power}%`
  $('#ring .life').setAttribute('aria-valuenow', ring.left)
  $('#ring .shout').textContent = text
}
// Quiet while she thinks.
export const calmRing = () => { if (ring) draw('idle', '') }

// Returns true when he is down.
export function strike(ok, first, wasBug) {
  const force = damage(ok, first, wasBug)
  ring.left = Math.max(0, ring.left - force)
  const { who, left } = ring
  draw(left === 0 ? 'down' : ok ? 'hit' : 'gloat', left === 0 ? who.down : line(`${ok ? 'ouch' : 'taunt'}-${who.theme}`, ok ? who.ouch : who.taunts))
  const box = $('#ring .foebox')
  if (!ok) { move(box, [{ transform: 'none' }, { transform: 'translateY(-10px) rotate(-4deg)' }, { transform: 'none' }], { duration: 320, iterations: 2 }); return false }
  const crit = force === HIT.crit
  play(crit ? 'crit' : 'hit')
  buzz(crit ? [30, 40, 60] : 30)
  burstFrom(box, crit ? 22 : 10, ['#ffd25a', '#fff', '#ea4530'])
  move(box, [{ transform: 'none' }, { transform: `translateX(${crit ? 26 : 14}px) rotate(${crit ? 16 : 8}deg)` }, { transform: 'translateX(-6px) rotate(-4deg)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' })
  const number = document.createElement('span')
  number.className = `force ${crit ? 'double' : ''}`
  number.textContent = crit ? `Volltreffer −${force}` : `−${force}`
  $('#ring').append(number)
  setTimeout(() => number.remove(), 1100)
  return left === 0
}
export function closeRing() {
  const result = ring && { day: ring.day, foe: ring.who, power: ring.power, left: ring.left, dealt: ring.power - ring.left, won: ring.left === 0 }
  ring = null
  $('#ring').hidden = true
  return result
}
