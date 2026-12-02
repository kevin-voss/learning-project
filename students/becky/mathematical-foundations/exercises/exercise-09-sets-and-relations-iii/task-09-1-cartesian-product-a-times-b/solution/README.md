# Sample solution · Task 09_1 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to check

Written answer — no compile step. Match the steps below; count **12** pairs.

---

## How it works, step by step

**Aim in one sentence:** List every ordered pair (*a*, *b*) with *a* ∈ **A** and *b* ∈ **B**.

**Rules on the table:**

| Recipe | When to use it |
|--------|----------------|
| Definition of **A × B** | You need **all** pairs with first from **A**, second from **B** |
| Count check | |**A × B**| = |**A**| · |**B**| = 3 · 4 = **12** |

---

1. **What we see:** **A** has three choices for the **first** slot; **B** has four for the **second**.
2. **Which rule:** Cartesian product — not intersection or union (those mix one element, not pairs from two sets).
3. **Why:** The sheet asks for **pairs**, so **A × B** is the right tool.
4. **Build row by row** (helps not skip a pair):

| *a* | Pairs (*a*, *b*) for all *b* ∈ {1,2,3,4} |
|-----|------------------------------------------|
| 1 | (1,1), (1,2), (1,3), (1,4) |
| 2 | (2,1), (2,2), (2,3), (2,4) |
| 3 | (3,1), (3,2), (3,3), (3,4) |

5. **Mini-check:** 3 rows × 4 pairs = **12** ✓

$$\boxed{A \times B = \{(1,1),\,(1,2),\,(1,3),\,(1,4),\,(2,1),\,(2,2),\,(2,3),\,(2,4),\,(3,1),\,(3,2),\,(3,3),\,(3,4)\}}$$

---

## Common mistakes

| Mistake | Why it is wrong |
|---------|------------------|
| Only nine pairs | Forgot one value of **B** per **A** |
| Using {1,2} instead of (1,2) | Ordered pairs need **round** brackets |
| Listing **B × A** | First coordinate must come from **A** |

Back to [Task 09_1](../README.md).