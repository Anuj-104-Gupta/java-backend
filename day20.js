/*function createSecureUser(id, Username) {
    const user = { Username };
    Object.defineProperty(user, 'id',{
        value: id,
        writable: false,
        enumerable: true,
        configurable: false
    });
    Object.defineProperty(user, '_token', {
        value: 'token_' + id,
        writable: true,
        enumerable: false,
        configurable: true
    });
    return user;
}
const u = createSecureUser(101, 'ada');
console.log(Object.keys(u))
try {
    u.id = 200;
    console.log(u.id)
}
finally {
    console.log("END")
}*/
const Temperature = {
    _celsius: 0,

    get celsius() {
        return this._celsius;
    },

    set celsius(val) {
        if (val < -273.15) {
            throw new RangeError('Temperature below absolute zero (-273.15°C)');
        }
        this._celsius = val;
    },

    get fahrenheit() {
        return (this._celsius * 9) / 5 + 32;
    },

    set fahrenheit(val) {
        const converted = (val - 32) * (5 / 9);
        if (converted < -273.15) {
            throw new RangeError('Temperature below absolute zero (-459.67°F)');
        }
        this._celsius = converted;
    }
};

// Hide the internal backing field from iteration
Object.defineProperty(Temperature, '_celsius', {
    enumerable: false
});

// Tests
Temperature.celsius = 25;
console.log('Fahrenheit:', Temperature.fahrenheit); // 77

Temperature.fahrenheit = 212;
console.log('Celsius:', Temperature.celsius); // 100

console.log('Visible keys:', Object.keys(Temperature)); // ['celsius', 'fahrenheit']

try {
    Temperature.celsius = -300;
} catch (err) {
    console.log('Caught error:', err.message);
}
