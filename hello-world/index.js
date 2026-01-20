"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {};

var greeting = 'Hello, World!';
console.log(greeting);
var age = 30;
console.log("I am ".concat(age, " years old."));
// Example of a function
var add = function (a, b) {
    return a + b;
};
console.log("2 + 3 = ".concat(add(2, 3)));
// Creating an object that adheres to the Person interface
var person = {
    name: 'Alice',
    age: 25,
};
// Logging person details
console.log("Person Name: ".concat(person.name, ", Age: ").concat(person.age));
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
var favoriteColor = Color.Green;
console.log("My favorite color is: ".concat(Color[favoriteColor]));
function greet(person) {
    return "Hello, ".concat(person.name, "!");
}
console.log(greet(person));
