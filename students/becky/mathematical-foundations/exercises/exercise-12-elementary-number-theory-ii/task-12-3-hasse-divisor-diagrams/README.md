# Task 12_3 · Hasse divisor diagrams

Part of [Exercise 12](../README.md). New idea: **Hasse diagram / Teilerbild** from prime factors. On the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk** |
| [`solution/`](solution/README.md) | Sample solution when done |

> The sheet labels this a second “Aufgabe 12_2”. Here it is **12_3**.

## The task (from the sheet)

Draw **all divisors** of the following numbers in a **Hasse diagram**, using prime factorization:

| | |
|---|-----|
| **a)** | 12 |
| **b)** | 315 |
| **c)** | 16 |

## The task, simply said

1. Factor the number into primes.
2. List every divisor (all products of those prime powers that stay ≤ the exponents).
3. Draw **1** at the bottom, the number at the top.
4. Connect two divisors with an edge when one is the other times **exactly one prime**.

## Check examples

| Number | Factorization | How many divisors? |
|--------|----------------|--------------------|
| 6 = 2·3 | 1, 2, 3, 6 | 4 |
| 8 = 2³ | 1, 2, 4, 8 | 4 (a single chain) |

## Little helpers

<details>
<summary>Divisors of 12 = 2² · 3</summary>

Exponents: 2^a · 3^b with a ∈ {0,1,2}, b ∈ {0,1} → 1, 2, 4, 3, 6, 12.

</details>

<details>
<summary>315 tip</summary>

315 = 5 · 63 = 5 · 7 · 9 = \(3^2 · 5 · 7\). Three prime directions in the diagram.

</details>

## Done when

- [ ] Each part has a diagram (or a clear layered list) with **all** divisors.
- [ ] Edges only jump by multiplying one prime.

Back to [Exercise 12](../README.md).
