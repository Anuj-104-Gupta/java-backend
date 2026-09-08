/*(function () {
    var x = 5
    console.log(x)
})()
//console.log(x) //gives error even though declared in function because of IIFE
function factorial(n) {
    if (!factorial.cache) {
        factorial.cache = {};
    }
    if (n in factorial.cache) {
        console.log(`Cache hit for ${n}!`)
        return factorial.cache[n]
    }
    if (n <= 1) {
        return 1;
    }
    factorial.cache[n] = n * factorial(n - 1);
    return factorial.cache[n];
    
}
factorial.cache = []
console.log(factorial(5))
console.log("Current Cache:", factorial.cache)
console.log(factorial(5))
console.log(factorial(6))*/
function sum(a) {
    let currentSum = a;

    function f(b) {
        currentSum += b;
        return f;
    }
    f[Symbol.toPrimitive] = function (hint) {
        return currentSum;
    };
    return f;
}
console.log(+sum(1)(2));          // 3
console.log(+sum(1)(2)(3));       // 6
console.log(+sum(5)(-1)(2));      // 6
console.log(sum(6)(-1)(-2) == 3);