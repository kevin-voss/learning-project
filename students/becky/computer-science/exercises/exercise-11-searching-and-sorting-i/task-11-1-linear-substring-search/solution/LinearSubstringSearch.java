// Task 11_1: linear search for a substring in a String array.
public class LinearSubstringSearch {

    static int findContaining(String[] words, String part, boolean caseSensitive) {
        if (words == null || part == null) {
            return -1;
        }
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            if (word == null) {
                continue;
            }
            boolean hit;
            if (caseSensitive) {
                hit = word.contains(part);
            } else {
                hit = word.toLowerCase().contains(part.toLowerCase());
            }
            if (hit) {
                return i;
            }
        }
        return -1;
    }

    static void printFind(String label, String[] words, String part, boolean caseSensitive) {
        int index = findContaining(words, part, caseSensitive);
        if (index < 0) {
            System.out.println(label + ": none");
        } else {
            System.out.println(label + ": " + words[index] + " @ " + index);
        }
    }

    public static void main(String[] args) {
        String[] words = {
            "ApplePie",
            "banana",
            "CATALOG",
            "catalog",
            "Dog",
            "doGhouse"
        };

        printFind("sensitive cat", words, "cat", true);
        printFind("ignore-case cat", words, "cat", false);
        printFind("sensitive CAT", words, "CAT", true);
        printFind("sensitive Pie", words, "Pie", true);
        printFind("sensitive xyz", words, "xyz", true);
        printFind("ignore-case DOG", words, "DOG", false);
        printFind("sensitive house", words, "house", true);
        printFind("empty array", new String[0], "a", true);
    }
}
