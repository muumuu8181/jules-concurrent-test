const { add, subtract, multiply, divide, capitalize, reverse, isPalindrome, fibonacci, factorial, flatten } = require('../src/utils');

describe('Utility functions', () => {
  describe('add', () => {
    test('adds 1 + 2 to equal 3', () => {
      expect(add(1, 2)).toBe(3);
    });
    test('throws TypeError for non-number inputs', () => {
      expect(() => add('1', 2)).toThrow(TypeError);
      expect(() => add(1, '2')).toThrow(TypeError);
    });
  });

  describe('subtract', () => {
    test('subtracts 5 - 2 to equal 3', () => {
      expect(subtract(5, 2)).toBe(3);
    });
    test('throws TypeError for non-number inputs', () => {
      expect(() => subtract('5', 2)).toThrow(TypeError);
      expect(() => subtract(5, '2')).toThrow(TypeError);
    });
  });

  describe('multiply', () => {
    test('multiplies 3 * 4 to equal 12', () => {
      expect(multiply(3, 4)).toBe(12);
    });
    test('throws TypeError for non-number inputs', () => {
      expect(() => multiply('3', 4)).toThrow(TypeError);
      expect(() => multiply(3, '4')).toThrow(TypeError);
    });
  });

  describe('divide', () => {
    test('divides 10 / 2 to equal 5', () => {
      expect(divide(10, 2)).toBe(5);
    });
    test('throws TypeError for non-number inputs', () => {
      expect(() => divide('10', 2)).toThrow(TypeError);
      expect(() => divide(10, '2')).toThrow(TypeError);
    });
    test('throws Error for division by zero', () => {
      expect(() => divide(10, 0)).toThrow("Division by zero");
    });
  });

  describe('capitalize', () => {
    test('capitalizes hello to Hello', () => {
      expect(capitalize('hello')).toBe('Hello');
    });
    test('throws TypeError for non-string input', () => {
      expect(() => capitalize(123)).toThrow(TypeError);
    });
  });

  describe('reverse', () => {
    test('reverses hello to olleh', () => {
      expect(reverse('hello')).toBe('olleh');
    });
    test('throws TypeError for non-string input', () => {
      expect(() => reverse(123)).toThrow(TypeError);
    });
  });

  describe('isPalindrome', () => {
    test('identifies racecar as a palindrome', () => {
      expect(isPalindrome('racecar')).toBe(true);
    });
    test('identifies hello as not a palindrome', () => {
      expect(isPalindrome('hello')).toBe(false);
    });
    test('throws TypeError for non-string input', () => {
      expect(() => isPalindrome(123)).toThrow(TypeError);
    });
  });

  describe('fibonacci', () => {
    test('calculates fibonacci(5) to be 5', () => {
      expect(fibonacci(5)).toBe(5);
    });
    test('throws TypeError for non-integer or negative input', () => {
      expect(() => fibonacci('5')).toThrow(TypeError);
      expect(() => fibonacci(-1)).toThrow(TypeError);
      expect(() => fibonacci(1.5)).toThrow(TypeError);
    });
  });

  describe('factorial', () => {
    test('calculates factorial(5) to be 120', () => {
      expect(factorial(5)).toBe(120);
    });
    test('throws TypeError for non-integer or negative input', () => {
      expect(() => factorial('5')).toThrow(TypeError);
      expect(() => factorial(-1)).toThrow(TypeError);
      expect(() => factorial(1.5)).toThrow(TypeError);
    });
  });

  describe('flatten', () => {
    test('flattens [1, [2, [3, 4], 5]] to [1, 2, 3, 4, 5]', () => {
      expect(flatten([1, [2, [3, 4], 5]])).toEqual([1, 2, 3, 4, 5]);
    });
    test('throws TypeError for non-array input', () => {
      expect(() => flatten('not an array')).toThrow(TypeError);
    });
  });
});
