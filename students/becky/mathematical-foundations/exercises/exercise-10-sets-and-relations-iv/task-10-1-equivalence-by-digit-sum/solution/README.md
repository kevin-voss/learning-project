# Sample solution · Task 10_1 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to check

Written answer — no compile step. Match the steps below.

---

## How it works, step by step

**Aim in one sentence:** Show **R** is an equivalence relation, then count how many equivalence classes it creates on **A** = {10, …, 99}.

**Rules on the table:**

| Idea | When to use it |
|------|----------------|
| Reflexive | Show (*x*, *x*) ∈ **R** for every *x* ∈ **A** |
| Symmetric | From (*x*, *y*) ∈ **R** show (*y*, *x*) ∈ **R** |
| Transitive | From (*x*, *y*) and (*y*, *z*) in **R**, show (*x*, *z*) ∈ **R** |
| Equivalence class | All numbers with the **same** digit sum as a fixed number |

**Digit sum (recall):** For decimal *x*, add its digits. Example: 47 → 4 + 7 = 11.

---

### Part a) · R is an equivalence relation

#### Reflexive

1. **What we must show:** For every *x* ∈ **A**, (*x*, *x*) ∈ **R**.
2. **Rule:** (*x*, *x*) ∈ **R** means: digit sum of *x* equals digit sum of *x*.
3. **Why that holds:** Same number, same digits, same sum — always true.
4. **Mini-check:** Pick *x* = 58. Digit sums are 5 + 8 = 13 on both sides.

So **R** is **reflexive**.

#### Symmetric

1. **Assume:** (*x*, *y*) ∈ **R** with *x*, *y* ∈ **A**.
2. **Meaning of the pair:** Digit sum of *x* equals digit sum of *y*.
3. **Swap:** “*x* and *y* have the same sum” is the same statement as “*y* and *x* have the same sum.”
4. **Conclusion:** (*y*, *x*) ∈ **R**.

So **R** is **symmetric**.

#### Transitive

1. **Assume:** (*x*, *y*) ∈ **R** and (*y*, *z*) ∈ **R**.
2. **First pair:** Digit sum(*x*) = digit sum(*y*) = call it *s*.
3. **Second pair:** Digit sum(*y*) = digit sum(*z*), so digit sum(*z*) = *s* as well.
4. **Chain:** digit sum(*x*) = *s* and digit sum(*z*) = *s*, so digit sum(*x*) = digit sum(*z*).
5. **Conclusion:** (*x*, *z*) ∈ **R**.

So **R** is **transitive**.

**R** is reflexive, symmetric, and transitive → **R** is an **equivalence relation**.

---

### Part b) · How many equivalence classes?

1. **What is a class here?** One class = all two-digit numbers with the **same** digit sum *s*.
2. **Different sums → different classes:** If two numbers have different digit sums, they cannot be related (relation says “equal sums”).
3. **So the question becomes:** How many **different** digit sums *s* occur among 10, …, 99?

**Smallest possible sum**

4. Look at the **smallest** number in **A**: **10**.
5. Digit sum: 1 + 0 = **1**.
6. No two-digit number below 10 is in **A**, and any two-digit number has tens digit ≥ 1, so sum ≥ 1.

**Largest possible sum**

7. Look at **99**: 9 + 9 = **18**.
8. Tens digit ≤ 9 and ones digit ≤ 9, so any digit sum ≤ 9 + 9 = **18**.

**Every sum from 1 to 18 actually occurs**

| Digit sum *s* | One number in **A** with that sum |
|----------------|-----------------------------------|
| 1 | 10 (only 1+0) |
| 2 ≤ *s* ≤ 9 | 1(*s*−1) in words: tens 1, ones *s*−1 — e.g. *s*=5 → 14 |
| 10 | 19 (1+9) |
| 11 ≤ *s* ≤ 17 | tens *s*−9, ones 9 — e.g. *s*=11 → 29, *s*=17 → 89 |
| 18 | 99 |

9. **Why not stop at 9?** Sums **10** through **18** occur too: put **9** in the ones place and *s*−9 in the tens place (e.g. **19** for sum 10, **29** for sum 11). These numbers all lie in **A**.

10. **Count:** The possible sums are exactly **1, 2, 3, …, 18** — that is **18** values, each giving one equivalence class.

$$\boxed{\text{There are } 18 \text{ equivalence classes.}}$$

**Spot-check:** 10 and 20 are **not** in the same class (sums 1 and 2). 14 and 23 **are** in the same class (both sum 5).

---

## Common mistakes

| Mistake | Why it is wrong |
|---------|------------------|
| Saying 90 classes (one per number) | **R** groups by **equal sum**, not by “different numbers” |
| Forgetting **11** in **b)** | Classes are labelled by **sum**, not by “how many numbers have that sum” |
| Proving transitive without naming sums | You need the middle step digit sum(*x*) = digit sum(*y*) = digit sum(*z*) |

Back to [Task 10_1](../README.md).