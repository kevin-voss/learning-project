# Solution · Task 08_5

Written answer — no compile step. Match the steps below.

## Aim

After the five operations, give the four array cells and `pos`.

## Rules on the table

| Rule | Meaning |
|------|---------|
| `pos` | Index of the **next free** slot. |
| Top element | Always at index **`pos - 1`** (when `pos > 0`). |
| `push` | Write at `pos`, then increment `pos`. |
| `pop` | Decrement `pos`, read that slot. |

**Pick:** this lecture array-stack model (not the linked-list stack from Exercise 07).

## Step by step

Start: `pos = 0`, all slots unused.

| Step | Action | `array` (0→3) | `pos` | Notes |
|------|--------|---------------|-------|-------|
| 0 | — | `· · · ·` | `0` | empty |
| 1 | `push(4)` | `4 · · ·` | `1` | wrote at `0` |
| 2 | `push(8)` | `4 8 · ·` | `2` | top is `8` |
| 3 | `pop()` | `4 8 · ·` | `1` | return `8`; top now `4` at index `0` |
| 4 | `push(12)` | `4 12 · ·` | `2` | overwrote index `1` |
| 5 | `push(20)` | `4 12 20 ·` | `3` | top is `20` |

*Why does slot `1` show `12`?* After pop, `pos` was `1`, so the next push uses index `1` again.

## Final answer

| Index | 0 | 1 | 2 | 3 |
|-------|---|---|---|---|
| Value | `4` | `12` | `20` | `·` |

**`pos = 3`**

Stack bottom → top: `4`, `12`, `20`.

## Other models (why we did not use them)

| Model | Would change answer? |
|-------|----------------------|
| `pos` = index of **top** (empty `pos = -1` or special) | Different numbering — sheet says **`pos = 0` when empty**, so we use **next-free** `pos`. |
| Pop clears the slot to `·` | Same numbers here; only cosmetic in unused slots. |

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| `8` still on stack | `pop()` removed `8` before `push(12)`. |
| `pos = 2` at end | Two values would mean `pos = 2`; there are **three** values → `pos = 3`. |
| `12` in slot `2` without moving `pos` | `push(12)` runs when `pos = 1` → slot **`1`**. |

Back to [Task 08_5](../README.md).