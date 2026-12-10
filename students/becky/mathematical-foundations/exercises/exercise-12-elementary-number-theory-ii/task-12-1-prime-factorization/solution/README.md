# Sample solution · Task 12_1 🏁

**Aim:** Write each number as a product of prime powers.

**Recipe:** Split off the smallest prime divisor again and again; then group equals with exponents.

---

### Part a) · 45

| Step | What you see | Action |
|------|--------------|--------|
| 1 | 45 even? no | try 3: 45 ÷ 3 = **15** |
| 2 | 15 ÷ 3 = **5** | 5 is prime → stop |

$$
45 = 3 \cdot 3 \cdot 5 = 3^2 \cdot 5
$$

$$\boxed{45 = 3^{2} \cdot 5}$$

---

### Part b) · 6936

| Step | Division |
|------|----------|
| 1 | 6936 ÷ 2 = **3468** |
| 2 | 3468 ÷ 2 = **1734** |
| 3 | 1734 ÷ 2 = **867** |
| 4 | 867 ÷ 3 = **289** |
| 5 | 289 ÷ 17 = **17** |
| 6 | 17 is prime |

Three 2’s, one 3, two 17’s.

$$\boxed{6936 = 2^{3} \cdot 3 \cdot 17^{2}}$$

---

### Part c) · 10000

\(10000 = 10^4 = (2 \cdot 5)^4 = 2^4 \cdot 5^4\).

$$\boxed{10000 = 2^{4} \cdot 5^{4}}$$

---

### Part d) · 71

Check primes ≤ √71 ≈ 8.4: 2, 3, 5, 7 — none divide 71.

$$\boxed{71 = 71}$$

---

### Part e) · 256

\(256 = 2^8\) (keep dividing by 2 eight times: 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1).

$$\boxed{256 = 2^{8}}$$

---

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Leaving a composite factor (e.g. 9 or 25) | Keep splitting until every factor is prime |
| Wrong exponent | Count how many times you divided by that prime |
| Writing 71 as \(1 \cdot 71\) only | Prefer the single prime \(71\) |
