// Small screen helpers: find elements, sounds, toast, movement.
export const $ = (selector, root = document) => root.querySelector(selector)
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)]
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
export const pick = (list) => list[Math.floor(Math.random() * list.length)]
export const wait = (ms) => new Promise((done) => setTimeout(done, calm ? 0 : ms))
export const move = (element, frames, options) => { if (!calm) element.animate(frames, options) }

let audio
let soundOn = false
export const setSound = (on) => { soundOn = on }
const TONES = {
  right: [[523, 0, 0.15], [784, 0.09, 0.25]],
  wrong: [[220, 0, 0.2], [175, 0.13, 0.3]],
  tap: [[420, 0, 0.05]],
  click: [[1800, 0, 0.03], [900, 0.04, 0.05]],
}
export function play(name) {
  if (!soundOn || !TONES[name]) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume()
  for (const [frequency, at, length] of TONES[name]) {
    const tone = audio.createOscillator()
    const volume = audio.createGain()
    const start = audio.currentTime + at
    tone.type = name === 'click' ? 'square' : 'triangle'
    tone.frequency.value = frequency
    volume.gain.setValueAtTime(0.16, start)
    volume.gain.exponentialRampToValueAtTime(0.001, start + length)
    tone.connect(volume).connect(audio.destination)
    tone.start(start)
    tone.stop(start + length)
  }
}

let toastTimer
export function toast(text) {
  const box = $('#toast')
  const home = $('#dialog').open ? $('#dialog') : document.body // an open dialog covers everything outside it
  if (box.parentElement !== home) home.append(box)
  box.textContent = text
  box.hidden = false
  move(box, [{ transform: 'translate(-50%, 40px)' }, { transform: 'translate(-50%, 0)' }], { duration: 300, easing: 'cubic-bezier(.3,1.5,.5,1)' })
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { box.hidden = true }, 4200)
}

export function openDialog(title, html, name = '') {
  const dialog = $('#dialog')
  const rescue = () => { if (dialog.contains($('#toast'))) document.body.append($('#toast')) }
  rescue()
  dialog.onclose = rescue
  dialog.innerHTML = `<div class="dlg ${name}"><header><h2 id="dialog-title">${title}</h2><button class="close" aria-label="Schließen">×</button></header>${html}</div>`
  $('.close', dialog).onclick = () => dialog.close()
  dialog.onclick = (event) => { if (event.target === dialog) dialog.close() }
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  return dialog
}
export const closeDialog = () => { if ($('#dialog').open) $('#dialog').close() }
