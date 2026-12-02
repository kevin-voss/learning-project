# Exercise 10 · Sets and Relations IV

| | |
|---|---|
| Student | Becky |
| Subject | Mathematical Foundations · *Mathematische Grundlagen der Informatik* (Hochschule Hannover) |
| Language | Written |
| Created | 2026-11-27 |

## The story in one sentence

You check whether a relation is an **equivalence relation** and **count its buckets**, decide **which arrow pictures are functions**, and mark maps as **injective**, **surjective**, or **bijective**.

## Tasks

Do them in order: each one is a bit harder than the one before. Every task has its own folder with the task, a desk for your written work (`my-solution/`) and the sample solution (`solution/`).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 10_1 | [Equivalence by digit sum](task-10-1-equivalence-by-digit-sum/README.md) | todo |
| 10_2 | [Which relations are functions](task-10-2-which-relations-are-functions/README.md) | todo |
| 10_3 | [Injective surjective bijective](task-10-3-injective-surjective-bijective/README.md) | todo |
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

## Convention on this sheet (read once)

Many tasks use **ℕ** (the natural numbers). Books disagree whether **0** is natural. **On this exercise we use ℕ = {0, 1, 2, 3, …}**, as on [Exercise 07](../exercise-07-sets-and-relations-i/README.md) and [Exercise 08](../exercise-08-sets-and-relations-ii/README.md). That matters for task **10_3** (digit sum of **0**, and surjectivity).

---

## What you will learn

Read this slowly. One picture at a time. Then do the matching task.

### 1. Equivalence relation — “same kind of” bubbles

> [!PICTURE]
> Sort crayons into bins: “these two match if they have the **same number of stripes**.” Every crayon matches itself. If *A* matches *B*, then *B* matches *A*. If *A* matches *B* and *B* matches *C*, then *A* matches *C*. Such a relation splits the set into **equivalence classes** (the bins).

Three properties: **reflexive**, **symmetric**, **transitive**.

**In task 10_1** the rule is “same **digit sum**” on two-digit numbers **10, …, 99**. You prove the three properties, then count how many different digit sums appear.

### 2. Digit sum (Quersumme)

> [!PICTURE]
> Add the decimal digits: **47** → 4 + 7 = **11**. **99** → 9 + 9 = **18**.

On two-digit numbers the digit sum is at least **1** (only **10**) and at most **18** (**99**).

**In task 10_1** digit sum is exactly what puts two numbers in the same equivalence class.

### 3. Function from *A* to *B* — every left point gets **one** arrow

> [!PICTURE]
> Each child in class *A* gets **exactly one** seat number from list *B*. Missing a child, or giving one child two seats, breaks the rule.

As a relation *R* ⊆ *A* × *B*: **every** *a* ∈ *A* appears **once** on the left (exactly one pair *(a, b)* for that *a*).

**In task 10_2** you draw small **relation graphs** (Mermaid) and say yes or no for each list of pairs.

### 4. Injective, surjective, bijective

> [!PICTURE]
> **Injective:** different inputs → different outputs (no two arrows land on the same target). **Surjective:** every target gets at least one arrow. **Bijective:** both — a perfect pairing.

**In task 10_3** you fill a table for three given maps (digit sum, square, negation).

---

## Words to know

| English | Short meaning |
|---------|----------------|
| Equivalence relation | Reflexive + symmetric + transitive — partitions the set into classes |
| Equivalence class | All elements “same kind of” as one given element |
| Digit sum | Sum of decimal digits (*Quersumme*) |
| Function *A* → *B* | Each element of *A* has **exactly one** image in *B* |
| Injective | Different inputs never share the same output |
| Surjective | Every element of the codomain is an output of something |
| Bijective | Injective **and** surjective |

German on the sheet: *Äquivalenzrelation* = equivalence relation, *Äquivalenzklassen* = equivalence classes, *Quersumme* = digit sum, *Funktion* = function, *injektiv / surjektiv / bijektiv* = injective / surjective / bijective.

---

## Source

*Mathematische Grundlagen der Informatik*, Exercise 10 — *Mengen und Relationen IV* (Sets and relations IV), Hochschule Hannover, Prof. Dr.-Ing. Dennis Chong. Tasks translated faithfully in each folder; sets **A**, **B**, pairs, and maps match the sheet.

Back to [all exercises](../README.md).