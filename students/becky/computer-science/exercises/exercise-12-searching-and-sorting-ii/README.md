# Exercise 12 · Searching and Sorting II

| | |
|---|---|
| Student | Becky |
| Subject | Computer Science · Programming 1 (Hochschule Hannover) |
| Language | Java |
| Created | 2026-12-10 |

## The story in one sentence

Sorting is like lining up shoes from biggest to smallest: you can swap, insert, bubble, split, or merge until the row is tidy.

You will write two programs:

1. **Five descending sorts** — SelectionSort, InsertionSort, BubbleSort, QuickSort and MergeSort for `double[]`, but **largest first** (not smallest first).
2. **Timing ten thousand** — the same five methods on 10 000 numbers, and print how many **milliseconds** each one needs.

This sheet is called *Searching and Sorting II*. Exercise 11 was **search**. This one is **sort**.

## Tasks

Do them in order: each one is a bit harder than the one before. Every task has its own folder with the task, a desk for your code (`my-solution/`) and the sample solution (`solution/`).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 12_1 | [Five descending sorts](task-12-1-five-descending-sorts/README.md) | todo |
| 12_2 | [Timing ten thousand](task-12-2-timing-ten-thousand/README.md) | todo |
<!-- index:end -->

Status words: `todo` → `in progress` → `done`. Change them here when you finish a task (or let `/done` do it).

## How to work

1. Read this page to the end: it explains every new idea once, for all tasks.
2. Open the first task and read its `README.md`.
3. Write your code in its `my-solution/` folder. That is your desk.
4. Try every test example from the task's `README.md`.
5. Only when you are done (or really stuck for a long time): look at `solution/`.

In Cursor you can ask for help at any time, without getting the answer: `/next` (where am I?), `/stuck` (stuck, red text or a new word), `/check` (is it right?), `/done` (finished). See [students/README.md](../../../../README.md#cursor-commands-for-students).

---

## What you will learn

> [!PICTURE]
> Picture a messy row of numbered cards on a table. You want them from **big to small**. Every sorting algorithm is a different habit for tidying that row.

### 1. Ascending vs descending

The lecture sorts **ascending**: small numbers first (`1, 2, 3, …`).

This sheet wants **descending**: big numbers first (`8, 7, 6, …`).

You flip the comparison. Where the lecture asks “is this **smaller**?”, you ask “is this **larger**?”.

| Idea | Ascending | Descending |
|------|-----------|------------|
| Selection | find the **minimum** | find the **maximum** |
| Insertion | shift while left is **greater** | shift while left is **smaller** |
| Bubble | swap if left is **greater** | swap if left is **smaller** |

**In task 12_1** every method must end with the largest value at index `0`.

### 2. Helpers — `print` and `swap`

The lecture gives two helpers. Keep them (for `double[]`):

```java
static void print(double[] array) {
    for (int i = 0; i < array.length; i++) {
        System.out.print(array[i] + ", ");
    }
    System.out.println();
}

static void swap(double[] array, int from, int to) {
    double tmp = array[from];
    array[from] = array[to];
    array[to] = tmp;
}
```

### 3. SelectionSort — pick the next biggest

> [!PICTURE]
> Left side already tidy. On the messy right side, find the **largest** card and swap it to the front of the mess. Repeat.

Two nested loops. Outer loop grows the sorted front. Inner loop finds the max.

**In task 12_1** this is your first method.

### 4. InsertionSort — like sorting playing cards

Take the next card from the mess. Slide it left until it sits in the right place among the already sorted cards.

**In task 12_1** flip the while-condition so larger values sit further left.

### 5. BubbleSort — neighbours swap

Walk neighbours from right to left. If they are in the wrong order, swap. The next “biggest for this pass” floats left like a bubble.

A `done` flag can stop early when nothing swapped.

### 6. QuickSort — pivot and split

Pick a **pivot** (lecture: leftmost). Put larger values on one side, smaller on the other. Recurse on both sides.

Needs a `partition` helper. Same structure as the lecture — only the `<` / `>` checks flip for descending.

### 7. MergeSort — split, then merge

Split the array in half until pieces have length 1. On the way back up, **merge** two sorted halves into one sorted piece.

MergeSort needs a helper array (`out-of-place`). When merging for descending, take the **larger** front of the two halves first.

### 8. Copies — do not ruin the original

The sheet says: give **each** sort a **copy** of the original array. Otherwise the second method gets an already sorted list.

```java
double[] copy = Arrays.copyOf(original, original.length);
```

**In task 12_1** you copy before every sort. **In task 12_2** you do the same with 10 000 elements.

### 9. Timing with `System.currentTimeMillis()`

```java
long start = System.currentTimeMillis();
selectionSort(copy);
long end = System.currentTimeMillis();
System.out.println("selectionSort ms: " + (end - start));
```

That number is milliseconds since 1 January 1970. The difference is how long the sort took.

**In task 12_2** you time all five methods on length `10000`.

```mermaid
flowchart TD
  messy[Messy double array]
  messy --> sel[SelectionSort]
  messy --> ins[InsertionSort]
  messy --> bub[BubbleSort]
  messy --> qui[QuickSort]
  messy --> mer[MergeSort]
  sel --> tidy[Largest first]
  ins --> tidy
  bub --> tidy
  qui --> tidy
  mer --> tidy
```

---

## Words to know

| Word | Means |
|------|-------|
| sorting algorithm | A recipe that puts values into order |
| ascending | Small → large |
| descending | Large → small |
| in-place | Sort inside the same array (little extra memory) |
| out-of-place | Needs a helper array (MergeSort) |
| pivot | The split value in QuickSort |
| merge | Glue two sorted halves into one sorted list |
| millisecond | One thousandth of a second (`ms`) |

## Source

> Prof. Dr.-Ing. Dennis Chong · Tim Dannhauer, M. Sc. · Hochschule Hannover, Faculty IV – Business and Computer Science, Department of Business Information Systems
> **Programming 1 | Exercise 12 Searching and Sorting II**

Back to [all exercises](../README.md).
