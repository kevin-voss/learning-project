# Task 10_3 · Huffman tree and codes

Part of [Exercise 10 · Fault-tolerant codes and compression](../README.md). New idea: **Huffman coding**. It is on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Sketch the tree and list codes |
| [`solution/`](solution/README.md) | Sample walkthrough. Peek only when done |

## The task (from the sheet)

*(Translated faithfully from the German sheet.)*

In a character string you have these **letter frequencies**:

| Letter | Frequency |
|--------|-----------|
| E | 53% |
| I | 22% |
| R | 13% |
| A | 7% |
| U | 5% |

**Draw** the tree using **Huffman coding** and **give the list of Huffman codes**.

Use the lecture rule: repeatedly merge the **two smallest** remaining weights; on each new edge label **left = 0**, **right = 1** (or the other way round — but stay consistent).

## The task, simply said

1. Write five leaves: `U 5`, `A 7`, `R 13`, `I 22`, `E 53`.
2. Merge the two **smallest** weights; repeat until one root remains.
3. Draw the tree. From each leaf to the root, collect `0`/`1` bits → that letter’s code.
4. List **every** letter and its bit string.

## Check example

One correct tree (left = `0`, right = `1`):

| Letter | Code |
|--------|------|
| E | `1` |
| I | `01` |
| R | `001` |
| U | `0000` |
| A | `0001` |

Your tree drawing may look different if you swap left and right everywhere, but the **code lengths** must match: `E` shortest, then `I`, then `R`, then `U`/`A` longest (4 bits).

## Little helpers

<details>
<summary>Same frequency on the last merge?</summary>

When two weights are equal, picking which pair to merge first can swap some codes — still valid if no code is a prefix of another.

</details>

## Done when

- [ ] Tree has one root and five leaves.
- [ ] Every letter has a bit string; more frequent letters have **shorter** codes.
- [ ] No code is a prefix of another.

Back to [Exercise 10](../README.md).