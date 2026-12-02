# Task 08_5 · Array stack after ops

Part of [Exercise 08 · Searching](../README.md). New ideas you need: **array stack**, **`pos`**. They are explained on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Type array cells and `pos` |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

An **array stack** has **length 4**. It is **empty**. **`pos = 0`**.

Run these operations **in order**:

1. `push(4)`
2. `push(8)`
3. `pop()`
4. `push(12)`
5. `push(20)`

Give the **final internal state**: all **four array slots** (use `·` for unused cells) and **`pos`**.

## Convention (lecture-style array stack)

| Idea | Rule |
|------|------|
| Empty stack | `pos = 0` (next free index) |
| `push(x)` | store `x` at `array[pos]`, then `pos++` |
| `pop()` | `pos--`, return `array[pos]` (top is always at `pos - 1`) |
| Unused slot | Mark as `·` (or leave blank); old values in unused slots may still sit in memory but are **not** on the stack |

This is the **array** stack from the lecture (Exercise 07 used a **linked-list** stack — different picture).

## The task, simply said

1. Trace each `push` and `pop` on indices `0 … 3`.
2. After every `pop`, the top moves down — the next `push` **overwrites** the old top index.
3. Write **`array[0] | array[1] | array[2] | array[3]`** and **`pos`**.

## Check examples

| `array[0]` | `array[1]` | `array[2]` | `array[3]` | `pos` |
|------------|------------|------------|------------|-------|
| `4` | `12` | `20` | `·` | `3` |

**Values on the stack (bottom → top):** `4`, `12`, `20`.

## Little helpers

<details>
<summary>What does pop remove after push(4) and push(8)?</summary>

Top is at index `pos - 1` = **`1`**, value **`8`**. After pop, `pos = 1`; only **`4`** stays in the active part.

</details>

<details>
<summary>Where does push(12) go next?</summary>

With `pos = 1`, the next `push` writes at index **`1`**, **replacing** the old `8` slot.

</details>

## Done when

- [ ] Your four slots and `pos` match the check table.
- [ ] You can say which index is the top (`pos - 1`).

Back to [Exercise 08](../README.md).