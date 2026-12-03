# Sample solution · Task 09_3 🏁

**Aim:** Selection sort trace on `[ 5, 8, 2, 0, 7 ]`.

| Pass `i` | Min in suffix | Swap | Array after |
|----------|---------------|------|-------------|
| 0 | 0 at index 3 | 5 ↔ 0 | `[ 0, 8, 2, 5, 7 ]` |
| 1 | 2 at index 2 | 8 ↔ 2 | `[ 0, 2, 8, 5, 7 ]` |
| 2 | 5 at index 3 | 8 ↔ 5 | `[ 0, 2, 5, 8, 7 ]` |
| 3 | 7 at index 4 | 8 ↔ 7 | `[ 0, 2, 5, 7, 8 ]` |

*Mini-check:* after each pass, positions `0 … i` are the smallest values in sorted order.

$$\boxed{[ 0, 2, 5, 7, 8 ]}$$

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Only compare neighbors | Search **entire** suffix for the minimum |
| Skip swap when min is already at `i` | Still write the array (unchanged) |

Back to [Task 09_3](../README.md)