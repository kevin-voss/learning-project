# Task 10_2 · Fibonacci recursive and iterative

Part of [Exercise 10 · Recursion](../README.md). New ideas you need: **Fibonacci definition**, recursive vs **iterative** loop, why repeated recursive calls get slow. They are on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Empty on purpose: you write `Fibonacci.java` yourself |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English from the course sheet.)*

Write a Fibonacci sequence `f(n)`:

| Rule | Value |
|------|--------|
| `n ≤ 0` | `0` |
| `n = 1` | `1` |
| `n > 1` | `f(n−1) + f(n−2)` |

Sequence: `0, 1, 1, 2, 3, 5, 8, 13, …`

**a)** A **recursive** method that returns `fib(n)`.

**b)** An **iterative** method that returns `fib(n)`.

**c)** In `main`, print every value from `f(0)` through `f(10)` using **both** methods (so you can compare line by line).

**d)** Test runtime for a larger `n` (e.g. `45`). Explain the difference between recursive and iterative speed in a short **written** note (in your head, on paper, or in comments — the sample solution discusses `n = 45`).

## The task, simply said

1. Write `fibRecursive(n)` with the three rules above.
2. Write `fibIterative(n)` with the same rules, using a loop instead of calling yourself.
3. In `main`, for `n` from `0` to `10`, print one line for recursive and one for iterative (same `n` on both).
4. Time both methods for a large `n`. Iterative should finish fast; naive recursive work explodes — for `n = 45` it can take **many seconds**.
5. Be honest in your explanation: **why** does the loop win?

## Test examples

Your program is right when:

| Check | What you should see |
|-------|---------------------|
| `f(0)` | `recursive 0: 0` and `iterative 0: 0` |
| `f(1)` | `recursive 1: 1` and `iterative 1: 1` |
| `f(10)` | `recursive 10: 55` and `iterative 10: 55` |
| Large `n` with iterative | `iterative n=45: 1134903170` |
| Speed comparison | A line like `recursive slower: true` when you compare timings |

The exact millisecond numbers change per computer — that is fine. The **values** for `0`, `1`, `10`, and iterative `45` must match.

## Little helpers

<details>
<summary>My recursive fib(2) is wrong</summary>

`fib(2)` needs `fib(1) + fib(0)` → `1 + 0 = 2`. Check that `n == 1` returns `1` and `n <= 0` returns `0` **before** the recursive line.

</details>

<details>
<summary>Iterative: which two variables to keep?</summary>

Walk from `2` to `n`. Keep the last two Fibonacci values (like `a` and `b`). Each step: `next = a + b`, then shift: `a = b`, `b = next`. After the loop, `b` is `f(n)` for `n > 1`.

</details>

<details>
<summary>Recursive fib(45) never finishes in the tester</summary>

Naive recursion does the same work millions of times. For automated tests, print the **iterative** value for `45` and time recursive on a smaller `n` (e.g. `35`) to show it is slower — or time recursive `45` only when you run locally and have patience.

</details>

## Done when

- [ ] Both methods give the same answers for `0` … `10`.
- [ ] `iterative n=45` prints `1134903170`.
- [ ] You can explain why the recursive version slows down so much.
- [ ] `make test-task TASK=10_2` is green.

Next: [Task 10_3 · Digit cross-sum](../task-10-3-digit-cross-sum-recursive/README.md).

Back to [Exercise 10](../README.md).