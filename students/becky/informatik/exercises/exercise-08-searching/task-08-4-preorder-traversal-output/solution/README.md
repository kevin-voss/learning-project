# Solution · Task 08_4

Written answer — no compile step. Match the steps below.

## Aim

Write the **preorder** visit sequence for the tree with root `5`.

## Rules on the table

| Traversal | Order |
|-----------|--------|
| Preorder | **Root → left subtree (preorder) → right subtree (preorder)** |
| Inorder | (not asked) left → root → right |
| Postorder | (not asked) left → right → root |

**Pick:** preorder only.

## Tree

```mermaid
graph TD
  N5((5))
  N3((3))
  N8((8))
  N2((2))
  N4((4))
  N6((6))
  N9((9))
  N1((1))
  N7((7))
  N5 --> N3
  N5 --> N8
  N3 --> N2
  N3 --> N4
  N8 --> N6
  N8 --> N9
  N2 --> N1
  N6 --> N7
```

## Step by step (one value each step)

1. Visit root → **`5`**
2. Left subtree at `3` — visit `3` → **`3`**
3. Left of `3` at `2` — visit `2` → **`2`**
4. Left of `2` at `1` → **`1`**
5. Right of `2` empty; right of `3` at `4` → **`4`**
6. Right subtree at `8` — visit `8` → **`8`**
7. Left at `6` → **`6`**
8. Right of `6` at `7` → **`7`**
9. Right of `8` at `9` → **`9`**

*Mini-check:* left subtree of `5` finished after `4`; right subtree after `9`.

## Final answer

`5 → 3 → 2 → 1 → 4 → 8 → 6 → 7 → 9`

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| `5, 3, 2, 4, 1, …` | In preorder, finish **left chain under `2`** (`1`) before **`4`**. |
| `… 8, 9, 6, 7` | After `8`, preorder walks **`6`** before **`9`**. |
| Inorder sequence | Would list `1, 2, 3, 4, 5, …` — not what the task asks. |

Back to [Task 08_4](../README.md).