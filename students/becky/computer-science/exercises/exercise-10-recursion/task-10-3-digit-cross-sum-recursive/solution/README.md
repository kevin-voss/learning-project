# Sample solution · Task 10_3 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to run it

```bash
javac DigitCrossSum.java
java DigitCrossSum
```

Type `42133` and press Enter.

## How it works, step by step

1. **Base case** — `n == 0` means no digits left → return `0`.
2. **Recursive step** — last digit `n % 10` plus `crossSum(n / 10)` (the rest of the number).
3. **`main`** — read one `int`, print `crossSum(n)` on one line.

**Example chain for `42133`:**

- `crossSum(42133)` = `3 + crossSum(4213)`
- `crossSum(4213)` = `3 + crossSum(421)`
- `crossSum(421)` = `1 + crossSum(42)`
- `crossSum(42)` = `2 + crossSum(4)`
- `crossSum(4)` = `4 + crossSum(0)` → `4 + 0`
- Sum climbing back: `4 + 2 + 1 + 3 + 3 = 13`

**Test run**

```text
$ java DigitCrossSum
42133
13
```

(`make test-task` types the input for you.)

## Common mistakes

| Mistake | What you see | Fix |
|---------|--------------|-----|
| Base case `n < 10 return n` only | Works for many inputs but mismatches the `% 10` hint | Use `n == 0` or combine both ideas clearly |
| Forgot integer division | `42133 / 10` as `4213.3` | `/` on `int` drops the fraction |
| Prints extra text | Tests fail | Output only the number |

Back to [Task 10_3](../README.md).