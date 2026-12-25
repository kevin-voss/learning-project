# Sample solution · Task 10_2 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to run it

```bash
javac Fibonacci.java
java Fibonacci
```

## How it works, step by step

1. **`fibRecursive`** — two base cases (`n ≤ 0` → `0`, `n == 1` → `1`), else sum of two smaller calls.
2. **`fibIterative`** — same bases; loop from `2` to `n` with two running values `a` and `b`.
3. **`main` part c** — prints `recursive n: …` for `0` … `10`, then the same for `iterative`.
4. **`main` part d** — times iterative `fib(45)` (instant) and recursive `fib(35)` (slow but finishes inside the test timeout). Prints `recursive slower: true`.

### Why recursive `fib(45)` is painful

Naive recursion recalculates the same `fib(k)` many times. Call count grows like the Fibonacci numbers themselves — for `n = 45` that is **billions** of calls. On this machine, `fibRecursive(45)` took about **11 seconds** in a standalone test.

The loop visits each `i` from `2` to `n` **once** — for `n = 45` that is 44 steps.

**Test run (tail of output; milliseconds vary by machine)**

```text
recursive 10: 55
iterative 0: 0
…
iterative 10: 55
iterative n=45: 1134903170
iterative ms: 0
recursive n=35: 9227465
recursive ms: 100
recursive slower: true
recursive n=45 note: naive recursion at n=45 takes many seconds on this machine
```

## Common mistakes

| Mistake | What you see | Fix |
|---------|--------------|-----|
| Recursive returns `0` for every `n` | The base case `n == 1` is missing | Return `1` for `n == 1` before the recursive sum |
| Iterative returns `0` for all `n > 1` | Loop never updates | Shift `a`, `b`, and `next` each iteration |
| Recursive `main` calls `fib(45)` in tests | Test runner times out (10 s) | Time a smaller recursive `n` for the demo, discuss `45` in words |
| `int` overflow for large `n` | Negative garbage for big `n` | Use `long` for Fibonacci values |

Back to [Task 10_2](../README.md).