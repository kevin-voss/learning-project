# Solution · Task 10_3

Written answer — no compile step.

## Aim

Build a Huffman tree for `E 53%`, `I 22%`, `R 13%`, `A 7%`, `U 5%` and list each letter’s code (left child = `0`, right child = `1`).

## Rules on the table

| Step | Huffman rule |
|------|----------------|
| Start | One leaf per symbol with its weight |
| Repeat | Merge the **two smallest** weights into one parent (weight = sum) |
| Stop | One node left = root |
| Codes | From root to leaf: left edge `0`, right edge `1` |

## Step 1 — Sort leaves

`U 5`, `A 7`, `R 13`, `I 22`, `E 53`

## Step 2 — Merge until one root

1. Smallest two: **U(5) + A(7) = 12** → node `(12)`
2. Smallest two now: **(12) + R(13) = 25** → node `(25)`
3. **(25) + I(22) = 47** → node `(47)`
4. **(47) + E(53) = 100** → root

*Why this order?* Always pick the two **lowest** weights still on the table.

## Step 3 — Draw the tree

```text
                 (100)
                /     \
            (47)       E
           /    \
        (25)    I
       /   \
    (12)    R
   /  \
  U    A
```

Place **U** left, **A** right under `(12)`; **R** right under `(25)`; **I** right under `(47)`; **E** right under root — this matches our merges.

## Step 4 — Read codes (left = 0)

| Letter | Path from root | Code |
|--------|----------------|------|
| E | right | `1` |
| I | left, right | `01` |
| R | left, left, right | `001` |
| U | left, left, left, left | `0000` |
| A | left, left, left, right | `0001` |

*Mini-check:* No code is a prefix of another. `E` (53%) gets 1 bit; rare `U`/`A` get 4 bits.

## Final answer — code list

| Letter | Huffman code |
|--------|----------------|
| E | `1` |
| I | `01` |
| R | `001` |
| U | `0000` |
| A | `0001` |

If you swapped **left** and **right** on **every** edge, every code would flip (`0`↔`1`) — still valid with the same lengths.

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| Merge E with I first | Must merge **smallest** weights first → start with U and A. |
| Same depth for all leaves | Huffman gives **different** code lengths by frequency. |
| `10` and `1` for two letters | Shorter code must belong to the **more** frequent symbol. |

Back to [Task 10_3](../README.md).