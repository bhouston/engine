// helper function to compare two arrays for equality
/**
 * @param {number[]} arr1 - The first array.
 * @param {number[]} arr2 - The second array.
 * @returns {boolean} True if the arrays have the same elements.
 * @ensures implies(result, arr1.length === arr2.length)
 * @ensures implies(result, arr1.every((x, i) => x === arr2[i]))
 */
function equals(arr1, arr2) {

    if (arr1.length !== arr2.length) {
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}

const array = {

    equals
};

export { array };
