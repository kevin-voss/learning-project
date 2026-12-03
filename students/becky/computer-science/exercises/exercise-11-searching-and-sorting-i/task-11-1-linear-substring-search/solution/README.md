# Sample solution · Task 11_1 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to run it

```bash
javac LinearSubstringSearch.java
java LinearSubstringSearch
```

## How it works, step by step

1. **`findContaining`** walks the array from `0`. First hit wins. Missing → `-1`.
2. **Case on** uses `word.contains(part)` as the letters are.
3. **Case off** compares `word.toLowerCase()` with `part.toLowerCase()`, so `CATALOG` contains `cat`.
4. **`printFind`** prints the matching word and index, or `none`.
5. **`main`** uses the test array and the empty-array check.

`CATALOG` sits **before** `catalog`. With case off, `"cat"` therefore hits index `2`, not `3`.

**Test run**

```text
sensitive cat: catalog @ 3
ignore-case cat: CATALOG @ 2
sensitive CAT: CATALOG @ 2
sensitive Pie: ApplePie @ 0
sensitive xyz: none
ignore-case DOG: Dog @ 4
sensitive house: doGhouse @ 5
empty array: none
```

## Common mistakes

| Mistake | What you see | Fix |
|---------|--------------|-----|
| `equals` instead of `contains` | `Pie` never hits `ApplePie` | Ask "is it **inside**?", not "is it the whole word?" |
| Ignore-case changes the array | Printed words look wrong later | Lower-case **copies** only |
| Keep looping after a hit | Wrong later index | `return` on the first match |
| Skip the empty array | Crash or a leftover word | Length `0` → `-1` / `none` |

Back to [Task 11_1](../README.md).
