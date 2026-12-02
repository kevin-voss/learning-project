# Task 10_1 · Equivalence by digit sum

Part of [Exercise 10 · Sets and Relations IV](../README.md). New ideas you need: equivalence relation (reflexive, symmetric, transitive), digit sum, equivalence classes. They are explained on the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Write your proofs and count there |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

Let **A** = {10, 11, …, 99} (all two-digit natural numbers).

Define **R** on **A** by:

$$R = \{(x, y) \mid x \text{ has the same digit sum as } y\}$$

(digit sum = sum of decimal digits; *Quersumme*).

**a)** Prove that **R** is an equivalence relation (show reflexive, symmetric, and transitive with clear steps).

**b)** How many **equivalence classes** does **R** have?

## The task, simply said

1. **a)** Check three boxes: every number matches itself; swapping *x* and *y* does not change “same digit sum”; if *x* matches *y* and *y* matches *z*, then *x* and *z* share one digit sum.
2. **b)** Each class is “all two-digit numbers with digit sum *s*.” Find the **smallest** and **largest** digit sum possible in **A**, and list which sums **really occur**.
3. Count how many different sums appear — that number is the number of classes.

## Check examples

| Part | Quick sanity check |
|------|-------------------|
| **a)** | You use the **definition** of digit sum in each step, not just “obvious” |
| **b)** | **10** has digit sum **1**; **99** has digit sum **18**; your answer should be between 1 and 90, not 90 (one class per number) |

## Little helpers

<details>
<summary>What is an equivalence class here?</summary>

Pick a number, e.g. **23**. Its class is every two-digit number whose digits add to **2 + 3 = 5** (e.g. **14**, **50**, **41**, …).

</details>

<details>
<summary>Do I list every class in part b)?</summary>

No. Only the **count**. You may name the smallest and largest possible digit sums to justify the count.

</details>

## Done when

- [ ] Part **a)** has three short proofs labeled reflexive, symmetric, transitive.
- [ ] Part **b)** states one clear number with reasoning.

Next: [Task 10_2](../task-10-2-which-relations-are-functions/README.md)