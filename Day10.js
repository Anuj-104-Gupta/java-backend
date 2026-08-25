/*let idAgain = Symbol.for("id");
let id = Symbol.for("id");
//console.log(id)
console.log(idAgain===id)
let user = { address:" sd" }
//errorconsole.log(user.getBio())
console.log(user?.getBio?.())
console.log(user?.["address"])
let user = {name:"Mark",Age:43}
let id = Symbol("id")
user[id] = 78
for (i in user){
    console.log(i, user[i])
}
console.log(user.id, user[id])
console.log(id.toString())*/
let CartItem={ name:'Table', Price:1500, Quantity:5,
[Symbol.toPrimitive](hint){
    return hint == "string" ? `{name:"${this.name}",quantity:${this.Quantity}}` : this.Quantity * this.Price
}
}
console.log(CartItem)
console.log(+CartItem)