# Sample solution · Task 11_4 🏁

**Aim:** **kgV(a, b)**.

**Rule:** **kgV(a, b) = a × b / ggT(a, b)** for positive **a**, **b**.

---

### Part a) · kgV(6, 14)

1. ggT(6, 14) = 2 (both even; 6 = 3×2, 14 = 7×2)
2. kgV = 6 × 14 / 2 = 84 / 2 = **42**
3. Mini-check: 42 ÷ 6 = 7 ✓, 42 ÷ 14 = 3 ✓

$$\boxed{\mathrm{kgV}(6, 14) = 42}$$

---

### Part b) · kgV(9, 15)

1. ggT(9, 15) = 3
2. kgV = 9 × 15 / 3 = 135 / 3 = **45**

$$\boxed{\mathrm{kgV}(9, 15) = 45}$$

---

### Part c) · kgV(11, 13)

1. 11 and 13 are primes → ggT = **1**
2. kgV = 11 × 13 = **143**

$$\boxed{\mathrm{kgV}(11, 13) = 143}$$

---

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Multiplying **a × b** without dividing by ggT | That gives a common multiple, usually **not** the **least** |
| Thinking kgV(11, 13) = 1 | **1** divides everything but is not a **multiple** of 11 |