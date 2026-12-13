function tally(array) {
    if (!Array.isArray(array)) {
        throw new Error();
    }
    
    const result = {};

    array.forEach(element => {
    if (result[element]) {
        result[element]++;
    }
    else {
        result[element] = 1;
    }    
});
return result;
}

module.exports = tally;
