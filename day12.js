let emoji = "😂";
console.log(emoji.length)
console.log(emoji.charCodeAt(0))
console.log(emoji.codePointAt(0))
let x = emoji.codePointAt(0)
console.log(String.fromCodePoint(x))
getTrueLength = function (str) {
    let len = 0;
    for (let i of str) { len++ }
    console.log(len)
}
function reverseUnicodeString(str) {
    return [...str].reverse().join('');
}
/*let raw = "   user.name+tag@DOMAIN.COM  \n\t";
console.log(raw.trim())
console.log(raw.toLowerCase())
let c=raw.toLowerCase()
console.log(c.includes("@domain.com"))
console.log(raw.indexOf("@"))
let s=raw.indexOf("@")
console.log(raw.slice(s))
*/
getTrueLength(emoji)