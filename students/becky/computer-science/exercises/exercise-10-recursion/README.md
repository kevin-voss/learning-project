# Exercise 10 · Recursion

| | |
|---|---|
| Student | Becky |
| Subject | Computer Science · Programming 1 (Hochschule Hannover) |
| Language | Java |
| Created | 2026-11-27 |

## The story in one sentence

A method can call itself — like a row of dolls where each opens a smaller one inside — so you can flip a word backwards, grow Fibonacci numbers, or add all digits of a big number without a loop.

You will work on three tasks:

1. **Trace reverse string** — follow a tiny recursive method on paper for `q("Klausur")`.
2. **Fibonacci** — write the same sequence once with recursion and once with a loop; feel how slow naive recursion gets.
3. **Digit cross-sum** — add every digit of a number with a recursive recipe.

## Tasks

Do them in order: each one is a bit harder than the one before. Every task has its own folder with the task, a desk for your work (`my-solution/`) and the sample solution (`solution/`).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 10_1 | [Trace reverse string](task-10-1-trace-reverse-string/README.md) | todo |
| 10_2 | [Fibonacci recursive and iterative](task-10-2-fibonacci-recursive-and-iterative/README.md) | todo |
| 10_3 | [Digit cross sum recursive](task-10-3-digit-cross-sum-recursive/README.md) | todo |
<!-- index:end -->

Status words: `todo` → `in progress` → `done`. Change them here when you finish a task (or let `/done` do it).

## How to work

1. Read this page to the end: it explains every new idea once, for all three tasks.
2. Open the first task and read its `README.md`.
3. Task 10_1 is on paper in `my-solution/`; tasks 10_2 and 10_3 are Java in `my-solution/`.
4. Try every test example from the task's `README.md`.
5. Only when you are done (or really stuck for a long time): look at `solution/`.

In Cursor you can ask for help at any time, without getting the answer: `/next` (where am I?), `/stuck` (stuck, red text or a new word), `/check` (is it right?), `/done` (finished). See [students/README.md](../../../../README.md#cursor-commands-for-students).

---

## What you will learn

> [!PICTURE]
> Picture Russian nesting dolls. You open the big doll and find a smaller doll inside. Open that one — another doll. When the doll is **too small to open**, you stop. That is recursion: **do the same step on a smaller problem** until you hit a **base case** (nothing left to do).

### 1. Base case and recursive case

Every recursive method needs:

| Piece | Means |
|-------|--------|
| **Base case** | The smallest problem — return an answer **without** calling yourself again |
| **Recursive case** | Shrink the problem, call yourself, combine the answer |

```java
if (s.length() == 0) { return ""; }   // base
// ...
return q(r) + f;                      // recursive
```

**In task 10_1** you trace what happens when the string gets shorter and shorter until it is empty.

### 2. String recursion — peel the first letter

```java
public static String q(String s) {
    if (s.length() == 0) { return ""; }
    char f = s.charAt(0);
    String r = s.substring(1);
    return q(r) + f;
}
```

Each call handles the **rest** of the string, then sticks the first letter **after** the answer from the rest — that **reverses** the string.

**In task 10_1** you trace `q("Klausur")` on paper and write the final string.

### 3. Fibonacci — two older siblings add up

Definition from the sheet:

- `f(n) = 0` when `n ≤ 0`
- `f(1) = 1`
- `f(n) = f(n−1) + f(n−2)` when `n > 1`

Sequence: `0, 1, 1, 2, 3, 5, 8, 13, …`

```java
static long fibRecursive(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fibRecursive(n - 1) + fibRecursive(n - 2);
}
```

The **iterative** version keeps two running values in a loop — no extra calls.

**In task 10_2** you write both versions, print `0` through `10`, and compare speed for a large `n`.

### 4. Why naive Fibonacci recursion is slow

Each `fibRecursive(n)` splits into two smaller calls. Those calls split again — the work **doubles** often. For `n = 45` the same work is done over and over.

A simple loop runs **once** from `2` to `n`. That is why the iterative version finishes large `n` in a blink.

**In task 10_2** you time both ideas and explain the difference in words.

### 5. Digit cross-sum (Quersumme)

The **cross-sum** of `42133` is `4 + 2 + 1 + 3 + 3 = 13`.

Split the number:

- **Last digit:** `n % 10`
- **Rest:** `n / 10` (integer division)

```java
static int crossSum(int n) {
    if (n == 0) return 0;
    return (n % 10) + crossSum(n / 10);
}
```

When only `0` is left, you stop.

**In task 10_3** you write this method and test it with the sheet example and a few borders.

---

## Words to know

| Word | Means |
|------|-------|
| recursion | A method calls **itself** on a smaller problem |
| base case | The stopping rule — no more recursive calls |
| recursive case | Shrink the problem, then call yourself |
| Fibonacci | A sequence where each number is the sum of the two before it |
| cross-sum | Sum of all **digits** of an integer (German: *Quersumme*) |
| `% 10` | Last digit of a non-negative integer |
| `/ 10` | Drop the last digit (integer division) |
| iterative | Solved with a **loop**, not by calling yourself |

## Source

> Prof. Dr.-Ing. Dennis Chong · Tim Dannhauer, M. Sc. · Hochschule Hannover, Faculty IV – Business and Computer Science, Department of Business Information Systems  
> **Programming 1 | Exercise 10 Recursion**

Back to [all exercises](../README.md).