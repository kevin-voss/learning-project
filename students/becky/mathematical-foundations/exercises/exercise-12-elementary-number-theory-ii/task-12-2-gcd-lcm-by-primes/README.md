# Task 12_2 · Gcd and lcm by primes

Part of [Exercise 12](../README.md). New idea: **ggT / kgV from prime factorizations**. On the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk** |
| [`solution/`](solution/README.md) | Sample solution when done |

## The task (from the sheet)

Find **ggT** and **kgV** of the following numbers **using prime factorization**:

| | |
|---|-----|
| **a)** | a = 28, b = 12 |
| **b)** | a = 3240, b = 3600 |
| **c)** | a = 13, b = 59 |

## The task, simply said

1. Factor **a** and **b** into primes.
2. Align the primes in a table.
3. **ggT:** multiply each shared prime with the **smaller** exponent.
4. **kgV:** multiply every prime that appears, with the **larger** exponent.
5. If no primes are shared, ggT = **1** and kgV = **a × b**.

## Check examples

| Pair | ggT | kgV |
|------|-----|-----|
| 12 and 18 | 6 | 36 |
| 7 and 11 | 1 | 77 |

## Little helpers

<details>
<summary>28 and 12 — start here</summary>

28 = \(2^2 · 7\), 12 = \(2^2 · 3\). Shared: \(2^2\). All primes for kgV: \(2^2 · 3 · 7\).

</details>

## Done when

- [ ] Each part has both **ggT** and **kgV** as integers.
- [ ] Your desk shows the two factorizations used.

Next: [Task 12_3](../task-12-3-hasse-divisor-diagrams/README.md)
