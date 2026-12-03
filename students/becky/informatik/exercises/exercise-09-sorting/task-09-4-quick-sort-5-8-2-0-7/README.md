# Task 09_4 · Quick sort 5-8-2-0-7

Part of [Exercise 09 · Sorting](../README.md). Quick-sort convention is on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | Your trace |
| [`solution/`](solution/README.md) | Sample trace |

## The task (from the sheet)

**Quick sort:** For `[ 5, 8, 2, 0, 7 ]`, give the array **after each partition**. Name the **elements** you swapped each time (pairs of values).

## The task, simply said

1. Partition the whole array, then recurse on left and right pieces.
2. Pivot = **last** element of the current segment (see [exercise page](../README.md)).
3. After each complete partition, write the full array and which values were exchanged.

## Check examples

| Step | Array after partition | Swaps (values) |
|------|----------------------|----------------|
| 1 (full array, pivot 7) | `[ 5, 2, 0, 7, 8 ]` | 8↔2, 8↔0, 8↔7 (pivot placed) |
| 2 (segment starting with 5, pivot 0) | `[ 0, 2, 5, 7, 8 ]` | 5↔0 |
| 3 (segment `[ 2, 5 ]`, pivot 5) | `[ 0, 2, 5, 7, 8 ]` | (none — already ordered) |

## Done when

- [ ] Sorted array and swap pairs listed for each partition step.

Next: [Task 09_5](../task-09-5-quick-sort-2-1-4-9-3-5/README.md)