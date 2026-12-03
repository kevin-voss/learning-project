// Task 11_2: linear, binary and interpolation search on one million ints.
public class SearchMethods {

    static final int SIZE = 1_000_000;
    static int lastVisits;

    static int[] identityArray(int size) {
        int[] data = new int[size];
        for (int i = 0; i < size; i++) {
            data[i] = i;
        }
        return data;
    }

    static int linearSearch(int[] data, int key) {
        int visits = 0;
        for (int i = 0; i < data.length; i++) {
            visits++;
            if (data[i] == key) {
                lastVisits = visits;
                System.out.println("visits: " + visits);
                return i;
            }
        }
        lastVisits = visits;
        System.out.println("visits: " + visits);
        return -1;
    }

    static int binarySearch(int[] data, int key) {
        int visits = 0;
        int low = 0;
        int high = data.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            visits++;
            if (data[mid] == key) {
                lastVisits = visits;
                System.out.println("visits: " + visits);
                return mid;
            }
            if (data[mid] < key) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        lastVisits = visits;
        System.out.println("visits: " + visits);
        return -1;
    }

    static int interpolationSearch(int[] data, int key) {
        int visits = 0;
        if (data.length == 0) {
            lastVisits = 0;
            System.out.println("visits: 0");
            return -1;
        }
        int low = 0;
        int high = data.length - 1;
        while (low <= high && key >= data[low] && key <= data[high]) {
            if (data[low] == data[high]) {
                visits++;
                lastVisits = visits;
                System.out.println("visits: " + visits);
                if (data[low] == key) {
                    return low;
                }
                return -1;
            }
            long posLong = low + (long) (key - data[low]) * (high - low) / (data[high] - data[low]);
            int pos = (int) posLong;
            visits++;
            if (data[pos] == key) {
                lastVisits = visits;
                System.out.println("visits: " + visits);
                return pos;
            }
            if (data[pos] < key) {
                low = pos + 1;
            } else {
                high = pos - 1;
            }
        }
        lastVisits = visits;
        System.out.println("visits: " + visits);
        return -1;
    }

    static int runSearch(String label, int[] data, int key, int method) {
        System.out.println(label);
        int index;
        if (method == 0) {
            index = linearSearch(data, key);
        } else if (method == 1) {
            index = binarySearch(data, key);
        } else {
            index = interpolationSearch(data, key);
        }
        System.out.println("index: " + index);
        return lastVisits;
    }

    public static void main(String[] args) {
        int[] data = identityArray(SIZE);
        System.out.println("array size: " + data.length);

        runSearch("linear start", data, 0, 0);
        runSearch("linear middle", data, 500000, 0);
        int linearEndVisits = runSearch("linear end", data, 999999, 0);
        runSearch("linear missing", data, -1, 0);

        runSearch("binary start", data, 0, 1);
        runSearch("binary middle", data, 500000, 1);
        int binaryEndVisits = runSearch("binary end", data, 999999, 1);
        runSearch("binary missing", data, -1, 1);

        runSearch("interpolation start", data, 0, 2);
        runSearch("interpolation middle", data, 500000, 2);
        int interpolationEndVisits = runSearch("interpolation end", data, 999999, 2);
        runSearch("interpolation missing", data, -1, 2);

        System.out.println("binary fewer visits than linear at end: " + (binaryEndVisits < linearEndVisits));
        System.out.println("interpolation fewer visits than linear at end: " + (interpolationEndVisits < linearEndVisits));
    }
}
