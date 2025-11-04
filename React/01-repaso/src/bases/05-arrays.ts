
// const myArray: (number | string)[] = [1, 2, 3, 4];
const myArray: number[] = [1, 2, 3, 4];

myArray.push(7);
myArray.push(6);

const myArray2 = [...myArray, 5];

console.log({ myArray, myArray2 });
