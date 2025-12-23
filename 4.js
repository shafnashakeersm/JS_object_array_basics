// Write a function that calculates the sum of even numbers using filter() and reduce()

const arr = [1,2,3,4,5,6,7,8,9];

const sumOfEven = arr.filter(num => num % 2 === 0).reduce((sum, num) => sum + num, 0); 

console.log(sumOfEven);