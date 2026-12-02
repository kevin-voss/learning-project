# Sample solution · Task 09_4 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to check

Written answer — no compile step. Compare your **yes/no** table to the boxed matrix below.

**Short definitions used here:**

| Property | Test |
|----------|------|
| Reflexive | Every (*x*,*x*) is in **R** |
| Irreflexive | No (*x*,*x*) is in **R** |
| Symmetric | (*x*,*y*) ∈ **R** ⇒ (*y*,*x*) ∈ **R** |
| Asymmetric | (*x*,*y*) ∈ **R** ⇒ (*y*,*x*) ∉ **R** |
| Antisymmetric | (*x*,*y*) and (*y*,*x*) in **R** ⇒ *x* = *y* |
| Transitive | (*x*,*y*) and (*y*,*z*) in **R** ⇒ (*x*,*z*) in **R** |

---

## Property matrix (final answer)

Legend: **yes** = property holds, **no** = it fails.

| | ref | irref | sym | asym | antisym | trans |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **A** | yes | no | yes | no | yes | yes |
| **B** | no | yes | no | yes | yes | yes |
| **C** | no | no | no | no | yes | no |
| **D** | yes | no | yes | no | no | yes |
| **E** | yes | no | no | no | yes | yes |
| **F** | no | no | no | no | yes | yes |
| **G** | no | yes | yes | yes | yes | yes |
| **H** | no | yes | yes | no | no | no |
| **I** | no | no | yes | no | no | yes |

$$\boxed{\text{Use the table above as your answer sheet.}}$$

---

## How it works, step by step (by relation)

### A — equality x = y

1. **Reflexive:** *x* = *x* always → **yes**.
2. **Irreflexive:** diagonals are in **R** → **no**.
3. **Symmetric:** *x* = *y* ⇔ *y* = *x* → **yes**.
4. **Asymmetric:** (0,0) would need (0,0) forbidden — fails → **no**.
5. **Antisymmetric:** if *x* = *y* and *y* = *x*, then *x* = *y* → **yes**.
6. **Transitive:** *x* = *y* and *y* = *z* ⇒ *x* = *z* → **yes**.

### B — strict order x < y

1. **Reflexive:** *x* < *x* is false → **no**.
2. **Irreflexive:** *x* < *x* never → **yes**.
3. **Symmetric:** 1 < 2 but not 2 < 1 → **no**.
4. **Asymmetric:** *x* < *y* ⇒ not *y* < *x* → **yes**.
5. **Antisymmetric:** *x* < *y* and *y* < *x* cannot both hold → **yes** (vacuous).
6. **Transitive:** standard order → **yes**.

### C — graph y = x²

1. **Reflexive:** need *x* = *x*² for **all** reals; fails at *x* = 2 → **no**.
2. **Irreflexive:** (0,0) and (1,1) are in **R** → **no**.
3. **Symmetric:** (2,4) in but (4,2)? 2 ≠ 16 → **no**.
4. **Asymmetric:** (1,1) in ⇒ would forbid (1,1) → **no**.
5. **Antisymmetric:** only (0,0) and (1,1) have both directions on ℝ → **yes**.
6. **Transitive:** (2,4), (4,16) in but (2,16)? 16 ≠ 4 → **no**.

### D — |x| = |y| (x² = y²)

1. **Reflexive:** *x*² = *x*² → **yes**.
2. **Irreflexive:** diagonals present → **no**.
3. **Symmetric:** *x*² = *y*² ⇔ *y*² = *x*² → **yes**.
4. **Asymmetric:** (1,−1) and (−1,1) both in → **no**.
5. **Antisymmetric:** 1 ≠ −1 but both pairs in → **no**.
6. **Transitive:** same absolute value chains → **yes**.

### E — chain on {a,b,c}

Pairs: diagonal + (a,b), (b,c), (a,c).

1. **Reflexive / not irreflexive:** all three diagonals → **yes** / **no**.
2. **Symmetric:** (a,b) without (b,a) → **no**.
3. **Asymmetric:** (a,a) on diagonal → **no**.
4. **Antisymmetric:** only equal pairs share reverse edges → **yes**.
5. **Transitive:** (a,b)+(b,c)→(a,c) is listed; no other chains break → **yes**.

### F — same pairs as E on {a,b,c,d}

1. **Reflexive:** (d,d) missing → **no**.
2. **Irreflexive:** (a,a) present → **no**.
3.–5. Same pattern as **E** on letters that appear → sym/asym **no**, antisym **yes**.
6. **Transitive:** no pair uses **d** → same chain as **E** → **yes**.

### G — empty relation

No pairs.

1. **Reflexive:** need every diagonal — none present → **no**.
2. **Irreflexive:** no diagonal pairs → **yes**.
3.–6. **Vacuous** (∀ statements over pairs in **R** are true when **R** is empty) → **yes** for symmetric, asymmetric, antisymmetric, transitive.

### H — x + y odd on ℤ

1. **Reflexive:** 2*x* is even → **no**.
2. **Irreflexive:** no (*x*,*x*) → **yes**.
3. **Symmetric:** *x* + *y* = *y* + *x* → **yes**.
4. **Asymmetric:** (0,1) and (1,0) both in → **no**.
5. **Antisymmetric:** 0 ≠ 1 with both (0,1), (1,0) → **no**.
6. **Transitive:** (0,1) and (1,0) in but (0,0) out → **no**.

### I — x · y odd on ℤ

Both factors must be odd.

1. **Reflexive:** even *x* gives even square → **no**.
2. **Irreflexive:** (1,1) in → **no**.
3. **Symmetric:** *x y* = *y x* → **yes**.
4. **Asymmetric:** (1,1) in → **no**.
5. **Antisymmetric:** (1,3) and (3,1) both in, 1 ≠ 3 → **no**.
6. **Transitive:** odd · odd = odd at each step → **yes**.

---

## Common mistakes

| Mistake | Why it is wrong |
|---------|------------------|
| **G** reflexive **yes** | Nonempty reflexive needs **every** diagonal; empty set has none |
| **C** transitive **yes** | Counterexample: (2,4), (4,16) but not (2,16) |
| **D** antisymmetric **yes** | (1,−1) and (−1,1) break antisymmetry |
| **F** reflexive **yes** | Domain includes **d** but (d,d) is not listed |

Back to [Task 09_4](../README.md).