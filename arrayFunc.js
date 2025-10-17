

//Find Maximum and Minimum
function findMax(arr) {
    let max = arr[0]
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
        }
    }
    return max
}

function findMin(arr) {
    let min = arr[0]
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i]
        }
    }
    return min
}


//Sum of Array
function arraySum(arr) {
    let sum = 0
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]
    }
    return sum
}


//Filter Array
function filterArr(arr) {
    let result = []
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            result.push(arr[i])
        }
    }
    return result
}



console.log(findMax([-3, 5, 0, 8, -1]));
console.log(findMin([-3, 5, 0, 8, -1]));
console.log(arraySum([-3, 5, 0, 8, -1]));
console.log(filterArr([-3, 5, 0, 8, -1]));