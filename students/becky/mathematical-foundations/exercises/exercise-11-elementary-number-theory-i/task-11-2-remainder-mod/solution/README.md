# Sample solution · Task 11_2 🏁

**Aim:** Compute remainders **a mod m**.

**Rule:** Write **a = q × m + r** with **0 ≤ r < m** (for **m > 0**). **r** is the answer.

---

### Part a) · 101 mod 24

1. 24 × 4 = 96, remainder **101 − 96 = 5**
2. Check: 0 ≤ 5 < 24 ✓

$$\boxed{101 \bmod 24 = 5}$$

---

### Part b) · 11 mod 3

1. 3 × 3 = 9, remainder **11 − 9 = 2**

$$\boxed{11 \bmod 3 = 2}$$

---

### Part c) · 42 mod 1

1. **m = 1:** every integer is divisible by 1 with remainder **0**
2. 42 = 42 × 1 + **0**

$$\boxed{42 \bmod 1 = 0}$$

---

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Writing the quotient **q** instead of **r** | “mod” means **remainder** only |
| Remainder **m** or bigger | Must be **< m** (except **mod 1** gives only 0) |