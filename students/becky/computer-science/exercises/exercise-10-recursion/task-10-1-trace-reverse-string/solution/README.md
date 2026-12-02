# Solution · Task 10_1

> Stop! Did you trace it yourself first? Good. Then read on.

## How to check

Written answer — no compile step. Match the steps below.

## Aim

Show what `q("Klausur")` returns by tracing every call until the base case, then climbing back up.

## Rules on the table

| Piece | Rule |
|-------|------|
| Base case | `s.length() == 0` → return `""` |
| Each step | `f` = first char, `r` = rest, answer = `q(r) + f` |

## Step by step

**Call 1:** `q("Klausur")` — not empty. `f = 'K'`, `r = "lausur"`. Need `q("lausur")` first.

**Call 2:** `q("lausur")` — `f = 'l'`, `r = "ausur"`.

**Call 3:** `q("ausur")` — `f = 'a'`, `r = "usur"`.

**Call 4:** `q("usur")` — `f = 'u'`, `r = "sur"`.

**Call 5:** `q("sur")` — `f = 's'`, `r = "ur"`.

**Call 6:** `q("ur")` — `f = 'u'`, `r = "r"`.

**Call 7:** `q("r")` — `f = 'r'`, `r = ""`.

**Call 8 (base):** `q("")` → `""`.

### Climbing back up

| Call | Returns |
|------|---------|
| `q("r")` | `"" + 'r'` → `"r"` |
| `q("ur")` | `"r" + 'u'` → `"ru"` |
| `q("sur")` | `"ru" + 's'` → `"rus"` |
| `q("usur")` | `"rus" + 'u'` → `"rusu"` |
| `q("ausur")` | `"rusu" + 'a'` → `"rusua"` |
| `q("lausur")` | `"rusua" + 'l'` → `"rusual"` |
| `q("Klausur")` | `"rusual" + 'K'` → **`rusualK`** |

## Final answer

**`q("Klausur")` returns `rusualK`.**

**Why in one breath:** Each call reverses the rest first, then puts the old first letter at the **end**. So the whole word reads backwards.

## Common mistakes

| Mistake | What went wrong |
|---------|-----------------|
| Answer `Klausur` | Forgot that `q(r) + f` puts new letters after the recursive result |
| Missing `K` at the end | Stopped one level too early on the way back up |
| Extra space before `rusualK` | The method only moves letters — no spaces are added |

Back to [Task 10_1](../README.md).