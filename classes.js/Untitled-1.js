// class.js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
}

// Subclass extending Person
class Student extends Person {
  constructor(name, age, studentId) {
    super(name, age); // call parent constructor
    this.studentId = studentId;
  }

  study(subject) {
    return `${this.name} is studying ${subject}.`;
  }

  // Overriding greet
  greet() {
    return `Hi, I'm ${this.name}, a student with ID: ${this.studentId}.`;
  }
}

// Another subclass
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  teach() {
    return `${this.name} is teaching ${this.subject}.`;
  }
}

// Static method example
class School {
  static welcome() {
    return "Welcome to our school!";
  }
}

// Example usage
const person = new Person("Daniel", 30);
console.log(person.greet());

const student = new Student("Onyero", 20, "ST123");
console.log(student.greet());
console.log(student.study("Mathematics"));

const teacher = new Teacher("Mr. Smith", 45, "Physics");
console.log(teacher.greet());
console.log(teacher.teach());

console.log(School.welcome());
