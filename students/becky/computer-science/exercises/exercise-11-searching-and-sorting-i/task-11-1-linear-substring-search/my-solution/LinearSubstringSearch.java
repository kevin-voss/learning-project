public class LinearSubstringSearch {
    public static void main(String[] args) {
        String[] strings = {"Anna", "Berta", "lena", "Aaron", "Tim"};
        String[] strings2 = {"anna", "Aaron", "Clown", "Karl", "Carlos"};

        String substring = "Aa";
        String substring2 = "a";
        String substring3 = "c";

        int positionOfSubstring = linearSubstringSearch(strings2, substring2);
        System.out.println("Die Position des gefundenen Wortes: " + positionOfSubstring);
    }

    public static int linearSubstringSearch(String[] strings, String substring) {
        //casesensitivity 
        System.out.println("Suche unter beachtung der Groß/Kleinschreibung? y/n: ");
        String caseSensitivityYN = new java.util.Scanner(System.in).nextLine();
        boolean caseSensitivity = (caseSensitivityYN.equals("y")) ? true : false;

        //controlling 
        System.out.println("Suche nach: " + substring);

        System.out.print("auf dem Array: ");
        for (int i = 0; i < strings.length; i++) {
            String word = strings[i];
            System.out.print(word + "; ");
        }
        System.out.println();
        
        //linear search for substring
        for (int i = 0; i < strings.length; i++) {
            //if casesensitivity is important
            if (caseSensitivity) {
                //return index if subdtring found (1. Word)
                if (strings[i].contains(substring)) {
                    System.out.println("gefunden: " + strings[i]);
                    return i;
                }
            //if casesensitivity is unimportant
            } else {
                //everything to owercase so casesensitivity is turned off
                String word = strings[i].toLowerCase();
                String lowercaseSubstring = substring.toLowerCase();

                //return index if subdtring found (1. Word)
                if (word.contains(lowercaseSubstring)) {
                    System.out.println("gefunden: " + strings[i]);
                    return i;
                }
            }
        }

        return -1;
    }
}
