# Sample solution · Task 10_1 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to check

Part (a): three properties named and proved. Part (b): the count should be **18**, with digit sums from **1** through **18** on two-digit numbers.

---

## How it works, step by step

### Aim

Show **R** (same digit sum on **A** = { 10, …, 99 }) is an equivalence relation, then count its equivalence classes.

### Rules on the table

| Tool | When you use it |
|------|-----------------|
| Definition of equivalence relation | Part (a) — check reflexive, symmetric, transitive |
| Digit sum *q*(*x*) | The relation is “*q*(*x*) = *q*(*y*)” in disguise |
| Class = all numbers with one fixed digit sum | Part (b) — count distinct digit sums |

---

### Part (a) — **R** is an equivalence relation

Write *q*(*x*) for the digit sum of *x* (in decimal). Then (*x*, *y*) ∈ **R** exactly when *q*(*x*) = *q*(*y*).

**1. Reflexive**

- **See:** We need (*x*, *x*) ∈ **R** for every *x* ∈ **A**.
- **Rule:** (*x*, *y*) ∈ **R** ⇔ *q*(*x*) = *q*(*y*).
- **Apply:** *q*(*x*) = *q*(*x*) always. So (*x*, *x*) ∈ **R**.

**2. Symmetric**

- **See:** (*x*, *y*) ∈ **R**.
- **Rule:** Then *q*(*x*) = *q*(*y*).
- **Apply:** Equality is symmetric, so *q*(*y*) = *q*(*x*), hence (*y*, *x*) ∈ **R**.

**3. Transitive**

- **See:** (*x*, *y*) ∈ **R** and (*y*, *z*) ∈ **R**.
- **Rule:** Then *q*(*x*) = *q*(*y*) and *q*(*y*) = *q*(*z*).
- **Apply:** So *q*(*x*) = *q*(*z*), hence (*x*, *z*) ∈ **R**.

*Mini-check:* we never listed all 90 numbers — only used what “same digit sum” means.

**Answer (a):** **R** is an equivalence relation.

---

### Part (b) — number of equivalence classes

**1. One class = one possible digit sum**

- **See:** (*x*, *y*) ∈ **R** ⇔ same digit sum.
- **Rule:** Equivalence classes partition **A**.
- **Apply:** Two numbers are in the same class iff their digit sums match. So each class is “all two-digit numbers with digit sum *s*” for one fixed *s*.

**2. Smallest and largest digit sum on **A****

| Number | Tens + units |
|--------|----------------|
| 10 | 1 + 0 = **1** |
| 99 | 9 + 9 = **18** |

So every class sum *s* satisfies 1 ≤ *s* ≤ 18.

**3. Every *s* from 1 to 18 really happens**

We must show: for each integer *s* with 1 ≤ *s* ≤ 18, some *x* ∈ **A** has digit sum *s*.

- **Ends:** *s* = 1 → **10**; *s* = 18 → **99**.
- **Middle (recipe):** digits are tens *a* ∈ { 1, …, 9 }, units *b* ∈ { 0, …, 9 }, need *a* + *b* = *s*.
  - Need *a* ≥ 1 so the number is two-digit: pick *a* = 1 and *b* = *s* − 1 if *s* − 1 ≤ 9 (works for 1 ≤ *s* ≤ 10).
  - For 11 ≤ *s* ≤ 18: try *b* = 9, *a* = *s* − 9; then 2 ≤ *a* ≤ 9, so the number is in **A**.

*Mini-check:* *s* = 11 → *a* = 2, *b* = 9 → **29** ✓; *s* = 17 → **89** ✓.

**4. Count**

There are **18** possible sums (1, 2, …, 18), each gives a **different** class, and every element of **A** has exactly one digit sum.

$$\boxed{\text{Part (b): } 18 \text{ equivalence classes.}}$$

---

## Common mistakes

| Mistake | What went wrong |
|---------|------------------|
| Say 17 or 19 classes | Forgot 10 → sum 1 or 99 → sum 18, or counted one-digit numbers |
| Prove only reflexive | Exam wants all three properties |
| List all pairs in **R** | Unnecessary — properties follow from *q*(*x*) = *q*(*y*) |

Back to [Task 10_1](../README.md)