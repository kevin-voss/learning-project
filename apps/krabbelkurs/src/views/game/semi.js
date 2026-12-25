// Semi's staff card: rank, wardrobe and badges. And the cookie tin.
import { app, store, today } from '../../app/app.js'
import { art } from '../../app/art.js'
import { semiFace } from '../../app/draw/semi.js'
import { $, burst, burstFrom, buzz, countUp, move, openDialog, play, toast, wait } from '../../app/ui.js'
import { BADGES, badgeOf, earn } from '../../core/game/badges.js'
import { openTin } from '../../core/game/day.js'
import { buy, itemOf, lookOf, owns, rankOf, wallet, WARDROBE, wear } from '../../core/game/status.js'
import { totalCrumbs } from '../../core/progress.js'
import { esc } from '../../tasks/shared.js'
import { line } from './lines.js'

const crumbs = (n) => n.toLocaleString('de-DE')
const short = (key) => `${Number(key.slice(8))}.${Number(key.slice(5, 7))}.`

function itemCard(state, item) {
  const look = lookOf(state)
  const mine = owns(state, item)
  const on = look[item.slot] === item.id
  const money = wallet(state)
  const text = on ? 'angezogen' : mine ? 'anziehen' : item.badge ? `Stempel „${badgeOf(item.badge).title}“` : item.price <= money ? `${crumbs(item.price)} Krümel` : `noch ${crumbs(item.price - money)} Krümel`
  return `<li><button class="item ${on ? 'on' : ''} ${mine ? 'mine' : item.price <= money ? 'open' : 'far'}" data-item="${item.id}" aria-pressed="${on}">${semiFace('happy', { ...look, [item.slot]: item.id })}<b>${item.name}</b><small>${text}</small></button></li>`
}
export function openSemi(changed = () => {}) {
  const draw = () => {
    const state = store.read()
    const total = totalCrumbs(state)
    const rank = rankOf(total)
    const items = (slot) => WARDROBE.filter((item) => item.slot === slot).map((item) => itemCard(state, item)).join('')
    const got = BADGES.filter((badge) => state.badges[badge.id]).length
    const box = openDialog('Semis Dienstausweis', `<div class="pass"><button class="pet" aria-label="Semi kitzeln">${semiFace('happy', app.look())}</button><div><span class="tape">Dienstgrad ${rank.at + 1}</span><b class="rank">${rank.title}</b><div class="goalbar"><i style="width:${Math.round(rank.part * 100)}%"></i></div><small>${rank.next ? `Noch ${crumbs(rank.missing)} Krümel bis zur Beförderung` : 'Höher geht es nicht. Semi hat jetzt ein eigenes Büro.'}</small><p class="quip" aria-live="polite">„Ich krabble auf der Karriereleiter, du lernst. Guter Deal.“</p></div></div>
      <h3>Garderobe</h3><p>Du hast <b id="money">${crumbs(wallet(state))}</b> Krümel zum Ausgeben. Der Dienstgrad bleibt, auch wenn sie weg sind. Echtes Geld nimmt hier niemand.</p>
      <ul class="wardrobe">${items('hat')}</ul><h3>Panzer</h3><ul class="wardrobe">${items('shell')}</ul>
      <h3>Stempelkarte (${got} von ${BADGES.length})</h3><ul class="badges">${BADGES.map((badge, at) => { const date = state.badges[badge.id]; return `<li class="${date ? 'got' : ''}" style="--tilt:${((at * 37) % 17) - 8}deg"><b class="mark ink">${date ? esc(badge.mark) : ''}</b><span><b>${badge.title}</b><small>${badge.text}${date ? `, ${short(date)}` : ''}</small></span></li>` }).join('')}</ul>`, 'roomy')
    $('.pet', box).onclick = () => {
      play('tap')
      $('.quip', box).textContent = `„${line('tickle')}“`
      $('.pet', box).innerHTML = semiFace(Math.random() < 0.5 ? 'wow' : 'smug', app.look())
      move($('.pet', box), [{ transform: 'none' }, { transform: 'rotate(-12deg) scale(1.1)' }, { transform: 'rotate(10deg) scale(1.1)' }, { transform: 'none' }], { duration: 450 })
    }
    $('.dlg', box).onclick = (event) => { const button = event.target.closest('[data-item]'); if (button) choose(button.dataset.item) }
  }
  const choose = (id) => {
    const state = store.read()
    const item = itemOf(id)
    const mine = owns(state, item)
    if (!mine && item.badge) { play('wrong'); return toast(`Gibt es nur mit dem Stempel „${badgeOf(item.badge).title}“: ${badgeOf(item.badge).text}.`) }
    if (!mine && wallet(state) < item.price) { play('wrong'); return toast(`Dafür fehlen noch ${crumbs(item.price - wallet(state))} Krümel. Alte Fehler ausbessern bringt am meisten.`) }
    store.update((saved) => { if (mine) wear(saved, id); else buy(saved, id, today()) })
    const place = $('#dialog').scrollTop
    draw()
    $('#dialog').scrollTop = place
    const button = $(`[data-item="${id}"]`)
    button.focus({ preventScroll: true })
    play(mine ? 'tap' : 'tin')
    if (!mine) { buzz(40); burstFrom(button, 24) }
    changed()
  }
  draw()
}

export function openTinDialog(changed) {
  const before = rankOf(totalCrumbs(store.read()))
  let won = 0
  let badges = []
  store.update((state) => { won = openTin(state, today()); badges = earn(state, app.course, today()) })
  const after = rankOf(totalCrumbs(store.read()))
  const box = openDialog('Die Keksdose', `<div class="tinbox"><svg viewBox="0 0 200 160" aria-hidden="true">${art.dose}</svg><p class="big">+<span id="tinwon">0</span> Krümel</p>${won >= 150 ? '<p><b>Der goldene Keks! Den gibt es selten.</b></p>' : ''}<p>${esc(line('cookie'))}</p>${after.at > before.at ? `<p><b>Semi wird befördert: ${after.title}</b></p>` : ''}${badges.map((badge) => `<p><b>Neuer Stempel: ${badge.title}</b></p>`).join('')}<button class="btn" id="yum">Danke, Semi</button></div>`)
  $('#yum').onclick = () => box.close()
  box.addEventListener('close', changed, { once: true })
  $('#yum').focus({ preventScroll: true })
  wait(350).then(() => {
    if (!box.open) return
    $('.tinbox', box)?.classList.add('open')
    play('tin')
    buzz([20, 40, 60])
    countUp($('#tinwon'), won)
    const place = $('.tinbox svg', box).getBoundingClientRect()
    burst(place.left + place.width / 2, place.top + 50, won >= 150 ? 60 : 30, won >= 150 ? ['#ffd25a', '#fff3c4', '#f5b301'] : undefined)
  })
}
