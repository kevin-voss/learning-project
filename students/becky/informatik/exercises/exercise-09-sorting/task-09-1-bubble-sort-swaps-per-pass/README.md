# Task 09_1 · Bubble sort swaps per pass

Part of [Exercise 09 · Sorting](../README.md). Read the exercise page for bubble-sort rules (variant 1).

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | Your trace |
| [`solution/`](solution/README.md) | Sample trace |

## The task (from the sheet)

*(English.)*

**Bubble sort (variant 1):** For the array `[ 5, 8, 2, 0, 7 ]`, list **all swap operations within each pass** (outer loop with counter `i`) and the **array state after each swap**.

## The task, simply said

1. Use the bubble rules from the [exercise page](../README.md).
2. For each outer `i`, walk the inner `j` loop and write a row whenever two neighbors swap.
3. After every swap, copy the **full** array (all five numbers).

## Check examples

| Pass `i` | How many swaps? | Array after the last swap in this pass |
|---------|-----------------|----------------------------------------|
| 0 | 3 | `[ 5, 2, 0, 7, 8 ]` |
| 1 | 2 | `[ 2, 0, 5, 7, 8 ]` |
| 2 | 1 | `[ 0, 2, 5, 7, 8 ]` |
| 3 | 0 | `[ 0, 2, 5, 7, 8 ]` (already sorted) |

## Little helpers

<details>
<summary>What counts as “one swap”?</summary>

Only when `A[j] > A[j + 1]`. If neighbors are already in order, skip — do not write a line.

</details>

## Done when

- [ ] Every pass `i` is shown with all swaps and arrays.
- [ ] Final array is `[ 0, 2, 5, 7, 8 ]`.

Next: [Task 09_2](../task-09-2-bubble-sort-after-each-pass/README.md)