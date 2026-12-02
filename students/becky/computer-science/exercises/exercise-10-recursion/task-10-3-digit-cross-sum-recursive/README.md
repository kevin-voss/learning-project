# Task 10_3 · Digit cross sum recursive

Part of [Exercise 10 · Recursion](../README.md). New ideas you need: **digit cross-sum**, last digit with `% 10`, rest with `/ 10`. They are on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Empty on purpose: you write `DigitCrossSum.java` yourself |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English from the course sheet.)*

Write a **recursive** method that computes the **digit cross-sum** of a non-negative integer.

Example: `42133` → `4 + 2 + 1 + 3 + 3 = 13`.

Hint from the sheet: take the **last digit** with `% 10` and the **rest** with `/ 10` (integer division).

## The task, simply said

1. Write a method `crossSum(int n)` that returns the sum of all digits.
2. **Base case:** when `n == 0`, return `0` (no digits left).
3. **Recursive step:** last digit is `n % 10`; smaller problem is `n / 10`; return `last digit + crossSum(rest)`.
4. In `main`, read one integer from the keyboard and print the cross-sum on its own line.
5. Try the sheet example `42133` and a few small numbers.

## Test examples

Your program is right when:

| You type | The program says |
|----------|------------------|
| `42133` | `13` |
| `0` | `0` |
| `9` | `9` |
| `100` | `1` |
| `999` | `27` |

Only the number on the output line — no extra words.

## Little helpers

<details>
<summary>Why base case n == 0 and not n < 10?</summary>

When `n` is `9`, you want `9 % 10 + crossSum(0)` → `9 + 0 = 9`. If the base case were `n < 10 return n`, that works too — but the sheet hint points at `% 10` and `/ 10`, so `n == 0` is a clean stop.

</details>

<details>
<summary>crossSum(100) should be 1</summary>

`100` → `0 + crossSum(10)` → `0 + (0 + crossSum(1))` → `0 + 0 + (1 + crossSum(0))` → `1`.

</details>

## Done when

- [ ] `42133` prints `13`.
- [ ] Borders `0`, single digit `9`, and `100` work.
- [ ] You can explain the call chain for `42133` out loud.
- [ ] `make test-task TASK=10_3` is green.

Back to [Exercise 10](../README.md).