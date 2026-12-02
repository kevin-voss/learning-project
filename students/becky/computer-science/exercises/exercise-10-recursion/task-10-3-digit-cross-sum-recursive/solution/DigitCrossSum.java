// Task 10_3: recursive digit cross-sum.
import java.util.Scanner;

public class DigitCrossSum {

    static int crossSum(int n) {
        if (n == 0) {
            return 0;
        }
        return (n % 10) + crossSum(n / 10);
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        System.out.println(crossSum(n));
    }
}