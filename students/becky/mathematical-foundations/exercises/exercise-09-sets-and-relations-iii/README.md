# Exercise 09 · Sets and Relations III

| | |
|---|---|
| Student | Becky |
| Subject | Mathematical Foundations · *Mathematische Grundlagen der Informatik* (Hochschule Hannover) |
| Language | Written |
| Created | 2026-11-27 |

## The story in one sentence

You **pair up** elements from two sets, **describe the same relation** in four different pictures, **draw arrows** from a grid of zeros and ones, and **tick which rules** each relation obeys (symmetric, transitive, and friends).

## Tasks

Do them in order: each one is a bit harder than the one before. Every task has its own folder with the task, a desk for your written work (`my-solution/`) and the sample solution (`solution/`).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 09_1 | [Cartesian product A times B](task-09-1-cartesian-product-a-times-b/README.md) | todo |
| 09_2 | [Relation R four representations](task-09-2-relation-r-four-representations/README.md) | todo |
| 09_3 | [Graph from relation table](task-09-3-graph-from-relation-table/README.md) | todo |
| 09_4 | [Relation properties checklist](task-09-4-relation-properties-checklist/README.md) | todo |
<!-- index:end -->

Status words: `todo` → `in progress` → `done`. Change them here when you finish a task (or let `/done` do it).

## How to work

1. Read this page to the end: it explains every new idea once, for all tasks.
2. Open the first task and read its `README.md`.
3. Write your answers in its `my-solution/` folder. That is your desk.
4. Use the check rows in each task to spot-check your work.
5. Only when you are done (or really stuck for a long time): look at `solution/`.

In Cursor you can ask for help at any time, without getting the answer: `/next` (where am I?), `/stuck` (stuck or a new word), `/check` (is it right?), `/done` (finished).

These tasks are **written work**, not programs. There are no automated `make test-task` checks — your tutor (or `/check`) is the check.

---

## What you will learn

### 1. Cartesian product A × B — every ordered pair

> [!PICTURE]
> A menu has **3** starters and **4** mains. A **combo** is one starter **with** one main: (starter, main). **A × B** is the set of **all** such pairs when *a* comes from **A** and *b* from **B**.

Tiny example: A = {1, 2}, B = {x, y} → A × B = {(1,x), (1,y), (2,x), (2,y)} — **4** pairs because 2 × 2.

**In task 09_1** you list **A × B** in curly-brace form when A and B are small number sets.

### 2. Four ways to show the same relation

> [!PICTURE]
> “Who sends a letter to whom” can be a **list** of pairs, **arrows** on a drawing, a **table** with tick marks, or a **grid of 0 and 1**.

| Form | What you draw |
|------|----------------|
| Listed set | R = {(1,2), (2,3), …} |
| Relation graph | Dots and directed arrows |
| Relation table | Rows = first coordinate, columns = second |
| Binary matrix | Same as table: 1 = edge, 0 = no edge |

**In task 09_2** you build all four from the rule “*x* + 2*y* is odd” on {1,2,3,4}.

### 3. Table → graph

> [!PICTURE]
> Row **3**, column **7** has a **1** → draw an arrow **from** 3 **to** 7.

**In task 09_3** you read a 5 × 5 matrix and draw the relation graph.

### 4. Property checklist

> [!PICTURE]
> A relation is like a rule between people. Is everyone linked to **themselves** (reflexive)? If A → B, must B → A (symmetric)? If A → B and B → C, must A → C (transitive)?

**In task 09_4** you mark each lettered relation **yes** or **no** for six properties.

---

## Words to know

| English | Short meaning |
|---------|----------------|
| Cartesian product A × B | All ordered pairs (*a*, *b*) with *a* ∈ **A**, *b* ∈ **B** |
| Relation R ⊆ A × A | A set of ordered pairs on the same set (or on A × B) |
| Listed (enumerated) form | Write every pair inside one big { … } |
| Relation graph | Nodes = elements; arrow *x* → *y* iff (*x*, *y*) ∈ R |
| Binary matrix | Square grid; 1 in row *i*, column *j* iff pair is in R |
| Reflexive | Every (*x*, *x*) is in R |
| Irreflexive | No (*x*, *x*) is in R |
| Symmetric | (*x*, *y*) ∈ R ⇒ (*y*, *x*) ∈ R |
| Asymmetric | (*x*, *y*) ∈ R ⇒ (*y*, *x*) ∉ R |
| Antisymmetric | (*x*, *y*) and (*y*, *x*) in R ⇒ *x* = *y* |
| Transitive | (*x*, *y*) and (*y*, *z*) in R ⇒ (*x*, *z*) in R |

German on the sheet: *kartesisches Produkt*, *Relationsgraph*, *Relationstabelle*, *binäre Matrix*, *reflexiv / irreflexiv / symmetrisch / asymmetrisch / antisymmetrisch / transitiv*.

---

## Source

*Mathematische Grundlagen der Informatik*, Exercise 09 — *Mengen und Relationen III* (Sets and relations III), Hochschule Hannover, Prof. Dr.-Ing. Dennis Chong. Tasks translated faithfully in each folder; all numbers match the sheet.

Back to [all exercises](../README.md).