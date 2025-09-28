// spreadoperators.js
// Example 1: Spread with Arrays
const numbers1 = [1, 2, 3];
const numbers2 = [4, 5, 6];

// Merge arrays using spread operator
const mergedNumbers = [...numbers1, ...numbers2];
console.log("Merged Arrays:", mergedNumbers);

// Example 2: Copying an array
const copiedArray = [...numbers1];
console.log("Copied Array:", copiedArray);

// Example 3: Spread with Objects
const person = {
  name: "Daniel",
  age: 25,
};

const updatedPerson = {
  ...person,
  location: "Nigeria",
};

console.log("Updated Person Object:", updatedPerson);

// Example 4: Using Spread with Functions
function sum(x, y, z) {
  return x + y + z;
}

const values = [10, 20, 30];

// Spread operator passes array elements as arguments
console.log("Sum Result:", sum(...values));

// Example 5: Spread in Strings (convert string to array of characters)
const word = "Spread";
const letters = [...word];
console.log("Spread String into Letters:", letters);