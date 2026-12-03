# Task 10_2 · Functions from relation graphs

Part of [Exercise 10 · Sets and Relations IV](../README.md). New ideas you need: relation graph, function from *A* to *B*. They are explained on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Draw graphs and write yes/no |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

Given the sets **A** = { 5, 8, 11, 14 } and **B** = { 1, 2, 3 }.

Check, using a **relation graph**, which of the following relations is a **function**.

- a) **R** ⊆ **A** × **B** = { (5, 2), (8, 1), (14, 3) }
- b) **R** ⊆ **A** × **B** = { (5, 1), (8, 3), (11, 1), (11, 2), (14, 3) }
- c) **R** ⊆ **A** × **B** = { (5, 1), (8, 2), (11, 3), (14, 3) }
- d) **R** ⊆ **A** × **B** = { (5, 1), (8, 1), (11, 3), (14, 3) }

## The task, simply said

1. Draw **A** on the left and **B** on the right. One arrow per pair (*a*, *b*) in **R**.
2. A relation is a **function** **A** → **B** only if **every** element of **A** has **exactly one** arrow leaving it.
3. For each part (a)–(d), answer: **function** or **not a function**, and name the reason (missing arrow or double arrow from the same *a*).

## Check examples

| Part | What to look for on your graph |
|------|-------------------------------|
| **(a)** | Does every member of **A** = { 5, 8, 11, 14 } have an outgoing arrow? |
| **(b)** | Does any left dot have **two** arrows to different **B**-dots? |
| **(c)** | Four elements of **A**, four pairs — each *a* once? |
| **(d)** | Two arrows may point to the same **B**-dot — is that allowed for a function? |

## Little helpers

<details>
<summary>Is it OK if two different numbers in A point to the same number in B?</summary>

Yes. A function only forbids **two outputs for one input**, not **one output for two inputs**.

</details>

<details>
<summary>Do I have to draw the graph on paper?</summary>

Yes for the sheet style — arrows make the mistake visible. You can copy a small sketch into `my-solution/` or describe arrows in words if your tutor accepts that.

</details>

## Done when

- [ ] Each part (a)–(d) labelled **function** or **not a function**.
- [ ] For each “not,” you pointed at the missing *a* or the double arrow.

Next: [Task 10_3](../task-10-3-injective-surjective-bijective/README.md)