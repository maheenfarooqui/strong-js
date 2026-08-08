// Array mein se sirf even numbers nikal kar ek new array banao.
const numbers = [12, 5, 8, 21, 3, 16, 7];
// const iseven = numbers.filter((n => n%2 === 0));
let evenNumber = [];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    evenNumber.push(numbers[i]);
  }
}
console.log(evenNumber);

// Array mein se sabse bara number find karo.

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
