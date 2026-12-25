// Offline mode and reminders. The build fills in the version and the file list.
const VERSION = '__VERSION__'
const FILES = ['__FILES__']
const CACHE = `krabbel-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))))
})
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('krabbel-') && name !== CACHE) await caches.delete(name)
    await self.clients.claim()
  })())
})
// The app asks for the new version only while no round is running.
self.addEventListener('message', (event) => { if (event.data === 'update') self.skipWaiting() })

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return
  const wanted = event.request.mode === 'navigate' ? '/' : url.pathname
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(wanted)).then((found) => found ?? fetch(event.request)))
})

self.addEventListener('push', (event) => {
  let note = {}
  try { note = event.data.json().notification } catch { /* shown with the default text */ }
  const { title = 'Krabbelkurs', body = 'Zeit für eine kleine Runde?', tag = 'krabbel', navigate = '/', app_badge: badge } = note
  event.waitUntil(Promise.all([
    self.registration.showNotification(title, { body, tag, lang: 'de', renotify: true, icon: '/icons/icon-192.png', badge: '/icons/badge-96.png', data: { navigate } }),
    Number(badge) ? self.navigator.setAppBadge?.(Number(badge)).catch(() => {}) : null,
  ]))
})
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil((async () => {
    const target = new URL(event.notification.data?.navigate ?? '/', self.location.origin)
    const open = await self.clients.matchAll({ type: 'window' })
    if (open.length) return open[0].focus()
    return self.clients.openWindow(target.origin === self.location.origin ? target.href : '/')
  })())
})
