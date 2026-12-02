# Task 09_2 · Relation R four representations

Part of [Exercise 09 · Sets and Relations III](../README.md). New ideas you need: relation on A×A, four representations (list, graph, table, matrix). They are explained on the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Write all four forms there |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

Let **A** = {1, 2, 3, 4} and

$$R \subseteq A \times A,\quad R = \{(x,y) \mid x + 2y \text{ is odd}\}.$$

Give **R** in each of the following forms:

- **a)** enumerated (listed) set  
- **b)** relation graph  
- **c)** relation table  
- **d)** binary matrix  

## The task, simply said

1. Decide for each pair (*x*, *y*) with *x*, *y* ∈ {1,2,3,4} whether *x* + 2*y* is **odd** — if yes, the pair is in **R**.
2. **a)** Write every such pair in one set { … }.
3. **b)** Draw dots **1…4** and a directed arrow *x* → *y* for each pair in **R**.
4. **c)** Table: row label = first number *x*, column label = second number *y*; mark which pairs belong to **R** (tick or 1).
5. **d)** Same information as **c)**, but only **0** and **1** in a square matrix (rows and columns in order 1,2,3,4).

## Check examples

| Part | Quick sanity check |
|------|-------------------|
| **a)** | **8** pairs — only rows starting with **1** or **3** |
| **b)** | Nodes **2** and **4** have **no** outgoing arrows |
| **c), d)** | Rows **1** and **3** are all **1**; rows **2** and **4** are all **0** |

## Little helpers

<details>
<summary>When is x + 2y odd?</summary>

**2*y* is always even** (twice an integer). Even + **x** is odd exactly when **x** is odd. So you only need *x* ∈ {1, 3}; *y* can be any of 1, 2, 3, 4.

</details>

<details>
<summary>Which way do arrows go on the graph?</summary>

Pair (*x*, *y*) means arrow **from** *x* **to** *y* — start at the first number, head at the second.

</details>

## Done when

- [ ] Parts **a)**–**d)** all describe the **same** relation **R**.
- [ ] You can read your matrix back into the listed set without mixing up row/column order.

Next: [Task 09_3](../task-09-3-graph-from-relation-table/README.md)