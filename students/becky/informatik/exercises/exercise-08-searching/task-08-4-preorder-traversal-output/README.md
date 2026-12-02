# Task 08_4 · Preorder traversal output

Part of [Exercise 08 · Searching](../README.md). New ideas you need: **preorder traversal**. It is explained on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Type the visit order |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

Give the **preorder traversal** of this tree (root → left subtree → right subtree):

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

Write the values in order, separated by arrows or commas.

## The task, simply said

1. Write the **root** `5`.
2. **Preorder the left subtree** rooted at `3` (root `3`, then its left `2`, …).
3. **Preorder the right subtree** rooted at `8`.
4. Join all values in one line.

## Check examples

| Preorder output |
|-----------------|
| `5 → 3 → 2 → 1 → 4 → 8 → 6 → 7 → 9` |

(Commas without arrows are fine: `5, 3, 2, 1, 4, 8, 6, 7, 9`.)

## Little helpers

<details>
<summary>When do I visit the root 5?</summary>

**First** — preorder always prints the root before either subtree.

</details>

<details>
<summary>Where does 4 appear?</summary>

After the whole **left** subtree of `3` is printed (`3`, `2`, `1`), preorder prints **`4`** (right child of `3`), **before** starting the right subtree of `5`.

</details>

## Done when

- [ ] Your list has **nine** values in preorder order.
- [ ] `7` comes right after `6`, and `9` is last.

Back to [Exercise 08](../README.md).