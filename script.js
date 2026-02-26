// ===============================
// Q1. Square, Sum and Average
// ===============================

const numbers1 = [1, 2, 3, 4, 5];

const squared = numbers1.map(num => num * num);
const sum = squared.reduce((acc, curr) => acc + curr, 0);
const average = sum / numbers1.length;

console.log("Q1 Output:");
console.log("Squared Array:", squared);
console.log("Sum:", sum);
console.log("Average:", average);


// ===============================
// Q2. Add 5 to Each Element
// ===============================

const numbers2 = [10, 20, 30, 40];

const plusFive = numbers2.map(num => num + 5);

console.log("\nQ2 Output:");
console.log("New Array:", plusFive);


// ===============================
// Q3. Convert Words to Uppercase
// ===============================

const words = ["suhas", "coding", "javascript"];

const upperCaseWords = words.map(word => word.toUpperCase());

console.log("\nQ3 Output:");
console.log("Uppercase Words:", upperCaseWords);


// ===============================
// Q4. doubleAndReturnArgs Function
// ===============================

function doubleAndReturnArgs(arr, ...args) {
    const doubledArgs = args.map(num => num * 2);
    return [...arr, ...doubledArgs];
}

console.log("\nQ4 Output:");
console.log(doubleAndReturnArgs([1, 2, 3], 4, 5));


// ===============================
// Q5. mergeObjects Function
// ===============================

function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}

const obj1 = { name: "Suhas", age: 20 };
const obj2 = { city: "Bangalore", country: "India" };

console.log("\nQ5 Output:");
console.log(mergeObjects(obj1, obj2));