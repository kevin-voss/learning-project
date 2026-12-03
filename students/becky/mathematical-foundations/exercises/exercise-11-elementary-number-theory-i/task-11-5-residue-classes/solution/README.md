# Sample solution · Task 11_5 🏁

**Aim:** Describe each residue class **[r]** modulo **m**.

**Rule:** **[r] = { k ∈ ℤ : k mod m = r }**. Often ** [r] = { …, m·t + r, … }** with **t** ∈ ℤ.

---

### Part a) · Modulo 4

Four classes (**r** = 0, 1, 2, 3):

- **[0]** = { …, −8, −4, 0, 4, 8, 12, … } = { 4k : k ∈ ℤ }
- **[1]** = { …, −7, −3, 1, 5, 9, … } = { 4k + 1 : k ∈ ℤ }
- **[2]** = { …, −6, −2, 2, 6, 10, … } = { 4k + 2 : k ∈ ℤ }
- **[3]** = { …, −5, −1, 3, 7, 11, … } = { 4k + 3 : k ∈ ℤ }

Every integer lies in **exactly one** of these four sets.

---

### Part b) · Modulo 6

Six classes:

- **[0]** = { …, −12, −6, 0, 6, 12, … }
- **[1]** = { …, −11, −5, 1, 7, 13, … }
- **[2]** = { …, −10, −4, 2, 8, 14, … }
- **[3]** = { …, −9, −3, 3, 9, 15, … }
- **[4]** = { …, −8, −2, 4, 10, 16, … }
- **[5]** = { …, −7, −1, 5, 11, 17, … }

Pattern: **[r] = { 6k + r : k ∈ ℤ }** for **r = 0, …, 5**.

---

### Part c) · Modulo 1

1. For **m = 1**, only remainder **0** exists (every integer **a = q × 1 + 0**).
2. All integers fall in the **same** class:

$$\boxed{[0] = \mathbb{Z} = \{\ldots, -2, -1, 0, 1, 2, \ldots\}}$$

(There is no separate **[1]** when **m = 1** — only one residue class.)

---

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Listing only **0, 1, 2, 3** without “…” | Classes are **infinite** sets of integers |
| Four classes modulo 6 | Need **six** classes **[0]–[5]** |
| Two classes modulo 1 | Only **one** class |