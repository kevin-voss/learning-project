# Krabbelkurs · Plan

A learning game for Becky, next to her existing page. Status: **built**, first semester. The design started as [mock.html](mock.html). Her existing page is unchanged.

## Idea

Her desk, seen from above. Every subject is an object on it, and opening one zooms into a path drawn on that object's material: highlighter in the law book, a gold trace on the circuit board, pencil on squared paper, spilled coffee for Java, form paper for Verwaltung, red string on a pinboard for Polizei-IT. The guide is **Semi**, a ladybird with a semicolon on its back. The interface is German, like most of her exams.

## Game rules, and why they help in the exam

| Part | Rule | Reason |
|------|------|--------|
| Lamp (streak) | One round a day lights it. Two spare bulbs cover missed days | Low bar, no panic when she skips a day |
| Bug jar | Every mistake becomes a bug. It leaves after correct answers on days 1, 3 and 7 | Same rhythm as her Lernplan. Spaced self-testing is among the best-supported study methods |
| Path | Three levels per topic: understand, practise, exam level | One correct round is not mastery |
| Shortcut | Five questions without a second try. Four right skip levels 1 and 2 | She already knows part of the material |
| Mixed round | One round across all subjects | Exams do not announce the topic |
| Boss | 15 exam-level tasks in 20 minutes, answers only at the end. Links to the big practice exam | Time pressure without help |
| Exam readiness | Counts levels reached, never crumbs (points) | Points must not look like knowledge |
| Left out | Hearts, leagues, real money, points for sheer volume | They block or distract before an exam |

## The fun part

Researched in December 2026 (sources below). The rule behind all of it: **reward recall, not volume.** The complaint that comes up most about learning apps is chasing points with easy lessons.

| Part | Rule | Where |
|------|------|-------|
| Crumbs | Fixing an old mistake pays 20, a new right answer 10, a second try 5, something she already knows 3 | `core/progress.js` |
| Run of right answers | Climbing sound, Semi gets faster and starts to glow. A mistake puts the run aside, fixing it brings the run back | `views/round.js` |
| Weekly opponent | One of six, changes on Monday. 10 questions from old mistakes and older topics. An old mistake put right hits double. Losing costs nothing | `core/game/fight.js` |
| Stempelstunde | 60 seconds of true or nonsense. Pays little and changes no level, bug or lamp, because fast guessing proves nothing | `core/game/blitz.js` |
| Semi's errand | One small daily goal, the same all day. Never "earn X crumbs" | `core/game/day.js` |
| Cookie tin | Opens once a day when the note is ticked off. The amount is a surprise, it is never empty | `core/game/day.js` |
| Rank and wardrobe | Semi climbs a silly civil service career. Crumbs buy hats and shells; four of them only come with a badge | `core/game/status.js` |
| Bug album | One creature per topic. It gets an accessory on level 2 and gold on level 3, so the collection is her real progress | `views/game/album.js` |
| Badges | 17, worked out from the saved facts. Only the date is stored | `core/game/badges.js` |
| Lamp page | Five weeks of lights, spare bulbs, longest streak and total days (these never go down), and this week against her own past weeks | `views/game/lamp.js` |
| After a round | One list with everything she won, no boxes to click away. "Fertig" is always there; from the third round on Semi suggests a break | `views/finish.js` |

Jokes appear between questions, never beside one she is still working on: decoration next to the material lowers learning. Sound is off until she turns it on, and everything also works without movement.

| Finding | Source |
|---------|--------|
| Two spare days raise the number of daily learners (company figures) | [Duolingo](https://blog.duolingo.com/duolingo-streak-research/) |
| Effects tied to success raise the feeling of competence; more effects alone lower it | [Study, 1,699 players](https://sciety.org/articles/activity/10.31234/osf.io/f83dp) |
| Gamification helps a little on average (g = 0.49 for learning, 0.36 for motivation) | [Meta-analysis](https://link.springer.com/article/10.1007/s10648-019-09498-w), summary read only |
| The effect dips after about four weeks, so something new should come later | [14-week study](https://link.springer.com/article/10.1186/s41239-021-00314-6), summary read only |
| Interesting but irrelevant details lower learning | [58 studies](https://news.wsu.edu/2020/03/19/seductive-details-inhibit-learning/), summary read only |

Reddit blocked the research tools, so player opinions come from Hacker News, app reviews and press articles. All amounts and thresholds are guesses until she has played for a while.

## Task types

Every subject has its own ways to answer, modelled on what its practice exam asks for. Plain multiple choice is the exception.

| Subject | Typical tasks |
|---------|-------------------|
| Staatsrecht | Highlight the law text, set a majority in the plenary, correct Semi's cheat sheet, find the article in the law book, order the steps, stamp true or nonsense, multiple choice |
| Informatik | Flip circuit switches, climb the search tree, draw a clock diagram, set a binary number, find the flipped bit |
| Mathe | Shade sets, draw a Hasse diagram, build a formula from tiles, catch primes against the clock, fill a truth table, type a number |
| Programmieren | Run code by hand, find and repair the broken line, assemble a method with one decoy line, sort bars by hand, predict the output |
| Verwaltung | Swipe letters into trays, place goods in four fields, check a case point by point, match pairs |
| Polizei-IT | Span string between law and measure, answer out loud against a stopwatch |

Rules for all of them: a wrong answer shows the right solution in the same picture, names the source, and comes back at the end of the round. Dragging always has a tap alternative.

## Technical choices

| Part | Choice | Reason |
|------|--------|--------|
| Place | Own project in `apps/krabbelkurs`, own Vercel address | Her page and its build stay untouched |
| Language | Plain JavaScript modules, no framework, no bundler | Most tasks are hand-made SVG, where a framework helps little |
| Progress | `localStorage`, one entry with facts only | Streak, levels and due bugs are calculated, so they cannot contradict each other |
| Offline | Service worker that stores the app and all tasks | Learning on the train |
| Reminders | Web push, booked ahead in a queue service | Knows whether she studied, needs no database. See [REMINDERS.md](REMINDERS.md) |
| Fonts | Served by the app | Works offline, no request goes to Google |
| Tests | `node --test`, run before every deploy | Every task proves that its own solution is accepted and a mistake is not |

## What a web app cannot do

- **Set its own alarm.** Chrome lists that feature under "no longer pursuing" ([Chrome](https://developer.chrome.com/docs/web-platform/notification-triggers)). Hence the queue service.
- **Keep data safely in Safari.** Safari deletes a website's data after 7 days without a visit. Apps on the home screen are exempt, but their storage is separate ([WebKit](https://webkit.org/tracking-prevention/)). So on an iPhone she installs before the first round.
- **Sync by itself.** There is no account. The backup file moves progress by hand; merging keeps the newer answer per question and all days from both devices.

## Content

- 134 Staatsrecht questions come from her lecture quizzes. The mistakes a review found were fixed in the quizzes themselves. `corrections.json` is empty now; it can hide a faulty question (`skip`) or its option notes (`no-notes`) until the quiz is fixed. The other 722 tasks were written from her course sheets by AI agents and checked by separate ones. **No person has checked them yet.** Every task names its source.
- Where possible the app works out the answer itself (truth tables, search trees, sorting, binary numbers), so a typo cannot teach something wrong.
- Everything in this folder is public in the repository. Her progress never leaves her device.

## Next

1. Test on her real phone: installing, dragging with a finger, reminders, backup file.
2. Let her report wrong or unclear tasks, and correct them.
3. After about four weeks: something new for the desk (opponents, hats), and look at whether prices and thresholds fit how much she plays.
4. Semester 2: a second content folder and one drawing per new subject.

## Open questions

1. iPhone or Android?
2. Is the Staatsrecht exam on 21 January 2027? The date comes from her calendar and can be changed in the app.
