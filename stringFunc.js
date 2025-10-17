
//Reverse a String
function reverseStr(str) {
    return str.split("").reverse().join("")
}


//Count Characters
function countChr(str) {
    return str.length
}


//Capitalize Words
function capWord(phrase) {
    let mots = phrase.split(" ")
    for (let i = 0; i < mots.length; i++) {
        mots[i] = mots[i][0].toUpperCase() + mots[i].slice(1)
    }
    return mots.join(" ")
}


console.log(reverseStr("hello"));
console.log(countChr("hello"));
console.log(capWord("bonjour tout le monde"));
