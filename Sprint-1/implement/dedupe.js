function dedupe(array) {
  if (array.length === 0) {
    return [];
  }
  if (array.length === new Set(array).size) {
    return [...array];
  }
  if (array.length === new Set(array).size) {
    return [...array];
  }
  return [...new Set(array)];
}

module.exports = dedupe;
