/*let user1 = { name: "Alice" }
let user2 = { name: "Bob" }
let map = new Map()
map.set(user1, 5)
map.set(user2, 2)
console.log(map.get(user1))

let arr = ["apple", "banana", "apple", "orange", "banana", "apple"]
let map2 = new Map()
for (i of arr) {
    if (map2.get(i)) {
        map2.set(i, map2.get(i) + 1)
    }
    else {
        map2.set(i,1)
    }
}
console.log(map2)
let ids = [101, 203, 101, 404, 203, 500];
let set = new Set(ids)
console.log(set)*
let ids = [101, 203, 101, 404, 203, 500];
hasCommonElements = function (arr1, arr2) {
    let set = new Set(arr1)
    let c
    for (i of arr2) {
        set.has(i) ? c = 52 : set.add(i)
    }
    return set
}
let ids2 = [101, 203, 101, 404, 203, 500, 800];
console.log(hasCommonElements(ids, ids2))*/
let activeUserSession = new WeakMap()
let tempSession = { sessionId: "xyz-123", userId: 42 };
activeUserSession.set(tempSession, { loginTime: Date.now() })
if (activeUserSession.has(tempSession)) {
    tempSession = null
}