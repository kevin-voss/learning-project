# Sample solution · Task 09_2 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to check

Written answer — no compile step. Parts **a)**–**d)** must match the same eight pairs.

---

## How it works, step by step

**Aim in one sentence:** Find all (*x*, *y*) in {1,2,3,4}² with *x* + 2*y* odd, then show **R** four ways.

**Rules on the table:**

| Tool | When to use it |
|------|----------------|
| Parity: 2*y* is always **even** | You see *x* + 2*y* |
| “Odd + even = odd” | So *x* + 2*y* odd ⇔ *x* is **odd** |
| Matrix / table convention | Row = *x*, column = *y*; **1** = in **R** |

---

### Step 1 — Which pairs are in R?

1. **What we see:** *x* + 2*y* — pick **parity**, not full arithmetic on every cell first.
2. **Apply:** 2*y* is even for every integer *y*.
3. **Why this rule:** Adding an even number cannot change whether the sum is odd; only *x* matters.
4. **So:** *x* ∈ {1, 3} and *y* ∈ {1, 2, 3, 4} for every pair.

**Mini-check:** Try (2,1): 2 + 2 = 4 even → out. Try (3,4): 3 + 8 = 11 odd → in.

---

### a) Listed set

$$\boxed{R = \{(1,1),\,(1,2),\,(1,3),\,(1,4),\,(3,1),\,(3,2),\,(3,3),\,(3,4)\}}$$

---

### b) Relation graph

Five nodes **1…4**. An arrow *x* → *y* for each pair above. Nodes **2** and **4** have **no** outgoing arrows (even first coordinates).

```mermaid
flowchart LR
  n1((1))
  n2((2))
  n3((3))
  n4((4))
  n1 --> n1
  n1 --> n2
  n1 --> n3
  n1 --> n4
  n3 --> n1
  n3 --> n2
  n3 --> n3
  n3 --> n4
```

*(On paper you may draw the same arrows without Mermaid — every arrow from **1** and **3** to all four nodes.)*

---

### c) Relation table

Row = first number *x*, column = second *y*. **1** or ✓ where (*x*, *y*) ∈ **R**.

| R | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| **1** | 1 | 1 | 1 | 1 |
| **2** | 0 | 0 | 0 | 0 |
| **3** | 1 | 1 | 1 | 1 |
| **4** | 0 | 0 | 0 | 0 |

---

### d) Binary matrix

Same numbers as **c)**; rows and columns in order 1, 2, 3, 4.

$$\boxed{\begin{pmatrix}
1 & 1 & 1 & 1 \\
0 & 0 & 0 & 0 \\
1 & 1 & 1 & 1 \\
0 & 0 & 0 & 0
\end{pmatrix}}$$

---

## Common mistakes

| Mistake | Why it is wrong |
|---------|------------------|
| Pairs with *x* = 2 or 4 | 2*y* is even, so the sum cannot be odd unless *x* is odd |
| Swapped matrix rows/columns | Row must be the **first** coordinate of the pair |
| Missing loops like (1,1) | *x* = *y* is allowed; only the odd-*x* rule filters pairs |

Back to [Task 09_2](../README.md).