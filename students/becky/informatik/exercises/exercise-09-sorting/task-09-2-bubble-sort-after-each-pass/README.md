# Task 09_2 · Bubble sort after each pass

Part of [Exercise 09 · Sorting](../README.md). Read the exercise page for bubble-sort rules (variant 2).

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | Your trace |
| [`solution/`](solution/README.md) | Sample trace |

## The task (from the sheet)

**Bubble sort (variant 2):** For the array `[ 5, 8, 2, 0, 7 ]`, give the **array state after each pass** of the outer loop (one line per `i`).

## The task, simply said

1. Variant 2 walks from **back to front**: compare `A[j − 1]` and `A[j]` for `j = n − 1` down to `i + 1`. The smallest value moves to the front.
2. Do **not** list every swap — only the five numbers **after** the inner loop finishes for each `i`.

## Check examples

| After pass `i` | Array |
|----------------|-------|
| 0 | `[ 0, 5, 8, 2, 7 ]` |
| 1 | `[ 0, 2, 5, 8, 7 ]` |
| 2 | `[ 0, 2, 5, 7, 8 ]` |
| 3 | `[ 0, 2, 5, 7, 8 ]` |

## Done when

- [ ] Four lines (for `i = 0, 1, 2, 3`) with full arrays.

Next: [Task 09_3](../task-09-3-selection-sort-passes/README.md)