
// Dummy array
let numbers = [4, 8, 2, 11, 6, 7, 10];

console.log("Original Array:", numbers);


// 1. Find Maximum Number
function findMaximum(arr) {
    let maximum = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maximum) {
            maximum = arr[i];
        }
    }

    return maximum;
}


// 2. Calculate Sum of All Elements
const calculateSum = (arr) => {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }

    return sum;
};


// 3. Count Odd Numbers
let countOdd = function(arr) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {
            count++;
        }
    }

    return count;
};


// Display Results
console.log("Maximum number:", findMaximum(numbers));

console.log("Sum of all elements:", calculateSum(numbers));

console.log("Count of odd numbers:", countOdd(numbers));
