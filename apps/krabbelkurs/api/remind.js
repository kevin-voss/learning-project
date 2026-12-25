// POST /api/remind: books the next reminders and cancels the ones booked before.
import { Client } from '@upstash/qstash'
import { config, json, label, olderLabels, readBody, readRequest, sendUrl } from '../server/reminders.js'

export async function POST(request) {
  const settings = config()
  if (!settings) return json(503, { error: 'not-set-up' })
  const own = new URL(request.url).host
  const origin = request.headers.get('origin')
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== own) return json(403, { error: 'wrong-origin' })
  const wish = readRequest((await readBody(request)).value)
  if (!wish) return json(400, { error: 'bad-request' })

  const queue = new Client({ token: settings.token })
  const url = sendUrl(settings, request)
  try {
    if (wish.jobs.length) await queue.batchJSON(wish.jobs.map(({ job, notBefore }) => ({ url, body: job, notBefore, retries: 2, label: label(wish.device, wish.turn) })))
    // Without a label this call would cancel every message in the account, so it only runs with one.
    const old = olderLabels(wish.device, wish.turn, wish.known)
    if (old.length) await queue.messages.cancel({ filter: { label: old } })
  } catch (error) {
    console.error('Queue failed', error.status ?? '', error.name)
    return json(502, { error: 'queue' })
  }
  return json(200, { booked: wish.jobs.length })
}
