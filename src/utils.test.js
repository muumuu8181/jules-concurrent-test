const { fibonacci } = require("./utils");

describe("fibonacci", () => {
  test("base cases", () => {
    expect(fibonacci(0)).toBe(0);
    expect(fibonacci(1)).toBe(1);
  });

  test("typical cases", () => {
    expect(fibonacci(2)).toBe(1);
    expect(fibonacci(5)).toBe(5);
    expect(fibonacci(10)).toBe(55);
  });

  test("edge cases: negative numbers", () => {
    expect(fibonacci(-1)).toBe(-1);
    expect(fibonacci(-10)).toBe(-10);
  });
});
