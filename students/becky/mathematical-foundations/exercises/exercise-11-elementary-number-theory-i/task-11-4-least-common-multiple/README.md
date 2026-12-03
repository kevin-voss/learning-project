# Task 11_4 · Least common multiple

Part of [Exercise 11](../README.md). Uses **ggT** from task 11_3.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk** |
| [`solution/`](solution/README.md) | Sample solution when done |

## The task (from the sheet)

Find the least common multiple:

| | |
|---|-----|
| **a)** | kgV(6, 14) |
| **b)** | kgV(9, 15) |
| **c)** | kgV(11, 13) |

## The task, simply said

1. **kgV(a, b)** = smallest **positive** integer divisible by **both** **a** and **b**.
2. If you know **ggT**: **kgV(a, b) = a × b / ggT(a, b)** (for positive **a**, **b**).
3. If **ggT = 1**, **kgV = a × b**.

## Check examples

| Pair | ggT | kgV |
|------|-----|-----|
| 4 and 6 | 2 | 12 |
| 3 and 5 | 1 | 15 |

## Little helpers

<details>
<summary>kgV(6, 14) without guessing multiples</summary>

ggT(6, 14) = 2. kgV = 6 × 14 / 2 = **42**.

</details>

## Done when

- [ ] **a)–c)** each show one positive integer.
- [ ] You used **ggT** or listed multiples in a short, checkable way.

Next: [Task 11_5](../task-11-5-residue-classes/README.md)