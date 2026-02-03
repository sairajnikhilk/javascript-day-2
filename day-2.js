// 1. Welcome Program
let Name = prompt("Enter your name:");
alert("Hi, Welcome to JavaScript Training.");
console.log("Hi, Welcome to JavaScript Training.");


// 2. Console Methods Practice
console.log(500);
console.warn(500);
console.error(500);
console.clear();


// 3. Data Type Identification
let str = "JavaScript";
let num = 100;
let bool = true;
let undef;
let nul = null;

console.log(str, typeof str);
console.log(num, typeof num);
console.log(bool, typeof bool);
console.log(undef, typeof undef);
console.log(nul, typeof nul); // object (JS behavior)


// 4. Arithmetic Operations
let a = 20;
let b = 5;

console.log("Addition:", a + b); // 25
console.log("Subtraction:", a - b); // 15
console.log("Multiplication:", a * b); // 100
console.log("Division:", a / b); // 4
console.log("Modulus:", a % b); // 0
console.log("Exponent:", a ** b); // 3200000


// 5. Increment & Decrement
let x = 12;

console.log("Pre-increment:", ++x);  // 13
console.log("Post-increment:", x++); // 13
console.log("After post-increment:", x); // 14

console.log("Pre-decrement:", --x); // 13
console.log("Post-decrement:", x--); // 13
console.log("After post-decrement:", x); // 12


// 6. Assignment Operators
let num1 = 10;

num1 += 5;
console.log("After += :", num1); //15

num1 -= 2;
console.log("After -= :", num1); //13

num1 *= 3;
console.log("After *= :", num1); //39

num1 /= 2;
console.log("After /= :", num1); //19.9

num1 %= 4;
console.log("After %= :", num1); // 3.5


// 7. Array Access
let courses = ["HTML", "CSS", "JavaScript", "React"];

console.log("First element:", courses[0]);
console.log("Second element:", courses[1]);
console.log("Last element:", courses[courses.length - 1]);
console.log("Total elements:", courses.length);


// 8. Modify Array
courses.push("NodeJS");
courses.pop();
console.log("Updated array:", courses);


// 9. Student Object
let student = {
  name: "Nikhil",
  age: 22,
  course: "JavaScript",
  city: "Hyderabad"
};

console.log(student.name);
console.log(student.age);
console.log(student.course);
console.log(student.city);


// 10. Nested Object Practice
let company = {
  companyName: "The Stackly",
  trainer: {
    name: "Naveen",
    subject: "JavaScript"
  }
};

console.log(company.companyName);
console.log(company.trainer.name);
console.log(company.trainer.subject);
