# Task 11_2 · Search methods compared

Part of [Exercise 11 · Searching and Sorting I](../README.md). New ideas you need: **linear / binary / interpolation search**, **visit counts**, a **million-slot** array. They are on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Empty on purpose: you write `SearchMethods.java` yourself |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English from the course sheet.)*

**a)** Implement the search methods from the lecture (**linear search**, **binary search**, **interpolation search**) for `int` arrays. Test your solution with an `int` array of **one million** entries. Initialise the array so that the values match the positions: `[0, 1, 2, …, 999999]`.

**b)** Extend your solution so that the number of **visited elements** is counted in each search method and **printed before the method ends**. What output do you get when you search for an element at the **beginning**, in the **middle**, or at the **end**? What happens when you search for an element that is **not there at all**?

## The task, simply said

1. Build `int[] data` of length `1000000` with `data[i] = i`.
2. Write three methods: linear, binary, interpolation. Each returns the index, or `-1` if missing.
3. Inside each method, count every array look. Print `visits: …` **before** `return`.
4. Search for `0` (start), `500000` (middle), `999999` (end), and `-1` (missing) with **each** method.
5. In `main`, print a label, then call the method, then print `index: …`.
6. Print whether binary and interpolation used **fewer** visits than linear at the end.

## Test examples

When your program runs (no typing), it must print **at least** these facts.

| Check | What you should see |
|-------|---------------------|
| Array length | `array size: 1000000` |
| Linear, start `0` | after `linear start`: `visits: 1` and `index: 0` |
| Linear, middle `500000` | after `linear middle`: `visits: 500001` and `index: 500000` |
| Linear, end `999999` | after `linear end`: `visits: 1000000` and `index: 999999` |
| Linear, missing `-1` | after `linear missing`: `visits: 1000000` and `index: -1` |
| Binary finds all four cases | `binary start` → `index: 0`; middle `500000`; end `999999`; missing `-1` |
| Interpolation, present values | start / middle / end each `visits: 1` and the matching index |
| Interpolation, missing `-1` | `index: -1` (often `visits: 0`, because `-1` is outside the array) |
| Comparison at the end | `binary fewer visits than linear at end: true` |
| Comparison at the end | `interpolation fewer visits than linear at end: true` |

On **this** array, interpolation jumps almost straight to the number. Binary still cuts the row in half, so it is already far cheaper than linear at the end.

## Little helpers

<details>
<summary>Binary search needs a sorted array. Is this one sorted?</summary>

Yes. `0, 1, 2, …, 999999` only goes up. If you ever search an unsorted list, binary search is wrong.

</details>

<details>
<summary>The interpolation multiply looks huge</summary>

`(key - data[low]) * (high - low)` for numbers near one million overflows an `int`. Compute that part with `long`, then cast the index back to `int`.

</details>

<details>
<summary>Missing value: which number?</summary>

Every `int` from `0` to `999999` **is** in the array. A missing example must sit **outside**, e.g. `-1` or `1000000`.

</details>

## Done when

- [ ] All three methods find `0`, `500000`, `999999` and return `-1` for `-1`.
- [ ] Visit counts are printed from **inside** the search methods.
- [ ] You can say in your own words why interpolation is so cheap on this array.
- [ ] `make test-task TASK=11_2` is green.

Back to [Exercise 11](../README.md).
