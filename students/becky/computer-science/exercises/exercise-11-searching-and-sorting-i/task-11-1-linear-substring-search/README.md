# Task 11_1 · Linear substring search

Part of [Exercise 11 · Searching and Sorting I](../README.md). New ideas you need: **linear search**, **substring**, **case-sensitive vs ignore-case**. They are all explained in the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Empty on purpose: you write `LinearSubstringSearch.java` yourself |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English from the course sheet.)*

Implement a **linear search** for `String` arrays as a method. The method must search a given array for an element that **contains** a given character string as a **substring**. An extra parameter must control whether **upper/lower case is taken into account** or not. Test your solution thoroughly.

## The task, simply said

1. Write a method that takes a `String[]`, a search text, and a `boolean` (case on / case off).
2. Walk the array from index `0`. Return the **first** index whose text contains the search text.
3. If the switch is **on** (`true`), `CATALOG` does not contain `cat`.
4. If the switch is **off** (`false`), compare both sides in the same case (`toLowerCase`).
5. If nothing matches, return `-1`.
6. In `main`, print labelled results for the table below (no typing needed).

## Test examples

When your program runs, it must print **at least** these lines (same words and numbers; extra labels around them are fine):

Use this array, in this order:

`ApplePie`, `banana`, `CATALOG`, `catalog`, `Dog`, `doGhouse`

| Call | Printed line must include |
|------|---------------------------|
| case on, `"cat"` | `sensitive cat: catalog @ 3` |
| case off, `"cat"` | `ignore-case cat: CATALOG @ 2` |
| case on, `"CAT"` | `sensitive CAT: CATALOG @ 2` |
| case on, `"Pie"` | `sensitive Pie: ApplePie @ 0` |
| case on, `"xyz"` | `sensitive xyz: none` |
| case off, `"DOG"` | `ignore-case DOG: Dog @ 4` |
| case on, `"house"` | `sensitive house: doGhouse @ 5` |
| empty array, `"a"`, case on | `empty array: none` |

First match wins: with case **off**, `"cat"` hits `CATALOG` (index `2`) before `catalog` (index `3`).

## Little helpers

<details>
<summary>How do I ignore case?</summary>

Build two lower-case copies, then ask `contains` on those. Do not change the original array strings if you still want to print them.

</details>

<details>
<summary>What if the array has length 0?</summary>

The loop never runs. Return `-1` and print `none`.

</details>

## Done when

- [ ] Every test example above gives the right word and index (or `none`).
- [ ] Case on and case off disagree on `"cat"` (`catalog @ 3` vs `CATALOG @ 2`).
- [ ] `make test-task TASK=11_1` is green.

Next: [Task 11_2 · Search methods compared](../task-11-2-search-methods-compared/README.md).
