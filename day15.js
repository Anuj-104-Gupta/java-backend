/*let l = ["John", "Smith",89]
let [FirstName, Surname]=l
console.log(FirstName)
let date = new Date()
console.log(date)
let prices = { banana: 1, orange: 2, meat: 4 };
for (let i in prices) {
   prices[i]*=2
}
let prices2 = new Map()
for (let i of Object.entries(prices)) {
    if (i[1] > 3) {
        prices2.set(i[0],i[1])
    }
}
console.log(prices2)
//Failed and could process half of the task
let userPayload = {
    id: 101,
    profile: {
        firstName: "Sam",
        lastName: "Altman"
    },
    permissions: ["read", "write"]
};
let { id:userid, profile: { firstName:name }, permissions: [PrimaryRole], theme = "dark" } = userPayload
console.log(userid,name,PrimaryRole,theme)
*/
let order = {
    orderId: "ORD-99",
    amount: 150.50,
    createdAt: new Date()
};
console.log(JSON.stringify(order))
let jsonStr = JSON.stringify(order)
console.log( JSON.parse(jsonStr))
let parse = JSON.parse(jsonStr)
console.log(parse.createdAt instanceof Date)