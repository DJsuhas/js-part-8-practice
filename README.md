# JavaScript (Part 8) Practice Questions

This project contains solutions to JavaScript practice problems using:
- Arrow Functions
- map()
- reduce()
- Rest Operator (...)
- Spread Operator (...)

---

##  Q1. Square, Sum and Find Average of Array

### Problem:
Square each element of an array, find the sum, and calculate the average.

### Solution:
```javascript
const numbers1 = [1, 2, 3, 4, 5];

const squared = numbers1.map(num => num * num);
const sum = squared.reduce((acc, curr) => acc + curr, 0);
const average = sum / numbers1.length;

console.log("Squared Array:", squared);
console.log("Sum:", sum);
console.log("Average:", average);