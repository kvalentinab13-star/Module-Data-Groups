function contains(object, property) {
  if (Array.isArray(object)) {
    return false;
  }

  if (Object.keys(object).length === 0) {
    return false;
  }
  if (Object.hasOwn(object, property)) {
    return true;
  }
  return false;
}

module.exports = contains;
