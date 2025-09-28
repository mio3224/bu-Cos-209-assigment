// ternaryoperators.js

// Example 1: Basic usage
let age = 18;
let canVote = (age >= 18) ? "Yes, you can vote" : "No, you cannot vote";
console.log("Can vote? =>", canVote);

// Example 2: Even or Odd
let number = 7;
let type = (number % 2 === 0) ? "Even" : "Odd";
console.log(`${number} is`, type);

// Example 3: Nested ternary operators
let score = 85;
let grade = (score >= 90) ? "A" :
            (score >= 75) ? "B" :
            (score >= 50) ? "C" : "F";
console.log(`Score: ${score}, Grade: ${grade}`);
// Example 4: Shorter form than if...else
let isLoggedIn = true;
let message = isLoggedIn ? "Welcome back!" : "Please log in.";
console.log(message);

// Example 5: Assigning default values
let user = null;
let username = user ? user : "Guest";  // equivalent to user || "Guest"
console.log("Username:", username);
