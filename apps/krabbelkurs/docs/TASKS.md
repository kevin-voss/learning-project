# Tasks: format and interface

One task is one JSON object. One task type is one JavaScript module in `src/tasks/`. This page is the contract between both.

## Every task

| Field | Meaning |
|-------|---------|
| `id` | `"<topic id>/<short name>"`, unique, **never changed**: progress hangs on it |
| `type` | One of the types below |
| `level` | `1` understand, `2` practise, `3` exam level |
| `prompt` | German, du-form, one or two short sentences. Plain text, no HTML |
| `hint` | Optional help line. Each type has a default |
| `code` | Optional Java or assembler text shown above the prompt, plain text with `\n` |
| `why` | One to three short sentences: why the answer is right |
| `source` | Where it can be checked: sheet, slide, or law |

Plain text everywhere. The app escapes it, so `<` in code is written as `<`.

## Types

Answers marked *computed* are worked out by the app, so no solution is stored.

**text/**

| Type | Own fields | Notes |
|------|-----------|-------|
| `choice` | `options: [text]`, `correct: number`, `notes?: [text]`, `mono?: true` | `notes[i]` says why option i is right or wrong |
| `stamp` | `statement`, `truth: true/false` | Prompt may be "Stimmt das?" |
| `order` | `items: [text]` in the right order, `extra?: [text]` decoys, `mono?`, `indent?: [number]` | 3 to 6 items |
| `match` | `pairs: [[left, right]]` | 3 to 5 pairs, all texts different |
| `input` | `answer: text`, `accept?: [text]`, `mono?`, `lines?: number` | Compared without case and extra spaces. `lines` for console output |

**cards/**

| Type | Own fields | Notes |
|------|-----------|-------|
| `talk` | `points: [text]`, `seconds?: 60` | Speak aloud, then tick honestly. Right with two thirds of the points |
| `yarn` | `pairs: [[left, right]]` | 3 or 4 pairs on the pinboard, each text up to 28 characters |
| `criteria` | `case`, `criteria: [text]`, `answer: [true/false]`, `stamps?: [yes, no]` | Check a case point by point. All true = first stamp |
| `swipe` | `bins: [text]` (2 or 3), `items: [[text, bin index]]` | 4 to 7 items |
| `matrix` | `columns: [a, b]`, `rows: [a, b]`, `names: [4 texts]`, `items: [[text, cell]]` | Cells: 0 top left, 1 top right, 2 bottom left, 3 bottom right |

**law/**

| Type | Own fields | Notes |
|------|-----------|-------|
| `mark` | `law`, `text` | Words to mark in braces with a label: `"Die {Bundesrepublik\|Republik} ist …"`. One word per brace |
| `fix` | `parts: [text or [shown, other, other]]`, `answer: [part index, option index]`, `code?` is not used; `lines?: true` | Exactly one part is wrong. `lines: true` shows code, one part per line. Option index counts inside the array, so it is 1 or higher |
| `seats` | `total`, `rule: "members-majority" or "two-thirds"`, `label?` | *Computed.* 630 Bundestag, 69 Bundesrat |
| `book` | `book: "gg" or "vwvfg"`, `answer: number` | Find the article. The table of contents is in the module |

**math/**

| Type | Own fields | Notes |
|------|-----------|-------|
| `truth` | `vars: ["A","B"]`, `formula: "¬(A ∧ B)"` | *Computed.* Operators ¬ ∧ ∨ ⊕ → ↔ and brackets. 2 or 3 variables |
| `venn` | `sets: 2 or 3`, `formula: "(A ∪ B) \\ C"` | *Computed.* Operators ∪ ∩ \\ △ and brackets. Sets are A, B, C |
| `hasse` | `n` | *Computed.* Divisors of n, 4 to 9 of them |
| `tokens` | `tiles: [text]`, `answers: [[text]]` | Build a formula. Every accepted order is listed. Tiles contain decoys |
| `hunt` | `items: [text]`, `targets: [text]`, `seconds?: 25` | 8 to 12 cookies, catch exactly the targets |

**machine/**

| Type | Own fields | Notes |
|------|-----------|-------|
| `circuit` | `inputs: ["A","B"]`, `gates: [{ id, op, in: [id, …] }]`, `outputs: [{ label, from }]`, `goal: { label: 0/1 }` | *Computed.* `op`: and, or, xor, nand, nor, not. 2 or 3 inputs, up to 5 gates, gates listed after their inputs. The goal must be reachable, and not with all switches off |
| `tree` | `start: [number]`, `insert: [number]` | *Computed.* Search tree, at most 4 levels, no doubles |
| `wave` | `clock: [0/1]`, `data: [0/1]`, `kind: "level" or "edge"`, `start?: 0` | *Computed.* D flip-flop. 5 to 8 steps. edge = rising edge, takes D of the step where the clock goes from 0 to 1 |
| `bits` | `value: 0 to 255`, `show?: text` | *Computed.* `show` replaces the big number, for example `"2A₁₆"` |
| `parity` | `grid: ["10111", …]` | *Computed.* Even parity, last row and column are check bits, exactly one bit is flipped |

**code/**

| Type | Own fields | Notes |
|------|-----------|-------|
| `trace` | `listing: [line]`, `line: number`, `variable`, `first: text`, `steps: [text]`, `answer: [text]` | Run a loop by hand. `line` is the highlighted line, `steps[i]` names the pass, `answer[i]` the value after it |
| `bars` | `numbers: [number]`, `sort: "bubble", "selection" or "insertion"`, `pass: number` | *Computed.* State after that pass. 4 to 6 different numbers from 1 to 9 |

## Module interface

```js
export const type = 'venn'
export const title = 'Mengen ausmalen'            // short German name, shown on the label
export const hint = 'Tippe auf die Flächen.'      // default help line
export function validate(task) {}                 // → [message]; empty when fine
export function solution(task) {}                 // → an answer that grade() accepts
export function mistake(task) {}                  // → a complete but wrong answer
export function grade(task, answer) {}            // → true/false. Pure, no DOM
export function mount(task, el, { ready, play, calm, random }) {
  return {
    answer() {},      // current answer, same shape as solution()
    fill(answer) {},  // put this answer on the screen (used by tests), calls ready
    reveal(ok) {},    // after "Prüfen": colour right and wrong, show the solution in the same picture
    destroy() {},     // optional: stop timers and listeners outside el
  }
}
```

- `validate`, `solution`, `mistake`, `grade` never touch the DOM. `node --test` runs them for every task.
- `mount` builds its picture inside `el` only. `ready(true/false)` switches the "Prüfen" button.
- After `reveal` the app locks `el` (no pointer events, buttons disabled).
- `play('tap' | 'click' | 'right' | 'wrong')` makes a sound if sound is on. `calm` is true when the device asks for less motion.
- Text from a task is always escaped with `esc()` from `src/tasks/shared.js`.
- Everything works with touch, mouse and keyboard. Dragging always has a tap alternative. Targets are at least 44 px. It fits 340 px width without sideways scrolling.
- Colour is never the only sign for right or wrong.

## Content files

`content/semester-1/semester.json` lists the subjects and their topics in path order. Each subject has a folder with up to 5 files: `{ "topics": { "<topic id>": [task, …] } }`. Files are merged per topic. The build checks them and writes one file for the app.

Each topic needs at least 5 tasks on level 1, 4 on level 2 and 3 on level 3, with at least 4 different types. Plain `choice` stays below 40 percent of the new tasks.
