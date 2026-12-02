# Task 09_4 · Relation properties checklist

Part of [Exercise 09 · Sets and Relations III](../README.md). New ideas you need: reflexive, irreflexive, symmetric, asymmetric, antisymmetric, transitive. They are explained on the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Fill the property table there |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

For each relation below, check whether it is **reflexive**, **irreflexive**, **symmetric**, **asymmetric**, **antisymmetric**, and **transitive**.

| | Relation |
|---|----------|
| **A** | {(x,y) ∈ ℝ×ℝ ∣ x = y} |
| **B** | {(x,y) ∈ ℝ×ℝ ∣ x < y} |
| **C** | {(x,y) ∈ ℝ×ℝ ∣ y = x²} |
| **D** | {(x,y) ∈ ℝ×ℝ ∣ x² = y²} |
| **E** | ⊆ {a,b,c}² = {(a,a),(b,b),(c,c),(a,b),(b,c),(a,c)} |
| **F** | ⊆ {a,b,c,d}² = {(a,a),(b,b),(c,c),(a,b),(b,c),(a,c)} — note: **(d,d)** is missing |
| **G** | ⊆ ℝ×ℝ = {(x,y) ∣ x < y ∧ x > y} (**empty**) |
| **H** | {(x,y) ∈ ℤ² ∣ x + y is odd} |
| **I** | {(x,y) ∈ ℤ² ∣ x · y is odd} |

## The task, simply said

1. Copy the six property names as **column** headers and relations **A**–**I** as **rows** (or the mirror layout your course uses).
2. For each cell, write **yes** or **no** after testing the **definition** on that relation.
3. Use a **counterexample** when you say **no** (one pair is enough).
4. For **G**, remember the relation has **no** pairs at all.

## Check examples

| Relation | One quick fact |
|----------|----------------|
| **A** | Equality on ℝ — diagonal only |
| **B** | Strict order — never reflexive |
| **G** | Empty — irreflexive; properties with “for all pairs in R” are **vacuously** true |
| **H** | (0,1) and (1,0) are both in, but (0,0) is not |

## Little helpers

<details>
<summary>Reflexive vs irreflexive</summary>

On the same set, a relation **cannot** be both reflexive and irreflexive unless the domain is empty. Reflexive needs **every** (*x*,*x*); irreflexive needs **none**.

</details>

<details>
<summary>Symmetric vs asymmetric</summary>

**Symmetric:** every (*x*,*y*) has a twin (*y*,*x*). **Asymmetric:** if (*x*,*y*) is in, then (*y*,*x*) is **out** — so a diagonal pair (*x*,*x*) breaks asymmetry.

</details>

## Done when

- [ ] All **9** relations and **6** properties are filled in.
- [ ] You can point to one **why** per **no** you marked.

Back to [Exercise 09](../README.md).