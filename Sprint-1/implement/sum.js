function sum(elements) {
  if (elements.length === 0) {
    return 0;
  }
  if (elements.length === 1) {
    return elements[0];
  }
  let total = 0;
  for (let element of elements) {
    if (typeof element === "number") {
      total += element;
    }
  }
  return total;
}

module.exports = sum;
