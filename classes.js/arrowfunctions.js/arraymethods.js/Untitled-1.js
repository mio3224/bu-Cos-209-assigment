// array-methods.js
// Sample array
const numbers = [1, 2, 3, 4, 5];
const fruits = ["apple", "banana", "mango", "orange"];

// 1. forEach - loop through each item
numbers.forEach(num => console.log("forEach:", num));

// 2. map - create a new array
const squared = numbers.map(num => num * num);
console.log("map (squared):", squared);

// 3. filter - filter out items
const evens = numbers.filter(num => num % 2 === 0);
console.log("filter (evens):", evens);

// 4. reduce - reduce array to single value
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("reduce (sum):", sum);

// 5. find - find first item that matches
const firstBig = numbers.find(num => num > 3);
console.log("find (>3):", firstBig);

// 6. some - check if at least one matches
const hasEven = numbers.some(num => num % 2 === 0);
console.log("some (hasEven):", hasEven);

// 7. every - check if all match
const allPositive = numbers.every(num => num > 0);
console.log("every (allPositive):", allPositive);

// 8. includes - check if value exists
console.log("includes banana:", fruits.includes("banana"));

// 9. indexOf & lastIndexOf
console.log("indexOf mango:", fruits.indexOf("mango"));
console.log("lastIndexOf apple:", fruits.lastIndexOf("apple"));

// 10. push & pop
fruits.push("grape");
console.log("push grape:", fruits);
fruits.pop();
console.log("pop (remove last):", fruits);

// 11. shift & unshift
fruits.shift();
console.log("shift (remove first):", fruits);
fruits.unshift("pear");
console.log("unshift pear:", fruits);

// 12. slice - copy portion
const sliced = fruits.slice(1, 3);
console.log("slice (1,3):", sliced);

// 13. splice - add/remove items
fruits.splice(2, 1, "kiwi"); // remove 1 item at index 2 and add "kiwi"
console.log("splice (replace index 2):", fruits);

// 14. concat - merge arrays
const allItems = numbers.concat(fruits);
console.log("concat:", allItems);

// 15. join - join elements into a string
console.log("join:", fruits.join(", "));

// 16. sort & reverse
console.log("sort fruits:", fruits.sort());
console.log("reverse numbers:", [...numbers].reverse());