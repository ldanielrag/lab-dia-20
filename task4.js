// Refer to Task 4 in your Instructions to complete this task
const prompt = require("prompt-sync")();

for (let i = 1; i <= 105; i++) {
  const salida =
    (i % 3 === 0 ? "Fizz" : "") +
    (i % 5 === 0 ? "Buzz" : "") +
    (i % 7 === 0 ? "Woof" : "");

  console.log(salida || i);
}