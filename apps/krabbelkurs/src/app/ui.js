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
// [frequency, start, length, wave, volume]
const TONES = {
  right: [[523, 0, 0.15], [784, 0.09, 0.25]],
  wrong: [[220, 0, 0.2], [175, 0.13, 0.3]],
  tap: [[420, 0, 0.05]],
  click: [[1800, 0, 0.03, 'square'], [900, 0.04, 0.05, 'square']],
  count: [[1250, 0, 0.03, 'sine', 0.06]],
  stamp: [[110, 0, 0.16, 'square', 0.22], [70, 0.02, 0.2]],
  hit: [[190, 0, 0.09, 'sawtooth', 0.14], [95, 0.05, 0.16, 'square']],
  crit: [[330, 0, 0.07, 'sawtooth', 0.14], [165, 0.06, 0.12, 'square'], [880, 0.1, 0.3]],
  tin: [[659, 0, 0.1], [831, 0.09, 0.1], [988, 0.18, 0.35]],
  win: [[523, 0, 0.14], [659, 0.13, 0.14], [784, 0.26, 0.14], [1047, 0.39, 0.5], [784, 0.39, 0.5]],
  lose: [[392, 0, 0.2], [370, 0.2, 0.2], [349, 0.4, 0.5]],
}
// step lifts the pitch, so a run of right answers climbs a scale.
const SCALE = [0, 2, 4, 5, 7, 9, 11, 12]
export function play(name, step = 0) {
  if (!soundOn || !TONES[name]) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume()
  const lift = 2 ** (SCALE[Math.min(Math.max(0, step), SCALE.length - 1)] / 12)
  for (const [frequency, at, length, wave = 'triangle', loud = 0.16] of TONES[name]) {
    const tone = audio.createOscillator()
    const volume = audio.createGain()
    const start = audio.currentTime + at
    tone.type = wave
    tone.frequency.value = frequency * lift
    volume.gain.setValueAtTime(loud, start)
    volume.gain.exponentialRampToValueAtTime(0.001, start + length)
    tone.connect(volume).connect(audio.destination)
    tone.start(start)
    tone.stop(start + length)
  }
}
// Android only; an iPhone ignores it. Belongs to the sound switch.
export const buzz = (pattern) => { if (soundOn && !calm) navigator.vibrate?.(pattern) }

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

const CRUMBS = ['#c98b4b', '#e2ad6e', '#5a2f14', '#ffd25a']
// Crumbs flying from a point: a handful for a hit, a whole rain for something big.
export function burst(x, y, many = 12, colors = CRUMBS) {
  if (calm || document.hidden) return
  const big = many > 30
  for (let i = 0; i < many; i += 1) {
    const crumb = document.createElement('i')
    const size = 6 + Math.random() * (big ? 12 : 7)
    crumb.style.cssText = `position:fixed;z-index:70;left:${x}px;top:${y}px;width:${size}px;height:${size * 0.8}px;border-radius:40% 60% 55% 45%;background:${pick(colors)};pointer-events:none`
    ;($('#dialog').open ? $('#dialog') : document.body).append(crumb)
    const side = (Math.random() - 0.5) * (big ? innerWidth * 0.9 : 190)
    const up = big ? 60 + Math.random() * 90 : 40 + Math.random() * 70
    crumb.animate([{ transform: 'none' }, { transform: `translate(${side * 0.6}px,${-up}px) rotate(200deg)`, offset: 0.3, easing: 'ease-in' }, { transform: `translate(${side}px,${big ? innerHeight : 120}px) rotate(700deg)`, opacity: big ? 1 : 0 }], { duration: (big ? 1500 : 650) + Math.random() * (big ? 1200 : 350), easing: 'ease-out' }).onfinish = () => crumb.remove()
  }
}
export function burstFrom(element, many, colors) {
  const box = element.getBoundingClientRect()
  burst(box.left + box.width / 2, box.top + box.height / 2, many, colors)
}
// Numbers that run up instead of just being there.
export function countUp(element, to, from = 0, text = (n) => n.toLocaleString('de-DE')) {
  if (calm || document.hidden || to === from) { element.textContent = text(to); return }
  const start = performance.now()
  const long = Math.min(1100, 300 + Math.abs(to - from) * 8)
  const frame = (time) => {
    const part = Math.min(1, Math.max(0, (time - start) / long))
    element.textContent = text(Math.round(from + (to - from) * (1 - (1 - part) ** 3)))
    if (part < 1 && element.isConnected) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
