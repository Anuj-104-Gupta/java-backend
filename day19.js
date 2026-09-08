function partial(func, ...argsBound) {
    return function (...args) {
        return func.call(this, ...argsBound, ...args);
    };
}
let user = {
    name: "Cipher",
    greet(greeting, punctuation) {
        return `${greeting}, ${this.name}${punctuation}`;
    }
};
user.sayHello = partial(user.greet, "Hello");
console.log(user.sayHello("!"));

