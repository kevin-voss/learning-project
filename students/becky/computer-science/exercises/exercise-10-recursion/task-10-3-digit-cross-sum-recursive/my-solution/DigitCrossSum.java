public static void main(String[] args) {
    crossSum(100);
}

public static int crossSum(int num) {
	String numAsString = Integer.toString(num);
	
	int sum = 0;
	
	for (int i = 0; i < numAsString.length; i++) {
		int currentNum = (int) numAsString.charAt(i);
		sum += currentNum; 
		
		if (i = 0) {
			System.out.print(i);
		} else {
			System.out.print("+" + i);
		}
	}
	
	System.out.print(" = " sum)
	
	return sum;
}