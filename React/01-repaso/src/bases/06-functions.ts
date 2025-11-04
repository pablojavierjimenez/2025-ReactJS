/**
 * this function is the type function declaration example
 * you can use this type of functions inmmediately
 * @param name
 * @returns string
 */
function greet(name: string): string {
  return `Hello, ${name}!`;
}

/**
 * this function is the function expression example
 * this type of function is considerate as an other ordinary variable,
 * so need to be declared before use
 * @param name
 * @returns string
 */
const greet1 = function (name: string): string {
  return `Hello, ${name}!`;
};

/**
 * this function is the arrow function example
 * the main difference with the function expression is the use of the arrow "=>"
 * and keep the this context of the parent scope
 * @param name
 * @returns string
 */
const greet2 = (name: string): string => {
  return `Hi, ${name}!`;
};

interface User {
  uid: string;
  username: string;
}

/**
 * function with an implicit return of an object
 * @param name
 * @returns
 * 
 * ! En una función de flecha, ¿cuál es la sintaxis correcta para retornar implícitamente un objeto?
 * Correcto. Para que el intérprete no confunda las llaves {} del objeto con el cuerpo de la función, 
 * el objeto debe estar envuelto en paréntesis: () => ({ key: 'value' }).
 */
const getUser = (): User => ({
  uid: "1a2b3c",
  username: "strider",
});

const myNumbers: number[] = [1, 2, 3, 4, 5];
const doubleNumbers: number[] = []
/**
 * anonymous function as a callback
 */
myNumbers.forEach(function (n) {
  doubleNumbers.push(n * 2);
});

const message = greet("Goku!");
const message1 = greet1("Picoro!");
const message2 = greet2("Vegeta!");
console.log({ message, message1, message2, user: getUser(), doubleNumbers });
