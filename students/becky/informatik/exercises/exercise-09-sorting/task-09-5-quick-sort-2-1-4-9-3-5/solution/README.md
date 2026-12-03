# Sample solution · Task 09_5 🏁

Start: `[ 2, 1, 4, 9, 3, 5 ]`.

| Step | Segment (values) | **Pivot** | Swaps (values) | Array after |
|------|------------------|-----------|----------------|-------------|
| 1 | whole array | **5** | 3↔9; 5↔9 | `[ 2, 1, 4, 3, 5, 9 ]` |
| 2 | `[ 2, 1, 4, 3 ]` | **3** | 4↔3 | `[ 2, 1, 3, 4, 5, 9 ]` |
| 3 | `[ 2, 1 ]` | **1** | 2↔1 | `[ 1, 2, 3, 4, 5, 9 ]` |

Remaining single-element segments need no work. Tail `[ 9 ]` is already done.

$$\boxed{[ 1, 2, 3, 4, 5, 9 ]}$$

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Forget pivot line | Task 5 requires **pivot element** before each partition |
| Mix up swap order | Write what **values** moved, in the order you performed them |

Back to [Task 09_5](../README.md)