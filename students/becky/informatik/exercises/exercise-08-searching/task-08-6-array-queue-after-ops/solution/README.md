# Solution · Task 08_6

Written answer — no compile step. Match the steps below.

## Aim

Trace the circular array queue and give the final array, `s`, and `e`.

## Rules on the table

| Rule | Meaning |
|------|---------|
| Circular queue | `put` / `get` advance with **`mod 4`**. |
| `e` | Next free index for `put`. |
| `s` | Front index for `get`. |
| Empty start | `s = 0`, `e = 0`. |

**Pick:** circular model (needed when `put(20)` runs after the array has used all four indices once).

## Step by step

| Step | Action | `array[0..3]` | `s` | `e` | Front → back |
|------|--------|---------------|-----|-----|----------------|
| 0 | start | `· · · ·` | 0 | 0 | (empty) |
| 1 | `put(4)` | `4 · · ·` | 0 | 1 | `4` |
| 2 | `put(8)` | `4 8 · ·` | 0 | 2 | `4, 8` |
| 3 | `get()` → `4` | `4 8 · ·` | 1 | 2 | `8` |
| 4 | `put(12)` | `4 8 12 ·` | 1 | 3 | `8, 12` |
| 5 | `put(5)` | `4 8 12 5` | 1 | 0 | `8, 12, 5` (`e` wrapped) |
| 6 | `put(20)` | `20 8 12 5` | 1 | 1 | `8, 12, 5, 20` |
| 7 | `get()` → `8` | `20 · 12 5` | 2 | 1 | `12, 5, 20` |

*Step 6 detail:* `e` was `0` after the wrap in step 5; `put(20)` stores at index `0`, then `e` becomes `1`.

*Step 7 detail:* `get()` reads index `1` (`8`), then `s` becomes `2`. Index `1` is no longer on the active queue.

## Final answer

| Index | 0 | 1 | 2 | 3 |
|-------|---|---|---|---|
| Value | `20` | `·` | `12` | `5` |

**`s = 2`**, **`e = 1`**

**Queue order (front → back):** `12`, `5`, `20`.

## Why not a non-wrapping linear queue?

After four stores without wrap, **`e`** would be **`4`**, past the last index. The sheet still asks for **`put(20)`**. That only fits a **circular** queue (or a slide that shifts elements — not used here).

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| `8` still in the queue | Second **`get()`** removed it. |
| `s = 1`, `e = 2` | After removing `8`, front is index **`2`** (`12`). |
| `20` at index `3` | After wrap, index **`0`** is the free slot for `put(20)`. |

Back to [Task 08_6](../README.md).