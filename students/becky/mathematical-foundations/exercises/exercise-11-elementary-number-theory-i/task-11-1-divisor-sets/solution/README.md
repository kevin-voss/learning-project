# Sample solution · Task 11_1 🏁

**Aim:** List **T_n** = all positive divisors of **n**.

**Recipe:** Find pairs **d × e = n**. Collect every **d** and **e**.

---

### Part a) · T_24

1. 1 × 24 → **1**, **24**
2. 2 × 12 → **2**, **12**
3. 3 × 8 → **3**, **8**
4. 4 × 6 → **4**, **6**
5. Stop here: 5² = 25 is greater than 24, so every pair has been found (5 does not divide 24, and 6 is already in the list).

$$\boxed{T_{24} = \{1, 2, 3, 4, 6, 8, 12, 24\}}$$

---

### Part b) · T_32

1. 1 × 32, 2 × 16, 4 × 8 — powers of 2 only (32 = 2⁵)

$$\boxed{T_{32} = \{1, 2, 4, 8, 16, 32\}}$$

---

### Part c) · T_100

1. 1×100, 2×50, 4×25, 5×20, 10×10

$$\boxed{T_{100} = \{1, 2, 4, 5, 10, 20, 25, 50, 100\}}$$

---

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Forgetting **1** or **n** | Both are always divisors |
| Including a number that does not divide evenly | Check **n mod d = 0** |
| Listing **0** |Divisors are **positive** on this sheet |