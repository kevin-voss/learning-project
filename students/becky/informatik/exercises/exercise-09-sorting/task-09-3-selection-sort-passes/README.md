# Task 09_3 · Selection sort passes

Part of [Exercise 09 · Sorting](../README.md).

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | Your trace |
| [`solution/`](solution/README.md) | Sample trace |

## The task (from the sheet)

**Selection sort:** For `[ 5, 8, 2, 0, 7 ]`, give the array **after each pass** of the outer loop.

## The task, simply said

1. For each `i`, find the smallest value in positions `i … n − 1`.
2. Swap it with `A[i]`.
3. Write the whole array after that swap step.

## Check examples

| After pass `i` | Array | Minimum swapped in |
|----------------|-------|---------------------|
| 0 | `[ 0, 8, 2, 5, 7 ]` | `5` ↔ `0` |
| 1 | `[ 0, 2, 8, 5, 7 ]` | `8` ↔ `2` |
| 2 | `[ 0, 2, 5, 8, 7 ]` | `8` ↔ `5` |
| 3 | `[ 0, 2, 5, 7, 8 ]` | `8` ↔ `7` |

## Done when

- [ ] Four array lines; sorted end state.

Next: [Task 09_4](../task-09-4-quick-sort-5-8-2-0-7/README.md)