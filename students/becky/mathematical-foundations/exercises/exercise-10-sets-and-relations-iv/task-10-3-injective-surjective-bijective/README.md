# Task 10_3 · Injective surjective bijective

Part of [Exercise 10 · Sets and Relations IV](../README.md). New ideas you need: injective, surjective, bijective on ℕ and ℤ. They are explained on the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Fill the property table there |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

On this sheet **ℕ = {0, 1, 2, …}** (as in the prior math exercises in this repo).

For each map, decide whether it is **injective**, **surjective**, and **bijective** (as a map from the given domain to the given codomain). Use **yes** or **no** for each property.

| | Map |
|---|-----|
| **a)** | *f*: ℕ → ℕ, *f* = {(x, y) \| *y* is the digit sum of *x*} |
| **b)** | *f*: ℕ → ℕ, *f*(*x*) = *x*² |
| **c)** | *f*: ℤ → ℤ, *f*(*x*) = −*x* |

## The task, simply said

1. **a)** Many different *x* can have the same digit sum → think **injective**. Can every natural number *y* appear as a digit sum of some *x*? → **surjective**. Bijective only if both yes.
2. **b)** Squares grow but skip numbers (e.g. **2** is never *x*² for *x* ∈ ℕ) → **surjective**. On ℕ, are two different inputs ever squared to the same value? → **injective**.
3. **c)** Negation pairs each integer with one opposite → check both directions.
4. Fill a small table: injective / surjective / bijective — **yes** or **no** for each row.

## Check examples

| Part | Quick sanity check |
|------|-------------------|
| **a)** | *f*(1) = *f*(10) = **1** |
| **b)** | **2** ∈ ℕ is not in the range of *f* |
| **c)** | Image of **7** is **−7**; image of **−4** is **4** |

## Little helpers

<details>
<summary>Does digit sum use base-10 digits?</summary>

Yes. Examples: *f*(0) = 0, *f*(9) = 9, *f*(19) = 1 + 9 = 10.

</details>

<details>
<summary>Surjective onto ℕ — must every y ∈ ℕ be some f(x)?</summary>

Yes. Give **one** *x* for a tricky *y* (e.g. a large *y*) if you claim surjective **yes**; give **one** missing *y* if you claim **no**.

</details>

## Done when

- [ ] One table with three rows (**a**, **b**, **c**) and three columns (injective, surjective, bijective).
- [ ] At least one concrete example supports each **no** you write.

Back to [Exercise 10](../README.md)