# Exercise 12 · Elementary Number Theory II

| | |
|---|---|
| Student | Becky |
| Subject | Mathematical Foundations · *Mathematische Grundlagen der Informatik* (Hochschule Hannover) |
| Language | Written |
| Created | 2026-12-10 |

## The story in one sentence

Every whole number bigger than 1 is a **bag of prime Lego bricks**. Once you know the bricks, you can build the **greatest shared piece** (ggT), the **smallest shared multiple** (kgV), and a **ladder picture** of all divisors (Hasse diagram).

## Tasks

Do them in order. Every task has a desk (`my-solution/`) and a sample solution (`solution/`).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 12_1 | [Prime factorization](task-12-1-prime-factorization/README.md) | todo |
| 12_2 | [Gcd lcm by primes](task-12-2-gcd-lcm-by-primes/README.md) | todo |
| 12_3 | [Hasse divisor diagrams](task-12-3-hasse-divisor-diagrams/README.md) | todo |
<!-- index:end -->

Status words: `todo` → `in progress` → `done`.

## How to work

1. Read this page: every new idea once.
2. Open the first task `README.md`.
3. Write answers in `my-solution/`.
4. Spot-check with the check rows.
5. Only then open `solution/`.

In Cursor: `/next` · `/stuck` · `/check` · `/done`.

These tasks are **written work**. No automated `make test-task` checks — your tutor (or `/check`) is the check.

> **Sheet note:** The PDF labels the Hasse task as a second “Aufgabe 12_2”. Here it is **12_3** so the three jobs stay distinct.

---

## What you will learn

### 1. Prime numbers

> [!PICTURE]
> A **prime** is a natural number with **exactly two** positive divisors: **1** and itself. Like a Lego brick you cannot snap into smaller bricks of the same kind.

Examples: 2, 3, 5, 7, 11, … · Not primes: 1, 4, 6, 9, 15.

### 2. Prime factorization

> [!PICTURE]
> Break a number by peeling off the **smallest prime that divides it**, again and again, until only primes remain. Then group equal primes with **exponents**.

$$
n = p_1^{e_1} \cdot p_2^{e_2} \cdot \ldots \cdot p_k^{e_k}
$$

The **fundamental theorem of arithmetic**: for **n > 1** this product is unique (order of factors does not matter).

**Example (lecture):** \(420 = 2^2 \cdot 3 \cdot 5 \cdot 7\).

**In task 12_1** you factor five numbers this way.

### 3. ggT and kgV from prime factors

Write both numbers with the **same list of primes** (missing primes get exponent **0**).

| Want | Exponent rule |
|------|----------------|
| **ggT** | For each prime, take the **smaller** exponent. No shared primes → ggT = **1** |
| **kgV** | For each prime, take the **larger** exponent |

**Lecture example:** \(3528 = 2^3 \cdot 3^2 \cdot 7^2\), \(3780 = 2^2 \cdot 3^3 \cdot 5 \cdot 7\)  
→ ggT \(= 2^2 \cdot 3^2 \cdot 7 = 252\), kgV \(= 2^3 \cdot 3^3 \cdot 5 \cdot 7^2 = 52920\).

**In task 12_2** you do this for three pairs.

### 4. Hasse diagram of divisors (Teilerbild)

> [!PICTURE]
> Draw **1** at the bottom and the number at the top. Each edge multiplies by **one prime**. Every divisor sits on a path from 1 to **n**.

Each prime is a **direction** in the diagram. For \(72 = 2^3 \cdot 3^2\) you move “×2” one way and “×3” another.

**In task 12_3** you draw the divisor Hasse diagrams for 12, 315, and 16.

```mermaid
flowchart bottom
  one[1] --> two[2]
  one --> three[3]
  two --> four[4]
  two --> six[6]
  three --> six
  four --> twelve[12]
  six --> twelve
```

*(Sketch for 12 = 2² · 3 — your drawings can be by hand.)*

---

## Words to know

| Word | Means |
|------|-------|
| Prime (Primzahl) | Natural number with exactly two positive divisors |
| Prime factor | A prime that divides **n** |
| Prime factorization | Writing **n** as a product of prime powers |
| ggT | Greatest common divisor (gcd) |
| kgV | Least common multiple (lcm) |
| Hasse diagram (Teilerbild) | Lattice picture of all divisors ordered by “divides” |

## Source

> Prof. Dr.-Ing. Dennis Chong · Hochschule Hannover, Faculty IV – Business and Computer Science  
> **Mathematical Foundations of Computer Science | Exercise 12 Elementary Number Theory II**

Back to [all exercises](../README.md).
