# Task 08_2 · Binary search tree insert sketch

Part of [Exercise 08 · Searching](../README.md). New ideas you need: **BST**, **insert**, left/smaller and right/larger. They are all explained in the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Sketch the tree |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

Start with an **empty** binary search tree. Insert these values **one after another**, in this order:

`5`, `11`, `3`, `4`, `2`, `13`

**Sketch** the final tree.

## The task, simply said

1. First value **`5`** becomes the **root**.
2. For each next value: start at the root; go **left** if smaller, **right** if larger; repeat until an **empty child** appears; hang the new node there.
3. Draw the result (boxes and arrows, or a Mermaid diagram in your desk).

## Check examples

The final tree must match this shape (Mermaid below). Check **parent → left child → right child** at every node.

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

| Node | Left child | Right child |
|------|------------|-------------|
| `5` | `3` | `11` |
| `3` | `2` | `4` |
| `11` | (none) | `13` |
| `2` | (none) | (none) |
| `4` | (none) | (none) |
| `13` | (none) | (none) |

## Little helpers

<details>
<summary>Where does 4 go after 5, 11, and 3 are in?</summary>

`4` is less than `5` → go left to `3`. `4` is greater than `3` → **right child of `3`**.

</details>

<details>
<summary>Where does 13 go?</summary>

`13` is greater than `5` → right to `11`. `13` is greater than `11` → **right child of `11`**.

</details>

## Done when

- [ ] Your sketch has root `5`, left subtree `3` with children `2` and `4`, right subtree `11` with right child `13`.
- [ ] No node breaks the BST rule (left smaller, right larger).

Back to [Exercise 08](../README.md).