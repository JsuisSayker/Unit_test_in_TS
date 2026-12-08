import { describe, expect, test, it } from "vitest";
import { add, multiply, divide } from "./calculator";

describe("calculator", () => {
  test("adds two numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("multiply two numbers", () => {
    expect(multiply(2, 3)).toBe(6);
  });

  it("multiply an addition", () => {
    expect(multiply(add(2, 3), 3)).toBe(15);
  });
  test("divides two numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });
  test("throw when dividing by zero", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by 0"); // The function is wrapped in an arrow function because toThrow() needs to execute the function itself.
  });
});
