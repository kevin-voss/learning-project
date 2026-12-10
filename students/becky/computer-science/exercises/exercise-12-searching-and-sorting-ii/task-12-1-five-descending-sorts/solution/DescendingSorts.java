import java.util.Arrays;
import java.util.Random;

// Task 12_1: five descending sorts for double arrays.
public class DescendingSorts {

    static void print(double[] array) {
        for (int i = 0; i < array.length; i++) {
            System.out.print(array[i] + ", ");
        }
        System.out.println();
    }

    static void swap(double[] array, int from, int to) {
        double tmp = array[from];
        array[from] = array[to];
        array[to] = tmp;
    }

    static boolean isDescending(double[] a) {
        for (int i = 1; i < a.length; i++) {
            if (a[i - 1] < a[i]) {
                return false;
            }
        }
        return true;
    }

    static void selectionSort(double[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            int max = i;
            for (int j = i + 1; j < a.length; j++) {
                if (a[j] > a[max]) {
                    max = j;
                }
            }
            if (max != i) {
                swap(a, i, max);
            }
        }
    }

    static void insertionSort(double[] a) {
        for (int i = 1; i < a.length; i++) {
            double val = a[i];
            int j = i;
            while (j > 0 && a[j - 1] < val) {
                a[j] = a[j - 1];
                j--;
            }
            a[j] = val;
        }
    }

    static void bubbleSort(double[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            boolean done = true;
            for (int j = a.length - 1; j > i; j--) {
                if (a[j - 1] < a[j]) {
                    swap(a, j - 1, j);
                    done = false;
                }
            }
            if (done) {
                break;
            }
        }
    }

    static void quickSort(double[] a) {
        quickSort(a, 0, a.length - 1);
    }

    static void quickSort(double[] a, int l, int r) {
        if (l < r) {
            int m = partition(a, l, r);
            quickSort(a, l, m - 1);
            quickSort(a, m + 1, r);
        }
    }

    static int partition(double[] a, int l, int r) {
        double pivot = a[l];
        int i = l + 1;
        int j = r;
        while (true) {
            while (i <= r && a[i] > pivot) {
                i++;
            }
            while (j >= l + 1 && a[j] < pivot) {
                j--;
            }
            if (i >= j) {
                swap(a, l, j);
                return j;
            }
            swap(a, i, j);
            i++;
            j--;
        }
    }

    static void mergeSort(double[] a) {
        double[] b = new double[a.length];
        mergeSort(a, b, 0, a.length - 1);
    }

    static void mergeSort(double[] a, double[] b, int l, int r) {
        if (l < r) {
            int m = (l + r) / 2;
            mergeSort(a, b, l, m);
            mergeSort(a, b, m + 1, r);
            merge(a, b, l, m, r);
        }
    }

    static void merge(double[] a, double[] b, int l, int m, int r) {
        for (int k = l; k <= r; k++) {
            b[k] = a[k];
        }
        int i = l;
        int j = m + 1;
        for (int k = l; k <= r; k++) {
            if (i > m) {
                a[k] = b[j++];
            } else if (j > r) {
                a[k] = b[i++];
            } else if (b[i] >= b[j]) {
                a[k] = b[i++];
            } else {
                a[k] = b[j++];
            }
        }
    }

    static double[] randomArray(int size) {
        Random random = new Random(12);
        double[] data = new double[size];
        for (int i = 0; i < size; i++) {
            data[i] = random.nextDouble() * 100.0;
        }
        return data;
    }

    public static void main(String[] args) {
        double[] check = { 3.0, 1.0, 4.0, 1.5, 2.0 };

        double[] c1 = Arrays.copyOf(check, check.length);
        selectionSort(c1);
        System.out.print("check selectionSort: ");
        print(c1);
        System.out.println("check selectionSort descending: " + isDescending(c1));

        double[] c2 = Arrays.copyOf(check, check.length);
        insertionSort(c2);
        System.out.print("check insertionSort: ");
        print(c2);
        System.out.println("check insertionSort descending: " + isDescending(c2));

        double[] c3 = Arrays.copyOf(check, check.length);
        bubbleSort(c3);
        System.out.print("check bubbleSort: ");
        print(c3);
        System.out.println("check bubbleSort descending: " + isDescending(c3));

        double[] c4 = Arrays.copyOf(check, check.length);
        quickSort(c4);
        System.out.print("check quickSort: ");
        print(c4);
        System.out.println("check quickSort descending: " + isDescending(c4));

        double[] c5 = Arrays.copyOf(check, check.length);
        mergeSort(c5);
        System.out.print("check mergeSort: ");
        print(c5);
        System.out.println("check mergeSort descending: " + isDescending(c5));

        double[] random = randomArray(100);
        System.out.println("random size: " + random.length);

        double[] r1 = Arrays.copyOf(random, random.length);
        selectionSort(r1);
        System.out.println("random selectionSort descending: " + isDescending(r1));

        double[] r2 = Arrays.copyOf(random, random.length);
        insertionSort(r2);
        System.out.println("random insertionSort descending: " + isDescending(r2));

        double[] r3 = Arrays.copyOf(random, random.length);
        bubbleSort(r3);
        System.out.println("random bubbleSort descending: " + isDescending(r3));

        double[] r4 = Arrays.copyOf(random, random.length);
        quickSort(r4);
        System.out.println("random quickSort descending: " + isDescending(r4));

        double[] r5 = Arrays.copyOf(random, random.length);
        mergeSort(r5);
        System.out.println("random mergeSort descending: " + isDescending(r5));
    }
}
