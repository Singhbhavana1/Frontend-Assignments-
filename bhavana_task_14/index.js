
// Predefined variables
let number1 = 5;
let number2 = 153;
let number3 = 10;
let number4 = 7;
let number5 = 139;

// 1. Sum of first n numbers
let sum = 0;

for (let i = 1; i <= number1; i++) {
    sum = sum + i;
}

console.log("Sum of first " + number1 + " numbers: " + sum);


// 2. Print multiplication table
console.log("Multiplication table of " + number1);

for (let i = 1; i <= 10; i++) {
    console.log(number1 + " x " + i + " = " + (number1 * i));
}


// 3. Check Prime Number
let isPrime = true;

if (number4 <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(number4); i++) {
        if (number4 % i === 0) {
            isPrime = false;
            break;
        }
    }
}

console.log("Is " + number4 + " a prime number? " + (isPrime ? "Yes" : "No"));


// 4. Print all factors
let factors = [];

for (let i = 1; i <= number3; i++) {
    if (number3 % i === 0) {
        factors.push(i);
    }
}

console.log("Factors of " + number3 + ": " + factors.join(", "));


// 5. Sum of all digits
let digitNumber = number5;
let digitSum = 0;

while (digitNumber > 0) {
    let digit = digitNumber % 10;
    digitSum = digitSum + digit;
    digitNumber = Math.floor(digitNumber / 10);
}

console.log("Sum of digits of " + number5 + ": " + digitSum);


// 6. Check Armstrong Number
let armstrongNumber = number2;
let temp = armstrongNumber;
let digits = String(armstrongNumber).length;
let armstrongSum = 0;

while (temp > 0) {
    let digit = temp % 10;
    armstrongSum = armstrongSum + Math.pow(digit, digits);
    temp = Math.floor(temp / 10);
}

if (armstrongSum === armstrongNumber) {
    console.log("Is " + armstrongNumber + " an Armstrong number? Yes");
} else {
    console.log("Is " + armstrongNumber + " an Armstrong number? No");
}
