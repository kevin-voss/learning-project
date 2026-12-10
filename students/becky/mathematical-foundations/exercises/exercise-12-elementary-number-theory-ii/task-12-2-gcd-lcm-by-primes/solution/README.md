# Sample solution · Task 12_2 🏁

**Aim:** ggT and kgV from prime factorizations.

**Rules on the table:**
1. Factor both numbers.
2. **ggT** → each prime with the **min** exponent (none shared → 1).
3. **kgV** → each prime with the **max** exponent.

---

### Part a) · 28 and 12

| Number | Factorization |
|--------|----------------|
| 28 | \(2^2 · 7\) |
| 12 | \(2^2 · 3\) |

| Prime | in 28 | in 12 | min (ggT) | max (kgV) |
|-------|-------|-------|-----------|-----------|
| 2 | 2 | 2 | 2 | 2 |
| 3 | 0 | 1 | 0 | 1 |
| 7 | 1 | 0 | 0 | 1 |

ggT \(= 2^2 = 4\)  
kgV \(= 2^2 · 3 · 7 = 84\)

Check: \(28 · 12 / 4 = 84\) ✓

$$\boxed{\mathrm{ggT}=4,\ \mathrm{kgV}=84}$$

---

### Part b) · 3240 and 3600

**3240:** 3240 ÷ 2 = 1620 ÷ 2 = 810 ÷ 2 = 405 ÷ 3 = 135 ÷ 3 = 45 ÷ 3 = 15 ÷ 3 = 5  
→ \(2^3 · 3^4 · 5\)

**3600:** 3600 = 36 · 100 = \(2^2 · 3^2 · 2^2 · 5^2 = 2^4 · 3^2 · 5^2\)

| Prime | 3240 | 3600 | min | max |
|-------|------|------|-----|-----|
| 2 | 3 | 4 | 3 | 4 |
| 3 | 4 | 2 | 2 | 4 |
| 5 | 1 | 2 | 1 | 2 |

ggT \(= 2^3 · 3^2 · 5 = 8 · 9 · 5 = 360\)  
kgV \(= 2^4 · 3^4 · 5^2 = 16 · 81 · 25 = 32400\)

$$\boxed{\mathrm{ggT}=360,\ \mathrm{kgV}=32400}$$

---

### Part c) · 13 and 59

Both are primes, and different → no shared prime factor.

ggT \(= 1\)  
kgV \(= 13 · 59 = 767\)

$$\boxed{\mathrm{ggT}=1,\ \mathrm{kgV}=767}$$

---

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Mixing min/max | ggT = **smaller** exponents, kgV = **larger** |
| Forgetting a prime that appears in only one number | Still needed for **kgV** |
| Wrong factorization of 3240 | Count: three 2’s, four 3’s, one 5 |
