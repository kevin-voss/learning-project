# Task 11_5 · Residue classes

Part of [Exercise 11](../README.md). New idea: residue class **[r]** modulo **m**.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk** |
| [`solution/`](solution/README.md) | Sample solution when done |

## The task (from the sheet)

Give the following residue classes:

| | |
|---|-----|
| **a)** | Residue classes **modulo 4** |
| **b)** | Residue classes **modulo 6** |
| **c)** | Residue classes **modulo 1** |

## The task, simply said

1. **[r]** = all integers that have remainder **r** when divided by **m** (same “clock position”).
2. Write each class with **set-builder** or “… , −4, 0, 4, 8, …” style — show it goes on forever both ways.
3. Modulo **m** you need classes **[0], [1], …, [m − 1]** when **m ≥ 2**.
4. Modulo **1** there is only **one** class (every integer has remainder 0).

## Check examples

| Modulus | How many classes? | Example member of **[2]** |
|---------|-------------------|---------------------------|
| 4 | 4 | 6 (because 6 mod 4 = 2) |
| 6 | 6 | −4 (because −4 mod 6 = 2) |

## Little helpers

<details>
<summary>What does [1] modulo 4 look like?</summary>

All integers **k** with **k mod 4 = 1**: …, −7, −3, 1, 5, 9, 13, …

Often written **[1] = { …, 4k + 1, … }** with **k** ∈ ℤ.

</details>

## Done when

- [ ] **a)** lists four classes **[0]–[3]**.
- [ ] **b)** lists six classes **[0]–[5]**.
- [ ] **c)** explains the single class modulo 1.

Back to [Exercise 11](../README.md) when all five tasks are done.