// Predict and explain first...
// the ingredients list will not be printed because we`re calling the object itself (recipe).
// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

for (const [key, value] of Object.entries(recipe)) {
  if (key === "ingredients") {
    for (const ingredient of value) {
      console.log(ingredient);
    }
  } else {
    console.log(`${key}: ${value}`);
  }
}
