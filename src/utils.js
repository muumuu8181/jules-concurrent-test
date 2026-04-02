// Utility functions for concurrent test

/**
 * Adds two numbers.
 *
 * @param {number} a - The first number.
 * @param {number} b - The second number.
 * @returns {number} The sum of the two numbers.
 * @example
 * add(1, 2); // returns 3
 */
function add(a, b) {
  return a + b;
}

/**
 * Subtracts the second number from the first.
 *
 * @param {number} a - The first number.
 * @param {number} b - The second number.
 * @returns {number} The difference between the two numbers.
 * @example
 * subtract(5, 2); // returns 3
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Multiplies two numbers.
 *
 * @param {number} a - The first number.
 * @param {number} b - The second number.
 * @returns {number} The product of the two numbers.
 * @example
 * multiply(3, 4); // returns 12
 */
function multiply(a, b) {
  return a * b;
}

/**
 * Divides the first number by the second.
 *
 * @param {number} a - The dividend.
 * @param {number} b - The divisor.
 * @returns {number} The quotient of the division.
 * @throws {Error} If the divisor is zero.
 * @example
 * divide(10, 2); // returns 5
 */
function divide(a, b) {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

/**
 * Capitalizes the first letter of a string.
 *
 * @param {string} str - The string to capitalize.
 * @returns {string} The capitalized string.
 * @example
 * capitalize("hello"); // returns "Hello"
 */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Reverses a string.
 *
 * @param {string} str - The string to reverse.
 * @returns {string} The reversed string.
 * @example
 * reverse("hello"); // returns "olleh"
 */
function reverse(str) {
  return str.split("").reverse().join("");
}

/**
 * Checks if a string is a palindrome.
 *
 * @param {string} str - The string to check.
 * @returns {boolean} True if the string is a palindrome, false otherwise.
 * @example
 * isPalindrome("racecar"); // returns true
 */
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

/**
 * Calculates the nth Fibonacci number.
 *
 * @param {number} n - The position in the Fibonacci sequence.
 * @returns {number} The nth Fibonacci number.
 * @example
 * fibonacci(6); // returns 8
 */
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

/**
 * Calculates the factorial of a number.
 *
 * @param {number} n - The number to calculate the factorial of.
 * @returns {number} The factorial of the number.
 * @example
 * factorial(5); // returns 120
 */
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

/**
 * Flattens a nested array.
 *
 * @param {Array} arr - The nested array to flatten.
 * @returns {Array} The flattened array.
 * @example
 * flatten([1, [2, [3, 4], 5]]); // returns [1, 2, 3, 4, 5]
 */
function flatten(arr) {
  return arr.reduce((acc, val) =>
    Array.isArray(val) ? acc.concat(flatten(val)) : acc.concat(val), []
  );
}

module.exports = { add, subtract, multiply, divide, capitalize, reverse, isPalindrome, fibonacci, factorial, flatten };
