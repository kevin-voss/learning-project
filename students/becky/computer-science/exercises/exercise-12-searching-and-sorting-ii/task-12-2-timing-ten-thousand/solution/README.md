# Sample solution · Task 12_2

## How to run

```bash
cd students/becky/computer-science/exercises/exercise-12-searching-and-sorting-ii/task-12-2-timing-ten-thousand/solution
javac TimedSorts.java
java TimedSorts
```

Or from the repo root:

```bash
make test-task TASK=12_2 STUDENT=becky SUBJECT=computer-science SOLUTION=1
```

## Why this works

1. **Same five descending sorts** as task 12_1 (comparisons flipped vs the lecture).
2. **One original** of length `10000`, then five copies — fair timing, original stays untouched.
3. **`currentTimeMillis` sandwich.** Only the sort call sits between `start` and `end`. Printing and copying stay outside, or the clock would include that work.
4. **`end - start`** is milliseconds. On a fast machine QuickSort/MergeSort often look almost `0`; BubbleSort and SelectionSort take longer. That difference is the point of the task.

## Real output (example — numbers vary)

```text
array size: 10000
selectionSort ms: 77
selectionSort descending: true
insertionSort ms: 31
insertionSort descending: true
bubbleSort ms: 187
bubbleSort descending: true
quickSort ms: 3
quickSort descending: true
mergeSort ms: 4
mergeSort descending: true
all five timed: true
```

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Timing includes `print` or filling the array | Measure only the sort call |
| Same array for every method | Copy before each timed call |
| Ascending leftover from the lecture | Flip comparisons again |
| Comparing exact `ms` values across PCs | Only the labels matter for the tests |
