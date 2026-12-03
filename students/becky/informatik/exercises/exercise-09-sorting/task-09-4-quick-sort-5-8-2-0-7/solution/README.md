# Sample solution · Task 09_4 🏁

**Aim:** Quick sort with Lomuto partition, pivot = **last** element of the current segment.

Start: `[ 5, 8, 2, 0, 7 ]`.

---

### Partition 1 — segment indices 0…4, pivot **7**

1. Scan with pivot 7; swap smaller values left.
2. Swaps (values): **8 ↔ 2**, then **8 ↔ 0**, then place pivot: **8 ↔ 7**.
3. Array: `[ 5, 2, 0, 7, 8 ]` — pivot 7 at index 3.

### Partition 2 — left part `[ 5, 2, 0 ]`, pivot **0**

1. Swap **5 ↔ 0**.
2. Array: `[ 0, 2, 5, 7, 8 ]`.

### Partition 3 — segment `[ 2, 5 ]` at indices 1…2, pivot **5**

1. Already ordered — **no** swaps.
2. Array: `[ 0, 2, 5, 7, 8 ]`.

Right part `[ 8 ]` is length 1 — done.

$$\boxed{[ 0, 2, 5, 7, 8 ]}$$

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Pivot = first element | On this sheet pivot = **last** in segment |
| New array per step | Always show **all five** positions |
| List index numbers only | Sheet asks for **element values** swapped |

Back to [Task 09_4](../README.md)