// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

module.exports = invert;
// a) What is the current return value when invert is called with { a : 1 }
console.log(invert({a : 1}));
// the current return value is { key: 1 }, because the .key in line 13, we`re taking the literal name. 

// b) What is the current return value when invert is called with { a: 1, b: 2 }
console.log(invert({a: 1, b: 2 }));
// same as before, the current return value is { key: 2 }, and returns 2 because it overwrites the value with 2.

// c) What is the target return value when invert is called with {a : 1, b: 2}
// the target output is {"1" : "a", "2" : "b"}

// c) What does Object.entries return? Why is it needed in this program?
//object. entries turns an object in an array. for example in this case {a : 1, b: 2}
//it will return ["a" : 1, "b" : 2]
//we needed, because we need to iterate the object and get inside an array its keys and values together as a pair.

// d) Explain why the current return value is different from the target output
// the current output is different because we have an error in line 13. here, we are creating 
// a key property and assigning the value of value. 
// but what we need is use the content of value as the "new" key, and the content of key as the "new" value. 
//
// e) Fix the implementation of invert (and write tests to prove it's fixed!)
