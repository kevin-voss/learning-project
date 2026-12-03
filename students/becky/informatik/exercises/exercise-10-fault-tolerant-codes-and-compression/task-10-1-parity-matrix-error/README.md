# Task 10_1 · Parity matrix error

Part of [Exercise 10 · Fault-tolerant codes and compression](../README.md). New ideas: **2D even parity**, **row and column parity bits**. They are on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Type row and column of the error |
| [`solution/`](solution/README.md) | Sample walkthrough. Peek only when done |

## The task (from the sheet)

*(Translated faithfully from the German sheet.)*

In the following matrix, a **single bit error** occurred during transmission. Find the **position of the error** (row and column). The **last row** and the **last column** act as **parity bits for even parity**.

```text
1 1 0 0 0 0 1 1
1 1 0 0 0 1 0 1
1 1 0 1 0 0 1 1
1 1 0 0 1 1 0 0
0 0 0 1 1 1 0 1
```

Count rows and columns **from 1** at the top-left (as on the sheet).

## The task, simply said

1. Treat rows **1–4** and columns **1–7** as **data**. Column **8** is the **row** parity bit for rows 1–4. Row **5** is the **column** parity for columns 1–7.
2. For each **full row** (1–4), count `1` bits including column 8 — the count must be **even**. Note any row that fails.
3. For each **column** 1–7, add the four data bits **plus** the bit in row 5, column — count must be **even**. Note any column that fails.
4. One bad row and one bad column → error at their **crossing** (a data cell, rows 1–4 and cols 1–7).

## Check example

| Your answer | |
|-------------|---|
| Row | **3** |
| Column | **6** |

You may write `row 3, column 6` or `3, 6` on the desk.

## Little helpers

<details>
<summary>Do I include the parity bits in the count?</summary>

Yes. For **row** checks, count **all eight** bits in that row. For **column** checks on columns 1–7, count the four data bits **and** row 5’s bit in that column.

</details>

<details>
<summary>Two rows look wrong</summary>

With **one** transmission error, exactly **one** data row and **one** data column should fail. Recount; a slip in addition is common.

</details>

## Done when

- [ ] You named one row and one column.
- [ ] Rechecking parity after “flipping” that one data bit fixes both checks (on paper).

Next: [Task 10_2 · RLE decode](../task-10-2-rle-decode/README.md).