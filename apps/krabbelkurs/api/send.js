// POST /api/send: called by the queue when a reminder is due. Sends one push message.
import { Receiver } from '@upstash/qstash'
import { sendNotification } from 'web-push'
import { config, json, readBody, readJob, sendUrl } from '../server/reminders.js'
import { message } from '../src/core/reminders/messages.js'

// One format for both worlds: Safari can show it without any script, sw.js reads the same fields elsewhere.
export function payload({ kind, tone, left }) {
  const { title, body } = message(kind, tone, left)
  return { web_push: 8030, notification: { title, body, lang: 'de', dir: 'ltr', tag: 'krabbel', navigate: '/?von=erinnerung', silent: false, app_badge: kind === 'test' ? '0' : '1' } }
}

export async function POST(request) {
  const settings = config()
  if (!settings) return json(503, { error: 'not-set-up' })
  const { text, value } = await readBody(request)
  try {
    await new Receiver(settings.signing).verify({ signature: request.headers.get('upstash-signature') ?? '', body: text, url: sendUrl(settings, request) })
  } catch {
    return json(401, { error: 'bad-signature' })
  }
  const job = readJob(value)
  if (!job) return json(200, { sent: false, reason: 'bad-job' }) // trying again would not help
  try {
    await sendNotification(job.subscription, JSON.stringify(payload(job)), { vapidDetails: settings.vapid, TTL: 2 * 3600, topic: 'krabbel', timeout: 8000 })
    return json(200, { sent: true })
  } catch (error) {
    if ([400, 403, 404, 410, 413].includes(error.statusCode)) return json(200, { sent: false, reason: `push-${error.statusCode}` })
    console.error('Push failed', error.statusCode ?? error.name)
    return json(502, { error: 'push' })
  }
}
