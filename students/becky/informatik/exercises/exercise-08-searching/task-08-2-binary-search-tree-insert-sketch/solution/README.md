# Solution · Task 08_2

Written answer — no compile step. Match the steps below.

## Aim

Build the BST that results from inserting `5`, `11`, `3`, `4`, `2`, `13` into an empty tree, one value at a time.

## Rules on the table

| Rule | Meaning |
|------|---------|
| BST insert | Walk from the root; go left if new value is smaller, right if larger; stop at `null` and attach there. |
| Order matters | The **same values in a different order** would give a different shape. |

## Step by step (one insert each step)

1. **`5`** — tree empty → root **`5`**.
2. **`11`** — `11 > 5` → **right child of `5`**.
3. **`3`** — `3 < 5` → **left child of `5`**.
4. **`4`** — `4 < 5` → left to `3`; `4 > 3` → **right child of `3`**.
5. **`2`** — `2 < 5` → left to `3`; `2 < 3` → **left child of `3`**.
6. **`13`** — `13 > 5` → right to `11`; `13 > 11` → **right child of `11`**.

### Tree after each step (mini-check)

```text
After 5:     5
After 11:    5──11
After 3:   3──5──11
After 4:   3──5──11  (4 under right of 3)
After 2:   2,3,4 under 5's left
After 13:  13 under right of 11
```

## Final tree (Mermaid)

```mermaid
graph TD
  N5((5))
  N3((3))
  N11((11))
  N2((2))
  N4((4))
  N13((13))
  N5 --> N3
  N5 --> N11
  N3 --> N2
  N3 --> N4
  N11 --> N13
```

Same shape in ASCII:

```text
        5
      /   \
     3     11
    / \      \
   2   4      13
```

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| `4` as child of `5` | `4` must be compared with `3` after going left from `5`. |
| `2` under `5` directly | `2 < 3`, so it hangs under **`3`**, not under `5`. |
| `13` under `5` | After reaching `11`, `13` is still larger → **right of `11`**. |

Back to [Task 08_2](../README.md).