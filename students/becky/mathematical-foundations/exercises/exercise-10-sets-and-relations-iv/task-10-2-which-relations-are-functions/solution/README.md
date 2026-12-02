# Sample solution · Task 10_2 🏁

> Stop! Did you try it yourself first? Good. Then read on.

## How to check

Written answer — no compile step. Match the steps below.

---

## How it works, step by step

**Aim in one sentence:** For each finite relation **R** ⊆ **A** × **B**, decide whether **R** is a **function from A to B**.

**Rules on the table:**

| Check | Function means |
|-------|----------------|
| **Total on A** | Every *a* ∈ {5, 8, 11, 14} appears as the **first** entry of **some** pair |
| **Single-valued** | Each such *a* appears in **exactly one** pair *(a, b)* |
| **Graph view** | From each left node (**A**), count out-arrows — must be **exactly 1** |

We **do not** require different *a*’s to hit different *b*’s here (that would be **injective**).

**Sets:** **A** = {5, 8, 11, 14}, **B** = {1, 2, 3}.

---

### Definition (say this once)

**R** is a function **A** → **B** when every domain element *a* ∈ **A** has **exactly one** image *b* ∈ **B** with *(a, b)* ∈ **R**.

---

### Part a) R = {(5, 2), (8, 1), (14, 3)}

**Graph**

```mermaid
flowchart LR
  subgraph A
    a5[5]
    a8[8]
    a11[11]
    a14[14]
  end
  subgraph B
    b1[1]
    b2[2]
    b3[3]
  end
  a5 --> b2
  a8 --> b1
  a14 --> b3
```

1. **List left elements that appear:** 5, 8, 14.
2. **Missing from A:** **11** has **no** pair.
3. **Pick totality rule** (not single-valued first) because one element is **absent**.

**Not a function** — **11** ∈ **A** has no image.

---

### Part b) R = {(5, 1), (8, 3), (11, 1), (11, 2), (14, 3)}

**Graph**

```mermaid
flowchart LR
  subgraph A
    a5[5]
    a8[8]
    a11[11]
    a14[14]
  end
  subgraph B
    b1[1]
    b2[2]
    b3[3]
  end
  a5 --> b1
  a8 --> b3
  a11 --> b1
  a11 --> b2
  a14 --> b3
```

1. **Every** *a* ∈ **A** appears at least once — totality **OK**.
2. **Count pairs starting with 11:** *(11, 1)* and *(11, 2)* — **two** images for the same input.
3. **Pick single-valued rule** because all of **A** is listed but one input is **duplicated**.

**Not a function** — **11** does not have exactly one image.

---

### Part c) R = {(5, 1), (8, 2), (11, 3), (14, 3)}

**Graph**

```mermaid
flowchart LR
  subgraph A
    a5[5]
    a8[8]
    a11[11]
    a14[14]
  end
  subgraph B
    b1[1]
    b2[2]
    b3[3]
  end
  a5 --> b1
  a8 --> b2
  a11 --> b3
  a14 --> b3
```

1. **Rows for 5, 8, 11, 14:** each appears **once** on the left.
2. **14** and **11** both target **3** — allowed (many-to-one is fine for “function”).
3. **Mini-check table:**

| *a* | Image *b* |
|-----|-----------|
| 5 | 1 |
| 8 | 2 |
| 11 | 3 |
| 14 | 3 |

**Function: yes.**

---

### Part d) R = {(5, 1), (8, 1), (11, 3), (14, 3)}

**Graph**

```mermaid
flowchart LR
  subgraph A
    a5[5]
    a8[8]
    a11[11]
    a14[14]
  end
  subgraph B
    b1[1]
    b2[2]
    b3[3]
  end
  a5 --> b1
  a8 --> b1
  a11 --> b3
  a14 --> b3
```

1. Same totality check: all four elements of **A** appear.
2. Each appears **once** — single-valued.
3. **2** ∈ **B** is unused — still a function (unused targets are allowed).

**Function: yes.**

---

## Summary

| Part | Function? | Main reason |
|------|-----------|-------------|
| **a)** | **No** | **11** missing |
| **b)** | **No** | **11** has two images |
| **c)** | **Yes** | Each of 5, 8, 11, 14 once |
| **d)** | **Yes** | Same as **c)**; **1** shared by 5 and 8 is OK |

---

## Common mistakes

| Mistake | Why it is wrong |
|---------|------------------|
| “**d)** is not a function because 5 and 8 both go to 1” | A function may **reuse** the same image |
| “**a)** is a function because no one has two arrows” | **Every** *a* must have **one** arrow, not “at most one” |
| Confusing with bijection | Here we only check **exactly one image per** *a* |

Back to [Task 10_2](../README.md).