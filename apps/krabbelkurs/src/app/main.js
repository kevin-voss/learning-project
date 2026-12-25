// Starts the app and switches between the screens.
import { app, loadCourse, store } from './app.js'
import { installWay, onInstallChange, register } from './device/offline.js'
import { afterOpening } from './device/push.js'
import { semiTop } from './draw/semi.js'
import { $, calm, closeDialog, move, play, setSound, toast } from './ui.js'
import { drawDesk, greet, initDesk } from '../views/desk.js'
import { openReminders } from '../views/dialogs/reminders.js'
import { inBlitz, leaveBlitz, startBlitz } from '../views/game/blitz.js'
import { initPath, openPath } from '../views/path.js'
import { inRound, initRound, leaveRound, startRound } from '../views/round.js'

const SCREENS = ['desk', 'world', 'lesson', 'blitz', 'finish']
function show(id) {
  for (const screen of SCREENS) $(`#${screen}`).hidden = screen !== id
  const quiet = ['lesson', 'blitz', 'finish'].includes(id)
  if (id === 'lesson') $('#mini').innerHTML = semiTop(app.look())
  $('#hud').hidden = quiet
  $('#back').hidden = id !== 'world'
  $('#brand').hidden = id === 'world'
}

// Addresses: #/ desk, #/fach/<id> path, #/runde round. The phone's back button works with them.
let current = '#/'
async function open(hash, options = {}) {
  current = hash
  closeDialog()
  const subject = app.subject(hash.split('/')[2])
  if (hash.startsWith('#/fach/') && subject) return openPath(subject, { show, ...options })
  current = '#/'
  drawDesk()
  show('desk')
  if (options.animate !== false) move($('#desk'), [{ transform: 'scale(1.25)', opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' })
}
// Going where she came from is a step back, so the phone's back button never has to undo old visits.
let returning
app.go = (hash, options) => {
  if (history.state?.from === hash) { returning = options; return history.back() }
  if (location.hash !== hash) history.pushState({ from: location.hash }, '', hash)
  return open(hash, options)
}
// On an iPhone the installed app starts with empty storage, so installing comes before the first round.
let warned = false
app.start = (round) => {
  if (!round.ids.length) return toast('Hier gibt es noch keine Aufgaben.')
  if (installWay() === 'steps' && !warned && !Object.keys(store.read().answers).length) {
    warned = true
    return openReminders()
  }
  startRound({ ...round, back: enter() }, show)
}
function enter() {
  if (location.hash !== '#/runde') history.pushState({ from: location.hash }, '', '#/runde')
  closeDialog()
  return current
}
app.blitz = () => startBlitz({ back: enter() }, show)
addEventListener('popstate', () => {
  if (inRound()) leaveRound()
  if (inBlitz()) leaveBlitz()
  const options = returning
  returning = undefined
  open(location.hash === '#/runde' ? '#/' : location.hash, options)
})

function drawSound() {
  const { sound } = store.read().settings
  setSound(sound)
  $('#sound').setAttribute('aria-pressed', sound)
  $('#soundtext').textContent = sound ? 'Ton an' : 'Ton aus'
}
app.sound = (on) => {
  store.update((state) => { state.settings.sound = on })
  drawSound()
  play('right')
}
$('#sound').onclick = () => app.sound(!store.read().settings.sound)
$('#back').onclick = () => app.go('#/')

function opened() {
  store.update((state) => { state.activity.openedAt = new Date().toISOString() })
  const lost = afterOpening() === 'lost'
  if (!$('#desk').hidden) drawDesk()
  if (lost) toast('Mitteilungen sind auf diesem Gerät nicht mehr erlaubt. Die Erinnerungen sind aus.')
}

try {
  await loadCourse()
  drawSound()
  initDesk()
  initPath()
  initRound()
  onInstallChange(drawDesk)
  const first = location.hash.startsWith('#/fach/') ? location.hash : '#/'
  history.replaceState(null, '', location.pathname + first)
  await open(first, { animate: false })
  if (first === '#/') greet()
  register(() => !inRound() && !inBlitz() && $('#finish').hidden && !$('#dialog').open).then(opened)
  navigator.storage?.persist?.().catch(() => {})
  // Back after a while: a new day may have started.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return
    opened()
  })
} catch (error) {
  console.error(error)
  $('#headline').textContent = 'Semi findet die Aufgaben nicht'
  $('#date').textContent = 'Prüf deine Verbindung und lade die Seite neu.'
  $('#go').textContent = 'Neu laden'
  $('#go').onclick = () => location.reload()
}
document.documentElement.classList.toggle('calm', calm)
