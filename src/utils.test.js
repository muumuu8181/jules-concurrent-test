const { isPalindrome } = require("./utils");

describe("isPalindrome", () => {
  test("should return true for a simple palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  test("should return false for a non-palindrome", () => {
    expect(isPalindrome("hello")).toBe(false);
  });

  test("should be case-insensitive", () => {
    expect(isPalindrome("RaceCar")).toBe(true);
  });

  test("should ignore special characters and spaces", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
  });

  test("should return true for numeric palindromes", () => {
    expect(isPalindrome("12321")).toBe(true);
  });

  test("should return true for an empty string", () => {
    expect(isPalindrome("")).toBe(true);
  });

  test("should return true for a single character", () => {
    expect(isPalindrome("a")).toBe(true);
  });

  test("should work with mixed alphanumeric palindromes", () => {
    expect(isPalindrome("1a2a1")).toBe(true);
  });

  test("should return false for mixed alphanumeric non-palindromes", () => {
    expect(isPalindrome("12a31")).toBe(false);
  });
});
