// Predict and explain first...
//is not working cause we`re trying to use for of in a normal object, when is used for arrays.
//we need to use a method to return the values inside the objectin an array.
// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

const array = [];

for (const value of Object.values(author)) {
  array.push(value);
}
console.log(array);