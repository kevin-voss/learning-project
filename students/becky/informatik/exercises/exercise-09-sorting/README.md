# Exercise 09 · Sorting

| | |
|---|---|
| Student | Becky |
| Subject | Informatik · *Einführung in die Informatik* (WiSe 2026/27) |
| Language | Written |
| Created | 2026-12-01 |

## The story in one sentence

You line up numbers in order by **comparing neighbors**, **picking the smallest left-over piece**, or **splitting around a pivot** — and you write down the array after every step the sheet asks for.

## Tasks

Do them in order. Each task has `my-solution/` (your trace) and `solution/` (step-by-step sample).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 09_1 | [Bubble sort swaps per pass](task-09-1-bubble-sort-swaps-per-pass/README.md) | todo |
| 09_2 | [Bubble sort after each pass](task-09-2-bubble-sort-after-each-pass/README.md) | todo |
| 09_3 | [Selection sort passes](task-09-3-selection-sort-passes/README.md) | todo |
| 09_4 | [Quick sort 5-8-2-0-7](task-09-4-quick-sort-5-8-2-0-7/README.md) | todo |
| 09_5 | [Quick sort 2-1-4-9-3-5](task-09-5-quick-sort-2-1-4-9-3-5/README.md) | todo |
<!-- index:end -->

Status: `todo` → `in progress` → `done`.

## How to work

1. Read this page once for the algorithms and the **conventions** below.
2. Open each task, trace on paper or in `my-solution/`.
3. Compare with the check hints; use `/check` in Cursor if you want a nudge.
4. Peek at `solution/` only when you are done or well and truly stuck.

Written tracing only — no `make test-task`.

---

## Conventions on this sheet (read once)

These match the usual lecture pseudo-code for *Einführung in die Informatik* (Prof. Paßlick). If your slides differ, follow the slides — but stay consistent within one exercise.

### Shared: array and indices

Start array for tasks **09_1–09_4**: `[ 5, 8, 2, 0, 7 ]` (length **n = 5**).

Index positions: `0 → 5`, `1 → 8`, `2 → 2`, `3 → 0`, `4 → 7`.

### Bubble sort (tasks 09_1 and 09_2)

**Outer loop (both variants):** `i = 0, 1, …, n − 2` (each value of `i` is one **pass** / *Durchlauf*).

**Variant 1 (task 09_1), front to back:** `j = 0, …, n − 2 − i`. Compare `A[j]` and `A[j + 1]`. **Swap** only if `A[j] > A[j + 1]`. The **largest** value moves to the end.

**Variant 2 (task 09_2), back to front:** `j = n − 1, …, i + 1`. Compare `A[j − 1]` and `A[j]`. **Swap** only if `A[j − 1] > A[j]`. The **smallest** value moves to the front.

> [!PICTURE]
> Variant 1: the heaviest stone sinks to the end. Variant 2: the lightest bubble rises to the front.

What you write down:

- **Task 09_1:** inside each pass, **every swap** and the **whole array after each swap**.
- **Task 09_2:** after each pass, **one line** with the whole array (no swap-by-swap list).

> [!NOTE]
> The exam also asks for “Variante 2” and means the version from back to front (lecture 10). If your sheet or slides show other loops, follow them.

### Selection sort (task 09_3)

**Outer:** `i = 0, …, n − 2`.

1. Find the **minimum** in `A[i] … A[n − 1]`.
2. **Swap** it with `A[i]` (even if `i` was already the minimum — then “no visible change”).
3. Write the array after each pass.

> [!PICTURE]
> Like picking the smallest card from the unsorted pile and sliding it to the next free slot on the left.

### Quick sort (tasks 09_4 and 09_5)

**Partition:** Lomuto scheme on the current segment `A[lo] … A[hi]`.

**Pivot:** the **last** element of that segment, `A[hi]`.

**After each full partition** of a segment (not after every tiny swap inside it), write the **entire** array and name the **swapped element pairs** (values, not index names).

Recurse on the left and right parts of the pivot until segments have length 0 or 1.

Task **09_5** also asks you to **name the pivot** before each partition.

Start array: `[ 2, 1, 4, 9, 3, 5 ]`.

---

## What you will learn

### Bubble sort

> [!PICTURE]
> Walk through a line of kids by height. Compare each **pair** of neighbors; if the left one is taller, they switch places. Repeat until everybody stands in order. You can walk from the front (variant 1) or from the back (variant 2).

Task **09_1** records every switch; task **09_2** only the line-up after each full walk.

### Selection sort

> [!PICTURE]
> Sort mail into slots: find the **lightest** letter left in the bag, put it in the next empty slot.

Task **09_3** writes the bag contents after each slot is filled.

### Quick sort

> [!PICTURE]
> Pick a **pivot** volunteer. Everyone **smaller** steps left, everyone **larger** steps right. Put the pivot between them. Sort left and right groups the same way.

Tasks **09_4** and **09_5** trace partitions and swaps.

---

## Words to know

| English | Short meaning |
|---------|----------------|
| Pass (*Durchlauf*) | One run of the outer loop variable `i` |
| Swap (*Tausch*) | Exchange two array positions |
| Pivot | The element you partition around (here: last in the segment) |
| Partition | One rearrangement so pivot sits between “smaller left” and “larger right” |

German on the sheet: *Sortieren*, *Bubble Sort*, *Select Sort* (= selection sort), *Quick Sort*, *Tauschoperation*, *äußere Schleife*.

---

## Source

*Einführung in die Informatik*, **9. Übung: Sortieren**, Prof. Dr. Jens Paßlick, Abteilung Wirtschaftsinformatik, WiSe 2026/27. Arrays and task numbering match the PDF.

Back to [all exercises](../README.md).