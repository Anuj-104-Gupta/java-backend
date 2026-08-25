/*let user = {
    //name: "John",
    surname: "Smith"
}
console.log(user.name, user.surname)
user.name = "Pete"
console.log(user.name, user.surname)
console.log(user)
delete user.name
console.log(user)
let isEmpty = function (obj) {
    for (let i in obj) {
        return false
    }
        return true
}
console.log(isEmpty({}))
console.log(isEmpty(user))
let salaries = {
    John:100,
    Ann:160,
    Pete: 130,
}
if (!isEmpty(salaries)) {
    let sum = 0;
    for (let i in salaries) {
        sum += salaries[i]
    }
    console.log(sum)
}
multiplyNumeric=function(obj){
    for (let i in obj) {
        if (typeof (obj[i]) === 'number') {
            obj[i]=2*obj[i]
        }
    }
}
let user = {name:10,us:15,names:""}
multiplyNumeric(user)
console.log(user)
let user = { name: 'arj' }
let sy = user
console.log(user)
sy.name = 'ads'
console.log(sy,'\n',user)
const user = { name: 'ar' }
user.name = 'pete'
user.as = 10
console.log(user)
let user = {
    name: {First_Name:'Anuj',Last_Name:'Gupta'},
    age: 30
};

let clone = Object.assign({}, user);
clone.name.First_Name = 'Peter'
console.log(clone, user)
let s = structuredClone(user)
s.name.Last_Name = 35
console.log(s,user)

*let user = {name:'Pete',age:25}
let shallowequal = function (obj1, obj2) {
    while True:
    for i in obj1
    }
}

let a=user
let clone = Object.assign({},user)
console.log(shallowequal(clone, user))
console.log(shallowequal(user,a))
let result = { test: undefined }
console.log(result.test === undefined)
let codes = {
    "49": "Germany",
    "41": "Switzerland",
    "44": "Great Britain",
    "1": "USA",
    name: "Country Codes List",
    "-5": "Negative Key",
    "2": "Canada"
};

for (let code in codes) {
    console.log(code);
}*/
