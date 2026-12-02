# Task 08_1 · Sequential vs binary search for 9

Part of [Exercise 08 · Searching](../README.md). New ideas you need: **sequential search**, **binary search**, **sorted list**. They are all explained in the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Type your comparison lists |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

This **sorted** list holds these values (in order):

`1`, `3`, `4`, `5`, `7`, `8`, `9`, `10`, `12`

You search for **`9`**.

**a)** Which values are **compared** in a **sequential** search?  
**b)** Which values are **compared** in a **binary** search?

Write each comparison as a pair: *list value* and *search key* (here always `9`).

## The task, simply said

1. **Sequential:** start at the left end. Compare `1` with `9`, then `3` with `9`, … until `9` is found.
2. **Binary:** remember indices `0 … 8`. Pick the **middle** of the **current range**, compare that list value with `9`, then keep only the half that can still contain `9`.
3. For each method, list **every** comparison as `value` and `9`.

## Check examples

| Part | Comparisons (value vs 9) |
|------|---------------------------|
| **a)** sequential | `1` and `9`; `3` and `9`; `4` and `9`; `5` and `9`; `7` and `9`; `8` and `9`; `9` and `9` |
| **b)** binary | `7` and `9`; `9` and `9` |

## Little helpers

<details>
<summary>Is the list sorted for binary search?</summary>

Yes. Binary search needs values in **ascending order** (as on the sheet).

</details>

<details>
<summary>First binary step — which index is middle?</summary>

Nine values → indices `0` through `8`. The middle index is **`4`**, value **`7`**. Since `9 > 7`, the search continues in the **right half** (indices `5`–`8`).

</details>

## Done when

- [ ] Part **a)** lists all seven sequential comparisons.
- [ ] Part **b)** lists exactly two binary comparisons.
- [ ] You can point at the sub-range after `7` vs `9`.

Back to [Exercise 08](../README.md).