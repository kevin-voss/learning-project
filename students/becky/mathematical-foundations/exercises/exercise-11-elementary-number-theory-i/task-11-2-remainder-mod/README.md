# Task 11_2 · Remainder mod

Part of [Exercise 11](../README.md). New idea: **a mod m**. Explained on the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Write each remainder |
| [`solution/`](solution/README.md) | Sample solution when you are done |

## The task (from the sheet)

Compute:

| | |
|---|-----|
| **a)** | 101 **mod** 24 |
| **b)** | 11 **mod** 3 |
| **c)** | 42 **mod** 1 |

## The task, simply said

1. Divide **a** by **m**; the answer is the **remainder** (not the quotient).
2. Remainder is always **0 ≤ r < m** when **m > 0**.
3. **mod 1**: only remainder **0** exists (every integer is a multiple of 1).

## Check examples

| Expression | Quotient (ignore for the answer) | Remainder (your answer) |
|------------|--------------------------------|-------------------------|
| 17 mod 5 | 3 | **2** |
| 8 mod 4 | 2 | **0** |
| 10 mod 3 | 3 | **1** |

## Little helpers

<details>
<summary>101 mod 24 — how many full 24s fit in 101?</summary>

4 × 24 = 96. Leftover: 101 − 96 = **5**. So **101 mod 24 = 5**.

</details>

## Done when

- [ ] **a)–c)** each show a single integer remainder.
- [ ] For **c)** you can explain why **mod 1** is special.

Next: [Task 11_3](../task-11-3-greatest-common-divisor/README.md)