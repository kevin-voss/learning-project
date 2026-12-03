# Solution · Task 10_2

Written answer — no compile step.

## Aim

Decode `1H3A4L5O` into the original character string.

## Rule

**RLE on this sheet:** a **decimal count** immediately followed by **one letter** → repeat that letter that many times. Read left to right.

## Step 1 — Split into runs

Scan the code:

| Piece | Means |
|-------|--------|
| `1H` | **1** × `H` |
| `3A` | **3** × `A` |
| `4L` | **4** × `L` |
| `5O` | **5** × `O` |

*Why split here?* After each letter, the next digit starts a new count.

## Step 2 — Expand each run

1. `1H` → `H`
2. `3A` → `AAA`
3. `4L` → `LLLL`
4. `5O` → `OOOOO`

## Step 3 — Glue in order

`H` + `AAA` + `LLLL` + `OOOOO` = **`HAAALLLLOOOOO`**

*Mini-check:* Length = 1 + 3 + 4 + 5 = **13** letters.

## Final answer

$$\boxed{\texttt{HAAALLLLOOOOO}}$$

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| `HA3L…` or spaces inside | Digits belong to **counts**, not letter names. |
| `H3A…` as letter `H3` | After `H`, the `3` starts the count for **A**. |
| Wrong length | Must be 13 characters total. |

Back to [Task 10_2](../README.md).