**Objective:** Create a simple program that demonstrates array and object destructuring in JavaScript.

## Steps
1. Create an array named `fruits` with the values `'apple', 'banana', 'cherry'`.
```javascript
const fruits = ['apple', 'banana', 'cherry'];
```
2. Use array destructuring to assign the first two elements of `fruits` to `firstFruit` and `secondFruit` variables.
```javascript
const [firstFruit, secondFruit] = fruits;
```
3. Use `console.log` with a template literal to output the values of `firstFruit` and `secondFruit`.
```javascript
console.log(`The first fruit is ${firstFruit}, and the second fruit is ${secondFruit}.`);
```
Ouptut 1:
```
The first fruit is apple, and the second fruit is banana.
```
4. Create an object named `person` with the properties `firstName`, `lastName`, and `age`.
```javascript
const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 27
};
```
5. Use object destructuring to assign the properties of `person` to the variables `name` and `age`.
```javascript
const { firstName: name, age } = person;
```
6. Use `console.log` with a template literal to output the values of `name` and `age`.
```javascript
console.log(`${name} is ${age} years old.`);
```
Ouptut 2:
```
John is 27 years old.
```
<details>
<summary>Full Code</summary>

```javascript
// Array destructuring
const fruits = ['apple', 'banana', 'cherry'];
const [firstFruit, secondFruit] = fruits;
console.log(`The first fruit is ${firstFruit}, and the second fruit is ${secondFruit}.`);

// Object destructuring
const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 27
};
const { firstName: name, age } = person;
console.log(`${name} is ${age} years old.`);
```
</details>
