# Sample solution · Task 11_3 🏁

**Aim:** **ggT(a, b)** using the **Euclidean algorithm**.

**Rule:** Replace (**a**, **b**) by (**b**, **a mod b**) until remainder 0. The last non-zero remainder is the ggT.

---

### Part a) · ggT(48, 20)

| Step | Division |
|------|----------|
| 1 | 48 = 2 × 20 + **8** |
| 2 | 20 = 2 × 8 + **4** |
| 3 | 8 = 2 × 4 + **0** |

Last non-zero remainder: **4**.

$$\boxed{\mathrm{ggT}(48, 20) = 4}$$

---

### Part b) · ggT(168, 133)

| Step | Division |
|------|----------|
| 1 | 168 = 1 × 133 + **35** |
| 2 | 133 = 3 × 35 + **28** |
| 3 | 35 = 1 × 28 + **7** |
| 4 | 28 = 4 × 7 + **0** |

$$\boxed{\mathrm{ggT}(168, 133) = 7}$$

---

### Part c) · ggT(4711, 1024)

| Step | Division |
|------|----------|
| 1 | 4711 = 4 × 1024 + **615** |
| 2 | 1024 = 1 × 615 + **409** |
| 3 | 615 = 1 × 409 + **206** |
| 4 | 409 = 1 × 206 + **203** |
| 5 | 206 = 1 × 203 + **3** |
| 6 | 203 = 67 × 3 + **2** |
| 7 | 3 = 1 × 2 + **1** |
| 8 | 2 = 2 × 1 + **0** |

$$\boxed{\mathrm{ggT}(4711, 1024) = 1}$$

(Coprime — no common factor except 1.)

---

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Stopping at first remainder 0 but taking the wrong number | ggT is the **previous** remainder (last **b** before 0) |
| Off-by-one in quotient | Multiply back: **q × m + r** must equal the original dividend |