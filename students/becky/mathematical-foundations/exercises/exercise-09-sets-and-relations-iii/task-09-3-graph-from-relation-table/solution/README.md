# Sample solution · Task 09_3 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to check

Written answer — no compile step. You should have **10** directed edges (one per **1** in the table).

---

## How it works, step by step

**Aim in one sentence:** Turn each **1** in the matrix into an arrow **row → column**.

**Rules on the table:**

| Recipe | When to use it |
|--------|----------------|
| Row *i*, column *j* = 1 | Draw arrow **i → j** |
| Entry 0 | Draw **nothing** for that pair |

---

1. **What we see:** A 5 × 5 grid on {1,…,5}.
2. **Which rule:** Standard relation matrix — **first** index is the **tail** of the arrow.
3. **Why not the other way:** The sheet labels rows as **R** and the left header as elements 1…5; that is the first coordinate.

**Scan rows (list every edge):**

| Row | Ones in columns | Edges |
|-----|-----------------|-------|
| 1 | 1, 3 | 1→1, 1→3 |
| 2 | 3, 4 | 2→3, 2→4 |
| 3 | 1, 2 | 3→1, 3→2 |
| 4 | 2, 4, 5 | 4→2, 4→4, 4→5 |
| 5 | 4 | 5→4 |

4. **Mini-check:** 2 + 2 + 2 + 3 + 1 = **10** edges ✓

---

### Relation graph

```mermaid
flowchart LR
  n1((1))
  n2((2))
  n3((3))
  n4((4))
  n5((5))
  n1 --> n1
  n1 --> n3
  n2 --> n3
  n2 --> n4
  n3 --> n1
  n3 --> n2
  n4 --> n2
  n4 --> n4
  n4 --> n5
  n5 --> n4
```

$$\boxed{\text{Edges: } 1\!\to\!1,\; 1\!\to\!3,\; 2\!\to\!3,\; 2\!\to\!4,\; 3\!\to\!1,\; 3\!\to\!2,\; 4\!\to\!2,\; 4\!\to\!4,\; 4\!\to\!5,\; 5\!\to\!4}$$

---

## Common mistakes

| Mistake | Why it is wrong |
|---------|------------------|
| Arrow 3 → 4 | Row 3, col 4 is **0** |
| Undirected line for 4 → 4 | Self-loop is still a **directed** loop |
| Only eight edges | Two **1**s are missing (recount the table) |

Back to [Task 09_3](../README.md).