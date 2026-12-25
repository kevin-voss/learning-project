# Solution · Task 08_3

Written answer — no compile step. Match the steps below.

## Aim

On the given BST, count comparisons for inserting `17`, finding `14`, and give one insert that needs exactly two comparisons.

## Rules on the table

| Rule | Meaning |
|------|---------|
| BST search | Smaller → left; larger → right. |
| Comparison count | One comparison for **every node** you check the key against, also the one that finds the key. An empty child costs nothing. |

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
3. Compare **`17`** with **`16`**. `17 > 16` → go **right**. This child is empty, so attach **`17`** there.

*Why three comparisons?* Node `16` has two empty children. Only the compare with `16` tells you which one is right.

### Final answer (a)

**Compared with:** `15`, `21`, `16`. **How many:** **3**. **Where:** right child of **`16`**.

## b) Find `14`

1. Compare **`14`** with **`15`**. `14 < 15` → go **left**.
2. Compare **`14`** with **`11`**. `14 > 11` → go **right**.
3. Compare **`14`** with **`14`**. Equal → **found**.

### Final answer (b)

**Compared with:** `15`, `11`, `14`. **How many:** **3**.

## c) A new value with exactly two insert comparisons

**Scan for an empty child two steps below the root:**

- Left of `15` → `11` → both children of `11` are **full** (`2`, `14`).
- Right of `15` → `21` → left child `16` is **full**; **right child of `21` is empty**.

So any integer **`> 21`** works (examples: **`22`**, **`25`**, **`100`**).

**Example `22`:**

1. `22` vs `15` → right (1st compare).
2. `22` vs `21` → right into **empty** child (2nd compare).
3. Hang **`22`** as **right child of `21`**.

*Why not `18`–`20`?* Those lie between `16` and `21`; the walk must also compare with **`16`** — **three** comparisons, just like `17`.

*Why not `2`–`10` on the left?* After `15` and `11`, both child slots of `11` are taken — you would compare with `2` or `14` next (third compare).

### Final answer (c)

Example: **`22`**. **Why:** only compares at **`15`** and **`21`**, then uses the **empty right child of `21`**.

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| Two compares for `17` with `15` and `21` | Leaves out `16`. Without that compare you do not know if `17` hangs left or right of `16`. |
| `18` as a two-compare insert | Needs compare with **`16`** as well. |
| Two compares for `14` with `15` and `11` | Leaves out the last one: only `14 = 14` tells you that the key is found. |

Back to [Task 08_3](../README.md).