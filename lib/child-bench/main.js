#!/usr/bin/env node
var $1thqi$path = require("path");

var $parcel$global =
typeof globalThis !== 'undefined'
  ? globalThis
  : typeof self !== 'undefined'
  ? self
  : typeof window !== 'undefined'
  ? window
  : typeof global !== 'undefined'
  ? global
  : {};
function $parcel$interopDefault(a) {
  return a && a.__esModule ? a.default : a;
}
var $6a20b7e8ef6a6df0$exports = {};

var $6a20b7e8ef6a6df0$var$$parcel$__dirname = $1thqi$path.resolve(__dirname, "..");
var $279a3dd33d4e12d8$exports = {};
$279a3dd33d4e12d8$exports = function Result() {};



var $34ccc074c7be99a5$exports = {};
"use strict";
if (typeof setImmediate == "function") $34ccc074c7be99a5$exports = function(f) {
    setImmediate(f);
};
else if (typeof process != "undefined" && typeof process.nextTick == "function") $34ccc074c7be99a5$exports = process.nextTick;
else if (typeof window == "undefined" || window.ActiveXObject || !window.postMessage) $34ccc074c7be99a5$exports = function(f) {
    setTimeout(f);
};
else {
    var $34ccc074c7be99a5$var$q = [];
    window.addEventListener("message", function() {
        var i = 0;
        while(i < $34ccc074c7be99a5$var$q.length)try {
            $34ccc074c7be99a5$var$q[i++]();
        } catch (e) {
            $34ccc074c7be99a5$var$q = $34ccc074c7be99a5$var$q.slice(i);
            window.postMessage("tic!", "*");
            throw e;
        }
        $34ccc074c7be99a5$var$q.length = 0;
    }, true);
    $34ccc074c7be99a5$exports = function(fn) {
        if (!$34ccc074c7be99a5$var$q.length) window.postMessage("tic!", "*");
        $34ccc074c7be99a5$var$q.push(fn);
    };
}


class $8deb00add43d290f$export$2e2bcd8739ae039 extends (0, (/*@__PURE__*/$parcel$interopDefault($279a3dd33d4e12d8$exports))) {
    constructor(state, value){
        super();
        this.state = state;
        this.value = value;
    }
    /**
  * give `this` its value
  *
  * @param {x} value
  * @return {this}
  */ write(value) {
        if (this.state == "pending") {
            this.state = "done";
            this.value = value;
            this._onValue && $8deb00add43d290f$var$run(this, this._onValue);
        }
        return this;
    }
    /**
  * give `this` its reason for failure
  *
  * @param {x} reason
  * @return {this}
  */ error(reason) {
        if (this.state == "pending") {
            this.state = "fail";
            this.value = reason;
            this._onError && $8deb00add43d290f$var$run(this, this._onError);
        }
        return this;
    }
    /**
  * access the result of `this` ASAP
  *
  * @param {Function} onValue
  * @param {Function} onError
  * @return {this}
  */ read(onValue, onError) {
        switch(this.state){
            case "done":
                onValue && $8deb00add43d290f$var$runFn(this, onValue);
                break;
            case "fail":
                if (onError) $8deb00add43d290f$var$runFn(this, onError);
                else $8deb00add43d290f$var$rethrow(this.value);
                break;
            default:
                this.listen(onValue, onError || $8deb00add43d290f$var$rethrow);
        }
        return this;
    }
    /**
  * add listeners for the result
  *
  * @param {Function} onValue
  * @param {Function} onError
  * @return {this}
  */ listen(onValue, onError) {
        onValue && $8deb00add43d290f$var$listen(this, "_onValue", onValue);
        onError && $8deb00add43d290f$var$listen(this, "_onError", onError);
    }
}
const $8deb00add43d290f$var$listen = (obj, prop, fn)=>{
    var fns = obj[prop];
    if (!fns) obj[prop] = fn;
    else if (typeof fns == "function") obj[prop] = [
        fns,
        fn
    ];
    else obj[prop].push(fn);
};
/**
 * dispatch to `runFn` on the type of `fns`
 *
 * @param {Function} fns
 * @param {ctx} Result
 * @api private
 */ const $8deb00add43d290f$var$run = (ctx, fns)=>{
    if (typeof fns == "function") $8deb00add43d290f$var$runFn(ctx, fns);
    else for(var i = 0, len = fns.length; i < len;)$8deb00add43d290f$var$runFn(ctx, fns[i++]);
};
/**
 * run `fn` and re-throw any errors with a clean
 * stack to ensure they aren't caught unwittingly.
 * since readers are sometimes run now and sometimes
 * later the following would be non-deterministic
 *
 *   try {
 *     result.read(() => {
 *       throw new Error('boom')
 *     })
 *   } catch (e) {
 *     // if result is "done" boom is caught, while
 *     // if result is "pending" it won't be caught
 *   }
 *
 * @param {Result} ctx
 * @param {Function} fn
 */ const $8deb00add43d290f$var$runFn = (ctx, fn)=>{
    try {
        fn(ctx.value);
    } catch (e) {
        $8deb00add43d290f$var$rethrow(e);
    }
};
const $8deb00add43d290f$var$rethrow = (error)=>(0, (/*@__PURE__*/$parcel$interopDefault($34ccc074c7be99a5$exports)))(()=>{
        throw error;
    });


const $878f0b1c3bb3f065$var$toString = {}.toString;
const $878f0b1c3bb3f065$var$DomNode = typeof window != "undefined" ? window.Node : Function // could be any function
;
/**
 * Return the type of `val`.
 *
 * @param {Mixed} val
 * @return {String}
 * @api public
 */ function $878f0b1c3bb3f065$var$type(x) {
    var type = typeof x;
    if (type != "object") return type;
    type = $878f0b1c3bb3f065$export$b14ad400b1d09e0f[$878f0b1c3bb3f065$var$toString.call(x)];
    if (type == "object") {
        // in case they have been polyfilled
        if (x instanceof Map) return "map";
        if (x instanceof Set) return "set";
        return "object";
    }
    if (type) return type;
    if (x instanceof $878f0b1c3bb3f065$var$DomNode) switch(x.nodeType){
        case 1:
            return "element";
        case 3:
            return "text-node";
        case 9:
            return "document";
        case 11:
            return "document-fragment";
        default:
            return "dom-node";
    }
}
const $878f0b1c3bb3f065$export$b14ad400b1d09e0f = {
    "[object Function]": "function",
    "[object Date]": "date",
    "[object RegExp]": "regexp",
    "[object Arguments]": "arguments",
    "[object Array]": "array",
    "[object Set]": "set",
    "[object String]": "string",
    "[object Null]": "null",
    "[object Undefined]": "undefined",
    "[object Number]": "number",
    "[object Boolean]": "boolean",
    "[object Object]": "object",
    "[object Map]": "map",
    "[object Text]": "text-node",
    "[object Uint8Array]": "bit-array",
    "[object Uint16Array]": "bit-array",
    "[object Uint32Array]": "bit-array",
    "[object Uint8ClampedArray]": "bit-array",
    "[object Error]": "error",
    "[object FormData]": "form-data",
    "[object File]": "file",
    "[object Blob]": "blob"
};
var $878f0b1c3bb3f065$export$2e2bcd8739ae039 = $878f0b1c3bb3f065$var$type;


class $227b63e44d3acaac$export$2e2bcd8739ae039 extends (0, $8deb00add43d290f$export$2e2bcd8739ae039) {
    /**
  * Create a Result for a transformation of the value
  * of `this` Result
  *
  * @param  {Function} onValue
  * @param  {Function} onError
  * @return {Result}
  */ then(onValue, onError) {
        switch(this.state){
            case "fail":
                onValue = onError // falls through
                ;
            case "done":
                if (!onValue) return this;
                try {
                    return $227b63e44d3acaac$export$8c14e57e778d3873(onValue.call(this, this.value));
                } catch (e) {
                    return $227b63e44d3acaac$export$7ab64d539530aa6c(e);
                }
            default:
                const x = $227b63e44d3acaac$export$264e3233dc30e054();
                this.listen($227b63e44d3acaac$var$handle(x, onValue, "write", this), $227b63e44d3acaac$var$handle(x, onError, "error", this));
                return x;
        }
    }
    /**
  * Create a child Result destined to fulfill with `value`
  *   return result.then(function(value){
  *     // some side effect
  *   }).yield(e)
  *
  * @param  {x} value
  * @return {Result}
  */ yield(value) {
        return this.then(()=>value);
    }
    /**
  * return a Result for `this[attr]`
  *
  * @param {String} attr
  * @return {Result}
  */ get(attr) {
        return this.then((obj)=>obj[attr]);
    }
}
const $227b63e44d3acaac$export$7ab64d539530aa6c = (reason)=>new $227b63e44d3acaac$export$2e2bcd8739ae039("fail", reason);
const $227b63e44d3acaac$export$4997ffc0176396a6 = (value)=>new $227b63e44d3acaac$export$2e2bcd8739ae039("done", value);
const $227b63e44d3acaac$export$264e3233dc30e054 = ()=>new $227b63e44d3acaac$export$2e2bcd8739ae039("pending");
const $227b63e44d3acaac$export$8c14e57e778d3873 = (value)=>{
    if (!(value instanceof (0, (/*@__PURE__*/$parcel$interopDefault($279a3dd33d4e12d8$exports))))) return $227b63e44d3acaac$var$isPromise(value) ? $227b63e44d3acaac$export$327e77ccbb4685d0(value) : $227b63e44d3acaac$export$4997ffc0176396a6(value);
    if (value instanceof $227b63e44d3acaac$export$2e2bcd8739ae039) return value;
    switch(value.state){
        case "done":
            return $227b63e44d3acaac$export$4997ffc0176396a6(value.value);
        case "fail":
            return $227b63e44d3acaac$export$7ab64d539530aa6c(value.value);
    }
    const result = $227b63e44d3acaac$export$264e3233dc30e054();
    value.listen((value)=>result.write(value), (error)=>result.error(error));
    return result;
};
const $227b63e44d3acaac$export$327e77ccbb4685d0 = (promise)=>{
    const result = $227b63e44d3acaac$export$264e3233dc30e054();
    promise.then((value)=>result.write(value), (error)=>result.error(error));
    return result;
};
/**
 * create a function which will propagate a value/error
 * onto `result` when called. If `fn` is present it
 * will transform the value/error before assigning the
 * result to `result`
 *
 * @param {Function} result
 * @param {Function} fn
 * @param {String} method
 * @return {Function}
 * @api private
 */ const $227b63e44d3acaac$var$handle = (result, fn, method, ctx)=>typeof fn != "function" ? (x)=>result[method](x) : (x)=>{
        try {
            $227b63e44d3acaac$export$c9b234447cf4ef7c(fn.call(ctx, x), result);
        } catch (e) {
            result.error(e);
        }
    };
const $227b63e44d3acaac$export$a55877ca9db47377 = (value, onValue, onError)=>{
    if (value instanceof (0, (/*@__PURE__*/$parcel$interopDefault($279a3dd33d4e12d8$exports)))) switch(value.state){
        case "fail":
            if (!onError) return value;
            onValue = onError;
            value = value.value;
            break;
        case "done":
            value = value.value;
            break;
        default:
            const x = $227b63e44d3acaac$export$264e3233dc30e054();
            value.listen($227b63e44d3acaac$var$handle(x, onValue, "write"), $227b63e44d3acaac$var$handle(x, onError, "error"));
            // unbox if possible
            return x.state == "done" ? x.value : x;
    }
    if ($227b63e44d3acaac$var$isPromise(value)) return value.then(onValue, onError);
    if (!onValue) return value;
    try {
        return onValue(value);
    } catch (e) {
        return $227b63e44d3acaac$export$7ab64d539530aa6c(e);
    }
};
const $227b63e44d3acaac$export$aafa59e2e03f2942 = (value, onValue, onError)=>{
    if (value instanceof (0, (/*@__PURE__*/$parcel$interopDefault($279a3dd33d4e12d8$exports)))) value.read(onValue, onError);
    else onValue(value);
};
const $227b63e44d3acaac$export$c9b234447cf4ef7c = (a, b)=>{
    if (a instanceof (0, (/*@__PURE__*/$parcel$interopDefault($279a3dd33d4e12d8$exports)))) switch(a.state){
        case "done":
            b.write(a.value);
            break;
        case "fail":
            b.error(a.value);
            break;
        default:
            a.listen((value)=>b.write(value), (error)=>b.error(error));
    }
    else if ($227b63e44d3acaac$var$isPromise(a)) a.then((value)=>b.write(value), (error)=>b.error(error));
    else b.write(a);
};
// thanks to babel `x instanceof Promise` is unreliable
const $227b63e44d3acaac$var$isPromise = (value)=>value && typeof value.then == "function";
const $227b63e44d3acaac$export$c1d3dacf4f169228 = (value)=>{
    if (!(value instanceof (0, (/*@__PURE__*/$parcel$interopDefault($279a3dd33d4e12d8$exports))))) return value;
    if (value.state == "done") return value.value;
    if (value.state == "fail") throw value.value;
    throw new Error("can't unbox a pending result");
};
const $227b63e44d3acaac$export$920fedc040fde199 = (value)=>{
    if (!(value instanceof (0, (/*@__PURE__*/$parcel$interopDefault($279a3dd33d4e12d8$exports))))) return value;
    if (value.state == "done") return value.value;
    if (value.state == "fail") throw value.value;
    return value;
};
const $227b63e44d3acaac$var$memoize = (fn)=>(value, seen = new Map)=>{
        if (seen.has(value)) return seen.get(value);
        return fn(value, seen);
    };
const $227b63e44d3acaac$export$3e865149d374c151 = $227b63e44d3acaac$var$memoize((value, seen)=>{
    if (value instanceof $227b63e44d3acaac$export$2e2bcd8739ae039) return value.then((v)=>$227b63e44d3acaac$export$3e865149d374c151(v, seen));
    if ($227b63e44d3acaac$var$isPromise(value)) return $227b63e44d3acaac$export$a55877ca9db47377($227b63e44d3acaac$export$327e77ccbb4685d0(value), (v)=>$227b63e44d3acaac$export$3e865149d374c151(v, seen));
    const fn = $227b63e44d3acaac$export$3e865149d374c151[(0, $878f0b1c3bb3f065$export$2e2bcd8739ae039)(value)];
    return fn ? fn(value, seen) : value;
});
$227b63e44d3acaac$export$3e865149d374c151.object = (value, seen)=>{
    const copy = Object.create(value);
    seen.set(value, copy);
    return Object.keys(value).reduce((copy, key)=>$227b63e44d3acaac$export$a55877ca9db47377(copy, (copy)=>$227b63e44d3acaac$export$a55877ca9db47377($227b63e44d3acaac$export$3e865149d374c151(value[key], seen), (value)=>{
                copy[key] = value;
                return copy;
            })), copy);
};
$227b63e44d3acaac$export$3e865149d374c151.array = (values, seen)=>{
    const copy = new Array(values.length);
    seen.set(values, copy);
    return values.reduce((copy, value, index)=>$227b63e44d3acaac$export$a55877ca9db47377(copy, (copy)=>$227b63e44d3acaac$export$a55877ca9db47377($227b63e44d3acaac$export$3e865149d374c151(value, seen), (value)=>{
                copy[index] = value;
                return copy;
            })), copy);
};
class $227b63e44d3acaac$export$85f6557964517f1a extends $227b63e44d3acaac$export$2e2bcd8739ae039 {
    constructor(fn){
        super("pending");
        this.onNeed = fn;
        this.needed = false;
    }
    /**
  * add a trigger aspect to listen. This aspect ensures
  * `onNeed` is called the first time someone reads from
  * the Deferred result
  *
  * @param {Function} method
  * @return {Function}
  * @api private
  */ listen(onValue, onError) {
        super.listen(onValue, onError);
        if (this.needed === false) {
            this.needed = true;
            try {
                $227b63e44d3acaac$export$c9b234447cf4ef7c(this.onNeed(), this);
            } catch (e) {
                this.error(e);
            }
        }
    }
}
const $227b63e44d3acaac$export$260e5c0943f31606 = (onNeed)=>{
    switch(onNeed.length){
        case 2:
            return new $227b63e44d3acaac$export$85f6557964517f1a(function() {
                const res = $227b63e44d3acaac$export$264e3233dc30e054();
                onNeed.call(this, (v)=>res.write(v), (e)=>res.error(e));
                return res;
            });
        case 1:
            return new $227b63e44d3acaac$export$85f6557964517f1a(function() {
                const result = $227b63e44d3acaac$export$264e3233dc30e054();
                onNeed.call(this, (error, value)=>{
                    if (error != null) result.error(error);
                    else result.write(value);
                });
                return result;
            });
        default:
            return new $227b63e44d3acaac$export$85f6557964517f1a(onNeed);
    }
};


var $6a20b7e8ef6a6df0$require$Result = $227b63e44d3acaac$export$2e2bcd8739ae039;
/**
 * Benchmark constructor.
 *
 * @param {String} name
 * @param {Function} fn
 * @constructor
 */ function $6a20b7e8ef6a6df0$var$Benchmark(name, fn) {
    this._name = name;
    this._fn = fn;
    this._async = fn.length > 1;
}
/**
 * Set a reporter.
 *
 * @type {Object} reporter
 * @api public
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.reporter = function(reporter) {
    if (typeof reporter == "string") this._reporter = new (require($6a20b7e8ef6a6df0$var$$parcel$__dirname + "/reporters/" + reporter));
    else if (typeof reporter == "function") this._reporter = {
        report: reporter
    };
    else if (typeof reporter == "object") this._reporter = reporter;
    else throw new Error("invalid reporter type: " + typeof reporter);
    return this;
};
/**
 * Delegate report to the reporter.
 *
 * @api private
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.report = function(res) {
    this._reporter.report(res.name, res.total, res.iterations);
};
/**
 * Run the benchmark and provide the data to the reporter
 *
 * @param {Number} iterations
 * @api public
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.run = function(iterations) {
    if (this._async) return this.do(iterations).then(this.report.bind(this));
    else this.report(this.do(iterations));
};
/**
 * Run the benchmark and return the data
 *
 * @param {Number} iterations
 * @api public
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.do = function(iterations) {
    if (iterations < 0) throw new Error("can't do " + iterations + " iterations");
    var method = this._async ? "async" : "sync";
    return this[method](iterations, this._fn);
};
/**
 * Start the timer.
 *
 * @api private
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.start = function() {
    this._start = process.hrtime();
};
/**
 * Stop the timer.
 *
 * @api private
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.stop = function() {
    this._end = process.hrtime(this._start);
};
/**
 * Calculate the benchmark result.
 *
 * @returns {Number}
 * @api private
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.result = function() {
    return {
        name: this._name,
        total: this._end[0] * 1e9 + this._end[1],
        iterations: this._iterations
    };
};
/**
 * Run synchronous benchmark.
 *
 * @param {Number} iterations
 * @param {Function} function to be benchmarked
 * @returns {Object} results
 * @api private
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.sync = function(iterations, fn) {
    this._iterations = iterations;
    this.start();
    for(var i = 1; i <= iterations; i++)fn(i);
    this.stop();
    return this.result();
};
/**
 * Run asynchronous benchmark in parallel.
 *
 * @param {Number} iterations
 * @param {Function} function to be benchmarked
 * @api public
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.parallel = function(iterations, fn) {
    this._iterations = iterations;
    var pending = iterations;
    var self = this;
    var result = new $6a20b7e8ef6a6df0$require$Result("pending");
    if (iterations <= 0) done();
    this.start();
    try {
        for(var i = 1; i <= iterations; i++)fn(i, done);
    } catch (e) {
        result.error(e);
    }
    function done(e) {
        if (e) return result.error(e);
        if (--pending <= 0) {
            self.stop();
            result.write(self.result());
        }
    }
    return result;
};
/**
 * Run asynchronous benchmark sequentially.
 *
 * @param {Number} iterations
 * @param {Function} function to be benchmarked
 * @api private
 */ $6a20b7e8ef6a6df0$var$Benchmark.prototype.async = function(iterations, fn) {
    this._iterations = iterations;
    var self = this;
    var i = 1;
    var result = new $6a20b7e8ef6a6df0$require$Result("pending");
    var setImm = typeof setImmediate !== "undefined" ? setImmediate : process.nextTick;
    function next(e) {
        if (e) return result.error(e);
        if (++i > iterations) {
            self.stop();
            result.write(self.result());
        } else setImm(run);
    }
    function run() {
        try {
            fn(i, next);
        } catch (e) {
            result.error(e);
        }
    }
    this.start();
    run();
    return result;
};
/**
 * Expose `Benchmark`.
 */ $6a20b7e8ef6a6df0$exports = $6a20b7e8ef6a6df0$var$Benchmark;



var $23de9a7778574f66$require$when = $227b63e44d3acaac$export$a55877ca9db47377;
var $23de9a7778574f66$var$imp = process.env.subject;
var $23de9a7778574f66$var$args = process.argv.slice(2);
var $23de9a7778574f66$var$target = $23de9a7778574f66$var$args.shift();
var $23de9a7778574f66$var$before = function() {};
/**
 * allow benchmark to set a function to be called
 * before each run. NB: not before each iteration
 */ $parcel$global.before = function(fn) {
    $23de9a7778574f66$var$before = fn;
};
// load implementation into the global namespace
if ($23de9a7778574f66$var$imp && /(\w+):(.+)/.exec($23de9a7778574f66$var$imp)) $parcel$global[RegExp.$1] = require(RegExp.$2);
// make args available as $1, $2, ...
$23de9a7778574f66$var$args.forEach(function(arg, i) {
    if (!isNaN(Number(arg))) arg = Number(arg);
    $parcel$global["$" + (i + 1)] = arg;
});
/**
 * allow setting benchmark with a call to `run`
 */ var $23de9a7778574f66$var$ƒ;
$parcel$global.run = function(fn) {
    $23de9a7778574f66$var$ƒ = fn;
};
// load benchmark
var $23de9a7778574f66$var$ex = require($23de9a7778574f66$var$target);
if (!$23de9a7778574f66$var$ƒ) $23de9a7778574f66$var$ƒ = $23de9a7778574f66$var$ex;
if (typeof $23de9a7778574f66$var$ƒ != "function") throw new Error("invalid bench: " + $23de9a7778574f66$var$target);
/**
 * handle incoming request from the parent process
 */ process.on("message", function(msg) {
    if (msg.type == "run") {
        if ($23de9a7778574f66$var$before) {
            // async
            if ($23de9a7778574f66$var$before.length > 1) return $23de9a7778574f66$var$before(msg.times, function(err) {
                if (err) throw err;
                $23de9a7778574f66$var$run(msg.id, msg.times);
            });
            // sync
            $23de9a7778574f66$var$before(msg.times);
        }
        $23de9a7778574f66$var$run(msg.id, msg.times);
    } else throw new Error("strange message " + JSON.stringify(msg));
});
/**
 * execute the benchmark
 *
 * @param {String} id
 * @param {Number} iters
 */ function $23de9a7778574f66$var$run(id, iters) {
    var bench = new $6a20b7e8ef6a6df0$exports(id, $23de9a7778574f66$var$ƒ);
    try {
        $23de9a7778574f66$require$when(bench.do(iters), send, error);
    } catch (e) {
        error(e);
    }
    function send(result) {
        process.send({
            type: "result",
            value: result,
            id: id
        });
    }
    function error(e) {
        process.send({
            type: "error",
            value: {
                message: e.message,
                stack: e.stack
            },
            id: id
        });
    }
}


//# sourceMappingURL=main.js.map
