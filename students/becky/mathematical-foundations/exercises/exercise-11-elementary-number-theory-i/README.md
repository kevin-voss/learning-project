# Exercise 11 · Elementary Number Theory I

| | |
|---|---|
| Student | Becky |
| Subject | Mathematical Foundations · *Mathematische Grundlagen der Informatik* (Hochschule Hannover) |
| Language | Written |
| Created | 2026-12-03 |

## The story in one sentence

You split numbers into **who divides whom**, measure **leftovers** after division, find the **biggest shared factor** and **smallest shared multiple**, and sort all integers into **buckets of the same remainder**.

## Tasks

Do them in order: each one is a bit harder than the one before. Every task has its own folder with the task, a desk for your written work (`my-solution/`) and the sample solution (`solution/`).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 11_1 | [Divisor sets](task-11-1-divisor-sets/README.md) | todo |
| 11_2 | [Remainder mod](task-11-2-remainder-mod/README.md) | todo |
| 11_3 | [Greatest common divisor](task-11-3-greatest-common-divisor/README.md) | todo |
| 11_4 | [Least common multiple](task-11-4-least-common-multiple/README.md) | todo |
| 11_5 | [Residue classes](task-11-5-residue-classes/README.md) | todo |
<!-- index:end -->

Status words: `todo` → `in progress` → `done`. Change them here when you finish a task (or let `/done` do it).

## How to work

1. Read this page to the end: it explains every new idea once, for all tasks.
2. Open the first task and read its `README.md`.
3. Write your answers in its `my-solution/` folder. That is your desk.
4. Use the check rows in each task to spot-check your work.
5. Only when you are done (or really stuck for a long time): look at `solution/`.

In Cursor you can ask for help at any time, without getting the answer: `/next` (where am I?), `/stuck` (stuck or a new word), `/check` (is it right?), `/done` (finished).

These tasks are **written work**, not programs. There are no automated `make test-task` checks — your tutor (or `/check`) is the check.

---

## What you will learn

Read this slowly. One picture at a time. Then do the matching task.

### 1. Divisors and **T_n** (the divisor set)

> [!PICTURE]
> You have **12** biscuits and want to share them **fairly** with no crumbs left. You can put them in rows of **1, 2, 3, 4, 6, or 12**. Those numbers are **divisors** of 12.

For a positive integer **n**, **T_n** is the set of all **positive divisors** of **n** (including 1 and **n**).

**In task 11_1** you list **T_24**, **T_32**, and **T_100**.

### 2. Remainder **`a mod m`**

> [!PICTURE]
> **17** sweets shared among **5** children: each gets **3**, **2** sweets stay in the box. That leftover **2** is **17 mod 5**.

**a mod m** means: divide **a** by **m**, throw away full groups, keep only the **remainder** (for **m ≥ 1**, the remainder is **0, 1, …, m − 1**). Special case: **mod 1** — every integer leaves remainder **0**.

**In task 11_2** you compute three remainders.

### 3. Greatest common divisor **ggT** (gcd)

> [!PICTURE]
> Two ropes, lengths **48 cm** and **20 cm**. What is the **longest** piece you can cut from **both** without waste? Answer: **4 cm** — the largest number that divides **48** and **20**.

**ggT(a, b)** is the largest positive integer that divides **both** **a** and **b**. The **Euclidean algorithm** repeats: bigger = quotient × smaller + remainder, then replace the pair by (smaller, remainder) until remainder **0**; the last non-zero divisor wins.

**In task 11_3** you find **ggT(48, 20)**, **ggT(168, 133)**, and **ggT(4711, 1024)**.

### 4. Least common multiple **kgV** (lcm)

> [!PICTURE]
> Two buses: one every **6** minutes, one every **14** minutes. When do they **both** leave together again? After **42** minutes — the **smallest** time that is a multiple of **6** and of **14**.

**kgV(a, b)** is the smallest **positive** integer divisible by **both** **a** and **b**. Recipe when you know **ggT**: **kgV(a, b) = |a × b| / ggT(a, b)** (for positive **a**, **b**).

**In task 11_4** you compute three **kgV** values.

### 5. Residue classes modulo **m**

> [!PICTURE]
> On a clock with **4** hours (0, 1, 2, 3), every real hour maps to one hand position. All times that show **1** are “same class”: …, −3, 1, 5, 9, …

**Residue class [r]** modulo **m** is the set of all integers that leave remainder **r** when divided by **m**. There are **m** classes for **m ≥ 2**: **[0], [1], …, [m − 1]**. Modulo **1** there is only **one** class (every integer ≡ 0).

**In task 11_5** you write the residue classes modulo **4**, **6**, and **1**.

---

## Words to know

| Word | Means |
|------|-------|
| Divisor (Teiler) | Positive integer **d** with **n = d × k** for some integer **k** |
| **T_n** | Set of all positive divisors of **n** |
| **mod** / remainder | Leftover after division by **m** |
| **ggT** / gcd | Greatest common divisor |
| **kgV** / lcm | Least common multiple |
| Residue class **[r]** | All integers with the same remainder **r** modulo **m** |

## Source

Hochschule Hannover · Prof. Dr.-Ing. Dennis Chong · *Mathematische Grundlagen der Informatik*, Übung 11 · **Elementare Zahlentheorie I**.

Back to [all exercises](../README.md).