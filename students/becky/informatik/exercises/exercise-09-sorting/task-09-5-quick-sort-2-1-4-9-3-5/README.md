# Task 09_5 · Quick sort 2-1-4-9-3-5

Part of [Exercise 09 · Sorting](../README.md).

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | Your trace |
| [`solution/`](solution/README.md) | Sample trace |

## The task (from the sheet)

**Quick sort:** For `[ 2, 1, 4, 9, 3, 5 ]`, state the **pivot element**, then the array after **each partition**. Name the swapped elements each time.

## The task, simply said

1. Before each partition, write the pivot (last element of the current segment).
2. Same Lomuto rules as task 09_4.
3. List value pairs for every exchange until the array is sorted.

## Check examples

| Partition | Pivot | Array after | Swaps (values) |
|-----------|-------|-------------|----------------|
| 1 | 5 | `[ 2, 1, 4, 3, 5, 9 ]` | 3↔9, 5↔9 |
| 2 | 3 | `[ 2, 1, 3, 4, 5, 9 ]` | 4↔3 |
| 3 | 1 | `[ 1, 2, 3, 4, 5, 9 ]` | 2↔1 |

## Done when

- [ ] Pivot named each time; final array `[ 1, 2, 3, 4, 5, 9 ]`.

Back to [Exercise 09](../README.md)