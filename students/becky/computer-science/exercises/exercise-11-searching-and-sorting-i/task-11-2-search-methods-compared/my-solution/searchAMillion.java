public class searchAMillion {
    
    public static void main(String[] args) {
        //Aufgabe 11_2 a)
        //Array mit 1Mio Einträgen
        int[] numbersZeroToMillion = new int[1000000 - 1];
        for (int i = 0; i < numbersZeroToMillion.length; i++) {
            numbersZeroToMillion[i] = i;
        }
        
        //Bestimmen des Gesuchten Items via Userinput
        System.out.println("What Number are you looking for, from 0 to 99999?");
        int searchedItem = new java.util.Scanner(System.in).nextInt();

        //Suchmethoden
        linearSerch(numbersZeroToMillion, searchedItem);
        binarySerch(numbersZeroToMillion, searchedItem);
        interpolarSerch(numbersZeroToMillion, searchedItem);
    }

    public static int linearSerch(int[] numbers, int searchedItem) {
       int[] lookedNumbers = new int[99999];
       int countOflookedNumbers = 0;

        for (int i = 0; i <= searchedItem; i++) {
            if (numbers[i] == searchedItem) {
                lookedNumbers[i] = i;
                countOflookedNumbers += 1;

                System.out.println("The linearsearch has looked at: " + countOflookedNumbers);

                return i;
            } 
            lookedNumbers[i] = i;
            countOflookedNumbers += 1;
       }
       System.out.println("The linearsearch has looked at: " + countOflookedNumbers);

       return -1;
    }

    public static int binarySerch(int[] numbers, int searchedItem) {
        int countOflookedNumbers = 0;
       
        int leftTarget = 0;
        int rightTarget = numbers.length - 1;

        while (leftTarget <= rightTarget) {
            int midTarget = leftTarget + (rightTarget - leftTarget) / 2;

            //searched Item is found
            if (numbers[midTarget] == searchedItem) { 
                countOflookedNumbers += 1;

                System.out.println("The linearsearch has looked at: " + countOflookedNumbers);

                return midTarget;
            } else if (numbers[midTarget] < searchedItem) {
                countOflookedNumbers += 1;

                leftTarget = midTarget + 1;
            } else {
                countOflookedNumbers += 1;

                rightTarget = midTarget - 1;
            }
        }

        System.out.println("The linearsearch has looked at: " + countOflookedNumbers);
        
        return -1;
    }

    public static int interpolarSerch(int[] numbers, int searchedItem) {
        int countOflookedNumbers = 0;

        int leftTarget = 0;
        int rightTarget = numbers.length - 1;

        while (leftTarget <= rightTarget && searchedItem >= numbers[leftTarget] && searchedItem <= numbers[rightTarget]) {
            double searchedItemMinusLeftTarget = searchedItem - numbers[leftTarget];
            double span = numbers[rightTarget] - numbers[leftTarget];
            int midTarget = (int) (leftTarget + (rightTarget - 1) * (searchedItemMinusLeftTarget / span));

            if (numbers[midTarget] == searchedItem) {
                countOflookedNumbers += 1;

                System.out.println("The linearsearch has looked at: " + countOflookedNumbers);

                return midTarget;
            } else if (numbers[midTarget] < searchedItem) {
                countOflookedNumbers += 1;

                leftTarget = midTarget + 1;
            } else {
                rightTarget = midTarget - 1;
            }
        }
        System.out.println("The linearsearch has looked at: " + countOflookedNumbers);

        return -1;
    }
}
