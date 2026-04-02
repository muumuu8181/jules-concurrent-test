const { multiply, divide } = require('./utils');

describe('multiply', () => {
  test('multiplies two positive numbers correctly', () => {
    expect(multiply(2, 3)).toBe(6);
  });

  test('multiplies a positive and a negative number correctly', () => {
    expect(multiply(2, -3)).toBe(-6);
  });

  test('multiplies two negative numbers correctly', () => {
    expect(multiply(-2, -3)).toBe(6);
  });

  test('multiplies by zero correctly', () => {
    expect(multiply(5, 0)).toBe(0);
    expect(multiply(0, 5)).toBe(0);
  });
});

describe('divide', () => {
  test('divides two positive numbers correctly', () => {
    expect(divide(6, 3)).toBe(2);
  });

  test('divides a positive and a negative number correctly', () => {
    expect(divide(6, -3)).toBe(-2);
  });

  test('divides two negative numbers correctly', () => {
    expect(divide(-6, -3)).toBe(2);
  });

  test('throws an error when dividing by zero', () => {
    expect(() => divide(5, 0)).toThrow('Division by zero');
  });
});
