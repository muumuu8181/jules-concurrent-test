const { add, subtract } = require("./utils");

describe("add()", () => {
  test("adds two positive integers", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("adds negative numbers", () => {
    expect(add(-1, -2)).toBe(-3);
    expect(add(-1, 5)).toBe(4);
  });

  test("adds zero", () => {
    expect(add(5, 0)).toBe(5);
    expect(add(0, 0)).toBe(0);
  });

  test("adds floating point numbers", () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe("subtract()", () => {
  test("subtracts two positive integers", () => {
    expect(subtract(5, 2)).toBe(3);
  });

  test("subtracts negative numbers", () => {
    expect(subtract(-5, -2)).toBe(-3);
    expect(subtract(2, -3)).toBe(5);
  });

  test("subtracts zero", () => {
    expect(subtract(5, 0)).toBe(5);
    expect(subtract(0, 5)).toBe(-5);
    expect(subtract(0, 0)).toBe(0);
  });

  test("subtracts floating point numbers", () => {
    expect(subtract(0.3, 0.1)).toBeCloseTo(0.2);
  });
});
