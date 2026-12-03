# Solution · Task 10_1

Written answer — no compile step.

## Aim

Find row and column (from **1**) of the **one** wrong **data** bit.

## Rules on the table

| Piece | Role |
|-------|------|
| Rows 1–4, cols 1–7 | Data |
| Col 8 in rows 1–4 | Row parity (even count of `1` in the whole row) |
| Row 5, cols 1–7 | Column parity (even count in col, including row 5’s bit) |
| Row 5, col 8 | Corner bit for the parity row |

**Even parity:** number of `1`s in the checked group is **0, 2, 4, …**

## Step 1 — Lay out the matrix

Label rows `1…5`, columns `1…8`:

```text
        c1 c2 c3 c4 c5 c6 c7 |c8
r1:     1  1  0  0  0  0  1 | 1
r2:     1  1  0  0  0  1  0 | 1
r3:     1  1  0  1  0  0  1 | 1
r4:     1  1  0  0  1  1  0 | 0
r5:     0  0  0  1  1  1  0 | 1   ← column parities
        ───────────────── parity row
```

## Step 2 — Check each data row (1–4)

Count `1`s in **all eight** columns:

| Row | Count of `1`s | Even? |
|-----|---------------|-------|
| 1 | 1+1+1+1 = **4** | yes |
| 2 | **4** | yes |
| 3 | 1+1+1+1+**1** = **5** | **no** → bad row |
| 4 | **4** | yes |

*Why row 3?* Five `1`s is odd, so row parity does not match even parity.

## Step 3 — Check each data column (1–7)

For column `j`, add rows 1–4 at column `j` **plus** row 5 at column `j`:

| Col | Data bits (r1–r4) | + r5 | Total `1`s | Even? |
|-----|-------------------|------|------------|-------|
| 1 | 1+1+1+1 | +0 | 4 | yes |
| 2 | 4 | +0 | 4 | yes |
| 3 | 0 | +0 | 0 | yes |
| 4 | 0+0+1+0 | +1 | 2 | yes |
| 5 | 0+0+0+1 | +1 | 2 | yes |
| 6 | 0+**1**+0+1 | +1 | **3** | **no** → bad column |
| 7 | 1+0+1+0 | +0 | 2 | yes |

*Why column 6?* Three `1`s is odd.

## Step 4 — Cross the bad row and column

Bad **row 3** and bad **column 6** → error in data cell **(row 3, column 6)**.

Data bit there is **`0`** (in `… 0 1 0 **0** 1 …` at row 3).

*Mini-check:* If that `0` were flipped to `1`, row 3 would have six `1`s (even) and column 6 would have four `1`s (even).

## Final answer

$$\boxed{\text{Row } 3,\ \text{column } 6}$$

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| Count only columns 1–7 in a row check | Row parity sits in column **8** — include it. |
| Use index 0 | Sheet counts from **1** at top-left. |
| Point at row 5 or column 8 | Parity bits are not “data” positions for this task. |

Back to [Task 10_1](../README.md).