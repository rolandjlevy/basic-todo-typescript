export default {};

let greeting: string = 'Hello, World!';
console.log(greeting);

let age: number = 30;
console.log(`I am ${age} years old.`);

// Example of a function
const add = (a: number, b: number): number => {
  return a + b;
};

console.log(`2 + 3 = ${add(2, 3)}`);

// Example of using an interface
interface Person {
  name: string;
  age: number;
}

// Creating an object that adheres to the Person interface
const person: Person = {
  name: 'Alice',
  age: 25,
};

// Logging person details
console.log(`Person Name: ${person.name}, Age: ${person.age}`);

enum Color {
  Red,
  Green,
  Blue,
}

let favoriteColor: Color = Color.Green;
console.log(`My favorite color is: ${Color[favoriteColor]}`);

function greet(person: Person): string {
  return `Hello, ${person.name}!`;
}

console.log(greet(person));
