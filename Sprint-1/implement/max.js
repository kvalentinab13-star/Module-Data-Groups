function findMax(elements) {
  if (elements.length === 0) {
    return -Infinity;
  }
  if (elements.length === 1) {
    return elements[0];
  }
  let max = -Infinity;

  for (let element of elements) {
    if (element > max) {
      max = element;
    }
    if (typeof element === "number" && element > max) {
      max = element;
    }
  }
  return max;
}

module.exports = findMax;
