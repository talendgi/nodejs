// let user = 'John', age = 25, message = 'Hello';
// console.log(user); // Output: John
// console.log(age); // Output: 25
// console.log(message); // Output: Hello


// function factorial(num) {
//   if (num === 0 || num === 1) {
//     return num;
//   }
//   return num * factorial(num - 1);
// }

// var n = factorial(8);
// console.log(n);

let sym = Symbol('unique');
console.log(sym); // Output: Symbol(unique)
console.log(typeof sym); // Output: symbol

console.log([] === []); // Output: false (different object references)
console.log("10" < "9"); // Output: true (lexicographical comparison)

// const obj = { name: "Aman", address: { city: "Delhi" } };
// console.log(obj.address?.city);
// console.log(obj.contact?.phone);

var num = -5;

if (num > 0) {
    console.log("The number is positive.");
}
else
    console.log("The number is negative");

var num = 5;

switch (num) {
    case 0:
        console.log("Number is zero.");
        break;
    case 1:
        console.log("Nuber is one.");
        break;
    case 2:
        console.log("Number is two.");
        break;
    default:
        console.log("Number is greater than 2.");
};

let numb = 10;

let result = numb >= 0 ? "Positive" : "Negative";

console.log(`The number is ${result}.`);

for (let i = 0; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
};

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
function greet(name = "Guest") {
  console.log("Hello, " + name);
  return "Greeting sent";
}

greet();
greet("Aman");
// Output: Hello, Guest
// Output: Hello, Aman
let obj = new Object();
obj.name= "Sourav",
obj.age= 23,
obj.job= "Developer"
// Output: { name: 'Sourav', age: 23, job: 'Developer' }
console.log(obj);


// Class definition
class Car {
  constructor(brand, model) {
    this.brand = brand; // property
    this.model = model; // property
  }

  // method
  showDetails() {
    console.log(`This car is a ${this.brand} ${this.model}.`);
  }
}

// Creating objects from the class
const car1 = new Car("Toyota", "Corolla");
const car2 = new Car("Honda", "Civic");

// Using the objects
car1.showDetails(); // This car is a Toyota Corolla.
car2.showDetails(); // This car is a Honda Civic.

const {autogenerateId,celciusToFahrenheit} = require('./utils');

console.log(`Random numbers: ${autogenerateId()}`); // Output: A random string of 9 characters
console.log(`celcius to fahrenheit: ${celciusToFahrenheit(10)}`); 