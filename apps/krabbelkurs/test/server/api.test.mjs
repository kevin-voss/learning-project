import assert from 'node:assert/strict'
import { createECDH, createHash, createHmac } from 'node:crypto'
import { EventEmitter } from 'node:events'
import https from 'node:https'
import { afterEach, beforeEach, mock, test } from 'node:test'
import { generateVAPIDKeys } from 'web-push'
import { GET as key } from '../../api/key.js'
import { POST as remind } from '../../api/remind.js'
import { payload, POST as send } from '../../api/send.js'
import { KINDS, message, TONES } from '../../src/core/reminders/messages.js'
import { olderLabels, subscription } from '../../server/reminders.js'

const HOST = 'https://krabbel.test'
const browser = createECDH('prime256v1')
const target = { endpoint: 'https://web.push.apple.com/abc', keys: { p256dh: browser.generateKeys('base64url'), auth: Buffer.alloc(16, 7).toString('base64url') } }
const device = '0123456789abcdef'.repeat(2)
const soon = (hours) => new Date(Date.now() + hours * 3600000).toISOString()
const NAMES = ['VAPID_PUBLIC_KEY', 'VAPID_PRIVATE_KEY', 'VAPID_SUBJECT', 'QSTASH_TOKEN', 'QSTASH_CURRENT_SIGNING_KEY', 'QSTASH_NEXT_SIGNING_KEY']
let calls

beforeEach(() => {
  const pair = generateVAPIDKeys()
  const values = [pair.publicKey, pair.privateKey, 'https://krabbel.test', 'test-token', 'test-current', 'test-next']
  NAMES.forEach((name, i) => { process.env[name] = values[i] })
  process.env.APP_URL = HOST
  calls = []
  mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url: String(url), method: options.method, body: options.body })
    return Response.json(options.method === 'DELETE' ? { cancelled: 2 } : JSON.parse(options.body).map((_, i) => ({ messageId: `msg_${i}` })))
  })
})
afterEach(() => { mock.restoreAll(); for (const name of [...NAMES, 'APP_URL']) delete process.env[name] })

const ask = (body, origin = HOST) => remind(new Request(`${HOST}/api/remind`, { method: 'POST', headers: origin ? { origin } : {}, body: JSON.stringify(body) }))
const wish = (more = {}) => ({ device, turn: 3, tone: 'frech', subscription: target, reminders: [{ kind: 'goal', at: soon(4), left: 5 }, { kind: 'away', at: soon(8), left: 5 }], ...more })

test('without keys the app is told that reminders are not set up', async () => {
  delete process.env.QSTASH_TOKEN
  assert.equal(key().status, 503)
  assert.equal((await ask(wish())).status, 503)
})

test('books with a new label and cancels only older labels of this device', async () => {
  const answer = await ask(wish())
  assert.equal(answer.status, 200)
  assert.equal(calls.length, 2)
  const [publish, cancel] = calls
  assert.match(publish.url, /\/v2\/batch/)
  const messages = JSON.parse(publish.body)
  assert.equal(messages.length, 2)
  assert.equal(messages[0].destination, `${HOST}/api/send`)
  assert.equal(messages[0].headers['upstash-label'], `${device}-3`)
  assert.ok(Number(messages[0].headers['upstash-not-before']) > Date.now() / 1000 + 3.9 * 3600)
  assert.equal(cancel.method, 'DELETE')
  assert.deepEqual(new URL(cancel.url).searchParams.getAll('label').flatMap((item) => item.split(',')), [`${device}-2`, `${device}-1`])
})

test('the first booking cancels nothing, switching off books nothing', async () => {
  await ask(wish({ turn: 1 }))
  assert.ok(calls.every((call) => call.method !== 'DELETE'))
  calls.length = 0
  await ask({ device, turn: 2, tone: 'nett', reminders: [] })
  assert.deepEqual(calls.map((call) => call.method), ['DELETE'])
  assert.match(calls[0].url, /label=/)
})

test('after a long time offline the last confirmed booking is still cancelled', () => {
  const turns = (...args) => olderLabels(device, ...args).map((name) => Number(name.split('-')[1])).sort((a, b) => a - b)
  assert.deepEqual(turns(7, 1), [1, 2, 3, 4, 5, 6])
  assert.deepEqual(turns(9, 8), [4, 5, 6, 7, 8])
  assert.equal(turns(500, 3).length, 30)
  assert.equal(turns(500, 3)[0], 3)
  assert.deepEqual(turns(1), [])
})

test('bad requests never reach the queue', async () => {
  const bad = [
    null, {}, wish({ device: '' }), wish({ device: 'x'.repeat(32) }), wish({ turn: 0 }), wish({ tone: 'constructor' }), wish({ tone: { toString: 1 } }), wish({ known: 3 }), wish({ known: -1 }),
    wish({ reminders: Array(9).fill({ kind: 'goal', at: soon(1), left: 1 }) }), wish({ reminders: [{ kind: 'goal', at: soon(24 * 8), left: 1 }] }),
    wish({ reminders: [{ kind: 'free text', at: soon(1), left: 1 }] }), wish({ reminders: [{ kind: 'goal', at: soon(1), left: 'x' }] }), wish({ reminders: [{ kind: 'goal', at: { toString: 1 }, left: 1 }] }),
    wish({ subscription: { ...target, endpoint: 'https://example.com/hook' } }),
  ]
  for (const body of bad) assert.equal((await ask(body)).status, 400, JSON.stringify(body))
  assert.equal((await ask(wish(), 'https://evil.test')).status, 403)
  assert.equal((await ask(wish(), null)).status, 403)
  assert.equal(calls.length, 0)
})

test('only real push services are accepted', () => {
  const at = (endpoint) => Boolean(subscription({ ...target, endpoint }))
  for (const good of ['https://fcm.googleapis.com/fcm/send/x', 'https://web.push.apple.com/x', 'https://updates.push.services.mozilla.com/wpush/x', 'https://db5p.notify.windows.com/w/?token=x']) assert.ok(at(good), good)
  for (const bad of ['http://fcm.googleapis.com/x', 'https://fcm.googleapis.com.evil.test/x', 'https://evilpush.apple.com/x', 'https://localhost/x', 'https://a@fcm.googleapis.com/x', 'https://fcm.googleapis.com:8443/x', 'nope']) assert.ok(!at(bad), bad)
})

function signed(body, { secret = 'test-current', url = `${HOST}/api/send`, age = 0 } = {}) {
  const part = (value) => Buffer.from(JSON.stringify(value)).toString('base64url')
  const now = Math.floor(Date.now() / 1000) - age
  const head = `${part({ alg: 'HS256', typ: 'JWT' })}.${part({ iss: 'Upstash', sub: url, exp: now + 300, nbf: now - 5, iat: now, jti: 'jwt_1', body: createHash('sha256').update(body).digest('base64url') })}`
  return new Request(`${HOST}/api/send`, { method: 'POST', headers: { 'upstash-signature': `${head}.${createHmac('sha256', secret).update(head).digest('base64url')}` }, body })
}
const job = JSON.stringify({ subscription: target, kind: 'goal', tone: 'frech', left: 5 })

// Stands in for Apple or Google: answers with a status and keeps what was sent.
function pushService(statusCode) {
  const seen = []
  mock.method(https, 'request', (options, done) => {
    const request = new EventEmitter()
    Object.assign(request, {
      write(chunk) { seen.push({ options, size: chunk.length, text: chunk.toString() }) },
      setTimeout() {},
      end() {
        const response = Object.assign(new EventEmitter(), { statusCode, headers: {} })
        done(response)
        response.emit('end')
      },
    })
    return request
  })
  return seen
}

test('sends only with a valid signature for this address and body', async () => {
  const seen = pushService(201)
  assert.deepEqual(await (await send(signed(job))).json(), { sent: true })
  assert.equal((await send(signed(job, { secret: 'test-next' }))).status, 200)
  assert.equal(seen.length, 2)
  const { options, text } = seen[0]
  assert.equal(options.hostname, 'web.push.apple.com')
  assert.equal(options.headers.TTL, 7200)
  assert.equal(options.headers['Content-Encoding'], 'aes128gcm')
  assert.match(options.headers.Authorization, /^vapid t=/)
  assert.ok(!text.includes('Fragen'), 'the text travels encrypted')
  for (const request of [signed(job, { secret: 'wrong' }), signed(job, { url: 'https://other.test/api/send' }), signed(job, { age: 900 }), new Request(`${HOST}/api/send`, { method: 'POST', body: job })]) assert.equal((await send(request)).status, 401)
  assert.equal(seen.length, 2)
})

test('a deleted app stops quietly, a broken push service is tried again', async () => {
  mock.method(console, 'error', () => {})
  pushService(410)
  assert.deepEqual(await (await send(signed(job))).json(), { sent: false, reason: 'push-410' })
  https.request.mock.restore()
  pushService(500)
  assert.equal((await send(signed(job))).status, 502)
})

test('every message fits on a lock screen', () => {
  for (const kind of KINDS) for (const tone of Object.keys(TONES)) for (const left of [1, 5, 20]) {
    const { title, body } = message(kind, tone, left)
    assert.ok(title.length <= 42 && body.length <= 110, `${kind}/${tone}: ${title.length}, ${body.length}`)
    assert.equal(payload({ kind, tone, left }).web_push, 8030)
  }
})
