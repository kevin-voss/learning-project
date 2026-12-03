# Task 10_1 · Digit-sum equivalence relation

Part of [Exercise 10 · Sets and Relations IV](../README.md). New ideas you need: equivalence relation, equivalence class, digit sum. They are explained on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Write your proof and count there |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

Let **A** = { 10, 11, 12, …, 99 } be the set of all two-digit natural numbers.

Let **R** be a relation on **A** with

**R** = { ( *x*, *y* ) | *x* has the same digit sum as *y* }.

- a) Show that **R** is an equivalence relation.
- b) How many equivalence classes does **R** have?

## The task, simply said

1. **Digit sum** means: add the tens digit and the units digit (e.g. 38 → 3 + 8 = 11).
2. **Part (a):** Prove three things: every number pairs with itself; swapping *x* and *y* does not change membership; if *x* matches *y* and *y* matches *z*, then *x* matches *z*.
3. **Part (b):** Count how many **different** digit sums can occur among numbers 10 … 99. Each distinct sum is one equivalence class.

## Check examples

These spot-checks help you see if you are on track (your proof steps still need to be written clearly).

| Part | Quick sanity check |
|------|-------------------|
| **(a)** | You named **reflexive**, **symmetric**, and **transitive**, each with one short argument using “same digit sum.” |
| **(b)** | Smallest two-digit number **10** has digit sum **1**; largest **99** has digit sum **18**. How many integers from 1 to 18 are possible here? |

## Little helpers

<details>
<summary>What does “show R is an equivalence relation” mean on the exam?</summary>

Write **three** mini-proofs (or three labelled bullets), one per property. You do **not** need to list all pairs in **R**.

</details>

<details>
<summary>Are 47 and 74 in the same class?</summary>

Yes — both have digit sum 11. Any two numbers with the same digit sum are in the same equivalence class.

</details>

<details>
<summary>Does every digit sum from 1 to 18 actually appear on some two-digit number?</summary>

That is the heart of part (b). Try the ends: sum **1** only on **10**; sum **18** only on **99**. Then ask whether any middle value is impossible.

</details>

## Done when

- [ ] Part (a): all three properties proved.
- [ ] Part (b): a clear number of equivalence classes, with a one-sentence reason.

Next: [Task 10_2](../task-10-2-functions-from-relation-graphs/README.md)