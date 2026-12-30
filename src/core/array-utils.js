// helper function to compare two arrays for equality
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
