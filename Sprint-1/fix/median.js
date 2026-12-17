// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  if (!Array.isArray(list)) {
    return null;
  }

  const copyList = [...list].filter(
    (item) => typeof item === "number" && !Number.isNaN(item)
  );

  if (copyList.length === 0) {
    return null;
  }

  copyList.sort((a, b) => a - b);

  if (copyList.length % 2 === 0) {
    const middleIndex = Math.floor(copyList.length / 2);
    const median = copyList.splice(middleIndex - 1, 2);
    const median1 = (median[0] + median[1]) / 2;
    return median1;
  } else {
    const middleIndex = Math.floor(copyList.length / 2);
    const median = copyList.splice(middleIndex, 1)[0];
    return median;
  }
}

module.exports = calculateMedian;
