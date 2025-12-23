// List and explain various array methods available in JavaScript. For each method, provide a brief description and an example

 console.log("Push()")
 console.log("Description: Adds one or more elements to the end of an array")
 let arr1 = [1, 2, 3];
arr1.push(4);
console.log(arr1);


console.log("pop()")
console.log("Description: Removes the last element from an array")
let arr2 = [1, 2, 3];
arr2.pop();
console.log(arr2);

console.log("shift()")
console.log("Description: Removes the first element of an array")
let arr3 = [1, 2, 3];
arr3.shift();
console.log(arr3);


console.log("unshift()")
console.log("Description: Adds one or more elements to the beginning of an array")
let arr4 = [2, 3];
arr4.unshift(1);
console.log(arr4);

console.log("map()")
console.log("Description: Creates a new array by applying a function to each element")
let arr5 = [1, 2, 3];
let doubled = arr5.map(num => num * 2);
console.log(doubled);


console.log('filter()')
console.log("Description: Creates a new array with elements that satisfy a condition")
let arr6 = [1, 2, 3, 4];
let even = arr6.filter(num => num % 2 === 0);
console.log(even);

console.log("reduce()")
console.log("Description: Reduces an array to a single value")
let arr7 = [1, 2, 3, 4];
let sum = arr7.reduce((total, num) => total + num, 0);
console.log(sum);

console.log("forEach()")
console.log("Description: Executes a function for each array element (no return")
let arr8 = [1, 2, 3];
arr8.forEach(num => console.log(num));

console.log("includes()")
console.log("Description: Checks if an array contains a specific element")
let arr9 = [1, 2, 3];
console.log(arr9.includes(2));

console.log("indexof()")
console.log("Description: Returns the index of an element, or -1 if not found")
let arr10 = [10, 20, 30];
console.log(arr10.indexOf(20));


console.log("slice()")
console.log("Description: Returns a portion of an array without modifying it")
let arr11 = [1, 2, 3, 4];
console.log(arr11.slice(1, 3));

console.log("splice()")
console.log("Description: Adds/removes elements in an array")
let arr12 = [1, 2, 3];
arr12.splice(1, 1, 5);
console.log(arr12);


console.log("concat()")
console.log("Description: Merges two or more arrays")
let a = [1, 2];
let b = [3, 4];
console.log(a.concat(b));


console.log("join()")
console.log("Description: Converts an array into a string")
let arr13 = ["Hello", "World"];
console.log(arr13.join(" "));







