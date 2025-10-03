// Qs1. Square and sum the array elements using the arrow function and then find the average of the array.
let num=[1,2,3,4,5];
const square = num.map((num)>= num*num);
console.log(square);

const sum = square.reduce((acc,cur)=>acc+cur,0);
let avg= sum/num.length;
console.log(avg);
// Qs2. Create a new array using the map function whose each element is equal to the original element plus 5.
let number=[1,2,5,-6,-4];
let ans=number.map((number)>=number+5);
console.log(ans);

// Qs3. Create a new array whose elements are in upper case of words present in the original array.
let string=["hello","ramRam","sitaram"];
let ans2= string.map((string)>= string.toUpperCase());
console.log(ans2);
// Qs4. Write a function calle ddouble And Return Args which accept an array and a variable number of arguments.
//      The functions hould return a new array with the original array value sand all of the additional arguments doubled.

// Qs5. Write a function calle dmergeObjects that accepts two objects and returns a new object which contains all the keys and values of the first object and second object.