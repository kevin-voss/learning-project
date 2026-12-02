# Task 09_1 · Cartesian product A times B

Part of [Exercise 09 · Sets and Relations III](../README.md). New ideas you need: Cartesian product, ordered pairs. They are explained on the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk.** Write your set there |
| [`solution/`](solution/README.md) | The sample solution. Peek only when you are done |

## The task (from the sheet)

*(Translated into English.)*

Let **A** = {1, 2, 3} and **B** = {1, 2, 3, 4}.

Give **A × B** in **enumerated (listed) set form**.

## The task, simply said

1. An ordered pair is written (*a*, *b*): first slot from **A**, second from **B**.
2. List **every** combination: for each *a* ∈ {1, 2, 3}, pair it with each *b* ∈ {1, 2, 3, 4}.
3. Put all pairs inside one set { … } — no duplicates, order inside each pair matters.
4. You should see **3 × 4 = 12** pairs in the final answer.

## Check examples

| Check | You should see |
|-------|----------------|
| Count | Exactly **12** ordered pairs |
| First corners | (1,1), (1,4), (3,1), (3,4) all appear |
| Order | (1,2) is in the set; (2,1) is a **different** pair (also list it if it belongs) |

## Little helpers

<details>
<summary>Do I write (1,2) or {1,2}?</summary>

Use **round** brackets for an **ordered** pair: (1, 2). Curly **{1, 2}** is an ordinary set (order does not matter).

</details>

<details>
<summary>Is A × B the same as B × A?</summary>

Not always. (1, 4) ∈ **A × B** because 1 ∈ **A** and 4 ∈ **B**. In **B × A** the first slot must come from **B**, so (1, 4) would mean first coordinate 1 from **B** — still ok here — but (3, 1) ∈ **A × B** while (3, 1) ∈ **B × A** swaps the roles. For this task, only **A × B** is asked.

</details>

## Done when

- [ ] **A × B** is one clear set in listed form.
- [ ] You can explain why the count is |**A**| × |**B**|.

Next: [Task 09_2](../task-09-2-relation-r-four-representations/README.md)