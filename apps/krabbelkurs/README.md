# Krabbelkurs

Becky's learning game: short daily rounds, a path per subject, a jar for mistakes, and reminders. It runs in the browser, can be installed on the phone, and works offline. Her existing learning page stays as it is.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4173. The test bench for single tasks is at `/lab`.

| Command | What it does |
|---------|--------------|
| `npm run dev` | Sources as they are, no build |
| `npm run preview` | The built app with offline mode |
| `npm test` | Unit tests, including every task and the reminder functions |
| `npm run check` | Checks the content only. `npm run check -- java` for one subject |
| `npm run import` | Takes over changed Staatsrecht lecture quizzes |
| `npm run build` | Writes `dist/` |

## Where things are

| Folder | Content |
|--------|---------|
| `content/` | All tasks as JSON, one folder per semester and subject |
| `src/core/` | Rules without screen: progress, streak, rounds, reminder plan. `game/`: rewards, badges, weekly opponent, stamp minute |
| `src/tasks/` | One file per task type |
| `src/views/` | Desk, path, round, finish, dialogs. `game/`: album, lamp, staff card, stamp minute, what Semi says |
| `src/app/` | Start, saving, installing, reminders on the device. `draw/`: Semi, the bugs, the opponents |
| `api/`, `server/` | The three reminder functions |
| `docs/` | [Task format](docs/TASKS.md), [reminders](docs/REMINDERS.md), [plan](docs/PLAN.md), the first mock |

## Put it online (Vercel)

1. Create a **new** Vercel project from this repository.
2. Set **Root Directory** to `apps/krabbelkurs`. Everything else comes from `vercel.json`.
3. Deploy. Learning, installing and offline mode work right away.
4. For reminders follow [docs/REMINDERS.md](docs/REMINDERS.md).

## Add a semester

Add a folder `content/semester-2` with a `semester.json` and one folder per subject. The app still reads one semester, so `src/app/app.js`, `scripts/build.mjs` and `scripts/course.mjs` need the second one, and the drawer in `src/views/dialogs/semesters.js` opens it. Task ids never change after a release: her progress hangs on them.

## Where progress is saved

Only on her device, in the browser's storage. There is no account and no database. The semester drawer has a backup file, which also moves progress to another device.
