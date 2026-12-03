public static void main(String[] args) {
    fib1(10);
    fib2(10);
}

//a) rekursive Berechnung:

public static int fib1(int n) {
	//wenn n <= 1 ist fib(n) = n
	if (n <= 1) {
        System.out.println(n);
		return n;
	}
	//die nächste Zahl ergibt sich aus der Summe des vorausgegangen Zahlenpaars
	//rückwärtsgerechnet: fib(n - 1) + fib(n - 2) 
	//-> Bsp: fib(3) = fib(2) + 1 -> fib(3) = 1 + 1 = 2
	System.out.println(fib(n - 1) + fib(n - 2));

    return fib(n - 1) + fib(n - 2);
}

//b) iterative Berechnung:

public static int fib2(int n) {
	//early return wenn n <= 1
	if (n <= 1) return n;

	//festlegen der Grundwerte
	int first = 0;
	int second = 1;
	int sum;

	//berechnung für jeden Durchlauf
	for (int i = 2; i <= n; i++) {               
		sum = first + second;
		first = second;
		second = sum;
	}	
    System.out.println(sum);
	
	return sum;
}