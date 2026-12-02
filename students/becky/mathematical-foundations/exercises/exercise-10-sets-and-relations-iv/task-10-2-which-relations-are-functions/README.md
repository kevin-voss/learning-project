# Task 10_2 · Which relations are functions

Part of [Exercise 10 · Sets and Relations IV](../README.md). New ideas you need: relation as pairs, relation graph, function from *A* to *B*. They are explained on the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Write yes/no and short reasons there |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

Let **A** = {5, 8, 11, 14} and **B** = {1, 2, 3}.

A relation **R** ⊆ **A** × **B** is a **function from A to B** when **every** element of **A** appears as the **first** component of **exactly one** pair in **R** (each domain element has exactly one image in **B**).

Check **using a relation graph** which of the following are functions:

| | **R** |
|---|--------|
| **a)** | {(5, 2), (8, 1), (14, 3)} |
| **b)** | {(5, 1), (8, 3), (11, 1), (11, 2), (14, 3)} |
| **c)** | {(5, 1), (8, 2), (11, 3), (14, 3)} |
| **d)** | {(5, 1), (8, 1), (11, 3), (14, 3)} |

## The task, simply said

1. Draw (or sketch mentally) arrows from **A** on the left to **B** on the right for each pair.
2. **a)** One element of **A** has **no** arrow — not a function.
3. **b)** **11** has **two** arrows — not a function.
4. **c)** and **d)** Every member of **A** has **exactly one** arrow (sharing a target in **B** is allowed).
5. Write **yes** or **no** for each part and one short reason.

## Check examples

| Part | What to notice |
|------|----------------|
| **a)** | Which number in **A** is missing? |
| **b)** | Which left node has out-degree 2? |
| **c)** | All four: 5, 8, 11, 14 each appear once on the left |
| **d)** | Same as **c)** — **1** in **B** can be the target of both **5** and **8** |

## Little helpers

<details>
<summary>Is it a function if two elements of A point to the same element of B?</summary>

**Yes.** Injective is a **later** idea. Here you only check: **every** *a* ∈ **A** once, **exactly one** image.

</details>

<details>
<summary>What if R has a pair (11, 1) and (11, 2)?</summary>

That is **two** images for **11**, so **R** is **not** a function (even though every element of **A** might be listed).

</details>

## Done when

- [ ] Parts **a)**–**d)** each say **function: yes** or **function: no** with a one-line reason.
- [ ] You can state the definition in your own words.

Next: [Task 10_3](../task-10-3-injective-surjective-bijective/README.md)