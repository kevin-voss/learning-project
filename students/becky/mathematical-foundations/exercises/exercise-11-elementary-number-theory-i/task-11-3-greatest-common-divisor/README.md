# Task 11_3 · Greatest common divisor

Part of [Exercise 11](../README.md). New idea: **ggT** / Euclidean algorithm. On the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk** |
| [`solution/`](solution/README.md) | Sample solution when done |

## The task (from the sheet)

Find the greatest common divisor:

| | |
|---|-----|
| **a)** | ggT(48, 20) |
| **b)** | ggT(168, 133) |
| **c)** | ggT(4711, 1024) |

## The task, simply said

1. **ggT(a, b)** = largest positive integer dividing **both** **a** and **b**.
2. **Euclidean algorithm:** while remainder ≠ 0, replace (**a**, **b**) by (**b**, **a mod b**). Last **b** before 0 is the ggT.
3. Show at least two division steps so you (and your tutor) can follow.

## Check examples

| Pair | ggT | Quick reason |
|------|-----|----------------|
| ggT(12, 8) | 4 | Both divisible by 4; not by 8 together |
| ggT(15, 25) | 5 | Common prime factor 5 |
| ggT(7, 11) | 1 | Coprime — no shared factor except 1 |

## Little helpers

<details>
<summary>First step for ggT(48, 20)</summary>

48 = 2 × 20 + **8**. Next: ggT(20, 8).

</details>

## Done when

- [ ] **a)–c)** each give one positive integer.
- [ ] Euclidean steps (or a clear factor list) are visible in your desk.

Next: [Task 11_4](../task-11-4-least-common-multiple/README.md)