// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const fruits = ['apple', 'banana', 'cherry'];

const [firstFruit, secondFruit] = fruits;

console.log(`First Fruit: ${firstFruit}, Second Fruit: ${secondFruit}`);

const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 27,
};

const { firstName: name, age } = person;

console.log(`${name} is ${age} years old.`);
