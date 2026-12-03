# Exercise 10 · Fault-tolerant codes and compression

| | |
|---|---|
| Student | Becky |
| Subject | Informatik · *Einführung in die Informatik* (WiSe 2026/27) |
| Language | Written |
| Created | 2026-12-03 |

## The story in one sentence

Sometimes a bit flips on the wire — **parity** tells you where. Long runs of the same letter shrink with **RLE**. Frequent letters get **short codes** in a **Huffman tree**.

The sheet opens with two **Quick sort** repeats from [Exercise 09](../exercise-09-sorting/README.md) (tasks **09_4** and **09_5**). This exercise covers the **new** tasks **3–5** only.

## Tasks

Do them in order. Each task has `my-solution/` (your work) and `solution/` (step-by-step sample).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 10_1 | [Parity matrix error](task-10-1-parity-matrix-error/README.md) | todo |
| 10_2 | [RLE decode](task-10-2-rle-decode/README.md) | todo |
| 10_3 | [Huffman tree and codes](task-10-3-huffman-tree-and-codes/README.md) | todo |
<!-- index:end -->

Status: `todo` → `in progress` → `done`.

## How to work

1. Read this page once — parity grid, RLE, Huffman.
2. Open each task, work on paper or in the **desk** boxes in `my-solution/`.
3. Use **Check** on the site or `/check` in Cursor.
4. Peek at `solution/` only when you are done or really stuck.

Written work only — no `make test-task`.

---

## What you will learn

> [!PICTURE]
> Imagine a grid of light bulbs. Each **row** and each **column** has a check bulb so the number of **on** bulbs in that row or column is always **even**. One broken bulb breaks one row check **and** one column check — you find it where those two lines cross.

### 1. Two-dimensional even parity

- **Data** sits in the inner cells (here: rows **1–4**, columns **1–7**).
- **Last column** (column **8**): row parity bit for each data row (rows 1–4).
- **Last row** (row **5**): column parity bits for columns 1–7.
- **Bottom-right** (row 5, column 8): checks the parity row itself (optional corner bit on the sheet).
- **Even parity:** count of `1` bits in the checked group (data + its parity bit) must be **even** (0, 2, 4, …).

**In task 10_1** you find the single wrong data bit by crossing one bad row with one bad column.

### 2. Run-length encoding (RLE)

Letters repeat? Write **`count` + `letter`** instead of typing the letter many times.

```text
3A  → AAA
1H  → H
4L  → LLLL
```

**In task 10_2** you decode `1H3A4L5O` back to the original string.

### 3. Huffman coding

Rare letters get **long** bit strings; common letters get **short** ones.

**Recipe (same as the lecture):**

1. Start with one leaf per letter (frequency from the table).
2. Again and again: merge the **two smallest** frequencies into a new inner node (their sum is the new weight).
3. Stop when one node is left (the **root**).
4. Label each left edge `0`, each right edge `1` (or the other way round — stay consistent).
5. Read bits **root → leaf** for each letter’s code.

**In task 10_3** you draw the tree for `E, I, R, A, U` with the given percentages and list every code.

---

## Words to know

| Word | Means |
|------|-------|
| even parity | An even number of `1` bits in the checked group |
| parity bit | Extra bit that makes the row or column count even |
| RLE | Run-length encoding — `count` + `letter` |
| Huffman tree | Binary tree built from smallest frequencies upward |
| prefix code | No code is the start of another (safe to decode left-to-right) |

## Source

> Prof. Dr. Jens Paßlick · Abteilung Wirtschaftsinformatik  
> **Einführung in die Informatik (WiSe 2026/27) · Übung 10 — Fault-tolerant codes and compression**

Back to [all exercises](../README.md).