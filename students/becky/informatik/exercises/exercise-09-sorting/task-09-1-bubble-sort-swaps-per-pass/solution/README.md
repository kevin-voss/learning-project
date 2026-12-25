# Sample solution · Task 09_1 🏁

**Aim:** Trace bubble sort variant 1 on `[ 5, 8, 2, 0, 7 ]`.

**Recipe:** Outer `i = 0 … 3`; inner `j = 0 … n − 2 − i`; swap when `A[j] > A[j + 1]`.

---

### Pass `i = 0` (inner `j = 0, 1, 2, 3`)

| Step | Swap (values) | Array after swap |
|------|---------------|------------------|
| 1 | 8 and 2 | `[ 5, 2, 8, 0, 7 ]` |
| 2 | 8 and 0 | `[ 5, 2, 0, 8, 7 ]` |
| 3 | 8 and 7 | `[ 5, 2, 0, 7, 8 ]` |

*Why three swaps for four compares?* At `j = 0`, 5 and 8 are already in order. Then the largest value 8 walks to index 4.

### Pass `i = 1` (`j = 0, 1, 2`)

| Step | Swap | Array after |
|------|------|-------------|
| 1 | 5 and 2 | `[ 2, 5, 0, 7, 8 ]` |
| 2 | 5 and 0 | `[ 2, 0, 5, 7, 8 ]` |

### Pass `i = 2` (`j = 0, 1`)

| Step | Swap | Array after |
|------|------|-------------|
| 1 | 2 and 0 | `[ 0, 2, 5, 7, 8 ]` |

### Pass `i = 3` (`j = 0`)

No swaps — already sorted.

$$\boxed{\text{Final: } [ 0, 2, 5, 7, 8 ]}$$

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Swap when `A[j] < A[j+1]` | Only swap if **left is greater** |
| Stop after `i = 2` | Run outer loop until `i = n − 2` |
| Forget array after each swap | Variant 1 needs a line **per** swap |

Back to [Task 09_1](../README.md)