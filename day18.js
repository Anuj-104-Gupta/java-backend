/*function cachingDecorator(func) {
    let cache = new Map();
    return function (...args) {
        let key = args.join(",");
        if (cache.has(key)) {
            return cache.get(key);
        }
        let result = func.call(this, ...args) 
        cache.set(key, result);
        return result;
    }
}
let worker = {
    multiplier: 2,
    compute(min, max) {
        console.log(`Called with ${min}, ${max}`);
        return (min + max) * this.multiplier;
    }
};
worker.compute = cachingDecorator(worker.compute)
console.log(worker.compute(3,5))
console.log(worker.compute(3,5))
function debounce(func, ms) {
    let timerId;
    return function (...args) {
        clearTimeout(timerId)
        timerId = setTimeout(() => {
            func.apply(this,args)
        },ms)
    }

}
let log = (msg) => console.log(`[${new Date().toISOString().slice(17, 23)}] Executed:`, msg);
let debouncedLog = debounce(log, 1000);
debouncedLog("Call 1");
debouncedLog("Call 2");
setTimeout(() => debouncedLog("Call 3"), 200);
setTimeout(() => debouncedLog("Call 4 (Final)"), 500);*/
function throttle(func, ms) {
    let isThrottled = false
    let savedArgs = null
    let savedThis = null
    function wrapper(...args) {
        if (!isThrottled) {
            func.apply(this, args);
            isThrottled = true;
            setTimeout(() => {
                isThrottled = false;
                if (savedArgs) {
                    wrapper.apply(savedThis, savedArgs);
                    savedArgs = savedThis = null;
                }
            }, ms);
        } else {
            savedArgs = args;
            savedThis = this;
        }
    }
    return wrapper;
}
let log = (msg) => console.log(`[+${Date.now() - start}ms] Executed:`, msg);
let start = Date.now();
let throttledLog = throttle(log, 1000);
throttledLog("Call 1 (Immediate)");          
throttledLog("Call 2 (Ignored/Overwritten)");
setTimeout(() => throttledLog("Call 3 (Ignored/Overwritten)"), 300);
setTimeout(() => throttledLog("Call 4 (Trailing)"), 600);           
setTimeout(() => throttledLog("Call 5 (After Cooldown)"), 1500);