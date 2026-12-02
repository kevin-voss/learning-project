# Exercise 08 · Searching

| | |
|---|---|
| Student | Becky |
| Subject | Informatik |
| Language | Written |
| Created | 2026-11-27 |

## The story in one sentence

When a list or tree holds many numbers in order, you can **find** one quickly if you know **which comparisons** to make — and you can still **push** and **take** values from a small array stack or queue while you think about it.

## Tasks

Do them in order: each one is a bit harder than the one before. Every task has its own folder with the task, a desk for your answers (`my-solution/`) and the sample solution (`solution/`).

<!-- index:start -->
| Task | Topic | Status |
|------|-------|--------|
| 08_1 | [Sequential vs binary search for 9](task-08-1-sequential-vs-binary-search-for-9/README.md) | todo |
| 08_2 | [Binary search tree insert sketch](task-08-2-binary-search-tree-insert-sketch/README.md) | todo |
| 08_3 | [Binary tree insert find and two-compare element](task-08-3-binary-tree-insert-find-and-two-compare-element/README.md) | todo |
| 08_4 | [Preorder traversal output](task-08-4-preorder-traversal-output/README.md) | todo |
| 08_5 | [Array stack after ops](task-08-5-array-stack-after-ops/README.md) | todo |
| 08_6 | [Array queue after ops](task-08-6-array-queue-after-ops/README.md) | todo |
<!-- index:end -->

Status words: `todo` → `in progress` → `done`. Change them here when you finish a task (or let `/done` do it).

## How to work

1. Read this page to the end: it explains every new idea once, for all tasks.
2. Open the first task and read its `README.md`.
3. Write your answers in its `my-solution/` folder. That is your desk.
4. Check yourself against the check table in the task (or press **Check** on the website).
5. Only when you are done (or really stuck for a long time): look at `solution/`.

In Cursor you can ask for help at any time, without getting the answer: `/next` (where am I?), `/stuck` (stuck or a new word), `/check` (is it right?), `/done` (finished).

These tasks are **written answers** (comparisons, sketches, array snapshots, and a short list). There are no automated `make test-task` runs — the desk checker or `/check` is the test.

---

## What you will learn

### Sequential search — walk until you hit it

> [!PICTURE]
> A **row of numbered lockers**, smallest to largest. To find locker **9**, you open locker **1**, then **3**, then **4** … until you see **9**.

You compare the value you want with **each** item from the start (or until found).

In task **08_1** you list every comparison when the list is already sorted but you still walk one by one.

### Binary search — jump to the middle

> [!PICTURE]
> A **phone book** sorted by name. You open the **middle**. Is your name before or after? You throw away half the book and repeat.

Each step compares with **one** middle element and cuts the remaining range in half.

In task **08_1** you do the same for the number **9** in a short sorted list.

### Binary search tree (BST) — smaller left, larger right

> [!PICTURE]
> A **family tree of numbers**: at each node, everything **left** is smaller, everything **right** is larger. Insert = walk from the root and hang the new number on an empty child.

In tasks **08_2** and **08_3** you sketch inserts and count **which nodes** you compare with.

### Preorder traversal — root, then left, then right

> [!PICTURE]
> **Reading a tree out loud**: say the **root** first, then read the **left** subtree completely, then the **right** subtree.

In task **08_4** you write that visit order for a fixed tree.

### Array stack — `pos` points at the next free slot

> [!PICTURE]
> A **row of four slots** and a finger **`pos`**: the next plate goes in `array[pos]`, then `pos` moves one step. **Pop** steps `pos` back and takes the value under it.

This matches the **array stack** from the lecture (not the linked-list stack in Exercise 07). Empty stack: **`pos = 0`**.

In task **08_5** you trace `push` and `pop` on a length-4 array.

### Circular array queue — `s` at front, `e` past the rear

> [!PICTURE]
> A **round waiting line** in four chairs. **`s`** points at who is served next. **`e`** points at the **next free chair** for a newcomer (one past the last person, **wrapping** modulo the length).

Empty queue: **`s = 0`**, **`e = 0`**. **`put`** stores at `e`, then advances `e` (with wrap). **`get`** reads at `s`, then advances `s` (with wrap).

In task **08_6** you trace several `put` and `get` steps, including when the tail wraps to index `0`.

---

## Words to know

| Word | Means |
|------|-------|
| Sequential search | Compare from the start (or left end) one item at a time. |
| Binary search | Compare with the middle of the **current range**, then search only the half that can still hold the target. |
| BST | Binary search tree: left subtree smaller, right subtree larger; equal keys usually go to one fixed side. |
| Compare | On this sheet: check the search key against a node value to decide left, right, or found. |
| Preorder | Visit order: **root → left subtree → right subtree** (each subtree in preorder too). |
| `pos` | Stack: index of the **next free** array slot. |
| `s` | Queue: index of the **front** (next `get`). |
| `e` | Queue: index of the **next free** slot for `put` (circular, modulo length). |

## Source

Prof. Dr. Jens Paßlick, Abteilung Wirtschaftsinformatik — *Einführung in die Informatik* (WiSe 2026/27), **8. Übung: Suchen**. Translated into English here; numbers and trees match the sheet.

Back to [all exercises](../README.md).