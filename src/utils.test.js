const { flatten } = require('./utils');

describe('flatten', () => {
  test('should flatten a nested array', () => {
    const input = [1, [2, [3, 4], 5], 6];
    const expected = [1, 2, 3, 4, 5, 6];
    expect(flatten(input)).toEqual(expected);
  });

  test('should handle empty arrays', () => {
    expect(flatten([])).toEqual([]);
    expect(flatten([[], [[]]])).toEqual([]);
  });

  test('should handle mixed content', () => {
    const input = [1, "a", [true, null], [2, [3]]];
    const expected = [1, "a", true, null, 2, 3];
    expect(flatten(input)).toEqual(expected);
  });

  test('should return the same array if it is already flat', () => {
    const input = [1, 2, 3];
    expect(flatten(input)).toEqual([1, 2, 3]);
  });
});
