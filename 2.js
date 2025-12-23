// Write a function that filters out even numbers and doubles the remaining ones using filter() and map().

const num = [1,2,3,4,5,6,7,8,9]

const number = num.filter(item=>item % 2 !==0).map(item=>item * 2) 
// const doubled = num
console.log('doubled array',number)



