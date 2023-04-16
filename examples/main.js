var $fuMQO$path = require("path");
var $fuMQO$fs = require("fs");
var $fuMQO$child_process = require("child_process");
var $fuMQO$crypto = require("crypto");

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
parcelRequire.register("1UQib", function(module, exports) {
module.exports = function(i) {
    var start = Date.now();
    while(Date.now() - start < 10);
};

});

parcelRequire.register("jp34F", function(module, exports) {
module.exports = function(i, done) {
    setTimeout(done, 10);
};

});

parcelRequire.register("fxB19", function(module, exports) {
/**
 * this benchmark can also be run with the following command
 * though you can't set the name of a comparison benchmark
 * from the CLI
 *
 * $ bench examples/compare/bench.js \
 *     -i examples/compare/implementations \
 *     -k defer
 */ 
var $b506a6fe2c2f79b7$var$$parcel$__dirname = $fuMQO$path.resolve(__dirname, "compare");

var $57Mzi = parcelRequire("57Mzi");
var $b506a6fe2c2f79b7$require$Comparison = $57Mzi.Comparison;

var $b506a6fe2c2f79b7$var$file = $b506a6fe2c2f79b7$var$$parcel$__dirname + "/bench.js";
var $b506a6fe2c2f79b7$var$imps = $b506a6fe2c2f79b7$var$$parcel$__dirname + "/implementations";
var $b506a6fe2c2f79b7$var$batch = new $b506a6fe2c2f79b7$require$Comparison("comparison", $b506a6fe2c2f79b7$var$file).reporter("table").as("defer");
$fuMQO$fs.readdirSync($b506a6fe2c2f79b7$var$imps).forEach(function(name) {
    $b506a6fe2c2f79b7$var$batch.addFile($b506a6fe2c2f79b7$var$imps + "/" + name);
});
module.exports = $b506a6fe2c2f79b7$var$batch.run(1000);

});
parcelRequire.register("57Mzi", function(module, exports) {

var $3bb347d94bc6b420$var$$parcel$__dirname = $fuMQO$path.resolve(__dirname, "../lib");



function $3bb347d94bc6b420$var$$parcel$interopDefault(a) {
    return a && a.__esModule ? a.default : a;
}
function $3bb347d94bc6b420$var$$parcel$export(e, n, v, s) {
    Object.defineProperty(e, n, {
        get: v,
        set: s,
        enumerable: true,
        configurable: true
    });
}
var $3bb347d94bc6b420$var$$parcel$global = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof $parcel$global !== "undefined" ? $parcel$global : {};
var $3bb347d94bc6b420$var$$parcel$modules = {};
var $3bb347d94bc6b420$var$$parcel$inits = {};
var $3bb347d94bc6b420$var$parcelRequire = $3bb347d94bc6b420$var$$parcel$global["parcelRequire0a1e"];
if ($3bb347d94bc6b420$var$parcelRequire == null) {
    $3bb347d94bc6b420$var$parcelRequire = function(id) {
        if (id in $3bb347d94bc6b420$var$$parcel$modules) return $3bb347d94bc6b420$var$$parcel$modules[id].exports;
        if (id in $3bb347d94bc6b420$var$$parcel$inits) {
            var init = $3bb347d94bc6b420$var$$parcel$inits[id];
            delete $3bb347d94bc6b420$var$$parcel$inits[id];
            var module1 = {
                id: id,
                exports: {}
            };
            $3bb347d94bc6b420$var$$parcel$modules[id] = module1;
            init.call(module1.exports, module1, module1.exports);
            return module1.exports;
        }
        var err = new Error("Cannot find module '" + id + "'");
        err.code = "MODULE_NOT_FOUND";
        throw err;
    };
    $3bb347d94bc6b420$var$parcelRequire.register = function register(id, init) {
        $3bb347d94bc6b420$var$$parcel$inits[id] = init;
    };
    $3bb347d94bc6b420$var$$parcel$global["parcelRequire0a1e"] = $3bb347d94bc6b420$var$parcelRequire;
}
$3bb347d94bc6b420$var$parcelRequire.register("9XK2q", function(module1, exports) {
    var $740d55f18c39b2af$var$$parcel$__dirname = $fuMQO$path.resolve($3bb347d94bc6b420$var$$parcel$__dirname, "child-bench");
    var $740d55f18c39b2af$require$fork = $fuMQO$child_process.fork;
    var $2XxU3 = $3bb347d94bc6b420$var$parcelRequire("2XxU3");
    var $740d55f18c39b2af$require$Result = $2XxU3.default;
    var $k4ad6 = $3bb347d94bc6b420$var$parcelRequire("k4ad6");
    var $740d55f18c39b2af$var$runner = $740d55f18c39b2af$var$$parcel$__dirname + "/main.js";
    /**
 * create benchmark that runs in a separate process
 * implements a similar API to benchmark.js
 *
 * @param {String} name
 * @param {String} file absolute path
 * @param {Object} [opts]
 */ function $740d55f18c39b2af$var$ChildBench(name, file, opts) {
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
        this.child = $740d55f18c39b2af$require$fork($740d55f18c39b2af$var$runner, args, options).on("message", function(msg) {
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
        }) // clean up
        .on("exit", function(code) {
            if (code > 0) process.exit(code);
        });
    }
    /**
 * run the benchmark `iters` times
 *
 * @param {Number} [iters=1000]
 * @return {Promise} for the timing info
 */ $740d55f18c39b2af$var$ChildBench.prototype.do = function(iters) {
        var reqID = $k4ad6();
        var result = this.requests[reqID] = new $740d55f18c39b2af$require$Result("pending");
        this.child.send({
            type: "run",
            id: reqID,
            times: iters || 1000
        });
        return result;
    };
    /**
 * clean up the child process
 */ $740d55f18c39b2af$var$ChildBench.prototype.close = function() {
        this.child.disconnect();
        this.child.kill("SIGKILL");
    };
    module1.exports = $740d55f18c39b2af$var$ChildBench;
});
$3bb347d94bc6b420$var$parcelRequire.register("2XxU3", function(module1, exports) {
    $3bb347d94bc6b420$var$$parcel$export(module1.exports, "default", ()=>$227b63e44d3acaac$export$2e2bcd8739ae039);
    $3bb347d94bc6b420$var$$parcel$export(module1.exports, "when", ()=>$227b63e44d3acaac$export$a55877ca9db47377);
    var $3oNNx = $3bb347d94bc6b420$var$parcelRequire("3oNNx");
    var $cbqpP = $3bb347d94bc6b420$var$parcelRequire("cbqpP");
    var $bDzIA = $3bb347d94bc6b420$var$parcelRequire("bDzIA");
    class $227b63e44d3acaac$export$2e2bcd8739ae039 extends $cbqpP.default {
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
        if (!(value instanceof /*@__PURE__*/ $3bb347d94bc6b420$var$$parcel$interopDefault($3oNNx))) return $227b63e44d3acaac$var$isPromise(value) ? $227b63e44d3acaac$export$327e77ccbb4685d0(value) : $227b63e44d3acaac$export$4997ffc0176396a6(value);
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
        if (value instanceof /*@__PURE__*/ $3bb347d94bc6b420$var$$parcel$interopDefault($3oNNx)) switch(value.state){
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
        if (value instanceof /*@__PURE__*/ $3bb347d94bc6b420$var$$parcel$interopDefault($3oNNx)) value.read(onValue, onError);
        else onValue(value);
    };
    const $227b63e44d3acaac$export$c9b234447cf4ef7c = (a, b)=>{
        if (a instanceof /*@__PURE__*/ $3bb347d94bc6b420$var$$parcel$interopDefault($3oNNx)) switch(a.state){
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
        if (!(value instanceof /*@__PURE__*/ $3bb347d94bc6b420$var$$parcel$interopDefault($3oNNx))) return value;
        if (value.state == "done") return value.value;
        if (value.state == "fail") throw value.value;
        throw new Error("can't unbox a pending result");
    };
    const $227b63e44d3acaac$export$920fedc040fde199 = (value)=>{
        if (!(value instanceof /*@__PURE__*/ $3bb347d94bc6b420$var$$parcel$interopDefault($3oNNx))) return value;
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
        const fn = $227b63e44d3acaac$export$3e865149d374c151[(0, $bDzIA.default)(value)];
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
});
$3bb347d94bc6b420$var$parcelRequire.register("3oNNx", function(module1, exports) {
    module1.exports = function Result() {};
});
$3bb347d94bc6b420$var$parcelRequire.register("cbqpP", function(module1, exports) {
    $3bb347d94bc6b420$var$$parcel$export(module1.exports, "default", ()=>$8deb00add43d290f$export$2e2bcd8739ae039);
    var $3oNNx = $3bb347d94bc6b420$var$parcelRequire("3oNNx");
    var $4x3eu = $3bb347d94bc6b420$var$parcelRequire("4x3eu");
    class $8deb00add43d290f$export$2e2bcd8739ae039 extends /*@__PURE__*/ $3bb347d94bc6b420$var$$parcel$interopDefault($3oNNx) {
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
    const $8deb00add43d290f$var$rethrow = (error)=>/*@__PURE__*/ $3bb347d94bc6b420$var$$parcel$interopDefault($4x3eu)(()=>{
            throw error;
        });
});
$3bb347d94bc6b420$var$parcelRequire.register("4x3eu", function(module1, exports) {
    "use strict";
    if (typeof setImmediate == "function") module1.exports = function(f) {
        setImmediate(f);
    };
    else if (typeof process != "undefined" && typeof process.nextTick == "function") module1.exports = process.nextTick;
    else if (typeof window == "undefined" || window.ActiveXObject || !window.postMessage) module1.exports = function(f) {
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
        module1.exports = function(fn) {
            if (!$34ccc074c7be99a5$var$q.length) window.postMessage("tic!", "*");
            $34ccc074c7be99a5$var$q.push(fn);
        };
    }
});
$3bb347d94bc6b420$var$parcelRequire.register("bDzIA", function(module1, exports) {
    $3bb347d94bc6b420$var$$parcel$export(module1.exports, "default", ()=>$878f0b1c3bb3f065$export$2e2bcd8739ae039);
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
});
$3bb347d94bc6b420$var$parcelRequire.register("k4ad6", function(module1, exports) {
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
 */ function $e9bc19f38ded7a3f$var$idgen(len, buf) {
        if (Buffer.isBuffer(len)) {
            buf = len;
            len = 0;
        }
        if (typeof len !== "number") len = 16;
        if (!Buffer.isBuffer(buf)) {
            var numBytes = Math.log(Math.pow(64, len)) / Math.log(2) / 8;
            buf = $fuMQO$crypto.randomBytes(numBytes);
        }
        return buf.toString("base64").replace(/\//g, "_").replace(/\+/g, "-").replace(/=/g, "").substr(0, len || undefined);
    }
    module1.exports = $e9bc19f38ded7a3f$var$idgen;
});
$3bb347d94bc6b420$var$parcelRequire.register("lC0pm", function(module1, exports) {
    var $3oNNx = $3bb347d94bc6b420$var$parcelRequire("3oNNx");
    var $f7pAz = $3bb347d94bc6b420$var$parcelRequire("f7pAz");
    var listen = $f7pAz.prototype.listen;
    /**
 * expose `Result`
 */ module1.exports = exports = Result;
    /**
 * expose helpers
 */ exports.wrap = exports.done = wrap;
    exports.transfer = transfer;
    exports.Type = $3oNNx;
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
 */ Result.prototype = new $f7pAz;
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
 */ function coerce(value) {
        if (!(value instanceof $3oNNx)) return wrap(value);
        if (value instanceof Result) return value;
        var result = new Result;
        switch(value.state){
            case "done":
                result.write(value.value);
                break;
            case "fail":
                result.error(value.value);
                break;
            default:
                (value.listen || listen).call(value, function(value) {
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
        if (value instanceof $3oNNx) switch(value.state){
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
        if (value instanceof $3oNNx) value.read(onValue, onError);
        else onValue(value);
    }
    /**
 * transfer the value of `a` to `b`
 *
 * @param {Any} a
 * @param {Result} b
 */ function transfer(a, b) {
        if (a instanceof $3oNNx) switch(a.state){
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
        if (!(value instanceof $3oNNx)) return value;
        if (value.state == "done") return value.value;
        if (value.state == "fail") throw value.value;
        throw new Error("can't unbox a pending result");
    }
});
$3bb347d94bc6b420$var$parcelRequire.register("f7pAz", function(module1, exports) {
    var $3oNNx = $3bb347d94bc6b420$var$parcelRequire("3oNNx");
    var $4x3eu = $3bb347d94bc6b420$var$parcelRequire("4x3eu");
    module1.exports = $b01b5bdbcf742f75$var$Result;
    /**
 * the result class
 */ function $b01b5bdbcf742f75$var$Result() {}
    /**
 * inherit from ResultType
 */ $b01b5bdbcf742f75$var$Result.prototype = new $3oNNx;
    /**
 * default state
 * @type {String}
 */ $b01b5bdbcf742f75$var$Result.prototype.state = "pending";
    /**
 * give `this` its value
 *
 * @param {x} value
 * @return {this}
 */ $b01b5bdbcf742f75$var$Result.prototype.write = function(value) {
        if (this.state == "pending") {
            this.state = "done";
            this.value = value;
            this._onValue && $b01b5bdbcf742f75$var$run(this, this._onValue);
        }
        return this;
    };
    /**
 * give `this` its reason for failure
 *
 * @param {x} reason
 * @return {this}
 */ $b01b5bdbcf742f75$var$Result.prototype.error = function(reason) {
        if (this.state == "pending") {
            this.state = "fail";
            this.value = reason;
            this._onError && $b01b5bdbcf742f75$var$run(this, this._onError);
        }
        return this;
    };
    /**
 * access the result of `this`
 *
 * @param {Function} onValue
 * @param {Function} onError
 * @return {this}
 */ $b01b5bdbcf742f75$var$Result.prototype.read = function(onValue, onError) {
        switch(this.state){
            case "done":
                onValue && $b01b5bdbcf742f75$var$runFn(this, onValue);
                break;
            case "fail":
                if (onError) $b01b5bdbcf742f75$var$runFn(this, onError);
                else $b01b5bdbcf742f75$var$rethrow(this.value);
                break;
            default:
                this.listen(onValue, onError || $b01b5bdbcf742f75$var$rethrow);
        }
        return this;
    };
    /**
 * add listeners for the result
 *
 * @param {Function} onValue
 * @param {Function} onError
 * @return {this}
 */ $b01b5bdbcf742f75$var$Result.prototype.listen = function(onValue, onError) {
        onValue && $b01b5bdbcf742f75$var$listen(this, "_onValue", onValue);
        onError && $b01b5bdbcf742f75$var$listen(this, "_onError", onError);
    };
    function $b01b5bdbcf742f75$var$listen(obj, prop, fn) {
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
 */ function $b01b5bdbcf742f75$var$run(ctx, fns) {
        if (typeof fns == "function") $b01b5bdbcf742f75$var$runFn(ctx, fns);
        else for(var i = 0, len = fns.length; i < len;)$b01b5bdbcf742f75$var$runFn(ctx, fns[i++]);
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
 */ function $b01b5bdbcf742f75$var$runFn(ctx, fn) {
        try {
            fn.call(ctx, ctx.value);
        } catch (e) {
            $b01b5bdbcf742f75$var$rethrow(e);
        }
    }
    function $b01b5bdbcf742f75$var$rethrow(error) {
        $4x3eu(function() {
            throw error;
        });
    }
});
$3bb347d94bc6b420$var$parcelRequire.register("1eroU", function(module1, exports) {
    var $3oNNx = $3bb347d94bc6b420$var$parcelRequire("3oNNx");
    var $gpbpL = $3bb347d94bc6b420$var$parcelRequire("gpbpL");
    var listen = $gpbpL.prototype.listen;
    /**
 * expose `Result`
 */ module1.exports = exports = Result;
    /**
 * expose helpers
 */ exports.wrap = exports.done = wrap;
    exports.transfer = transfer;
    exports.Type = $3oNNx;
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
 */ Result.prototype = new $gpbpL;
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
 */ function coerce(value) {
        if (!(value instanceof $3oNNx)) return wrap(value);
        if (value instanceof Result) return value;
        var result = new Result;
        switch(value.state){
            case "done":
                result.write(value.value);
                break;
            case "fail":
                result.error(value.value);
                break;
            default:
                (value.listen || listen).call(value, function(value) {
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
        if (value instanceof $3oNNx) switch(value.state){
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
        if (value instanceof $3oNNx) value.read(onValue, onError);
        else onValue(value);
    }
    /**
 * transfer the value of `a` to `b`
 *
 * @param {Any} a
 * @param {Result} b
 */ function transfer(a, b) {
        if (a instanceof $3oNNx) switch(a.state){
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
        if (!(value instanceof $3oNNx)) return value;
        if (value.state == "done") return value.value;
        if (value.state == "fail") throw value.value;
        throw new Error("can't unbox a pending result");
    }
});
$3bb347d94bc6b420$var$parcelRequire.register("gpbpL", function(module1, exports) {
    var $3oNNx = $3bb347d94bc6b420$var$parcelRequire("3oNNx");
    var $4x3eu = $3bb347d94bc6b420$var$parcelRequire("4x3eu");
    module1.exports = $bf17d5d4715a6b4f$var$Result;
    /**
 * the result class
 */ function $bf17d5d4715a6b4f$var$Result() {}
    /**
 * inherit from ResultType
 */ $bf17d5d4715a6b4f$var$Result.prototype = new $3oNNx;
    /**
 * default state
 * @type {String}
 */ $bf17d5d4715a6b4f$var$Result.prototype.state = "pending";
    /**
 * give `this` its value
 *
 * @param {x} value
 * @return {this}
 */ $bf17d5d4715a6b4f$var$Result.prototype.write = function(value) {
        if (this.state == "pending") {
            this.state = "done";
            this.value = value;
            this._onValue && $bf17d5d4715a6b4f$var$run(this, this._onValue);
        }
        return this;
    };
    /**
 * give `this` its reason for failure
 *
 * @param {x} reason
 * @return {this}
 */ $bf17d5d4715a6b4f$var$Result.prototype.error = function(reason) {
        if (this.state == "pending") {
            this.state = "fail";
            this.value = reason;
            this._onError && $bf17d5d4715a6b4f$var$run(this, this._onError);
        }
        return this;
    };
    /**
 * access the result of `this`
 *
 * @param {Function} onValue
 * @param {Function} onError
 * @return {this}
 */ $bf17d5d4715a6b4f$var$Result.prototype.read = function(onValue, onError) {
        switch(this.state){
            case "done":
                onValue && $bf17d5d4715a6b4f$var$runFn(this, onValue);
                break;
            case "fail":
                if (onError) $bf17d5d4715a6b4f$var$runFn(this, onError);
                else $bf17d5d4715a6b4f$var$rethrow(this.value);
                break;
            default:
                this.listen(onValue, onError || $bf17d5d4715a6b4f$var$rethrow);
        }
        return this;
    };
    /**
 * add listeners for the result
 *
 * @param {Function} onValue
 * @param {Function} onError
 * @return {this}
 */ $bf17d5d4715a6b4f$var$Result.prototype.listen = function(onValue, onError) {
        onValue && $bf17d5d4715a6b4f$var$listen(this, "_onValue", onValue);
        onError && $bf17d5d4715a6b4f$var$listen(this, "_onError", onError);
    };
    function $bf17d5d4715a6b4f$var$listen(obj, prop, fn) {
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
 */ function $bf17d5d4715a6b4f$var$run(ctx, fns) {
        if (typeof fns == "function") $bf17d5d4715a6b4f$var$runFn(ctx, fns);
        else for(var i = 0, len = fns.length; i < len;)$bf17d5d4715a6b4f$var$runFn(ctx, fns[i++]);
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
 */ function $bf17d5d4715a6b4f$var$runFn(ctx, fn) {
        try {
            fn.call(ctx, ctx.value);
        } catch (e) {
            $bf17d5d4715a6b4f$var$rethrow(e);
        }
    }
    function $bf17d5d4715a6b4f$var$rethrow(error) {
        $4x3eu(function() {
            throw error;
        });
    }
});
$3bb347d94bc6b420$var$parcelRequire.register("2Hzhy", function(module1, exports) {
    var $1f7af7340c686fe1$require$basename = $fuMQO$path.basename;
    var $9XK2q = $3bb347d94bc6b420$var$parcelRequire("9XK2q");
    var $lamlx = $3bb347d94bc6b420$var$parcelRequire("lamlx");
    /**
 * create a comparison of several implementations through
 * a single benchmark
 *
 * @param {String} name
 * @param {String} file absolute path
 */ function $1f7af7340c686fe1$var$Comparison(name, file) {
        this.name = name;
        this.bench = file;
        this.benchs = [];
        this._loadname = "implementation";
    }
    // borrow from batch
    $1f7af7340c686fe1$var$Comparison.prototype.reporter = $lamlx.prototype.reporter;
    $1f7af7340c686fe1$var$Comparison.prototype.do = $lamlx.prototype.do;
    $1f7af7340c686fe1$var$Comparison.prototype.run = $lamlx.prototype.run;
    $1f7af7340c686fe1$var$Comparison.prototype.close = $lamlx.prototype.close;
    /**
 * change the name implementations are loaded under
 *
 * @param {String} name
 * @return {this}
 */ $1f7af7340c686fe1$var$Comparison.prototype.as = function(name) {
        this._loadname = name;
        return this;
    };
    /**
 * add an implementation from a file to the comparison
 *
 * @param {String} [name=basename(file)]
 * @param {String} file absolute path
 * @return {this}
 */ $1f7af7340c686fe1$var$Comparison.prototype.addFile = function(name, file) {
        if (!file) {
            file = name;
            name = $1f7af7340c686fe1$require$basename(file).replace(/\.js$/, "");
        }
        this.benchs.push(new $9XK2q(name, this.bench, {
            args: [].slice.call(arguments, 2),
            subject: this._loadname + ":" + file
        }));
        return this;
    };
    module1.exports = $1f7af7340c686fe1$var$Comparison;
});
$3bb347d94bc6b420$var$parcelRequire.register("lamlx", function(module1, exports) {
    var $9XK2q = $3bb347d94bc6b420$var$parcelRequire("9XK2q");
    var $96UMq = $3bb347d94bc6b420$var$parcelRequire("96UMq");
    var $k7HqC = $3bb347d94bc6b420$var$parcelRequire("k7HqC");
    var $f68bddad48ce0ccb$var$relative = $fuMQO$path.relative, $f68bddad48ce0ccb$var$basename = $fuMQO$path.basename;
    var $f68bddad48ce0ccb$var$cwd = process.cwd();
    /**
 * A grouping of benchmarks
 *
 * @param {String} name
 */ function $f68bddad48ce0ccb$var$Batch(name) {
        this.name = name;
        this.benchs = [];
    }
    // borrow from normal benchmark
    $f68bddad48ce0ccb$var$Batch.prototype.reporter = $96UMq.prototype.reporter;
    /**
 * create a same process bench
 *
 * @param {String} name
 * @param {Function} fn
 */ $f68bddad48ce0ccb$var$Batch.prototype.add = function(name, fn) {
        if (typeof fn == "string") return this.addFile.apply(this, arguments);
        this.benchs.push(new $96UMq(name, fn));
        return this;
    };
    /**
 * create a childbench
 *
 * @param {String} [name=path]
 * @param {String} path to the file
 */ $f68bddad48ce0ccb$var$Batch.prototype.addFile = function(name, path) {
        if (!path) {
            path = name;
            name = $f68bddad48ce0ccb$var$basename(path).replace(/\.js$/, "");
        }
        var opts = {
            args: [].slice.call(arguments, 2)
        };
        this.benchs.push(new $9XK2q(name, path, opts));
        return this;
    };
    /**
 * get timing data for all benchmarks
 *
 * @param {Number} iters
 * @return {Promise} array of results
 */ $f68bddad48ce0ccb$var$Batch.prototype.do = function(iters) {
        return $k7HqC(this.benchs, function(bench) {
            return bench.do(iters);
        });
    };
    /**
 * do() then pass results to the reporter
 */ $f68bddad48ce0ccb$var$Batch.prototype.run = function(iterations) {
        var self1 = this;
        if (typeof this._reporter != "object") throw new Error("invalid reporter");
        return this.do(iterations).then(function(results) {
            self1._reporter.report(self1.name, results, iterations);
            self1.close();
        });
    };
    /**
 * clean up. child processes need to be destroyed
 */ $f68bddad48ce0ccb$var$Batch.prototype.close = function() {
        this.benchs.forEach(function(bench) {
            if ("close" in bench) bench.close();
        });
    };
    module1.exports = $f68bddad48ce0ccb$var$Batch;
});
$3bb347d94bc6b420$var$parcelRequire.register("96UMq", function(module1, exports) {
    var $6a20b7e8ef6a6df0$var$$parcel$__dirname = $fuMQO$path.resolve($3bb347d94bc6b420$var$$parcel$__dirname, "");
    var $2XxU3 = $3bb347d94bc6b420$var$parcelRequire("2XxU3");
    var $6a20b7e8ef6a6df0$require$Result = $2XxU3.default;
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
        var self1 = this;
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
                self1.stop();
                result.write(self1.result());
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
        var self1 = this;
        var i = 1;
        var result = new $6a20b7e8ef6a6df0$require$Result("pending");
        var setImm = typeof setImmediate !== "undefined" ? setImmediate : process.nextTick;
        function next(e) {
            if (e) return result.error(e);
            if (++i > iterations) {
                self1.stop();
                result.write(self1.result());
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
 */ module1.exports = $6a20b7e8ef6a6df0$var$Benchmark;
});
$3bb347d94bc6b420$var$parcelRequire.register("k7HqC", function(module1, exports) {
    var $6SZBU = $3bb347d94bc6b420$var$parcelRequire("6SZBU");
    var $ea66260aa3a170d5$require$each = $6SZBU.plain;
    var $3oNNx = $3bb347d94bc6b420$var$parcelRequire("3oNNx");
    var $kryL1 = $3bb347d94bc6b420$var$parcelRequire("kryL1");
    module1.exports = $kryL1(function(obj, fn, ctx) {
        var newVal = typeof obj.length == "number" ? new Array(obj.length) : new Object;
        return $ea66260aa3a170d5$require$each(obj, function(value, key) {
            value = fn.call(this, value, key);
            if (value instanceof $3oNNx) return value.read(function(value) {
                newVal[key] = value;
            }, $ea66260aa3a170d5$var$ignore);
            else newVal[key] = value;
        }, ctx).yield(newVal);
    });
    function $ea66260aa3a170d5$var$ignore() {
    // ignore errors
    }
});
$3bb347d94bc6b420$var$parcelRequire.register("6SZBU", function(module1, exports) {
    var $kryL1 = $3bb347d94bc6b420$var$parcelRequire("kryL1");
    var $1eroU = $3bb347d94bc6b420$var$parcelRequire("1eroU");
    var $503793ca8cf61ad1$var$when = $1eroU.read;
    /**
 * Asynchronous but sequential each
 *
 * @param {Object|Array} obj
 * @param {Function} fn(value, key)
 * @param {Object} [context]
 * @return {Result}
 */ module1.exports = $kryL1(function(obj, fn, ctx) {
        if (obj == null) return $1eroU.wrap();
        var pending = obj.length;
        var result = new $1eroU;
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
            $503793ca8cf61ad1$var$when(ret, next, fail);
        };
        else {
            var keys = [];
            for(var k in obj)keys.push(k);
            var pending = keys.length;
            var next = function() {
                if (i === pending) return result.write();
                var k = keys[i++];
                try {
                    var ret = fn.call(ctx, obj[k], k);
                } catch (e) {
                    return fail(e);
                }
                $503793ca8cf61ad1$var$when(ret, next, fail);
            };
        }
        next();
        return result;
    });
});
$3bb347d94bc6b420$var$parcelRequire.register("kryL1", function(module1, exports) {
    var $lC0pm = $3bb347d94bc6b420$var$parcelRequire("lC0pm");
    var $ee214a636acc392a$var$transfer = $lC0pm.transfer;
    var $ee214a636acc392a$var$ResultType = $lC0pm.Type;
    var $ee214a636acc392a$var$failed = $lC0pm.failed;
    var $ee214a636acc392a$var$read = $lC0pm.read;
    /**
 * decorate `fn` so it can receive promises as arguments. Return
 * values will be unboxed wherever possible however errors will
 * be caught and boxed with a promise since this means you don't
 * have to handle sync and async errors separately.
 *
 * @param {Function} fn
 * @return {Function}
 */ module1.exports = function(fn) {
        decorated.plain = fn;
        for(var key in fn)decorated[key] = fn[key];
        if (fn.prototype) decorated.prototype = fn.prototype;
        function decorated() {
            var i = arguments.length;
            // scan for Results
            while(i--)if (arguments[i] instanceof $ee214a636acc392a$var$ResultType) {
                var self1 = this;
                var args = arguments;
                var result = new $lC0pm;
                var fail = function(e) {
                    result.error(e);
                };
                var next = function(value) {
                    args[i] = value;
                    if (i) return $ee214a636acc392a$var$read(args[--i], next, fail);
                    try {
                        value = fn.apply(self1, args);
                    } catch (e) {
                        return result.error(e);
                    }
                    if (value === undefined && self1 instanceof decorated) return result.write(self1);
                    $ee214a636acc392a$var$transfer(value, result);
                };
                args[i].read(next, fail);
                // unbox if possible
                return result.state == "done" ? result.value : result;
            }
            // catch errors
            try {
                result = fn.apply(this, arguments);
            } catch (e) {
                return $ee214a636acc392a$var$failed(e);
            }
            // used as a constructor
            if (result === undefined && this instanceof decorated) return this;
            return result;
        }
        return decorated;
    };
});
/**
 * Benchmark classes.
 */ var $3bb347d94bc6b420$var$$971338841c238149$var$$parcel$__dirname = $fuMQO$path.resolve($3bb347d94bc6b420$var$$parcel$__dirname, "");
var $3bb347d94bc6b420$var$$96UMq = $3bb347d94bc6b420$var$parcelRequire("96UMq");
var $3bb347d94bc6b420$var$$lamlx = $3bb347d94bc6b420$var$parcelRequire("lamlx");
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
        if (typeof name == "string") return new $3bb347d94bc6b420$var$$lamlx(name).reporter("table");
        fn = name, name = fn.name || "anonymous";
    }
    return new $3bb347d94bc6b420$var$$96UMq(name, fn).reporter("cli");
};
/**
 * Expose `Benchmark`.
 */ module.exports.Benchmark = $3bb347d94bc6b420$var$$96UMq;
/**
 * Expose `Reporter`.
 */ module.exports.Reporter = require(`${$3bb347d94bc6b420$var$$971338841c238149$var$$parcel$__dirname}/reporters/cli`);
/**
 * Expose `Batch`.
 */ module.exports.Batch = $3bb347d94bc6b420$var$$lamlx;
/**
 * Expose `ChildBench`
 */ module.exports.ChildBench = $3bb347d94bc6b420$var$parcelRequire("9XK2q");
/**
 * Expose `Comparison`
 */ module.exports.Comparison = $3bb347d94bc6b420$var$parcelRequire("2Hzhy");

});



var $cce1ec73978159db$var$$parcel$__dirname = $fuMQO$path.resolve(__dirname, "");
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


var /**
 * turn a generator function back into a normal one
 *
 * @param {Generator} Generator
 * @return {Function}
 */ $6580467da7563550$export$2e2bcd8739ae039 = (Generator)=>function() {
        const gen = Generator.apply(this, arguments);
        const success = (value)=>step(gen.next(value));
        const failure = (error)=>step(gen.throw(error));
        const step = (state)=>state.done ? state.value : (0, $227b63e44d3acaac$export$a55877ca9db47377)(state.value, success, failure);
        return (0, $227b63e44d3acaac$export$a55877ca9db47377)(undefined, success, failure);
    };


var $cce1ec73978159db$require$co = $6580467da7563550$export$2e2bcd8739ae039;

var $57Mzi = parcelRequire("57Mzi");
/**
 * Synchronous
 */ $57Mzi("Synchronous benchmark", function() {
    for(var i = 0, len = 1000000; ++i < len;);
}).run(100);



$cce1ec73978159db$require$co(function*() {
    /**
   * Asynchronous
   */ yield $57Mzi("Asynchronous benchmark", function(i, done) {
        setTimeout(done, 10);
    }).run(10);
    /**
   * in process batch
   */ yield $57Mzi("same process batch").add("sync", (parcelRequire("1UQib"))).add("async", (parcelRequire("jp34F"))).run(10);
    var dir = $cce1ec73978159db$var$$parcel$__dirname + "/file-benches";
    /**
   * seperate process batch
   */ yield $57Mzi("seperate process batch").add("sync", dir + "/sync.js").add("async", dir + "/async.js").run(10);
    /**
   * running several implementations through a
   * single benchmark in seperate processes
   */ yield (parcelRequire("fxB19"));
})().read();


//# sourceMappingURL=main.js.map
