# Sample solution · Task 10_2 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to check

**Function:** (c) and (d) only. **Not a function:** (a) and (b).

---

## How it works, step by step

### Aim

Decide which relations **R** ⊆ **A** × **B** with **A** = { 5, 8, 11, 14 }, **B** = { 1, 2, 3 } are functions **A** → **B**.

### Rules on the table

| What you see on the graph | Verdict |
|---------------------------|---------|
| Some *a* ∈ **A** with **no** outgoing arrow | **Not** a function (undefined value) |
| Some *a* with **two** arrows to different *b* | **Not** a function (two outputs) |
| Every *a* ∈ **A** has **exactly one** arrow | **Function** |

*Many arrows into the same *b* is allowed.*

---

### (a) **R** = { (5, 2), (8, 1), (14, 3) }

1. List first coordinates: 5, 8, 14 appear; **11 does not**.
2. On a graph, **11** has no arrow.
3. A function must define **every** input in **A**.

$$\boxed{\text{(a) Not a function — } 11 \in A \text{ has no image.}}$$

---

### (b) **R** = { (5, 1), (8, 3), (11, 1), (11, 2), (14, 3) }

1. **11** appears twice: (11, 1) and (11, 2).
2. Two different outputs for the same input breaks “exactly one arrow.”

$$\boxed{\text{(b) Not a function — } 11 \text{ has two different images.}}$$

---

### (c) **R** = { (5, 1), (8, 2), (11, 3), (14, 3) }

1. First coordinates: 5, 8, 11, 14 — each **once**.
2. All four elements of **A** are covered.
3. **14** and **11** both map to 3 — that is fine for a function.

Sketch:

```text
  A          B
  5  ------> 1
  8  ------> 2
 11  ------> 3
 14  ------>
```

$$\boxed{\text{(c) Function.}}$$

---

### (d) **R** = { (5, 1), (8, 1), (11, 3), (14, 3) }

1. Again: each of 5, 8, 11, 14 appears exactly once as first coordinate.
2. **5** and **8** both go to **1** — still allowed.

$$\boxed{\text{(d) Function.}}$$

---

## Common mistakes

| Mistake | What went wrong |
|---------|------------------|
| Reject (d) because two arrows hit 1 | Injective is **not** required here |
| Accept (a) because “only one arrow per pair listed” | **All** of **A** must have an arrow |
| Accept (b) because 11 “has an image” | Must have **one** image, not two |

Back to [Task 10_2](../README.md)