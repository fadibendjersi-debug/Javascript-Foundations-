//1. STRING MANIPULATION FUNCTIONS
reverseString("hello");
function reverseString(str) {
  return str.split("").reverse().join("");
}
//2️. Count Characters in a String
countCharacters("hello");
function countCharacters(str) {
  return str.length;
}
//3. Capitalize First Letter of Each Word
capitalizeWords("hello world");
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}
//4.Find Maximum and Minimum in an Array
findMax([1, 3, 5, 7]);
findMin([1, 3, 5, 7]);
function findMax(arr) {
  return Math.max(...arr);
}
function findMin(arr) {
  return Math.min(...arr);
}
//5.Sum of Array
sumArray([2, 4, 5]);
function sumArray(arr) {
  let sum = 0;
  for (num of arr) {
    sum += num;
  }
  return sum;
}
//6️.Filter Array
filterArray([1, 4, 5, 6]);
function filterArray(arr) {
  return arr.filter((num) => num > 3);
}
//7.Factorial
factorial(5);
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
//8️.Prime Number Check
isPrime(2);
function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}
//9️.Fibonacci Sequence
fibonacci(8);
function fibonacci(n) {
  let sequence = [0, 1];

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence.slice(0, n);
}
