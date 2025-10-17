
//Factorial
function fact(n) {
    let r = 1
    for (let i = 1; i <= n; i++) {
        r *= i
    }
    return r
}


//Prime Number Check
function isPrime(n) {
    if (n < 2) {
        return false
    }
    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false
        }
    }
    return true
}


//Fibonacci Sequence
function fibonacci(n) {
    let s = [0, 1]
    for (let i = 2; i < n; i++) {
        s[i] = s[i-2] + s[i-1]
    }
    return s.slice(0,n)
}



console.log(fact(11));
console.log(isPrime(11));
console.log(fibonacci(11));
