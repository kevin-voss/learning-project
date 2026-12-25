// Reminders: when Semi writes, how, and what is booked next.
import { store, today } from '../../app/app.js'
import { book, nextReminders, sendTest, status, switchOff, switchOn } from '../../app/device/push.js'
import { $, $$, openDialog, toast } from '../../app/ui.js'
import { between, day } from '../../core/dates.js'
import { message, TONES } from '../../core/reminders/messages.js'
import { esc } from '../../tasks/shared.js'
import { drawDesk } from '../desk.js'

const STOPPED = {
  install: ['Auf dem iPhone zuerst installieren', '<ol class="steps"><li>Öffne diese Seite in Safari.</li><li>Tippe auf <b>Teilen</b> (das Quadrat mit dem Pfeil).</li><li>Wähle <b>Zum Home-Bildschirm</b>.</li><li>Öffne den Krabbelkurs über das neue Symbol und komm hierher zurück.</li></ol><p>Fang erst danach an zu lernen: Die installierte App hat ihren eigenen Speicher.</p>'],
  unsupported: ['Hier nicht möglich', '<p>Dieser Browser kann keine Erinnerungen empfangen. Auf dem Handy geht es mit der installierten App, am Computer zum Beispiel mit Chrome, Edge oder Firefox.</p>'],
  offline: ['Gerade offline', '<p>Zum Einschalten brauchst du kurz Internet. Lernen kannst du auch ohne.</p>'],
  'not-set-up': ['Noch nicht eingerichtet', '<p>Der Versand ist auf dem Server noch nicht eingerichtet. Alles andere funktioniert schon.</p>'],
  blocked: ['Im System ausgeschaltet', '<p>Mitteilungen für den Krabbelkurs sind auf diesem Gerät blockiert. Erlaube sie in den Einstellungen des Geräts oder Browsers und öffne dieses Fenster noch einmal.</p>'],
}
const choice = (name, label, options, current, suffix = '') => `<div class="field"><span id="l-${name}">${label}</span><div class="seg" role="group" aria-labelledby="l-${name}">${options.map(([value, text]) => `<button data-set="${name}" data-value="${value}" aria-pressed="${String(value) === String(current)}">${text}${suffix}</button>`).join('')}</div></div>`
const numbers = (list) => list.map((n) => [n, n])

function when(iso) {
  const date = new Date(iso)
  const days = between(today(), day(date))
  const name = days === 0 ? 'heute' : days === 1 ? 'morgen' : date.toLocaleDateString('de-DE', { weekday: 'long' })
  return `${name}, ${date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr`
}
function preview(tone, goal) {
  const { title, body } = message('goal', tone, goal)
  return `<div class="phone"><time>${new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</time><div class="push"><b>${esc(title)}</b>${esc(body)}</div></div>`
}

let timer
function changed() {
  drawDesk()
  clearTimeout(timer)
  timer = setTimeout(async () => { if (store.read().settings.reminders.on && !(await book())) toast('Gerade nicht erreichbar. Semi versucht es beim nächsten Öffnen wieder.') }, 1200)
}
async function draw(known) {
  const now = known ?? (await status())
  const box = $('.reminders')
  if (!box) return
  const { tone, reminders } = store.read().settings
  const [title, text] = STOPPED[now] ?? []
  const settings = `
    ${choice('goal', 'Fragen pro Portion', numbers([3, 5, 10, 15]), reminders.goal)}
    ${choice('every', 'Nächste Portion nach', numbers([3, 4, 6, 8]), reminders.every, ' Std.')}
    ${choice('away', 'Nicht gesehen? Melden nach', numbers([8, 12, 24]), reminders.away, ' Std.')}
    <div class="field"><label for="evening">Abends, wenn die Lampe noch aus ist</label><input type="time" id="evening" min="09:00" max="20:59" value="${reminders.evening}"></div>
    ${choice('tone', 'Semis Ton', Object.entries(TONES), tone)}`
  const booked = nextReminders()
  const plan = now === 'on' && booked.length ? `<h3>Als Nächstes geplant</h3><ul class="rules">${booked.map((item) => `<li>${when(item.at)}: ${esc(message(item.kind, tone, item.left).title)}</li>`).join('')}</ul>` : ''
  const buttons = now === 'on' ? '<button class="btn" id="test">Probe schicken</button><button class="btn quiet" id="off">Ausschalten</button>' : now === 'off' ? '<button class="btn" id="on">Erinnerungen einschalten</button>' : ''
  box.innerHTML = `<div class="remind">${preview(tone, reminders.goal)}<div>${title ? `<div class="stopped"><h3>${title}</h3>${text}</div>` : settings}<div class="row">${buttons}</div></div></div>${plan}
    <ul class="rules"><li>Wer gerade gelernt hat, hört nichts: Jede Runde verschiebt alle Erinnerungen.</li><li>Vor 9 und nach 21 Uhr ist Ruhe. Höchstens drei am Tag.</li><li>Nach einer Woche ohne Besuch gibt Semi auf.</li></ul>`
  $$('[data-set]', box).forEach((button) => {
    button.onclick = () => {
      const { set, value } = button.dataset
      store.update((state) => { if (set === 'tone') state.settings.tone = value; else state.settings.reminders[set] = Number(value) })
      changed()
      draw(now).then(() => $(`[data-set="${set}"][data-value="${value}"]`)?.focus({ preventScroll: true }))
    }
  })
  if ($('#evening')) $('#evening').onchange = (event) => {
    const { value, validity } = event.target
    if (!value || !validity.valid) return toast('Zwischen 9 und 21 Uhr, bitte.')
    store.update((state) => { state.settings.reminders.evening = value })
    changed()
    draw(now)
  }
  if ($('#on')) $('#on').onclick = async (event) => {
    event.target.disabled = true
    let on = false
    try { on = await switchOn() } catch (error) { console.error(error) }
    if (!on) toast(Notification.permission === 'granted' ? 'Das hat nicht geklappt. Probier es gleich noch einmal.' : 'Ohne deine Erlaubnis bleibt Semi still.')
    drawDesk()
    draw()
  }
  if ($('#off')) $('#off').onclick = async () => { await switchOff().catch(() => false); drawDesk(); draw() }
  if ($('#test')) $('#test').onclick = async (event) => {
    event.target.disabled = true
    toast((await sendTest()) ? 'Unterwegs. Sperr das Handy, in ein paar Sekunden klopft Semi an.' : 'Der Versand ist gerade nicht erreichbar.')
    setTimeout(() => { event.target.disabled = false }, 8000)
  }
}

export function openReminders() {
  openDialog('Erinnerungen', '<div class="reminders"><p>Einen Moment …</p></div>')
  draw()
}
