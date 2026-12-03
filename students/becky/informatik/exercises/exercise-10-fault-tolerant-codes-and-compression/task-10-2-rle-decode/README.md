# Task 10_2 · RLE decode

Part of [Exercise 10 · Fault-tolerant codes and compression](../README.md). New idea: **run-length encoding (RLE)**. It is on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Type the decoded string |
| [`solution/`](solution/README.md) | Sample walkthrough. Peek only when done |

## The task (from the sheet)

*(Translated faithfully from the German sheet.)*

A character string was encoded with **run-length encoding (RLE)** as follows:

`1H3A4L5O`

What was the **original** character string?

## The task, simply said

1. Read **digit(s) + one letter** as one piece: how many times that letter repeats.
2. `1H` → one `H`. `3A` → three `A`s. And so on.
3. Glue the pieces together in order — no spaces in the answer.

## Check example

| Encoded | Decoded |
|---------|---------|
| `1H3A4L5O` | `HAAALLLLOOOOO` |

## Little helpers

<details>
<summary>Where does one run end?</summary>

After each letter, the next run starts with a **new** digit. `1H3A` is `H` then `AAA`, not `H3`.

</details>

## Done when

- [ ] Your string has **1 + 3 + 4 + 5 = 13** letters.
- [ ] Letter counts match each run.

Next: [Task 10_3 · Huffman tree and codes](../task-10-3-huffman-tree-and-codes/README.md).