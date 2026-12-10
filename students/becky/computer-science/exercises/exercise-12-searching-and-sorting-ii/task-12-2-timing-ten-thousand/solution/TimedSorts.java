import java.util.Arrays;
import java.util.Random;

// Task 12_2: time five descending sorts on 10_000 doubles.
public class TimedSorts {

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
        double[] original = randomArray(10000);
        System.out.println("array size: " + original.length);

        double[] s1 = Arrays.copyOf(original, original.length);
        long t0 = System.currentTimeMillis();
        selectionSort(s1);
        long t1 = System.currentTimeMillis();
        System.out.println("selectionSort ms: " + (t1 - t0));
        System.out.println("selectionSort descending: " + isDescending(s1));

        double[] s2 = Arrays.copyOf(original, original.length);
        t0 = System.currentTimeMillis();
        insertionSort(s2);
        t1 = System.currentTimeMillis();
        System.out.println("insertionSort ms: " + (t1 - t0));
        System.out.println("insertionSort descending: " + isDescending(s2));

        double[] s3 = Arrays.copyOf(original, original.length);
        t0 = System.currentTimeMillis();
        bubbleSort(s3);
        t1 = System.currentTimeMillis();
        System.out.println("bubbleSort ms: " + (t1 - t0));
        System.out.println("bubbleSort descending: " + isDescending(s3));

        double[] s4 = Arrays.copyOf(original, original.length);
        t0 = System.currentTimeMillis();
        quickSort(s4);
        t1 = System.currentTimeMillis();
        System.out.println("quickSort ms: " + (t1 - t0));
        System.out.println("quickSort descending: " + isDescending(s4));

        double[] s5 = Arrays.copyOf(original, original.length);
        t0 = System.currentTimeMillis();
        mergeSort(s5);
        t1 = System.currentTimeMillis();
        System.out.println("mergeSort ms: " + (t1 - t0));
        System.out.println("mergeSort descending: " + isDescending(s5));

        System.out.println("all five timed: true");
    }
}
