# Task 12_2 · Timing ten thousand

Part of [Exercise 12 · Searching and Sorting II](../README.md). New ideas you need: **`System.currentTimeMillis()`**, sorting **10 000** values, still **descending** and **copies**. They are on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Empty on purpose: you write `TimedSorts.java` yourself |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English from the course sheet.)*

Extend your solution by measuring the time in **milliseconds** that each sorting method needs to sort an array with **10 000** elements. You can find the time span by querying `System.currentTimeMillis()` before and after calling a sorting method (milliseconds since 1 January 1970). The difference of both values is the time span you want.

## The task, simply said

1. Keep (or copy) your five descending `double` sorts from task 12_1.
2. Build one array of length `10000` with random values between `0` and `100`.
3. For each method: copy the array → note `start` → sort → note `end` → print `end - start`.
4. Also print that each sorted copy is still descending.
5. Do not compare the exact millisecond numbers in your head — they change from run to run. The labels must appear.

## Test examples

When your program runs (no typing), it must print **at least** these facts.

| Check | What you should see |
|-------|---------------------|
| Array length | `array size: 10000` |
| SelectionSort timed | a line starting with `selectionSort ms:` |
| InsertionSort timed | a line starting with `insertionSort ms:` |
| BubbleSort timed | a line starting with `bubbleSort ms:` |
| QuickSort timed | a line starting with `quickSort ms:` |
| MergeSort timed | a line starting with `mergeSort ms:` |
| Still descending | five lines `… descending: true` |
| Summary | `all five timed: true` |

Exact millisecond values may differ on every computer. The tests only check that the labels exist and the arrays stay descending.

## Little helpers

<details>
<summary>Where do I put currentTimeMillis?</summary>

```java
long start = System.currentTimeMillis();
selectionSort(copy);
long end = System.currentTimeMillis();
System.out.println("selectionSort ms: " + (end - start));
```

Only the sort call sits between `start` and `end`. Do not put `print` or random filling inside the measurement.

</details>

<details>
<summary>Why is BubbleSort often slower?</summary>

On messy data it does many neighbour swaps. QuickSort and MergeSort usually need fewer steps on large arrays. That is why the lecture calls them better for big inputs.

</details>

## Done when

- [ ] All five methods are timed on length `10000`.
- [ ] Each timed copy still prints `descending: true`.
- [ ] You can explain what `end - start` means in one sentence.
- [ ] `make test-task TASK=12_2` is green.

Back to [Exercise 12](../README.md).
