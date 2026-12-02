# Task 10_1 · Trace reverse string

Part of [Exercise 10 · Recursion](../README.md). New ideas you need: **base case**, **recursive case**, peeling the first letter of a `String`. They are explained on the exercise page.

| Folder | What it is |
|--------|-----------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Write the trace and the final answer on paper (or in the desk box) |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English from the course sheet.)*

Given the recursive method `q` below.

Trace the call `q("Klausur")` **on paper** without running the program.

```java
public static String q(String s) {
    if (s.length() == 0) { return ""; }
    char f = s.charAt(0);
    String r = s.substring(1);
    return q(r) + f;
}
```

Write down what each call returns, step by step, until you reach the base case. Then give the **final** string that `q("Klausur")` returns.

## The task, simply said

1. Start with `s = "Klausur"`. The first letter `f` is `'K'`. The rest `r` is `"lausur"`.
2. Before you can add `K`, you must know the answer for `q("lausur")` — so the method calls itself.
3. Keep going: each time take the first letter of what is left, call `q` on the shorter string.
4. When `s` is empty (`length == 0`), return `""` — that is the **base case**.
5. On the way back up, each call returns `answer from shorter string + first letter`.
6. Write the **final** string that the first call returns.

## Test examples

Your trace is right when:

| Check | Expected |
|-------|----------|
| Final result of `q("Klausur")` | `rusualK` |
| Length of that string | 7 (same as `"Klausur"`) |
| First character of the result | `r` (last letter of the original) |

No spaces before or after the answer. The letters are exactly `r`, `u`, `s`, `u`, `a`, `l`, `K`.

## Little helpers

<details>
<summary>What does q(r) + f do — why not f + q(r)?</summary>

`q(r)` finishes **first** (on the shorter string). Only then does Java add `f` **at the end**. So letters from the end of the original word appear first in the result — the string is **reversed**.

</details>

<details>
<summary>I get lost in the middle of the calls</summary>

Draw a ladder: each rung is one call. Write `s`, `f`, and `r` on that rung. At the bottom rung `s` is `""` and the answer is `""`. Climb up: each rung adds its `f` to the **right** of the answer from below.

</details>

## Done when

- [ ] You traced at least down to `q("")` and back up without running Java.
- [ ] Your final answer is `rusualK`.
- [ ] You can say in your own words why the word ends up backwards.

Next: [Task 10_2 · Fibonacci](../task-10-2-fibonacci-recursive-and-iterative/README.md).

Back to [Exercise 10](../README.md).