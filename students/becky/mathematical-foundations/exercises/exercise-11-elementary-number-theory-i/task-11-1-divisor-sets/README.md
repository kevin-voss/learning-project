# Task 11_1 · Divisor sets

Part of [Exercise 11 · Elementary Number Theory I](../README.md). New ideas: divisor, **T_n**. Explained on the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** List each set there |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

Find the following divisor sets:

| | |
|---|-----|
| **a)** | **T_24** |
| **b)** | **T_32** |
| **c)** | **T_100** |

## The task, simply said

1. **T_n** = all **positive** integers that divide **n** evenly (no remainder).
2. Always include **1** and **n** itself.
3. Write elements in **increasing order**, usually with curly braces: **T_24** = { … }.

## Check examples

| Part | One number that must appear | One number that must **not** appear |
|------|-----------------------------|-----------------------------------|
| **a)** **T_24** | **6** (because 24 ÷ 6 = 4) | **5** (24 ÷ 5 leaves remainder) |
| **b)** **T_32** | **16** | **6** |
| **c)** **T_100** | **25** | **30** |

## Little helpers

<details>
<summary>How do I find all divisors without guessing forever?</summary>

List pairs: if **d × e = n**, both **d** and **e** are divisors. Try **d** = 1, 2, 3, … up to **√n** (or until **d² > n**).

Example for **n = 12**: 1×12, 2×6, 3×4 → **T_12** = {1, 2, 3, 4, 6, 12}.

</details>

## Done when

- [ ] **a)–c)** each written as a set in increasing order.
- [ ] You checked at least one pair **d × e = n** for each list.

Next: [Task 11_2](../task-11-2-remainder-mod/README.md)