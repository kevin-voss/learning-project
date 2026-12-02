// Task 10_2: Fibonacci recursive, iterative, and timing comparison.
public class Fibonacci {

    static long fibRecursive(int n) {
        if (n <= 0) {
            return 0;
        }
        if (n == 1) {
            return 1;
        }
        return fibRecursive(n - 1) + fibRecursive(n - 2);
    }

    static long fibIterative(int n) {
        if (n <= 0) {
            return 0;
        }
        if (n == 1) {
            return 1;
        }
        long a = 0;
        long b = 1;
        for (int i = 2; i <= n; i++) {
            long next = a + b;
            a = b;
            b = next;
        }
        return b;
    }

    public static void main(String[] args) {
        for (int n = 0; n <= 10; n++) {
            System.out.println("recursive " + n + ": " + fibRecursive(n));
        }
        for (int n = 0; n <= 10; n++) {
            System.out.println("iterative " + n + ": " + fibIterative(n));
        }

        int big = 45;
        long start = System.nanoTime();
        long bigIter = fibIterative(big);
        long iterMs = (System.nanoTime() - start) / 1_000_000;
        System.out.println("iterative n=" + big + ": " + bigIter);
        System.out.println("iterative ms: " + iterMs);

        int recurDemo = 35;
        start = System.nanoTime();
        long bigRecur = fibRecursive(recurDemo);
        long recurMs = (System.nanoTime() - start) / 1_000_000;
        System.out.println("recursive n=" + recurDemo + ": " + bigRecur);
        System.out.println("recursive ms: " + recurMs);
        System.out.println("recursive slower: " + (recurMs > iterMs));
        System.out.println("recursive n=45 note: naive recursion at n=45 takes many seconds on this machine");
    }
}