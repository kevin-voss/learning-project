# Exercise 11 · Searching and Sorting I

| | |
|---|---|
| Student | Becky |
| Subject | Computer Science · Programming 1 (Hochschule Hannover) |
| Language | Java |
| Created | 2026-12-03 |

## The story in one sentence

Finding one word in a list is like looking for a sock in a drawer: you can check every sock, jump to the middle of a sorted drawer, or guess the spot from the number on the sock.

You will write two programs:

1. **Linear substring search** — walk a `String` array and find the first word that **contains** a given piece of text, with or without caring about CAPITAL letters.
2. **Search methods compared** — linear search, binary search and interpolation search on one million numbers, and count how many boxes each method opens.

This sheet is called *Searching and Sorting I*. The tasks here are **search**. Sorting comes later.

The CS track has a demo of the same idea: [Searching algorithms](../../../../../tracks/computer-science/index.html#searching-algorithms).

## Tasks

Do them in order: each one is a bit harder than the one before. Every task has its own folder with the task, a desk for your code (`my-solution/`) and the sample solution (`solution/`).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 11_1 | [Linear substring search](task-11-1-linear-substring-search/README.md) | todo |
| 11_2 | [Search methods compared](task-11-2-search-methods-compared/README.md) | todo |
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
> Picture a row of labelled shoe boxes. You want the box whose label **contains** the letters `cat`. You start at the left and open one box after another. That is **linear search**.

### 1. Linear search — one box at a time

Start at index `0`. Look. If it is not the one, go to `1`, then `2`, … Stop when you find it, or when the row is empty.

```java
for (int i = 0; i < words.length; i++) {
    if (words[i].contains(part)) {
        return i;   // first hit wins
    }
}
return -1;          // not in the list
```

**In task 11_1** you search `String`s this way. **In task 11_2** you search `int`s the same way.

### 2. Substring — a word hiding inside a word

`catalog` **contains** `cat`. The small piece is a **substring**.

```java
"catalog".contains("cat")   // true
"catalog".contains("dog")   // false
```

The first matching array slot is enough. You do not keep looking after a hit.

**In task 11_1** a hit means: this array element contains the given text.

### 3. Case — CAPITAL vs small letters

Computers treat `Cat` and `cat` as different, unless you ask them not to.

A **boolean** parameter is a light switch:

| Switch | Meaning |
|--------|---------|
| `true` | Care about case. `CATALOG` does **not** contain `cat` |
| `false` | Ignore case. Turn both sides to the same size first |

```java
word.toLowerCase().contains(part.toLowerCase())
```

**In task 11_1** that switch is the extra method parameter from the sheet.

### 4. Binary search — open the middle (sorted lists only)

> [!PICTURE]
> A dictionary is already in ABC order. You open the **middle**. If your word is earlier in the alphabet, you throw the right half away. Then you open the middle of what is left.

```java
int mid = low + (high - low) / 2;
if (data[mid] == key) { return mid; }
if (data[mid] < key) { low = mid + 1; }
else { high = mid - 1; }
```

This only works when the array is **sorted**. On one million sorted numbers you open about **20** boxes, not one million.

**In task 11_2** you implement this for `int[]`.

### 5. Interpolation search — guess the seat number

> [!PICTURE]
> Cinema seats are numbered `0, 1, 2, …` in order. If you want seat `500000`, you do not start at seat `0`. You walk **straight to that number**.

The formula guesses the index from the value, the same way you guess a page in a phone book:

```text
pos = low + (key − data[low]) × (high − low) / (data[high] − data[low])
```

On the sheet's array `[0, 1, 2, …, 999999]` the guess is **exact**: looking for `500000` opens that box on the **first** try.

Use `long` for the multiply. `999999 * 999999` does not fit in an `int`.

**In task 11_2** you implement this next to linear and binary search.

### 6. Counting visits

A **visit** is: you read `data[i]` (or `data[mid]`, or `data[pos]`).

Count `+ 1` each time you look. **Print the count before the method returns**, as the sheet asks.

| Search | Find `0` | Find `500000` | Find `999999` | Find a missing number |
|--------|----------|---------------|---------------|------------------------|
| Linear | 1 visit | 500001 visits | 1 000 000 visits | 1 000 000 visits |
| Binary | about 20 | about 20 | about 20 | about 20 |
| Interpolation (this array) | 1 | 1 | 1 | often **0** (the number is outside `0 … 999999`) |

**In task 11_2 part b** you print these counts and compare the three methods.

```mermaid
flowchart TD
  start[Want a number in a sorted row]
  start --> linear[Linear: walk from the left]
  start --> binary[Binary: cut the row in half]
  start --> interp[Interpolation: guess the index from the value]
```

---

## Words to know

| Word | Means |
|------|-------|
| linear search | Check boxes from the start, one after another |
| substring | A piece of text sitting **inside** a longer text |
| case-sensitive | `A` and `a` are different |
| binary search | Repeatedly open the **middle** of a **sorted** row |
| interpolation search | Guess the index from how big the number is |
| visit | One look at one array slot |
| sorted | Each next value is ≥ the one before |

## Source

> Prof. Dr.-Ing. Dennis Chong · Tim Dannhauer, M. Sc. · Hochschule Hannover, Faculty IV – Business and Computer Science, Department of Business Information Systems
> **Programming 1 | Exercise 11 Searching and Sorting I**

Back to [all exercises](../README.md).
