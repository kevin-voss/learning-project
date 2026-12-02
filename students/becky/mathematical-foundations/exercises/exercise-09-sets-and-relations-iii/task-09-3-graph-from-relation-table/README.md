# Task 09_3 · Graph from relation table

Part of [Exercise 09 · Sets and Relations III](../README.md). New ideas you need: binary matrix row/column convention, relation graph. They are explained on the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Draw the graph there |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

A relation **R** on {1, 2, 3, 4, 5} is given by this **relation table** (entry **1** = there is an edge; **0** = no edge):

| R | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **1** | 1 | 0 | 1 | 0 | 0 |
| **2** | 0 | 0 | 1 | 1 | 0 |
| **3** | 1 | 1 | 0 | 0 | 0 |
| **4** | 0 | 1 | 0 | 1 | 1 |
| **5** | 0 | 0 | 0 | 1 | 0 |

**Draw the relation graph.**

## The task, simply said

1. Draw **five** nodes labelled 1, 2, 3, 4, 5.
2. Read **row by row**: row **i**, column **j** = **1** means draw an arrow **i** → **j**.
3. Skip every cell that is **0**.
4. Count arrows when you are done: this table has **10** ones.

## Check examples

| Check | Must appear on your graph |
|-------|---------------------------|
| From **1** | Arrows to **1** and **3** only |
| From **4** | Arrows to **2**, **4**, and **5** |
| Into **4** | Arrows from **2** and **5** (and none from **3**) |

## Little helpers

<details>
<summary>Row or column — which is the start of the arrow?</summary>

**Row** = first coordinate (tail). **Column** = second coordinate (head). Row **2**, column **4** is **1** → arrow **2 → 4**.

</details>

## Done when

- [ ] Every **1** in the table has a matching arrow; no arrow for a **0**.
- [ ] All five nodes are visible and labelled.

Next: [Task 09_4](../task-09-4-relation-properties-checklist/README.md)