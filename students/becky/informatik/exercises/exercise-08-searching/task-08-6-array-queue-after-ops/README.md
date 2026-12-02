# Task 08_6 · Array queue after ops

Part of [Exercise 08 · Searching](../README.md). New ideas you need: **circular array queue**, **`s`**, **`e`**. They are explained on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Type array cells, `s`, and `e` |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

An **array queue** has **length 4**. It is **empty**. **`s = 0`**, **`e = 0`**.

Run these operations **in order**:

1. `put(4)`
2. `put(8)`
3. `get()`
4. `put(12)`
5. `put(5)`
6. `put(20)`
7. `get()`

Give the **final internal state**: all **four array slots** (`·` for unused), plus **`s`** and **`e`**.

## Convention (circular array queue)

| Idea | Rule |
|------|------|
| Empty queue | `s = 0`, `e = 0` |
| `put(x)` | store `x` at `array[e]`, then `e = (e + 1) mod 4` |
| `get()` | read `array[s]`, then `s = (s + 1) mod 4` |
| Live elements | slots from `s` forward (with wrap) until `e` — same style as the **Paßlick** circular queue slides |
| Unused slot | `·` (a slot not currently between front and `e`) |

**Why circular?** After step 5, `e` would pass index `3` on a straight line — the next `put` **wraps** to index `0`.

## The task, simply said

1. Each `put` writes at **`e`**, then moves **`e`** forward with wrap.
2. Each `get()` reads at **`s`**, then moves **`s`** forward with wrap.
3. Draw the queue **front to back** after all seven steps, then fill all four cells and `s`, `e`.

## Check examples

| `array[0]` | `array[1]` | `array[2]` | `array[3]` | `s` | `e` |
|------------|------------|------------|------------|-----|-----|
| `20` | `·` | `12` | `5` | `2` | `1` |

**Queue front → back:** `12`, `5`, `20` (after the second `get()` removed `8`).

## Little helpers

<details>
<summary>When does `e` wrap to 0?</summary>

After `put(5)` at index `3`, `e` becomes `4`, and `(4 mod 4) = 0`. Slot `0` was freed by the first `get()`, so `put(20)` can use it.

</details>

<details>
<summary>Why is index 1 empty at the end?</summary>

The second `get()` removed **`8`** from index `1`. That cell is no longer part of the live queue (`s` is now `2`).

</details>

## Done when

- [ ] Your slots, `s`, and `e` match the check table.
- [ ] You can read the queue order from `s` with wrap to `e`.

Back to [Exercise 08](../README.md).