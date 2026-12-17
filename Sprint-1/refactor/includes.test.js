// Refactored version of includes should still pass the tests below:

const includes = require("./includes.js");

test("returns true when target is in array", () => {
  expect(includes(["a", "b", "c", "d"], "c")).toEqual(true);
});
//const currentOutput = includes(["a", "b", "c", "d"], "c");
//const targetOutput = true;
//expect(currentOutput).toEqual(targetOutput);

test("returns false when target not in array", () => {
  expect(includes([1, 2, 3, 4], "a")).toEqual(false);
});

//const currentOutput = includes([1, 2, 3, 4], "a");
//const targetOutput = false;
//expect(currentOutput).toEqual(targetOutput);

test("returns true when the target is in array multiple times", () => {
  expect(includes([1, 2, 2, 3], 2)).toEqual(true);
});
//const currentOutput = includes([1, 2, 2, 3], 2);
//const targetOutput = true;
//expect(currentOutput).toEqual(targetOutput);

test("returns false for empty array", () => {
  expect(includes([])).toEqual(false);
});
//const currentOutput = includes([]);
//const targetOutput = false;
//expect(currentOutput).toEqual(targetOutput);

test("searches for null", () => {
  expect(includes(["b", "z", null, "a"], null)).toEqual(true);
});
//const currentOutput = includes(["b", "z", null, "a"], null);
//const targetOutput = true;
//expect(currentOutput).toEqual(targetOutput);
