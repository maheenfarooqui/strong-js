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
