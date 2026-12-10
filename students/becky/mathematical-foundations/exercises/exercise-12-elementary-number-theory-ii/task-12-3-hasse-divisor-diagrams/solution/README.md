# Sample solution · Task 12_3 🏁

**Aim:** Hasse diagrams (Teilerbilder) of all positive divisors.

**Recipe:**
1. Factor **n**.
2. List every \(p_1^{a_1} \cdots\) with \(0 ≤ a_i ≤ e_i\).
3. Put **1** bottom, **n** top; edges = × one prime.

---

### Part a) · 12 = \(2^2 · 3\)

**Divisors:** 1, 2, 4, 3, 6, 12.

```text
           12
         /    \
        4      6
        |    / |
        2   3  |
         \ /   |
          1────┘   (edges: 1–2, 1–3, 2–4, 2–6, 3–6, 4–12, 6–12)
```

Layer view (bottom → top):

| Layer | Divisors |
|-------|----------|
| 0 | 1 |
| 1 | 2, 3 |
| 2 | 4, 6 |
| 3 | 12 |

$$\boxed{12 = 2^{2}\cdot 3;\ \text{divisors }\{1,2,3,4,6,12\}}$$

---

### Part b) · 315 = \(3^2 · 5 · 7\)

**How many divisors?** \((2+1)(1+1)(1+1) = 3 · 2 · 2 = 12\).

**All divisors:**

| | 3⁰ | 3¹ | 3² |
|---|----|----|-----|
| ×1 | 1 | 3 | 9 |
| ×5 | 5 | 15 | 45 |
| ×7 | 7 | 21 | 63 |
| ×5·7 | 35 | 105 | 315 |

```text
                    315
                 /   |   \
              105   63    45
             / | \ / | \ / |
           35 21 15 9  7  5 3 …
                    …
                     1
```

Hand sketch tip: three axes — ×3 (up to twice), ×5, ×7 — like the lecture picture for \(165 = 3·5·11\).

$$\boxed{315 = 3^{2}\cdot 5\cdot 7;\ 12\text{ divisors}}$$

---

### Part c) · 16 = \(2^4\)

Only one prime → a **single chain**:

```text
16
 |
 8
 |
 4
 |
 2
 |
 1
```

**Divisors:** 1, 2, 4, 8, 16.

$$\boxed{16 = 2^{4};\ \text{chain }1-2-4-8-16}$$

---

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Missing a divisor | Count with formula \((e_1+1)(e_2+1)\ldots\) |
| Edge that multiplies by a composite (e.g. ×4) | Only × one **prime** per edge |
| Putting 1 at the top | Convention here: **1** bottom, **n** top (as in the lecture) |
