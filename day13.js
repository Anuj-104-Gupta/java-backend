let numbers = [10, 20, 30, 40, 50];
numbers.splice(2, 1, 99, 100)
console.log(numbers)
let scores = [25, 8, 100, 4, 52];
console.log(scores.sort())
console.log(scores.sort((a, b) => a - b))
let x = [{ id: 3, name: "A" }, { id: 1, name: "B" }]// did not have a good idea to solve this 
const transactions = [
    { id: 1, type: "income", amount: 1200 },
    { id: 2, type: "expense", amount: 450 },
    { id: 3, type: "income", amount: 800 },
    { id: 4, type: "expense", amount: 150 },
    { id: 5, type: "expense", amount: 300 }
];
let onlyexpense = transactions.filter(item => item.type === "expense")
console.log(onlyexpense)

let money = transactions.map(item => item.amount)
console.log(money)
let onlyincome = transactions.filter(item => item.type === "income")
console.log(onlyincome)
let expense = onlyexpense.reduce((sum, current) => sum + current, 0);
let income = onlyincome.reduce((sum, current) => sum + current, 0);
let result = income - expense
console.log(income, expense, result)