const { factorial } = require('./utils');

describe('factorial', () => {
  test('base cases', () => {
    expect(factorial(0)).toBe(1);
    expect(factorial(1)).toBe(1);
  });

  test('typical cases', () => {
    expect(factorial(5)).toBe(120);
    expect(factorial(3)).toBe(6);
  });

  test('large cases', () => {
    expect(factorial(10)).toBe(3628800);
  });
});
