//1 Array mein se sirf even numbers nikal kar ek new array banao.
const numb = [12, 5, 8, 21, 3, 16, 7];
// const iseven = numbers.filter((n => n%2 === 0));
let evenNumber = [];
for (let i = 0; i < numb.length; i++) {
  if (numb[i] % 2 === 0) {
    evenNumber.push(numb[i]);
  }
}
console.log(evenNumber);

//2 Array mein se sabse bara number find karo.

const number = [10, 5, 20, 8, 20, 15, 3];

// const bigNUm = Math.max(...number);
// console.log(bigNUm);
let bigNum = number[0];
for (let i = 0; i < number.length; i++) {
  if (bigNum < number[i]) {
    bigNum = number[i];
  }
}
console.log(bigNum);

//3 Array mein se sabse chota number find karo.
const numbers = [4, 7, 2, 7, 9, 4, 9, 1];
let num = numbers[0];

for (let i = 0; i < numbers.length; i++) {
  if (num > numbers[i]) {
    num = numbers[i];
  }
}
console.log(num);

// Array ka second largest number find karo.

const numbe = [10, 8, 25, 40, 15, 40, 7];

let onebigNum = numbe[0];
let seconbigNum = numbe[0];

for (let i = 0; i < numbe.length; i++) {
  if (onebigNum < numbe[i]) {
    seconbigNum = onebigNum;
    onebigNum = numbe[i];
  }
}
console.log(seconbigNum);

// console.log(a);
// var a = 10;
// console.log(a);

// let a = 10;
console.log(a);

const a = 10;
