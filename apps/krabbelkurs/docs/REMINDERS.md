# Reminders

A web app cannot set an alarm for itself. So the app books its next reminders with a small queue service, and every new round replaces them. There is no database: each booked message carries what it needs.

```text
Round finished or app opened
  → /api/remind   cancels the old reminders, books the new ones (Upstash QStash)
  → later: QStash calls /api/send
  → Apple, Google or Mozilla deliver the message to the phone
```

## When a reminder comes

| Reminder | When | Default |
|----------|------|---------|
| Next portion | Some hours after she reached her number of questions | 5 questions, 4 hours |
| Not seen | Some hours after she last opened the app | 8 hours |
| Lamp still off | In the evening, only on days without a finished round | 18:30 |
| Come back | Day 3 and day 6 without a visit | 18:30 |

After that it stays quiet. Nothing arrives between 21:00 and 9:00, at least two hours lie between two reminders, and there are never more than three on a day. Opening the app without learning does not bring the next one closer than an hour. She can change the numbers in the app. The rules are in [`src/core/reminders/plan.js`](../src/core/reminders/plan.js), the texts in [`src/core/reminders/messages.js`](../src/core/reminders/messages.js).

## Set it up once

1. Create a free account at [Upstash](https://upstash.com) and open **QStash**. The free plan has 1,000 messages a day. One update books up to six.
2. Create the key pair for push messages on your own computer:

```bash
npx web-push generate-vapid-keys
```

3. Add these in Vercel under **Settings → Environment Variables** of this project, for Production only:

| Name | Value |
|------|-------|
| `VAPID_PUBLIC_KEY` | From step 2 |
| `VAPID_PRIVATE_KEY` | From step 2 |
| `VAPID_SUBJECT` | The app's own address, starting with `https://` |
| `QSTASH_TOKEN` | From QStash |
| `QSTASH_CURRENT_SIGNING_KEY` | From QStash |
| `QSTASH_NEXT_SIGNING_KEY` | From QStash |
| `QSTASH_URL` | Only if QStash shows a region address |

4. Deploy again. Open the app on the phone, tap the phone on the desk, switch reminders on, and tap **Probe schicken**.

Never put these values into the repository. With new VAPID keys she has to switch reminders on again.

## On her phone

- **iPhone:** iOS 16.4 or newer, and only after **Teilen → Zum Home-Bildschirm**. She should install first and learn afterwards, because the installed app has its own storage.
- **Android:** works in Chrome, better when installed.
- No internet at the end of a round: the old reminders stay booked until the app is opened online again. She may get one too many, never one too few.

## Safety

- `/api/remind` only accepts fixed message kinds and the addresses of the real push services, and turns other websites away.
- A stranger with a script could still use up the free messages of a day. Then reminders pause, nothing else happens. To prevent it, add a rate limit for `/api/remind` in Vercel under **Firewall**.
- `/api/send` only accepts calls signed by QStash.
- Messages contain no learning data. Neither function stores anything.
