// destructuring.js
// 1. Array Destructuring
const fruits = ["Apple", "Banana", "Orange"];
const [firstFruit, secondFruit, thirdFruit] = fruits;

console.log("Array Destructuring:");
console.log(firstFruit);   // Apple
console.log(secondFruit);  // Banana
console.log(thirdFruit);   // Orange

// Skipping items
const [,, onlyThird] = fruits;
console.log("Only third fruit:", onlyThird); // Orange

// Default values
const [a, b, c, d = "Mango"] = fruits;
console.log("With default value:", d); // Mango


// 2. Object Destructuring
const person = {
  name: "Daniel",
  age: 24,
  country: "Nigeria"
};

const { name, age, country } = person;
console.log("\nObject Destructuring:");
console.log(name);    // Daniel
console.log(age);     // 24
console.log(country); // Nigeria

// Renaming variables
const { name: fullName, age: years } = person;
console.log("Renamed:", fullName, years);

// Default values
const { hobby = "Reading" } = person;
console.log("Hobby:", hobby);


// 3. Nested Destructuring
const student = {
  id: 101,
  details: {
    firstName: "Onyero",
    lastName: "Daniel",
    scores: [90, 85, 88]
  }
};

const { 
  details: { firstName, lastName, scores: [math, english, science] } 
} = student;

console.log("\nNested Destructuring:");
console.log(firstName, lastName); // Onyero Daniel
console.log("Scores:", math, english, science);


// 4. Function Parameter Destructuring
function introduce({ name, age, country }) {
  console.log(`\nHello, my name is ${name}, I'm ${age} years old from ${country}.`);
}

introduce(person);


// 5. Mixed Example
const settings = {
  theme: "dark",
  language: "en",
  notifications: {
    email: true,
    sms: false
  }
};

const { theme, notifications: { email, sms } } = settings;
console.log("\nMixed Example:");
console.log("Theme:", theme);
console.log("Email notifications:", email);
console.log("SMS notifications:", sms);
