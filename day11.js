function areFloatsEqual(a, b) {
    return (Math.abs(a-b) < Number.EPSILON)
    }
console.log(0.1 + 0.2)
console.log(+(0.1 + 0.2).toFixed(2))
console.log(areFloatsEqual(0.1 + 0.2, 0.3))
console.log(areFloatsEqual(+(0.1 + 0.2).toFixed(2), 0.3))
let x = 0xff
let y = 0b1010
let q=255
console.log(x, y)
console.log(q.toString(16))
console.log(q.toString(2))
console.log(Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2)
console.log(Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 1), Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 2))
console.log(9007199254740991n + 1n === 9007199254740991n + 2n)
console.log(parseFloat("120.45px"))
console.log(parseInt("11010", 2))
console.log(isFinite("123"), Number.isFinite("123"))
console.log(isNaN("hello"), Number.isNaN("hello"))