# Task 12_1 · Five descending sorts

Part of [Exercise 12 · Searching and Sorting II](../README.md). New ideas you need: **descending order**, the five **sort recipes**, **array copies**. They are on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Empty on purpose: you write `DescendingSorts.java` yourself |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English from the course sheet.)*

Implement the sorting methods from the lecture (**SelectionSort**, **InsertionSort**, **BubbleSort**, **QuickSort** and **MergeSort**) for `double` arrays. However, the numbers should not be sorted ascending, but **descending**. Test your sorting methods by creating a `double` array of length **100**, filling it with random values between **0** and **100**, and passing each sorting method a **copy** of the original array.

## The task, simply said

1. Write five `static void` methods that sort a `double[]` **largest → smallest**.
2. Add helpers: `print`, `swap`, and (for QuickSort / MergeSort) the helpers from the lecture, adapted to `double` and descending.
3. In `main`, build a small **check** array you can read by eye, sort a copy with each method, and print the result plus `… descending: true/false`.
4. Also build a length-`100` array with `Math.random() * 100`, give each method a copy, and print whether that copy is descending.
5. Never sort the original without copying first.

## Test examples

When your program runs (no typing), it must print **at least** these facts.

| Check | What you should see |
|-------|---------------------|
| Check array after SelectionSort | `check selectionSort: 4.0, 3.0, 2.0, 1.5, 1.0,` |
| Check array after InsertionSort | `check insertionSort: 4.0, 3.0, 2.0, 1.5, 1.0,` |
| Check array after BubbleSort | `check bubbleSort: 4.0, 3.0, 2.0, 1.5, 1.0,` |
| Check array after QuickSort | `check quickSort: 4.0, 3.0, 2.0, 1.5, 1.0,` |
| Check array after MergeSort | `check mergeSort: 4.0, 3.0, 2.0, 1.5, 1.0,` |
| All five check sorts descending | five lines ending with `descending: true` (one per method) |
| Random array size | `random size: 100` |
| Random copies sorted | five lines `random … descending: true` |

Use this fixed check array (before sorting): `{ 3.0, 1.0, 4.0, 1.5, 2.0 }`.

## Little helpers

<details>
<summary>How do I flip SelectionSort?</summary>

Find the **largest** index in the unsorted part (`a[j] > a[max]`), then swap it to the front of that part.

</details>

<details>
<summary>Why copy the array?</summary>

Each method changes the array in place. If you reuse the same array, the second sort starts on already sorted data. `Arrays.copyOf(original, original.length)` gives a fresh twin.

</details>

<details>
<summary>MergeSort needs extra memory</summary>

Create one helper `double[] b = new double[a.length]` once, then pass it into the recursive merge methods, like the lecture.

</details>

## Done when

- [ ] All five methods sort `{ 3.0, 1.0, 4.0, 1.5, 2.0 }` to `4.0, 3.0, 2.0, 1.5, 1.0`.
- [ ] The length-100 random test prints `descending: true` for every method.
- [ ] You can explain in one sentence how descending differs from the lecture code.
- [ ] `make test-task TASK=12_1` is green.

Back to [Exercise 12](../README.md).
