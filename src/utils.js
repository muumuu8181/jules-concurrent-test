// Utility functions for concurrent test

function add(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Arguments must be numbers');
  }
  return a + b;
}

function subtract(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Arguments must be numbers');
  }
  return a - b;
}

function multiply(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Arguments must be numbers');
  }
  return a * b;
}

function divide(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Arguments must be numbers');
  }
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

function capitalize(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Argument must be a string');
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverse(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Argument must be a string');
  }
  return str.split("").reverse().join("");
}

function isPalindrome(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Argument must be a string');
  }
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

function fibonacci(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new TypeError('Argument must be a non-negative integer');
  }
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new TypeError('Argument must be a non-negative integer');
  }
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

function flatten(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Argument must be an array');
  }
  return arr.reduce((acc, val) =>
    Array.isArray(val) ? acc.concat(flatten(val)) : acc.concat(val), []
  );
}

module.exports = { add, subtract, multiply, divide, capitalize, reverse, isPalindrome, fibonacci, factorial, flatten };
