import { expect, test } from "vitest";
import { isValidTaskTitle } from "./task";

test("accepts a normal title", () => {
  expect(isValidTaskTitle("Buy milk")).toBe(true);
});

test("reject an empty title", () => {
  expect(isValidTaskTitle("")).toBe(false);
});

test("reject a title containing only spaces", () => {
  expect(isValidTaskTitle("       ")).toBe(false);
});
