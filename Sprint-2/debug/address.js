// Predict and explain first...
// is not working cause in the console log we`re trying to call the houseNumber as if it was an array.
// and is an object so we need to call the property.
// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

console.log(`My house number is ${address.houseNumber}`);
console.log(`My street is ${address.street}`);
console.log(`My city is ${address.city}`);
console.log(`My country is ${address.country}`);
console.log(`My postcode is ${address.postcode}`);
