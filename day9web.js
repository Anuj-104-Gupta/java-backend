/*let calculator={}
calculator.sum = function (user) {
    return (user.a + user.b)
}
calculator.read = function (user) {
    let a = prompt("Enter the 1st value")
    let b = prompt("Enter the 2nd value")
    user.a = +a
    user.b = +b
}
calculator.mul = function (user) {
    return (user.a * user.b)
}
calculator.read(calculator)
alert(calculator.mul(calculator))
alert(calculator.sum(calculator))
function Calculator() {
    this.read = function () {
        let a = prompt("Enter the 1st value")
        let b = prompt("Enter the 2nd value")
        this.a = +a
        this.b = +b
    }
    this.sum = function () {
        return (this.a + this.b)
    }
    this.mul = function () {
        return(this.a *this.b)
    }
}
let calculator = new Calculator;
calculator.read()
alert("Sum=" + calculator.sum());
alert("Mul=" + calculator.mul());
ladder = {
    step: 0,
    up() {
        this.step++;
        return this;
    },
    down() {
        this.step--;
        return this;
    },
    showStep() {
        alert(this.step);
        return this;
    }
};

ladder.up().up().down().showStep().down().showStep();
*/
function Accumulator(startingValue) {
    this.value= startingValue
    this.read = function () {
        this.value+=+prompt("How much to add",0)
    }
}
let accumulator= new Accumulator(1);
accumulator.read()
accumulator.read()
alert(accumulator.value);