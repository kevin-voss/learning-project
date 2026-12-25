// Installing the app and keeping it up to date.
import { isApple, isInstalled } from './push.js'

let offer = null // Android and desktop Chrome hand us their install question
let changed = () => {}
addEventListener('beforeinstallprompt', (event) => { event.preventDefault(); offer = event; changed() })
addEventListener('appinstalled', () => { offer = null; changed() })
export const onInstallChange = (run) => { changed = run }

export const installWay = () => (isInstalled() ? null : offer ? 'button' : isApple ? 'steps' : null)
export async function install() {
  const question = offer
  offer = null
  await question?.prompt()
  changed()
}

// A new version waits until no round is running.
export async function register(isIdle) {
  if (!('serviceWorker' in navigator)) return
  let reloading = false
  const known = Boolean(navigator.serviceWorker.controller)
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!known || reloading) return
    reloading = true
    // Another tab may have started the update: a running round is finished first.
    const reload = () => (isIdle() ? location.reload() : setTimeout(reload, 1000))
    reload()
  })
  try {
    const worker = await navigator.serviceWorker.register('/sw.js')
    const swap = () => { if (known && worker.waiting && isIdle()) worker.waiting.postMessage('update') }
    swap()
    worker.addEventListener('updatefound', () => worker.installing?.addEventListener('statechange', swap))
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { swap(); worker.update().catch(() => {}) } })
  } catch { /* works without offline mode */ }
}
