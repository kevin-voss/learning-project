# Task 12_1 · Prime factorization

Part of [Exercise 12](../README.md). New idea: **prime factorization**. On the exercise page.

| Folder | What it is |
|--------|------------|
| [`my-solution/`](my-solution/README.md) | **Your desk** |
| [`solution/`](solution/README.md) | Sample solution when done |

## The task (from the sheet)

Give the prime factorization for:

| | |
|---|-----|
| **a)** | 45 |
| **b)** | 6936 |
| **c)** | 10000 |
| **d)** | 71 |
| **e)** | 256 |

## The task, simply said

1. Peel off the smallest prime that divides the number.
2. Repeat on what is left until every factor is prime.
3. Write the answer as \(p_1^{e_1} \cdot p_2^{e_2} \cdot \ldots\) (or just the prime if the number is already prime).

## Check examples

| Number | Factorization |
|--------|----------------|
| 12 | \(2^2 \cdot 3\) |
| 100 | \(2^2 \cdot 5^2\) |
| 17 | \(17\) (already prime) |

## Little helpers

<details>
<summary>First steps for 45</summary>

45 ÷ 3 = 15, 15 ÷ 3 = 5, 5 is prime → \(3^2 \cdot 5\).

</details>

<details>
<summary>Is 71 prime?</summary>

Try divisors up to \(\sqrt{71} \approx 8.4\): 2, 3, 5, 7. None divide 71 → yes, prime.

</details>

## Done when

- [ ] **a)–e)** each show a prime-power product (or a single prime).
- [ ] Exponents match how often each prime appears.

Next: [Task 12_2](../task-12-2-gcd-lcm-by-primes/README.md)
