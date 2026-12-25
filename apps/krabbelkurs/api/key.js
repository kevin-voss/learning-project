// GET /api/key: the public key the app needs to subscribe, or 503 while reminders are not set up.
import { config, json } from '../server/reminders.js'

export function GET() {
  const settings = config()
  return settings ? json(200, { key: settings.vapid.publicKey }) : json(503, { error: 'not-set-up' })
}
