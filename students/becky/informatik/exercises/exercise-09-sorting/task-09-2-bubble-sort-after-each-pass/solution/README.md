# Sample solution · Task 09_2 🏁

**Aim:** Trace bubble sort variant 2 on `[ 5, 8, 2, 0, 7 ]`, one array per pass.

**Recipe:** Outer `i = 0 … 3`; inner `j` from `4` down to `i + 1`; swap when `A[j − 1] > A[j]`. The smallest value moves to the front.

| After pass `i` | Swaps in this pass | Array |
|----------------|--------------------|-------|
| 0 | 2 and 0, 8 and 0, 5 and 0 | `[ 0, 5, 8, 2, 7 ]` |
| 1 | 8 and 2, 5 and 2 | `[ 0, 2, 5, 8, 7 ]` |
| 2 | 8 and 7 | `[ 0, 2, 5, 7, 8 ]` |
| 3 | none | `[ 0, 2, 5, 7, 8 ]` |

$$\boxed{[ 0, 2, 5, 7, 8 ]}$$

## Compare with variant 1

Front to back (task 09_1), the arrays after each pass are different:

| After pass `i` | Variant 1 |
|----------------|-----------|
| 0 | `[ 5, 2, 0, 7, 8 ]` |
| 1 | `[ 2, 0, 5, 7, 8 ]` |
| 2 | `[ 0, 2, 5, 7, 8 ]` |
| 3 | `[ 0, 2, 5, 7, 8 ]` |

## Common mistakes

| Mistake | Fix |
|---------|-----|
| List only the swaps | Here the array after each pass counts |
| Walk from front to back | That is variant 1. Variant 2 starts at the end |
| Use wrong pass count | Four passes for `n = 5` (`i = 0…3`) |

Back to [Task 09_2](../README.md)
