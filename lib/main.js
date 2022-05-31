var $gOD8u$path = require("path");
var $gOD8u$child_process = require("child_process");
var $gOD8u$crypto = require("crypto");

function $parcel$interopDefault(a) {
  return a && a.__esModule ? a.default : a;
}
function $parcel$export(e, n, v, s) {
  Object.defineProperty(e, n, {get: v, set: s, enumerable: true, configurable: true});
}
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
var $parcel$modules = {};
var $parcel$inits = {};

var parcelRequire = $parcel$global["parcelRequire0a1e"];
if (parcelRequire == null) {
  parcelRequire = function(id) {
    if (id in $parcel$modules) {
      return $parcel$modules[id].exports;
    }
    if (id in $parcel$inits) {
      var init = $parcel$inits[id];
      delete $parcel$inits[id];
      var module = {id: id, exports: {}};
      $parcel$modules[id] = module;
      init.call(module.exports, module, module.exports);
      return module.exports;
    }
    var err = new Error("Cannot find module '" + id + "'");
    err.code = 'MODULE_NOT_FOUND';
    throw err;
  };

  parcelRequire.register = function register(id, init) {
    $parcel$inits[id] = init;
  };

  $parcel$global["parcelRequire0a1e"] = parcelRequire;
}
parcelRequire.register("dyJh4", function(module, exports) {

var $9df191e685c537b3$var$__dirname1 = $gOD8u$path.resolve(__dirname, "child-bench");

var $9df191e685c537b3$require$fork = $gOD8u$child_process.fork;

var $bdN76 = parcelRequire("bdN76");
var $9df191e685c537b3$require$Result = $bdN76.default;

var $4gS2l = parcelRequire("4gS2l");
var $9df191e685c537b3$var$runner = $9df191e685c537b3$var$__dirname1 + "/main.js";
/**
 * create benchmark that runs in a separate process
 * implements a similar API to benchmark.js
 *
 * @param {String} name
 * @param {String} file absolute path
 * @param {Object} [opts]
 */ function $9df191e685c537b3$var$ChildBench(name, file, opts) {
    opts || (opts = {});
    var args = [
        file
    ];
    var options = {};
    // extra process arguments
    if (opts.args) args.push.apply(args, opts.args);
    // bench subject
    if (opts.subject) options.env = {
        subject: opts.subject
    };
    var reqs = this.requests = {};
    this.child = $9df191e685c537b3$require$fork($9df191e685c537b3$var$runner, args, options).on("message", function(msg) {
        var result = reqs[msg.id];
        msg.value.name = name;
        switch(msg.type){
            case "result":
                result.write(msg.value);
                break;
            case "error":
                var err = new Error(msg.value.message);
                err.stack = msg.value.stack;
                result.error(err);
                break;
            default:
                throw new Error("unknown message " + JSON.stringify(msg));
        }
    })// clean up
    .on("exit", function(code) {
        if (code > 0) process.exit(code);
    });
}
/**
 * run the benchmark `iters` times
 *
 * @param {Number} [iters=1000]
 * @return {Promise} for the timing info
 */ $9df191e685c537b3$var$ChildBench.prototype.do = function(iters) {
    var reqID = $4gS2l();
    var result = this.requests[reqID] = new $9df191e685c537b3$require$Result("pending");
    this.child.send({
        type: "run",
        id: reqID,
        times: iters || 1000
    });
    return result;
};
/**
 * clean up the child process
 */ $9df191e685c537b3$var$ChildBench.prototype.close = function() {
    this.child.disconnect();
    this.child.kill("SIGKILL");
};
module.exports = $9df191e685c537b3$var$ChildBench;

});
parcelRequire.register("bdN76", function(module, exports) {

$parcel$export(module.exports, "default", () => $82b7018940ae2e5d$export$2e2bcd8739ae039);
$parcel$export(module.exports, "when", () => $82b7018940ae2e5d$export$a55877ca9db47377);

var $aSFhD = parcelRequire("aSFhD");

var $gL7Hb = parcelRequire("gL7Hb");

var $lmY23 = parcelRequire("lmY23");
class $82b7018940ae2e5d$export$2e2bcd8739ae039 extends (0, $gL7Hb.default) {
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
                    return $82b7018940ae2e5d$export$8c14e57e778d3873(onValue.call(this, this.value));
                } catch (e) {
                    return $82b7018940ae2e5d$export$7ab64d539530aa6c(e);
                }
            default:
                const x = $82b7018940ae2e5d$export$264e3233dc30e054();
                this.listen($82b7018940ae2e5d$var$handle(x, onValue, "write", this), $82b7018940ae2e5d$var$handle(x, onError, "error", this));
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
const $82b7018940ae2e5d$export$7ab64d539530aa6c = (reason)=>new $82b7018940ae2e5d$export$2e2bcd8739ae039("fail", reason);
const $82b7018940ae2e5d$export$4997ffc0176396a6 = (value)=>new $82b7018940ae2e5d$export$2e2bcd8739ae039("done", value);
const $82b7018940ae2e5d$export$264e3233dc30e054 = ()=>new $82b7018940ae2e5d$export$2e2bcd8739ae039("pending");
const $82b7018940ae2e5d$export$8c14e57e778d3873 = (value1)=>{
    if (!(value1 instanceof (0, (/*@__PURE__*/$parcel$interopDefault($aSFhD))))) return $82b7018940ae2e5d$var$isPromise(value1) ? $82b7018940ae2e5d$export$327e77ccbb4685d0(value1) : $82b7018940ae2e5d$export$4997ffc0176396a6(value1);
    if (value1 instanceof $82b7018940ae2e5d$export$2e2bcd8739ae039) return value1;
    switch(value1.state){
        case "done":
            return $82b7018940ae2e5d$export$4997ffc0176396a6(value1.value);
        case "fail":
            return $82b7018940ae2e5d$export$7ab64d539530aa6c(value1.value);
    }
    const result = $82b7018940ae2e5d$export$264e3233dc30e054();
    value1.listen((value)=>result.write(value), (error)=>result.error(error));
    return result;
};
const $82b7018940ae2e5d$export$327e77ccbb4685d0 = (promise)=>{
    const result = $82b7018940ae2e5d$export$264e3233dc30e054();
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
 */ const $82b7018940ae2e5d$var$handle = (result, fn, method, ctx)=>typeof fn != "function" ? (x)=>result[method](x) : (x)=>{
        try {
            $82b7018940ae2e5d$export$c9b234447cf4ef7c(fn.call(ctx, x), result);
        } catch (e) {
            result.error(e);
        }
    };
const $82b7018940ae2e5d$export$a55877ca9db47377 = (value, onValue, onError)=>{
    if (value instanceof (0, (/*@__PURE__*/$parcel$interopDefault($aSFhD)))) switch(value.state){
        case "fail":
            if (!onError) return value;
            onValue = onError;
            value = value.value;
            break;
        case "done":
            value = value.value;
            break;
        default:
            const x = $82b7018940ae2e5d$export$264e3233dc30e054();
            value.listen($82b7018940ae2e5d$var$handle(x, onValue, "write"), $82b7018940ae2e5d$var$handle(x, onError, "error"));
            // unbox if possible
            return x.state == "done" ? x.value : x;
    }
    if ($82b7018940ae2e5d$var$isPromise(value)) return value.then(onValue, onError);
    if (!onValue) return value;
    try {
        return onValue(value);
    } catch (e) {
        return $82b7018940ae2e5d$export$7ab64d539530aa6c(e);
    }
};
const $82b7018940ae2e5d$export$aafa59e2e03f2942 = (value, onValue, onError)=>{
    if (value instanceof (0, (/*@__PURE__*/$parcel$interopDefault($aSFhD)))) value.read(onValue, onError);
    else onValue(value);
};
const $82b7018940ae2e5d$export$c9b234447cf4ef7c = (a, b)=>{
    if (a instanceof (0, (/*@__PURE__*/$parcel$interopDefault($aSFhD)))) switch(a.state){
        case "done":
            b.write(a.value);
            break;
        case "fail":
            b.error(a.value);
            break;
        default:
            a.listen((value)=>b.write(value), (error)=>b.error(error));
    }
    else if ($82b7018940ae2e5d$var$isPromise(a)) a.then((value)=>b.write(value), (error)=>b.error(error));
    else b.write(a);
};
// thanks to babel `x instanceof Promise` is unreliable
const $82b7018940ae2e5d$var$isPromise = (value)=>value && typeof value.then == "function";
const $82b7018940ae2e5d$export$c1d3dacf4f169228 = (value)=>{
    if (!(value instanceof (0, (/*@__PURE__*/$parcel$interopDefault($aSFhD))))) return value;
    if (value.state == "done") return value.value;
    if (value.state == "fail") throw value.value;
    throw new Error("can't unbox a pending result");
};
const $82b7018940ae2e5d$export$920fedc040fde199 = (value)=>{
    if (!(value instanceof (0, (/*@__PURE__*/$parcel$interopDefault($aSFhD))))) return value;
    if (value.state == "done") return value.value;
    if (value.state == "fail") throw value.value;
    return value;
};
const $82b7018940ae2e5d$var$memoize = (fn)=>(value, seen = new Map)=>{
        if (seen.has(value)) return seen.get(value);
        return fn(value, seen);
    };
const $82b7018940ae2e5d$export$3e865149d374c151 = $82b7018940ae2e5d$var$memoize((value, seen)=>{
    if (value instanceof $82b7018940ae2e5d$export$2e2bcd8739ae039) return value.then((v)=>$82b7018940ae2e5d$export$3e865149d374c151(v, seen));
    if ($82b7018940ae2e5d$var$isPromise(value)) return $82b7018940ae2e5d$export$a55877ca9db47377($82b7018940ae2e5d$export$327e77ccbb4685d0(value), (v)=>$82b7018940ae2e5d$export$3e865149d374c151(v, seen));
    const fn = $82b7018940ae2e5d$export$3e865149d374c151[(0, $lmY23.default)(value)];
    return fn ? fn(value, seen) : value;
});
$82b7018940ae2e5d$export$3e865149d374c151.object = (value2, seen)=>{
    const copy1 = Object.create(value2);
    seen.set(value2, copy1);
    return Object.keys(value2).reduce((copy2, key)=>$82b7018940ae2e5d$export$a55877ca9db47377(copy2, (copy)=>$82b7018940ae2e5d$export$a55877ca9db47377($82b7018940ae2e5d$export$3e865149d374c151(value2[key], seen), (value)=>{
                copy[key] = value;
                return copy;
            })), copy1);
};
$82b7018940ae2e5d$export$3e865149d374c151.array = (values, seen)=>{
    const copy3 = new Array(values.length);
    seen.set(values, copy3);
    return values.reduce((copy4, value3, index)=>$82b7018940ae2e5d$export$a55877ca9db47377(copy4, (copy)=>$82b7018940ae2e5d$export$a55877ca9db47377($82b7018940ae2e5d$export$3e865149d374c151(value3, seen), (value)=>{
                copy[index] = value;
                return copy;
            })), copy3);
};
class $82b7018940ae2e5d$export$85f6557964517f1a extends $82b7018940ae2e5d$export$2e2bcd8739ae039 {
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
                $82b7018940ae2e5d$export$c9b234447cf4ef7c(this.onNeed(), this);
            } catch (e) {
                this.error(e);
            }
        }
    }
}
const $82b7018940ae2e5d$export$260e5c0943f31606 = (onNeed)=>{
    switch(onNeed.length){
        case 2:
            return new $82b7018940ae2e5d$export$85f6557964517f1a(function() {
                const res = $82b7018940ae2e5d$export$264e3233dc30e054();
                onNeed.call(this, (v)=>res.write(v), (e)=>res.error(e));
                return res;
            });
        case 1:
            return new $82b7018940ae2e5d$export$85f6557964517f1a(function() {
                const result = $82b7018940ae2e5d$export$264e3233dc30e054();
                onNeed.call(this, (error, value)=>{
                    if (error != null) result.error(error);
                    else result.write(value);
                });
                return result;
            });
        default:
            return new $82b7018940ae2e5d$export$85f6557964517f1a(onNeed);
    }
};

});
parcelRequire.register("aSFhD", function(module, exports) {
module.exports = function Result() {};

});

parcelRequire.register("gL7Hb", function(module, exports) {

$parcel$export(module.exports, "default", () => $c337014b321c4395$export$2e2bcd8739ae039);

var $aSFhD = parcelRequire("aSFhD");

var $8nOcq = parcelRequire("8nOcq");
class $c337014b321c4395$export$2e2bcd8739ae039 extends (0, (/*@__PURE__*/$parcel$interopDefault($aSFhD))) {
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
            this._onValue && $c337014b321c4395$var$run(this, this._onValue);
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
            this._onError && $c337014b321c4395$var$run(this, this._onError);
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
                onValue && $c337014b321c4395$var$runFn(this, onValue);
                break;
            case "fail":
                if (onError) $c337014b321c4395$var$runFn(this, onError);
                else $c337014b321c4395$var$rethrow(this.value);
                break;
            default:
                this.listen(onValue, onError || $c337014b321c4395$var$rethrow);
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
        onValue && $c337014b321c4395$var$listen(this, "_onValue", onValue);
        onError && $c337014b321c4395$var$listen(this, "_onError", onError);
    }
}
const $c337014b321c4395$var$listen = (obj, prop, fn)=>{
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
 */ const $c337014b321c4395$var$run = (ctx, fns)=>{
    if (typeof fns == "function") $c337014b321c4395$var$runFn(ctx, fns);
    else for(var i = 0, len = fns.length; i < len;)$c337014b321c4395$var$runFn(ctx, fns[i++]);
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
 */ const $c337014b321c4395$var$runFn = (ctx, fn)=>{
    try {
        fn(ctx.value);
    } catch (e) {
        $c337014b321c4395$var$rethrow(e);
    }
};
const $c337014b321c4395$var$rethrow = (error)=>(0, (/*@__PURE__*/$parcel$interopDefault($8nOcq)))(()=>{
        throw error;
    });

});
parcelRequire.register("8nOcq", function(module, exports) {
"use strict";
if (typeof setImmediate == "function") module.exports = function(f) {
    setImmediate(f);
};
else if (typeof process != "undefined" && typeof process.nextTick == "function") module.exports = process.nextTick;
else if (typeof window == "undefined" || window.ActiveXObject || !window.postMessage) module.exports = function(f) {
    setTimeout(f);
};
else {
    var $61a7693ec3288357$var$q = [];
    window.addEventListener("message", function() {
        var i = 0;
        while(i < $61a7693ec3288357$var$q.length)try {
            $61a7693ec3288357$var$q[i++]();
        } catch (e) {
            $61a7693ec3288357$var$q = $61a7693ec3288357$var$q.slice(i);
            window.postMessage("tic!", "*");
            throw e;
        }
        $61a7693ec3288357$var$q.length = 0;
    }, true);
    module.exports = function(fn) {
        if (!$61a7693ec3288357$var$q.length) window.postMessage("tic!", "*");
        $61a7693ec3288357$var$q.push(fn);
    };
}

});


parcelRequire.register("lmY23", function(module, exports) {

$parcel$export(module.exports, "default", () => $f8ea382f2f3e9a70$export$2e2bcd8739ae039);
const $f8ea382f2f3e9a70$var$toString = {}.toString;
const $f8ea382f2f3e9a70$var$DomNode = typeof window != "undefined" ? window.Node : Function // could be any function
;
/**
 * Return the type of `val`.
 *
 * @param {Mixed} val
 * @return {String}
 * @api public
 */ function $f8ea382f2f3e9a70$var$type(x) {
    var type1 = typeof x;
    if (type1 != "object") return type1;
    type1 = $f8ea382f2f3e9a70$export$b14ad400b1d09e0f[$f8ea382f2f3e9a70$var$toString.call(x)];
    if (type1 == "object") {
        // in case they have been polyfilled
        if (x instanceof Map) return "map";
        if (x instanceof Set) return "set";
        return "object";
    }
    if (type1) return type1;
    if (x instanceof $f8ea382f2f3e9a70$var$DomNode) switch(x.nodeType){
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
const $f8ea382f2f3e9a70$export$b14ad400b1d09e0f = {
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
var $f8ea382f2f3e9a70$export$2e2bcd8739ae039 = $f8ea382f2f3e9a70$var$type;

});


parcelRequire.register("4gS2l", function(module, exports) {

/**
 * id generator
 * ------------
 *
 * @exports {Function} id generator function
 */ /**
 * @param [len] {Number} Length of the ID to generate (defaults to 16). Can be omitted if buffer is specified.
 * @param [buf] {Buffer} Buffer to use to encode the output. If undefined, will use random bytes.
 * @return {String} A base64url string representing the input buffer or random bytes,
 *   trimmed to the length specified.
 */ function $31c2929b97896995$var$idgen(len, buf) {
    if (Buffer.isBuffer(len)) {
        buf = len;
        len = 0;
    }
    if (typeof len !== "number") len = 16;
    if (!Buffer.isBuffer(buf)) {
        var numBytes = Math.log(Math.pow(64, len)) / Math.log(2) / 8;
        buf = $gOD8u$crypto.randomBytes(numBytes);
    }
    return buf.toString("base64").replace(/\//g, "_").replace(/\+/g, "-").replace(/=/g, "").substr(0, len || undefined);
}
module.exports = $31c2929b97896995$var$idgen;

});


parcelRequire.register("6PfD7", function(module, exports) {

var $aSFhD = parcelRequire("aSFhD");

var $1FaDj = parcelRequire("1FaDj");
var listen = $1FaDj.prototype.listen;
/**
 * expose `Result`
 */ module.exports = exports = Result;
/**
 * expose helpers
 */ exports.wrap = exports.done = wrap;
exports.transfer = transfer;
exports.Type = $aSFhD;
exports.coerce = coerce;
exports.failed = failed;
exports.unbox = unbox;
exports.when = when;
exports.read = read;
/**
 * the Result class
 */ function Result() {}
/**
 * inherit from ResultCore
 */ Result.prototype = new $1FaDj;
Result.prototype.constructor = Result;
/**
 * Create a Result for a transformation of the value
 * of `this` Result
 *
 * @param  {Function} onValue
 * @param  {Function} onError
 * @return {Result}
 */ Result.prototype.then = function(onValue, onError) {
    switch(this.state){
        case "fail":
            onValue = onError // falls through
            ;
        case "done":
            if (!onValue) return this;
            try {
                return coerce(onValue.call(this, this.value));
            } catch (e) {
                return failed(e);
            }
        default:
            var x = new Result;
            this.listen(handle(x, onValue, "write", this), handle(x, onError, "error", this));
            return x;
    }
};
/**
 * read using a node style function
 *
 *   result.node(function(err, value){})
 *
 * @param  {Function} [callback(error, value)]
 * @return {this}
 */ Result.prototype.node = function(fn) {
    if (typeof fn != "function") return this;
    return this.read(function(v) {
        fn(null, v);
    }, fn);
};
/**
 * Create a child Result destined to fulfill with `value`
 *
 *   return result.then(function(value){
 *     // some side effect
 *   }).yield(e)
 *
 * @param  {x} value
 * @return {Result}
 */ Result.prototype.yield = function(value) {
    return this.then(function() {
        return value;
    });
};
/**
 * return a Result for `this[attr]`
 *
 * @param {String} attr
 * @return {Result}
 */ Result.prototype.get = function(attr) {
    return this.then(function(obj) {
        return obj[attr];
    });
};
/**
 * wrap `reason` in a "failed" result
 *
 * @param {x} reason
 * @return {Result}
 * @api public
 */ function failed(reason) {
    var res = new Result;
    res.value = reason;
    res.state = "fail";
    return res;
}
/**
 * wrap `value` in a "done" Result
 *
 * @param {x} value
 * @return {Result}
 * @api public
 */ function wrap(value) {
    var res = new Result;
    res.value = value;
    res.state = "done";
    return res;
}
/**
 * coerce `value` to a Result
 *
 * @param {x} value
 * @return {Result}
 * @api public
 */ function coerce(value1) {
    if (!(value1 instanceof $aSFhD)) return wrap(value1);
    if (value1 instanceof Result) return value1;
    var result = new Result;
    switch(value1.state){
        case "done":
            result.write(value1.value);
            break;
        case "fail":
            result.error(value1.value);
            break;
        default:
            (value1.listen || listen).call(value1, function(value) {
                result.write(value);
            }, function(error) {
                result.error(error);
            });
    }
    return result;
}
/**
 * create a function which will propagate a value/error
 * onto `result` when called. If `fn` is present it
 * will transform the value/error before assigning the
 * result to `result`
 *
 * @param {Function} result
 * @param {Function} fn
 * @param {String} method
 * @param {Any} [ctx]
 * @return {Function}
 * @api private
 */ function handle(result, fn, method, ctx) {
    return typeof fn != "function" ? function(x) {
        return result[method](x);
    } : function(x) {
        try {
            transfer(fn.call(ctx, x), result);
        } catch (e) {
            result.error(e);
        }
    };
}
/**
 * run `value` through `onValue`. If `value` is a
 * "failed" promise it will be passed to `onError`
 * instead. Any errors will result in a "failed"
 * promise being returned rather than an error
 * thrown so you don't have to use a try catch
 *
 * @param {Any} result
 * @param {Function} onValue
 * @param {Function} onError
 * @return {Any}
 */ function when(value, onValue, onError) {
    if (value instanceof $aSFhD) switch(value.state){
        case "fail":
            if (!onError) return value;
            onValue = onError;
            value = value.value;
            break;
        case "done":
            value = value.value;
            break;
        default:
            var x = new Result;
            var fn = value.listen || listen // backwards compat
            ;
            fn.call(value, handle(x, onValue, "write", this), handle(x, onError, "error", this));
            // unbox if possible
            return x.state == "done" ? x.value : x;
    }
    if (!onValue) return value;
    try {
        return onValue.call(this, value);
    } catch (e) {
        return failed.call(this, e);
    }
}
/**
 * read `value` even if its within a promise
 *
 * @param {x} value
 * @param {Function} onValue
 * @param {Function} onError
 */ function read(value, onValue, onError) {
    if (value instanceof $aSFhD) value.read(onValue, onError);
    else onValue(value);
}
/**
 * transfer the value of `a` to `b`
 *
 * @param {Any} a
 * @param {Result} b
 */ function transfer(a, b) {
    if (a instanceof $aSFhD) switch(a.state){
        case "done":
            b.write(a.value);
            break;
        case "fail":
            b.error(a.value);
            break;
        default:
            var fn = a.listen || listen // backwards compat
            ;
            fn.call(a, function(value) {
                b.write(value);
            }, function(error) {
                b.error(error);
            });
    }
    else b.write(a);
}
/**
 * attempt to unbox a value synchronously
 *
 * @param {Any} value
 * @return {Any}
 * @throws {Error} If given a pending result
 * @throws {Any} If given a failed result
 */ function unbox(value) {
    if (!(value instanceof $aSFhD)) return value;
    if (value.state == "done") return value.value;
    if (value.state == "fail") throw value.value;
    throw new Error("can't unbox a pending result");
}

});
parcelRequire.register("1FaDj", function(module, exports) {

var $aSFhD = parcelRequire("aSFhD");

var $8nOcq = parcelRequire("8nOcq");
module.exports = $1361de47f06bb305$var$Result;
/**
 * the result class
 */ function $1361de47f06bb305$var$Result() {}
/**
 * inherit from ResultType
 */ $1361de47f06bb305$var$Result.prototype = new $aSFhD;
/**
 * default state
 * @type {String}
 */ $1361de47f06bb305$var$Result.prototype.state = "pending";
/**
 * give `this` its value
 *
 * @param {x} value
 * @return {this}
 */ $1361de47f06bb305$var$Result.prototype.write = function(value) {
    if (this.state == "pending") {
        this.state = "done";
        this.value = value;
        this._onValue && $1361de47f06bb305$var$run(this, this._onValue);
    }
    return this;
};
/**
 * give `this` its reason for failure
 *
 * @param {x} reason
 * @return {this}
 */ $1361de47f06bb305$var$Result.prototype.error = function(reason) {
    if (this.state == "pending") {
        this.state = "fail";
        this.value = reason;
        this._onError && $1361de47f06bb305$var$run(this, this._onError);
    }
    return this;
};
/**
 * access the result of `this`
 *
 * @param {Function} onValue
 * @param {Function} onError
 * @return {this}
 */ $1361de47f06bb305$var$Result.prototype.read = function(onValue, onError) {
    switch(this.state){
        case "done":
            onValue && $1361de47f06bb305$var$runFn(this, onValue);
            break;
        case "fail":
            if (onError) $1361de47f06bb305$var$runFn(this, onError);
            else $1361de47f06bb305$var$rethrow(this.value);
            break;
        default:
            this.listen(onValue, onError || $1361de47f06bb305$var$rethrow);
    }
    return this;
};
/**
 * add listeners for the result
 *
 * @param {Function} onValue
 * @param {Function} onError
 * @return {this}
 */ $1361de47f06bb305$var$Result.prototype.listen = function(onValue, onError) {
    onValue && $1361de47f06bb305$var$listen(this, "_onValue", onValue);
    onError && $1361de47f06bb305$var$listen(this, "_onError", onError);
};
function $1361de47f06bb305$var$listen(obj, prop, fn) {
    var fns = obj[prop];
    if (!fns) obj[prop] = fn;
    else if (typeof fns == "function") obj[prop] = [
        fns,
        fn
    ];
    else obj[prop].push(fn);
}
/**
 * dispatch to `runFn` on the type of `fns`
 *
 * @param {Function} fns
 * @param {ctx} Result
 * @api private
 */ function $1361de47f06bb305$var$run(ctx, fns) {
    if (typeof fns == "function") $1361de47f06bb305$var$runFn(ctx, fns);
    else for(var i = 0, len = fns.length; i < len;)$1361de47f06bb305$var$runFn(ctx, fns[i++]);
}
/**
 * run `fn` and re-throw any errors with a clean
 * stack to ensure they aren't caught unwittingly.
 * since readers are sometimes run now and sometimes
 * later the following would be non-deterministic
 *
 *   try {
 *     result.read(function(){
 *       throw(new Error('boom'))
 *     })
 *   } catch (e) {
 *     // if result is "done" boom is caught, while
 *     // if result is "pending" it won't be caught
 *   }
 *
 * @param {Function} fn
 * @param {Result} ctx
 * @api private
 */ function $1361de47f06bb305$var$runFn(ctx, fn) {
    try {
        fn.call(ctx, ctx.value);
    } catch (e) {
        $1361de47f06bb305$var$rethrow(e);
    }
}
function $1361de47f06bb305$var$rethrow(error) {
    $8nOcq(function() {
        throw error;
    });
}

});


parcelRequire.register("3XQmB", function(module, exports) {

var $aSFhD = parcelRequire("aSFhD");

var $2FDcR = parcelRequire("2FDcR");
var listen = $2FDcR.prototype.listen;
/**
 * expose `Result`
 */ module.exports = exports = Result;
/**
 * expose helpers
 */ exports.wrap = exports.done = wrap;
exports.transfer = transfer;
exports.Type = $aSFhD;
exports.coerce = coerce;
exports.failed = failed;
exports.unbox = unbox;
exports.when = when;
exports.read = read;
/**
 * the Result class
 */ function Result() {}
/**
 * inherit from ResultCore
 */ Result.prototype = new $2FDcR;
Result.prototype.constructor = Result;
/**
 * Create a Result for a transformation of the value
 * of `this` Result
 *
 * @param  {Function} onValue
 * @param  {Function} onError
 * @return {Result}
 */ Result.prototype.then = function(onValue, onError) {
    switch(this.state){
        case "fail":
            onValue = onError // falls through
            ;
        case "done":
            if (!onValue) return this;
            try {
                return coerce(onValue.call(this, this.value));
            } catch (e) {
                return failed(e);
            }
        default:
            var x = new Result;
            this.listen(handle(x, onValue, "write", this), handle(x, onError, "error", this));
            return x;
    }
};
/**
 * read using a node style function
 *
 *   result.node(function(err, value){})
 *
 * @param  {Function} [callback(error, value)]
 * @return {this}
 */ Result.prototype.node = function(fn) {
    if (typeof fn != "function") return this;
    return this.read(function(v) {
        fn(null, v);
    }, fn);
};
/**
 * Create a child Result destined to fulfill with `value`
 *
 *   return result.then(function(value){
 *     // some side effect
 *   }).yield(e)
 *
 * @param  {x} value
 * @return {Result}
 */ Result.prototype.yield = function(value) {
    return this.then(function() {
        return value;
    });
};
/**
 * return a Result for `this[attr]`
 *
 * @param {String} attr
 * @return {Result}
 */ Result.prototype.get = function(attr) {
    return this.then(function(obj) {
        return obj[attr];
    });
};
/**
 * wrap `reason` in a "failed" result
 *
 * @param {x} reason
 * @return {Result}
 * @api public
 */ function failed(reason) {
    var res = new Result;
    res.value = reason;
    res.state = "fail";
    return res;
}
/**
 * wrap `value` in a "done" Result
 *
 * @param {x} value
 * @return {Result}
 * @api public
 */ function wrap(value) {
    var res = new Result;
    res.value = value;
    res.state = "done";
    return res;
}
/**
 * coerce `value` to a Result
 *
 * @param {x} value
 * @return {Result}
 * @api public
 */ function coerce(value1) {
    if (!(value1 instanceof $aSFhD)) return wrap(value1);
    if (value1 instanceof Result) return value1;
    var result = new Result;
    switch(value1.state){
        case "done":
            result.write(value1.value);
            break;
        case "fail":
            result.error(value1.value);
            break;
        default:
            (value1.listen || listen).call(value1, function(value) {
                result.write(value);
            }, function(error) {
                result.error(error);
            });
    }
    return result;
}
/**
 * create a function which will propagate a value/error
 * onto `result` when called. If `fn` is present it
 * will transform the value/error before assigning the
 * result to `result`
 *
 * @param {Function} result
 * @param {Function} fn
 * @param {String} method
 * @param {Any} [ctx]
 * @return {Function}
 * @api private
 */ function handle(result, fn, method, ctx) {
    return typeof fn != "function" ? function(x) {
        return result[method](x);
    } : function(x) {
        try {
            transfer(fn.call(ctx, x), result);
        } catch (e) {
            result.error(e);
        }
    };
}
/**
 * run `value` through `onValue`. If `value` is a
 * "failed" promise it will be passed to `onError`
 * instead. Any errors will result in a "failed"
 * promise being returned rather than an error
 * thrown so you don't have to use a try catch
 *
 * @param {Any} result
 * @param {Function} onValue
 * @param {Function} onError
 * @return {Any}
 */ function when(value, onValue, onError) {
    if (value instanceof $aSFhD) switch(value.state){
        case "fail":
            if (!onError) return value;
            onValue = onError;
            value = value.value;
            break;
        case "done":
            value = value.value;
            break;
        default:
            var x = new Result;
            var fn = value.listen || listen // backwards compat
            ;
            fn.call(value, handle(x, onValue, "write", this), handle(x, onError, "error", this));
            // unbox if possible
            return x.state == "done" ? x.value : x;
    }
    if (!onValue) return value;
    try {
        return onValue.call(this, value);
    } catch (e) {
        return failed.call(this, e);
    }
}
/**
 * read `value` even if its within a promise
 *
 * @param {x} value
 * @param {Function} onValue
 * @param {Function} onError
 */ function read(value, onValue, onError) {
    if (value instanceof $aSFhD) value.read(onValue, onError);
    else onValue(value);
}
/**
 * transfer the value of `a` to `b`
 *
 * @param {Any} a
 * @param {Result} b
 */ function transfer(a, b) {
    if (a instanceof $aSFhD) switch(a.state){
        case "done":
            b.write(a.value);
            break;
        case "fail":
            b.error(a.value);
            break;
        default:
            var fn = a.listen || listen // backwards compat
            ;
            fn.call(a, function(value) {
                b.write(value);
            }, function(error) {
                b.error(error);
            });
    }
    else b.write(a);
}
/**
 * attempt to unbox a value synchronously
 *
 * @param {Any} value
 * @return {Any}
 * @throws {Error} If given a pending result
 * @throws {Any} If given a failed result
 */ function unbox(value) {
    if (!(value instanceof $aSFhD)) return value;
    if (value.state == "done") return value.value;
    if (value.state == "fail") throw value.value;
    throw new Error("can't unbox a pending result");
}

});
parcelRequire.register("2FDcR", function(module, exports) {

var $aSFhD = parcelRequire("aSFhD");

var $8nOcq = parcelRequire("8nOcq");
module.exports = $1f1dd2b45df2c839$var$Result;
/**
 * the result class
 */ function $1f1dd2b45df2c839$var$Result() {}
/**
 * inherit from ResultType
 */ $1f1dd2b45df2c839$var$Result.prototype = new $aSFhD;
/**
 * default state
 * @type {String}
 */ $1f1dd2b45df2c839$var$Result.prototype.state = "pending";
/**
 * give `this` its value
 *
 * @param {x} value
 * @return {this}
 */ $1f1dd2b45df2c839$var$Result.prototype.write = function(value) {
    if (this.state == "pending") {
        this.state = "done";
        this.value = value;
        this._onValue && $1f1dd2b45df2c839$var$run(this, this._onValue);
    }
    return this;
};
/**
 * give `this` its reason for failure
 *
 * @param {x} reason
 * @return {this}
 */ $1f1dd2b45df2c839$var$Result.prototype.error = function(reason) {
    if (this.state == "pending") {
        this.state = "fail";
        this.value = reason;
        this._onError && $1f1dd2b45df2c839$var$run(this, this._onError);
    }
    return this;
};
/**
 * access the result of `this`
 *
 * @param {Function} onValue
 * @param {Function} onError
 * @return {this}
 */ $1f1dd2b45df2c839$var$Result.prototype.read = function(onValue, onError) {
    switch(this.state){
        case "done":
            onValue && $1f1dd2b45df2c839$var$runFn(this, onValue);
            break;
        case "fail":
            if (onError) $1f1dd2b45df2c839$var$runFn(this, onError);
            else $1f1dd2b45df2c839$var$rethrow(this.value);
            break;
        default:
            this.listen(onValue, onError || $1f1dd2b45df2c839$var$rethrow);
    }
    return this;
};
/**
 * add listeners for the result
 *
 * @param {Function} onValue
 * @param {Function} onError
 * @return {this}
 */ $1f1dd2b45df2c839$var$Result.prototype.listen = function(onValue, onError) {
    onValue && $1f1dd2b45df2c839$var$listen(this, "_onValue", onValue);
    onError && $1f1dd2b45df2c839$var$listen(this, "_onError", onError);
};
function $1f1dd2b45df2c839$var$listen(obj, prop, fn) {
    var fns = obj[prop];
    if (!fns) obj[prop] = fn;
    else if (typeof fns == "function") obj[prop] = [
        fns,
        fn
    ];
    else obj[prop].push(fn);
}
/**
 * dispatch to `runFn` on the type of `fns`
 *
 * @param {Function} fns
 * @param {ctx} Result
 * @api private
 */ function $1f1dd2b45df2c839$var$run(ctx, fns) {
    if (typeof fns == "function") $1f1dd2b45df2c839$var$runFn(ctx, fns);
    else for(var i = 0, len = fns.length; i < len;)$1f1dd2b45df2c839$var$runFn(ctx, fns[i++]);
}
/**
 * run `fn` and re-throw any errors with a clean
 * stack to ensure they aren't caught unwittingly.
 * since readers are sometimes run now and sometimes
 * later the following would be non-deterministic
 *
 *   try {
 *     result.read(function(){
 *       throw(new Error('boom'))
 *     })
 *   } catch (e) {
 *     // if result is "done" boom is caught, while
 *     // if result is "pending" it won't be caught
 *   }
 *
 * @param {Function} fn
 * @param {Result} ctx
 * @api private
 */ function $1f1dd2b45df2c839$var$runFn(ctx, fn) {
    try {
        fn.call(ctx, ctx.value);
    } catch (e) {
        $1f1dd2b45df2c839$var$rethrow(e);
    }
}
function $1f1dd2b45df2c839$var$rethrow(error) {
    $8nOcq(function() {
        throw error;
    });
}

});


parcelRequire.register("3e9qT", function(module, exports) {

var $2599ff0ac61bc9ba$require$basename = $gOD8u$path.basename;

var $dyJh4 = parcelRequire("dyJh4");

var $k4n58 = parcelRequire("k4n58");
/**
 * create a comparison of several implementations through
 * a single benchmark
 *
 * @param {String} name
 * @param {String} file absolute path
 */ function $2599ff0ac61bc9ba$var$Comparison(name, file) {
    this.name = name;
    this.bench = file;
    this.benchs = [];
    this._loadname = "implementation";
}
// borrow from batch
$2599ff0ac61bc9ba$var$Comparison.prototype.reporter = $k4n58.prototype.reporter;
$2599ff0ac61bc9ba$var$Comparison.prototype.do = $k4n58.prototype.do;
$2599ff0ac61bc9ba$var$Comparison.prototype.run = $k4n58.prototype.run;
$2599ff0ac61bc9ba$var$Comparison.prototype.close = $k4n58.prototype.close;
/**
 * change the name implementations are loaded under
 *
 * @param {String} name
 * @return {this}
 */ $2599ff0ac61bc9ba$var$Comparison.prototype.as = function(name) {
    this._loadname = name;
    return this;
};
/**
 * add an implementation from a file to the comparison
 *
 * @param {String} [name=basename(file)]
 * @param {String} file absolute path
 * @return {this}
 */ $2599ff0ac61bc9ba$var$Comparison.prototype.addFile = function(name, file) {
    if (!file) {
        file = name;
        name = $2599ff0ac61bc9ba$require$basename(file).replace(/\.js$/, "");
    }
    this.benchs.push(new $dyJh4(name, this.bench, {
        args: [].slice.call(arguments, 2),
        subject: this._loadname + ":" + file
    }));
    return this;
};
module.exports = $2599ff0ac61bc9ba$var$Comparison;

});
parcelRequire.register("k4n58", function(module, exports) {

var $dyJh4 = parcelRequire("dyJh4");

var $3sjZc = parcelRequire("3sjZc");

var $6XdJs = parcelRequire("6XdJs");

var $e9c615f5aa272039$var$relative = $gOD8u$path.relative, $e9c615f5aa272039$var$basename = $gOD8u$path.basename;
var $e9c615f5aa272039$var$cwd = process.cwd();
/**
 * A grouping of benchmarks
 *
 * @param {String} name
 */ function $e9c615f5aa272039$var$Batch(name) {
    this.name = name;
    this.benchs = [];
}
// borrow from normal benchmark
$e9c615f5aa272039$var$Batch.prototype.reporter = $3sjZc.prototype.reporter;
/**
 * create a same process bench
 *
 * @param {String} name
 * @param {Function} fn
 */ $e9c615f5aa272039$var$Batch.prototype.add = function(name, fn) {
    if (typeof fn == "string") return this.addFile.apply(this, arguments);
    this.benchs.push(new $3sjZc(name, fn));
    return this;
};
/**
 * create a childbench
 *
 * @param {String} [name=path]
 * @param {String} path to the file
 */ $e9c615f5aa272039$var$Batch.prototype.addFile = function(name, path1) {
    if (!path1) {
        path1 = name;
        name = $e9c615f5aa272039$var$basename(path1).replace(/\.js$/, "");
    }
    var opts = {
        args: [].slice.call(arguments, 2)
    };
    this.benchs.push(new $dyJh4(name, path1, opts));
    return this;
};
/**
 * get timing data for all benchmarks
 *
 * @param {Number} iters
 * @return {Promise} array of results
 */ $e9c615f5aa272039$var$Batch.prototype.do = function(iters) {
    return $6XdJs(this.benchs, function(bench) {
        return bench.do(iters);
    });
};
/**
 * do() then pass results to the reporter
 */ $e9c615f5aa272039$var$Batch.prototype.run = function(iterations) {
    var self = this;
    if (typeof this._reporter != "object") throw new Error("invalid reporter");
    return this.do(iterations).then(function(results) {
        self._reporter.report(self.name, results, iterations);
        self.close();
    });
};
/**
 * clean up. child processes need to be destroyed
 */ $e9c615f5aa272039$var$Batch.prototype.close = function() {
    this.benchs.forEach(function(bench) {
        if ("close" in bench) bench.close();
    });
};
module.exports = $e9c615f5aa272039$var$Batch;

});
parcelRequire.register("3sjZc", function(module, exports) {

var $28437d72cdad467d$var$__dirname1 = $gOD8u$path.resolve(__dirname, "");

var $bdN76 = parcelRequire("bdN76");
var $28437d72cdad467d$require$Result = $bdN76.default;
/**
 * Benchmark constructor.
 *
 * @param {String} name
 * @param {Function} fn
 * @constructor
 */ function $28437d72cdad467d$var$Benchmark(name, fn) {
    this._name = name;
    this._fn = fn;
    this._async = fn.length > 1;
}
/**
 * Set a reporter.
 *
 * @type {Object} reporter
 * @api public
 */ $28437d72cdad467d$var$Benchmark.prototype.reporter = function(reporter) {
    if (typeof reporter == "string") this._reporter = new (require($28437d72cdad467d$var$__dirname1 + "/reporters/" + reporter));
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
 */ $28437d72cdad467d$var$Benchmark.prototype.report = function(res) {
    this._reporter.report(res.name, res.total, res.iterations);
};
/**
 * Run the benchmark and provide the data to the reporter
 *
 * @param {Number} iterations
 * @api public
 */ $28437d72cdad467d$var$Benchmark.prototype.run = function(iterations) {
    if (this._async) return this.do(iterations).then(this.report.bind(this));
    else this.report(this.do(iterations));
};
/**
 * Run the benchmark and return the data
 *
 * @param {Number} iterations
 * @api public
 */ $28437d72cdad467d$var$Benchmark.prototype.do = function(iterations) {
    if (iterations < 0) throw new Error("can't do " + iterations + " iterations");
    var method = this._async ? "async" : "sync";
    return this[method](iterations, this._fn);
};
/**
 * Start the timer.
 *
 * @api private
 */ $28437d72cdad467d$var$Benchmark.prototype.start = function() {
    this._start = process.hrtime();
};
/**
 * Stop the timer.
 *
 * @api private
 */ $28437d72cdad467d$var$Benchmark.prototype.stop = function() {
    this._end = process.hrtime(this._start);
};
/**
 * Calculate the benchmark result.
 *
 * @returns {Number}
 * @api private
 */ $28437d72cdad467d$var$Benchmark.prototype.result = function() {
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
 */ $28437d72cdad467d$var$Benchmark.prototype.sync = function(iterations, fn) {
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
 */ $28437d72cdad467d$var$Benchmark.prototype.parallel = function(iterations, fn) {
    this._iterations = iterations;
    var pending = iterations;
    var self = this;
    var result = new $28437d72cdad467d$require$Result("pending");
    if (iterations <= 0) done();
    this.start();
    try {
        for(var i = 1; i <= iterations; i++)fn(i, done);
    } catch (e1) {
        result.error(e1);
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
 */ $28437d72cdad467d$var$Benchmark.prototype.async = function(iterations, fn) {
    this._iterations = iterations;
    var self = this;
    var i = 1;
    var result = new $28437d72cdad467d$require$Result("pending");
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
 */ module.exports = $28437d72cdad467d$var$Benchmark;

});

parcelRequire.register("6XdJs", function(module, exports) {

var $1dzKW = parcelRequire("1dzKW");
var $5102e7b0bebd31d7$require$each = $1dzKW.plain;

var $aSFhD = parcelRequire("aSFhD");

var $2j5ia = parcelRequire("2j5ia");
module.exports = $2j5ia(function(obj, fn, ctx) {
    var newVal = typeof obj.length == "number" ? new Array(obj.length) : new Object;
    return $5102e7b0bebd31d7$require$each(obj, function(value1, key) {
        value1 = fn.call(this, value1, key);
        if (value1 instanceof $aSFhD) return value1.read(function(value) {
            newVal[key] = value;
        }, $5102e7b0bebd31d7$var$ignore);
        else newVal[key] = value1;
    }, ctx).yield(newVal);
});
function $5102e7b0bebd31d7$var$ignore() {
// ignore errors
}

});
parcelRequire.register("1dzKW", function(module, exports) {

var $2j5ia = parcelRequire("2j5ia");

var $3XQmB = parcelRequire("3XQmB");
var $0e32bdc8e3211a67$var$when = $3XQmB.read;
/**
 * Asynchronous but sequential each
 *
 * @param {Object|Array} obj
 * @param {Function} fn(value, key)
 * @param {Object} [context]
 * @return {Result}
 */ module.exports = $2j5ia(function(obj, fn, ctx) {
    if (obj == null) return $3XQmB.wrap();
    var pending = obj.length;
    var result = new $3XQmB;
    var i = 0;
    var fail = function(e) {
        result.error(e);
    };
    // array
    if (typeof pending == "number") var next = function() {
        if (i === pending) return result.write();
        try {
            var ret = fn.call(ctx, obj[i], i++);
        } catch (e) {
            return fail(e);
        }
        $0e32bdc8e3211a67$var$when(ret, next, fail);
    };
    else {
        var keys = [];
        for(var k1 in obj)keys.push(k1);
        var pending = keys.length;
        var next = function() {
            if (i === pending) return result.write();
            var k = keys[i++];
            try {
                var ret = fn.call(ctx, obj[k], k);
            } catch (e) {
                return fail(e);
            }
            $0e32bdc8e3211a67$var$when(ret, next, fail);
        };
    }
    next();
    return result;
});

});
parcelRequire.register("2j5ia", function(module, exports) {

var $6PfD7 = parcelRequire("6PfD7");
var $1ae175fdca7e315a$var$transfer = $6PfD7.transfer;
var $1ae175fdca7e315a$var$ResultType = $6PfD7.Type;
var $1ae175fdca7e315a$var$failed = $6PfD7.failed;
var $1ae175fdca7e315a$var$read = $6PfD7.read;
/**
 * decorate `fn` so it can receive promises as arguments. Return
 * values will be unboxed wherever possible however errors will
 * be caught and boxed with a promise since this means you don't
 * have to handle sync and async errors separately.
 *
 * @param {Function} fn
 * @return {Function}
 */ module.exports = function(fn) {
    decorated.plain = fn;
    for(var key in fn)decorated[key] = fn[key];
    if (fn.prototype) decorated.prototype = fn.prototype;
    function decorated() {
        var i = arguments.length;
        // scan for Results
        while(i--)if (arguments[i] instanceof $1ae175fdca7e315a$var$ResultType) {
            var self = this;
            var args = arguments;
            var result = new $6PfD7;
            var fail = function(e) {
                result.error(e);
            };
            var next = function(value) {
                args[i] = value;
                if (i) return $1ae175fdca7e315a$var$read(args[--i], next, fail);
                try {
                    value = fn.apply(self, args);
                } catch (e) {
                    return result.error(e);
                }
                if (value === undefined && self instanceof decorated) return result.write(self);
                $1ae175fdca7e315a$var$transfer(value, result);
            };
            args[i].read(next, fail);
            // unbox if possible
            return result.state == "done" ? result.value : result;
        }
        // catch errors
        try {
            result = fn.apply(this, arguments);
        } catch (e) {
            return $1ae175fdca7e315a$var$failed(e);
        }
        // used as a constructor
        if (result === undefined && this instanceof decorated) return this;
        return result;
    }
    return decorated;
};

});






var $00c2aaeb49c9d207$var$__dirname1 = $gOD8u$path.resolve(__dirname, "");

var $3sjZc = parcelRequire("3sjZc");

var $k4n58 = parcelRequire("k4n58");
/**
 * Benchmark factory. If you pass one argument and
 * it is a string a batch will be returned. If its
 * a function the benchmarks name will be inferred
 * from the function
 *
 * @param {String} name [optional]
 * @param {Function} fn [optional]
 * @returns {Benchmark}
 * @api public
 */ module.exports = function(name, fn) {
    if (!arguments.length) throw new Error("must at least supply a function to bench");
    if (!fn) {
        if (typeof name == "string") return new $k4n58(name).reporter("table");
        fn = name, name = fn.name || "anonymous";
    }
    return new $3sjZc(name, fn).reporter("cli");
};
/**
 * Expose `Benchmark`.
 */ module.exports.Benchmark = $3sjZc;
/**
 * Expose `Reporter`.
 */ module.exports.Reporter = require(`${$00c2aaeb49c9d207$var$__dirname1}/reporters/cli`);
/**
 * Expose `Batch`.
 */ module.exports.Batch = $k4n58;

/**
 * Expose `ChildBench`
 */ module.exports.ChildBench = (parcelRequire("dyJh4"));

/**
 * Expose `Comparison`
 */ module.exports.Comparison = (parcelRequire("3e9qT"));


//# sourceMappingURL=main.js.map
