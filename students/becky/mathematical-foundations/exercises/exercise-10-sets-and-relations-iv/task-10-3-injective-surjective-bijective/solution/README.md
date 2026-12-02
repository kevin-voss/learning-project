# Sample solution · Task 10_3 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to check

Written answer — no compile step. Match the steps below.

---

## How it works, step by step

**Aim in one sentence:** For three given maps, decide **injective**, **surjective**, and **bijective** (yes/no each).

**Rules on the table:**

| Property | Test idea |
|----------|-----------|
| **Injective** | Different inputs → different outputs; find **x₁ ≠ x₂** with **f(x₁) = f(x₂)** to disprove |
| **Surjective** | Every **y** in the codomain is **f(x)** for some **x**; find one **y** nobody hits to disprove |
| **Bijective** | Injective **and** surjective |

**ℕ = {0, 1, 2, …}** on this sheet.

---

### Part a) f: ℕ → ℕ, y = digit sum of x

1. **Write the rule:** *f*(*x*) = sum of decimal digits of *x*.

**Injective?**

2. **Look for a clash:** different *x*, same digit sum.
3. **Example:** *f*(1) = 1 and *f*(10) = 1 + 0 = 1, while 1 ≠ 10.
4. **Conclusion:** **Not injective** → **no**.

**Surjective?**

5. **Pick any** *y* ∈ ℕ. We need some *x* with digit sum *y*.
6. **Easy witness:** the number *x* = *y* (one-digit unless *y* > 9).
7. **Digit sum of** *y* **written in decimal is** *y* when *y* ≤ 9; for larger *y*, use a number made of only 1’s: *y* ones in a row has digit sum *y*.
8. **Mini-check:** *y* = 0 → *x* = 0 gives *f*(0) = 0.
9. **Conclusion:** every *y* is hit → **surjective yes**.

**Bijective?**

10. Injective was **no** → **bijective no** (cannot be both).

---

### Part b) f: ℕ → ℕ, f(x) = x²

**Injective?**

1. **On ℕ:** if *x₁*² = *x₂*² and *x₁*, *x₂* ≥ 0, then *x₁* = *x₂* (square root is unique in ℕ).
2. **Concrete check:** 3² = 9 and only 3 has square 9 in ℕ.
3. **Conclusion:** **injective yes**.

**Surjective?**

4. **Ask:** is every *y* ∈ ℕ a square?
5. **Counterexample:** *y* = **2**. If *x*² = 2, then *x* is not an integer, so no *x* ∈ ℕ works.
6. **Conclusion:** **surjective no**.

**Bijective?**

7. Surjective failed → **bijective no**.

---

### Part c) f: ℤ → ℤ, f(x) = −x

**Injective?**

1. **Assume** −*x₁* = −*x₂*.
2. **Multiply both sides by −1:** *x₁* = *x₂*.
3. **Conclusion:** **injective yes**.

**Surjective?**

4. **Given** *y* ∈ ℤ, **choose** *x* = −*y*.
5. **Check:** *f*(*x*) = −(−*y*) = *y*.
6. **Conclusion:** **surjective yes**.

**Bijective?**

7. Both yes → **bijective yes**.

---

## Final table

| Map | Injective | Surjective | Bijective |
|-----|-----------|------------|-----------|
| **a)** digit sum ℕ → ℕ | **no** | **yes** | **no** |
| **b)** *x*² ℕ → ℕ | **yes** | **no** | **no** |
| **c)** −*x* ℤ → ℤ | **yes** | **yes** | **yes** |

---

## Common mistakes

| Mistake | Why it is wrong |
|---------|------------------|
| “Digit sum is injective on two-digit numbers only” | Domain is all **ℕ**; use 1 and 10 |
| “*x*² is surjective if we allow fractions” | Codomain is **ℕ**, not ℝ |
| “−*x* is not surjective because −7 is negative” | −7 ∈ ℤ is **f**(7); codomain is ℤ, not ℕ |

Back to [Task 10_3](../README.md).