# Exercise 92 · Conway's Game of Life

| | |
|---|---|
| Student | Becky |
| Subject | Computer Science · Programming 1 |
| Language | Java |
| Created | 2026-11-19 |

## The story in one sentence

You build tiny worlds on a checkerboard: some squares are **alive**, the rest are **empty**, and simple counting rules decide who lives and who dies in the next **generation** — like ants on floor tiles that appear and vanish by their neighbours.

## The task (from the sheet)

These are the rules for this exercise sheet, written in English:

> **Conway's Game of Life**
>
> On a rectangular grid, each cell is either **alive** (`#`) or **dead** (`.`).  
> Look at the eight cells around a cell (up, down, left, right, and the four diagonals). Do **not** count the cell itself.
>
> **Life rules** (one generation = one application for every cell):
>
> 1. A **live** cell with **2 or 3** live neighbours stays alive.
> 2. A **live** cell with any other neighbour count dies (becomes empty).
> 3. A **dead** cell with **exactly 3** live neighbours becomes alive.
> 4. A **dead** cell with any other neighbour count stays dead.
>
> Cells outside the grid do not exist — they are not neighbours.

You build the game in four steps: read a grid, count neighbours for one cell, compute the **next** grid once, then run many generations.

## Exercise status

The individual tasks were removed while the lecture example is being developed. The current [lecture work](Vorlesungs_Loesung/README.md) contains the Java draft and its test data. The four steps below describe the planned progression.

---

## What you already know

| From | You know | In this exercise |
|------|----------|------------------|
| Exercise 06 | 2D arrays, row then column | The grid is `char[][]` — `#` and `.` |
| Exercise 05 | Nested `for` loops | Walk every cell; visit all eight neighbours |
| Exercise 08 | Methods | `countLiveNeighbors`, `nextGeneration`, `printGrid` |
| Exercise 04 | `Scanner` | First line: `rows cols`, then one text line per row |

More on arrays and methods: [arrays](../../../../../tracks/java/topics/arrays/index.html) · [methods](../../../../../tracks/java/topics/methods/index.html).

---

## What you will learn

### 1 · A living grid (not just numbers)

> [!PICTURE]
> Imagine bathroom floor tiles. Some tiles have a toy on them (alive). Empty tiles have nothing (dead). The whole floor is a **grid**.

A grid is a 2D array of `char`:

```java
char[][] grid = new char[3][3];
grid[1][1] = '#';   // alive in the middle
grid[0][0] = '.';   // dead in the corner
```

In planned task **92_1** you read how many rows and columns there are, then read each row as text, and print the grid with a space after every cell.

### 2 · Eight neighbours (not nine)

> [!PICTURE]
> Stand on one tile. Look at the eight tiles around you — not the one under your feet.

For cell `(row, col)` loop `dr` from `-1` to `1` and `dc` from `-1` to `1`. Skip `dr == 0 && dc == 0`. Only count a neighbour when `row + dr` and `col + dc` are still inside the grid, and that cell is `#`.

In planned task **92_2** you print one line: `live neighbors: ` and the number.

### 3 · One generation (everyone at once)

> [!PICTURE]
> Everyone looks at their neighbours at the same time, then **everyone moves** to their new state together. Nobody changes early and confuses the count.

Build a **new** grid. For each cell, count neighbours on the **old** grid, apply the four life rules, write into the new grid. Then print the new grid.

In planned task **92_3** you do exactly one generation.

### 4 · Many generations (time lapse)

> [!PICTURE]
> A flip-book: each page is one generation. Turn the pages and patterns dance — blinking lines, little spaceships gliding across the grid.

Read an integer `generations`. Apply `nextGeneration` that many times (on a copy each time, not on the board while you are still reading it).

In planned task **92_4** you print only the **final** grid.

---

## Words to know

| Word | Means |
|------|-------|
| Cell | One square on the grid; one `char` in the array |
| Alive / live | A cell with `#` on it |
| Dead | A cell with `.` on it |
| Generation | One full update: every cell follows the rules once |
| Neighbour | One of the (up to) eight cells around a cell, not the cell itself |
| Conway's Game of Life | A famous zero-player game invented by John Horton Conway (1970) |

## Source

Teacher-created exercise sheet for Becky: **Conway's Game of Life**, based on the standard Life rules above.

Back to [all exercises](../README.md).