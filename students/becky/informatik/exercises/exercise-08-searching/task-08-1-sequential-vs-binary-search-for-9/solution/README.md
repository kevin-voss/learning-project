# Solution · Task 08_1

Written answer — no compile step. Match the steps below.

## Aim

List every comparison when searching for `9` in `1, 3, 4, 5, 7, 8, 9, 10, 12`, once sequentially and once with binary search.

## Rules on the table

| Recipe | When to use it |
|--------|----------------|
| Sequential search | Walk from the start; compare each element until the target is found (or the list ends). |
| Binary search | List is sorted; each step compares with the **middle of the current index range**, then keeps one half. |

**Pick here:** both are required — part (a) sequential, part (b) binary.

## a) Sequential search — step by step

1. Compare **`1`** with `9` → not equal, continue.
2. Compare **`3`** with `9` → continue.
3. Compare **`4`** with `9` → continue.
4. Compare **`5`** with `9` → continue.
5. Compare **`7`** with `9` → continue.
6. Compare **`8`** with `9` → continue.
7. Compare **`9`** with `9` → **found**.

*Why stop at seven?* Sequential search does not skip; it must reach the matching `9`.

### Final answer (a)

`1` and `9`; `3` and `9`; `4` and `9`; `5` and `9`; `7` and `9`; `8` and `9`; `9` and `9`

## b) Binary search — step by step

Indices for the nine values:

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|-------|---|---|---|---|---|---|---|---|---|
| Value | 1 | 3 | 4 | 5 | 7 | 8 | 9 | 10 | 12 |

1. **Range** indices `0 … 8`. Middle index `(0+8)/2 = 4` → value **`7`**.  
   Compare **`7`** with `9`. Since `9 > 7`, the answer can only be in indices **`5 … 8`**.

2. **Range** indices `5 … 8`. Middle index `(5+8)/2 = 6` (integer division) → value **`9`**.  
   Compare **`9`** with `9` → **found**.

*Why only two comparisons?* Each binary step throws away half the index range.

### Final answer (b)

`7` and `9`; `9` and `9`

## Common mistakes

| Mistake | Why it is wrong |
|---------|-----------------|
| Binary compares `5` or `8` first | Middle of `0…8` is index `4` → value `7`, not `5` or `8`. |
| Binary includes `3` and `4` | Those values live in the **left** half, thrown away after `7 < 9`. |
| Sequential stops at `8` | You must also compare `9` and `9` to report “found”. |

Back to [Task 08_1](../README.md).