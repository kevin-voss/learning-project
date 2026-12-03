# Sample solution · Task 11_2 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to run it

```bash
javac SearchMethods.java
java SearchMethods
```

## How it works, step by step

1. **Fill** `data[i] = i` for `i` from `0` to `999999`. That array is already sorted.
2. **Linear** looks at index `0`, then `1`, then `2`, … Each look is one visit. Finding `0` costs **1**. Finding `999999` costs **1 000 000**.
3. **Binary** opens the middle, then throws half away. On one million slots that is about **20** visits, whether you want the start, the end, or a missing number.
4. **Interpolation** guesses the index from the value. On **this** array the guess is exact, so every present number costs **1** visit. `-1` is below `data[0]`, so the range check fails and visits stay **0**.
5. The multiply in the guess uses **`long`**. Same numbers as `int` overflow.
6. Each method prints `visits: …` **before** it returns. `main` prints the label and the index.

The first binary middle is index `499999`, not `500000`. Searching for `500000` therefore still takes about 20 cuts, not one.

**Test run**

```text
array size: 1000000
linear start
visits: 1
index: 0
linear middle
visits: 500001
index: 500000
linear end
visits: 1000000
index: 999999
linear missing
visits: 1000000
index: -1
binary start
visits: 19
index: 0
binary middle
visits: 19
index: 500000
binary end
visits: 20
index: 999999
binary missing
visits: 19
index: -1
interpolation start
visits: 1
index: 0
interpolation middle
visits: 1
index: 500000
interpolation end
visits: 1
index: 999999
interpolation missing
visits: 0
index: -1
binary fewer visits than linear at end: true
interpolation fewer visits than linear at end: true
```

## Common mistakes

| Mistake | What you see | Fix |
|---------|--------------|-----|
| Binary on unsorted data | Wrong index | Only use binary / interpolation when the row is sorted |
| `int` multiply in the guess | Wrong `pos`, crash, or infinite loop | Use `long` for `(key - data[low]) * (high - low)` |
| Count visits after `return` | No print, or a count of `0` | Print **inside** the method, then return |
| Missing key `500000` | Always "found" | Every value `0 … 999999` exists; use `-1` or `1000000` |
| Mid as `(low + high) / 2` on huge indexes | Rare overflow | `low + (high - low) / 2` is the safe form |

Back to [Task 11_2](../README.md).
