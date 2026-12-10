# Sample solution · Task 12_1

## How to run

```bash
cd students/becky/computer-science/exercises/exercise-12-searching-and-sorting-ii/task-12-1-five-descending-sorts/solution
javac DescendingSorts.java
java DescendingSorts
```

Or from the repo root:

```bash
make test-task TASK=12_1 STUDENT=becky SUBJECT=computer-science SOLUTION=1
```

## Why this works

1. **Flip the comparisons.** Lecture SelectionSort looks for the smallest (`a[j] < a[min]`). Descending looks for the largest (`a[j] > a[max]`). The same flip appears in InsertionSort, BubbleSort, QuickSort’s `partition`, and MergeSort’s merge.
2. **Copies.** `Arrays.copyOf` gives each method its own twin of the original. The original stays messy, so every method is tested fairly.
3. **Check array.** `{ 3.0, 1.0, 4.0, 1.5, 2.0 }` must become `4.0, 3.0, 2.0, 1.5, 1.0`. Easy to read by eye.
4. **Random length 100.** Same five methods, plus `isDescending` prints `true` when every next value is ≤ the one before.

## Real output (shortened)

```text
check selectionSort: 4.0, 3.0, 2.0, 1.5, 1.0,
check selectionSort descending: true
…
random size: 100
random selectionSort descending: true
…
```

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Forgot to flip one comparison | One method stays ascending — check every `<` / `>` |
| Sorted the same array five times | Always `copyOf` before each call |
| MergeSort without helper array | Need `double[] b` like the lecture |
| QuickSort partition still ascending | Both while-loops and the pivot side must flip |
