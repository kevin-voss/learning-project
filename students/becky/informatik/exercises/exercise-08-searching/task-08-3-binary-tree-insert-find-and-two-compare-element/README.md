# Task 08_3 · Binary tree insert, find, and two-compare element

Part of [Exercise 08 · Searching](../README.md). New ideas you need: **BST search**, **counting comparisons**. They are all explained in the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Type counts and one example number |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

This **binary search tree** is already built:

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

**a)** You **insert `17`**. **Which** tree values do you compare with, and **how many** comparisons?  
**b)** You **find `14`**. **How many** comparisons (and with which values)?  
**c)** Name **one new value** whose **insertion** needs **exactly two** comparisons in this tree. **Why** does it work?

### Counting rule

Count **one comparison for every node** you check the key against. The check that finds the **equal key** counts too, just like in [task 08_1](../task-08-1-sequential-vs-binary-search-for-9/README.md).  
An **empty child** has no value, so attaching the new node there costs **no** extra comparison.

## The task, simply said

1. **Insert `17`:** start at `15`; go right (`17 > 15`); go left at `21` (`17 < 21`); go right at `16` (`17 > 16`); hang as **right child of `16`**.
2. **Find `14`:** start at `15`; go left; go right at `11`; compare with `14`: equal, found.
3. **Two comparisons on insert:** pick a value that only compares at the **root** and **one** child, then fits an **empty** child slot without a third compare.

## Check examples

| Part | Expected idea |
|------|----------------|
| **a)** insert `17` | Compared with **`15`**, **`21`** and **`16`** → **3** comparisons; new node as **right child of `16`**. |
| **b)** find `14` | Compared with **`15`**, **`11`** and **`14`** → **3** comparisons. |
| **c)** two compares | Any integer **`> 21`** (e.g. `22`) → empty **right child of `21`**. |

## Little helpers

<details>
<summary>Why a third compare with 16 for insert 17?</summary>

After `17` vs `21` you go left and reach node `16`. Node `16` has two empty children. Only the compare `17 > 16` tells you that the right one is correct.

</details>

<details>
<summary>Why is 18 not an answer for part c)?</summary>

`18` takes the same path as `17`: `15`, `21`, `16`. That is **three** comparisons, not two.

</details>

## Done when

- [ ] Parts **a)** and **b)** name the compared values and say **3**.
- [ ] Part **c)** gives a valid example (e.g. `22`) and mentions the **empty right child of `21`**.

Back to [Exercise 08](../README.md).