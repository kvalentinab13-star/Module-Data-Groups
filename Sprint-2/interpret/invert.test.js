const invert = require ("./invert");

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

test("given an object, it should swap the keys and values in the object", () => {
  expect(invert({x : 10, y : 20})).toEqual({ "10": "x", "20": "y"});
});

test("given an object, it should swap the keys and values in the object", () => {
  expect(invert({a : 30, b : 55, z : 40})).toEqual({ "30": "a", "55": "b", "40": "z"});
});