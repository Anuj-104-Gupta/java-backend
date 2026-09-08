let company = {
    sales: [{ name: 'John', salary: 1000 }, { name: 'Alice', salary: 1600 }],
    development: {
        sites: [{ name: 'Peter', salary: 2000 }, { name: 'Alex', salary: 1800 }],
        internals: [{ name: 'Jack', salary: 1300 }]
    }
};
/*
function sumSalaries(department) {
    if (Array.isArray(department)) {
        return department.reduce((sum, e) => sum + e.salary, 0)
    }
    let sum=0 
    for (let i of Object.values(department)) {
        sum+=sumSalaries(i)
    }
    return sum

}

// 2. Rest & Spread
function mergeAndMultiply(multiplier, ...numbers) {
    let results = numbers.map(num => num * multiplier)
    return { multiplier: multiplier, "results": results }
}*/

// 3. Closures
function makeCounter(start = 0) {
    let count = start;
    let object = {}
    object.increment = function () {
        count++
        return count
    }
    object.decrement = function () {
        count--
        return count
    }
    object.get = function () { return count }
    return object
}
//console.log(company.sales[1])
//console.log(sumSalaries(company))
//console.log(mergeAndMultiply(3,...[2,4,6],8,10))
const c1 = makeCounter(0);
const c2 = makeCounter(100);

console.log(c1.increment());
console.log(c1.increment()); 
console.log(c2.decrement());
console.log(c1.get());