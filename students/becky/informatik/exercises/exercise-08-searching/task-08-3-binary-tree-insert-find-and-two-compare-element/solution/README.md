# Solution · Task 08_3

Written answer — no compile step. Match the steps below.

## Aim

On the given BST, count comparisons for inserting `17`, finding `14`, and give one insert that needs exactly two comparisons.

## Rules on the table

| Rule | Meaning |
|------|---------|
| BST search | Smaller → left; larger → right. |
| Comparison count (this sheet) | Count compares **while walking**; stop when you find the key or reach the **parent** of an empty child. |

## Tree (fixed)

```mermaid
graph TD
  N15((15))
  N11((11))
  N21((21))
  N2((2))
  N14((14))
  N16((16))
  N15 --> N11
  N15 --> N21
  N11 --> N2
  N11 --> N14
  N21 --> N16
```

## a) Insert `17`

1. Compare **`17`** with **`15`**. `17 > 15` → go **right**.
2. Compare **`17`** with **`21`**. `17 < 21` → go **left** (subtree rooted at `16`).
3. The empty spot for a value between `16` and `21` is the **right child of `16`**. Attach **`17`** there.

*Why two comparisons?* The sheet counts **`15`** and **`21`** only — you do not add a third line for comparing at `16`.

### Final answer (a)

**Compared with:** `15`, `21`. **How many:** **2**. **Where:** right child of **`16`**.

## b) Find `14`

1. Compare **`14`** with **`15`**. `14 < 15` → go **left**.
2. Compare **`14`** with **`11`**. `14 > 11` → go **right**.
3. Next node is **`14`** — **found** (no third counted compare on this sheet).

### Final answer (b)

**Compared with:** `15`, `11`. **How many:** **2**.

## c) A new value with exactly two insert comparisons

**Scan for an empty child two steps below the root:**

- Left of `15` → `11` → both children of `11` are **full** (`2`, `14`).
- Right of `15` → `21` → left child `16` is **full**; **right child of `21` is empty**.

So any integer **`> 21`** works (examples: **`22`**, **`25`**, **`100`**).

**Example `22`:**

1. `22` vs `15` → right (1st compare).
2. `22` vs `21` → right into **empty** child (2nd compare).
3. Hang **`22`** as **right child of `21`**.

*Why not `18`–`20`?* Those lie between `16` and `21`; the walk must also compare with **`16`** — **three** comparisons on this counting rule.

*Why not `2`–`10` on the left?* After `15` and `11`, both child slots of `11` are taken — you would compare with `2` or `14` next (third compare).

### Final answer (c)

Example: **`22`**. **Why:** only compares at **`15`** and **`21`**, then uses the **empty right child of `21`**.

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| Three compares for `17` with `15`, `21`, `16` | Matches strict node-by-node thinking but **not** this sheet’s stop rule. |
| `18` as a two-compare insert | Needs compare with **`16`** as well. |
| `14` as two compares with `15` and `14` | Finding stops after **`15`** and **`11`** on the walk down. |

Back to [Task 08_3](../README.md).