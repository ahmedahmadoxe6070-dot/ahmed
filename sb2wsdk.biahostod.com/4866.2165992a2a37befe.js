"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [4866], {
        4866: (e, t, n) => {
            n.d(t, {
                G1: () => er,
                Sb: () => Wn,
                Fy: () => or
            });
            var r = n(64968),
                i = n(64349),
                o = n(33673);
            const a = function(e) {
                    const t = [];
                    let n = 0;
                    for (let r = 0; r < e.length; r++) {
                        let i = e.charCodeAt(r);
                        i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = 63 & i | 128) : 55296 == (64512 & i) && r + 1 < e.length && 56320 == (64512 & e.charCodeAt(r + 1)) ? (i = 65536 + ((1023 & i) << 10) + (1023 & e.charCodeAt(++r)), t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = 63 & i | 128) : (t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = 63 & i | 128)
                    }
                    return t
                },
                s = {
                    byteToCharMap_: null,
                    charToByteMap_: null,
                    byteToCharMapWebSafe_: null,
                    charToByteMapWebSafe_: null,
                    ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
                    get ENCODED_VALS() {
                        return this.ENCODED_VALS_BASE + "+/="
                    },
                    get ENCODED_VALS_WEBSAFE() {
                        return this.ENCODED_VALS_BASE + "-_."
                    },
                    HAS_NATIVE_SUPPORT: "function" == typeof atob,
                    encodeByteArray(e, t) {
                        if (!Array.isArray(e)) throw Error("encodeByteArray takes an array as a parameter");
                        this.init_();
                        const n = t ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
                            r = [];
                        for (let i = 0; i < e.length; i += 3) {
                            const t = e[i],
                                o = i + 1 < e.length,
                                a = o ? e[i + 1] : 0,
                                s = i + 2 < e.length,
                                c = s ? e[i + 2] : 0,
                                u = t >> 2,
                                p = (3 & t) << 4 | a >> 4;
                            let l = (15 & a) << 2 | c >> 6,
                                h = 63 & c;
                            s || (h = 64, o || (l = 64)), r.push(n[u], n[p], n[l], n[h])
                        }
                        return r.join("")
                    },
                    encodeString(e, t) {
                        return this.HAS_NATIVE_SUPPORT && !t ? btoa(e) : this.encodeByteArray(a(e), t)
                    },
                    decodeString(e, t) {
                        return this.HAS_NATIVE_SUPPORT && !t ? atob(e) : function(e) {
                            const t = [];
                            let n = 0,
                                r = 0;
                            for (; n < e.length;) {
                                const i = e[n++];
                                if (i < 128) t[r++] = String.fromCharCode(i);
                                else if (i > 191 && i < 224) {
                                    const o = e[n++];
                                    t[r++] = String.fromCharCode((31 & i) << 6 | 63 & o)
                                } else if (i > 239 && i < 365) {
                                    const o = ((7 & i) << 18 | (63 & e[n++]) << 12 | (63 & e[n++]) << 6 | 63 & e[n++]) - 65536;
                                    t[r++] = String.fromCharCode(55296 + (o >> 10)), t[r++] = String.fromCharCode(56320 + (1023 & o))
                                } else {
                                    const o = e[n++],
                                        a = e[n++];
                                    t[r++] = String.fromCharCode((15 & i) << 12 | (63 & o) << 6 | 63 & a)
                                }
                            }
                            return t.join("")
                        }(this.decodeStringToByteArray(e, t))
                    },
                    decodeStringToByteArray(e, t) {
                        this.init_();
                        const n = t ? this.charToByteMapWebSafe_ : this.charToByteMap_,
                            r = [];
                        for (let i = 0; i < e.length;) {
                            const t = n[e.charAt(i++)],
                                o = i < e.length ? n[e.charAt(i)] : 0;
                            ++i;
                            const a = i < e.length ? n[e.charAt(i)] : 64;
                            ++i;
                            const s = i < e.length ? n[e.charAt(i)] : 64;
                            if (++i, null == t || null == o || null == a || null == s) throw new DecodeBase64StringError;
                            const c = t << 2 | o >> 4;
                            if (r.push(c), 64 !== a) {
                                const e = o << 4 & 240 | a >> 2;
                                if (r.push(e), 64 !== s) {
                                    const e = a << 6 & 192 | s;
                                    r.push(e)
                                }
                            }
                        }
                        return r
                    },
                    init_() {
                        if (!this.byteToCharMap_) {
                            this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
                            for (let e = 0; e < this.ENCODED_VALS.length; e++) this.byteToCharMap_[e] = this.ENCODED_VALS.charAt(e), this.charToByteMap_[this.byteToCharMap_[e]] = e, this.byteToCharMapWebSafe_[e] = this.ENCODED_VALS_WEBSAFE.charAt(e), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]] = e, e >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)] = e, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)] = e)
                        }
                    }
                };
            class DecodeBase64StringError extends Error {
                constructor() {
                    super(...arguments), this.name = "DecodeBase64StringError"
                }
            }
            const c = function(e) {
                    return function(e) {
                        const t = a(e);
                        return s.encodeByteArray(t, !0)
                    }(e).replace(/\./g, "")
                },
                u = function(e) {
                    try {
                        return s.decodeString(e, !0)
                    } catch (t) {
                        console.error("base64Decode failed: ", t)
                    }
                    return null
                };
            const p = () => function() {
                    if ("undefined" != typeof self) return self;
                    if ("undefined" != typeof window) return window;
                    if (void 0 !== n.g) return n.g;
                    throw new Error("Unable to locate global object.")
                }().__FIREBASE_DEFAULTS__,
                l = () => {
                    try {
                        return p() || (() => {
                            if ("undefined" == typeof process) return;
                            const e = {}.__FIREBASE_DEFAULTS__;
                            return e ? JSON.parse(e) : void 0
                        })() || (() => {
                            if ("undefined" == typeof document) return;
                            let e;
                            try {
                                e = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
                            } catch (n) {
                                return
                            }
                            const t = e && u(e[1]);
                            return t && JSON.parse(t)
                        })()
                    } catch (e) {
                        return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`)
                    }
                },
                h = () => l() ? .config;
            class Deferred {
                constructor() {
                    this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise((e, t) => {
                        this.resolve = e, this.reject = t
                    })
                }
                wrapCallback(e) {
                    return (t, n) => {
                        t ? this.reject(t) : this.resolve(n), "function" == typeof e && (this.promise.catch(() => {}), 1 === e.length ? e(t) : e(t, n))
                    }
                }
            }

            function f() {
                try {
                    return "object" == typeof indexedDB
                } catch (e) {
                    return !1
                }
            }

            function d() {
                return new Promise((e, t) => {
                    try {
                        let n = !0;
                        const r = "validate-browser-context-for-indexeddb-analytics-module",
                            i = self.indexedDB.open(r);
                        i.onsuccess = () => {
                            i.result.close(), n || self.indexedDB.deleteDatabase(r), e(!0)
                        }, i.onupgradeneeded = () => {
                            n = !1
                        }, i.onerror = () => {
                            t(i.error ? .message || "")
                        }
                    } catch (n) {
                        t(n)
                    }
                })
            }
            class FirebaseError extends Error {
                constructor(e, t, n) {
                    super(t), this.code = e, this.customData = n, this.name = "FirebaseError", Object.setPrototypeOf(this, FirebaseError.prototype), Error.captureStackTrace && Error.captureStackTrace(this, ErrorFactory.prototype.create)
                }
            }
            class ErrorFactory {
                constructor(e, t, n) {
                    this.service = e, this.serviceName = t, this.errors = n
                }
                create(e, ...t) {
                    const n = t[0] || {},
                        r = `${this.service}/${e}`,
                        i = this.errors[e],
                        o = i ? function(e, t) {
                            return e.replace(g, (e, n) => {
                                const r = t[n];
                                return null != r ? String(r) : `<${n}?>`
                            })
                        }(i, n) : "Error",
                        a = `${this.serviceName}: ${o} (${r}).`;
                    return new FirebaseError(r, a, n)
                }
            }
            const g = /\{\$([^}]+)}/g;

            function m(e, t) {
                if (e === t) return !0;
                const n = Object.keys(e),
                    r = Object.keys(t);
                for (const i of n) {
                    if (!r.includes(i)) return !1;
                    const n = e[i],
                        o = t[i];
                    if (b(n) && b(o)) {
                        if (!m(n, o)) return !1
                    } else if (n !== o) return !1
                }
                for (const i of r)
                    if (!n.includes(i)) return !1;
                return !0
            }

            function b(e) {
                return null !== e && "object" == typeof e
            }

            function y(e) {
                return e && e._delegate ? e._delegate : e
            }
            class Component {
                constructor(e, t, n) {
                    this.name = e, this.instanceFactory = t, this.type = n, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
                }
                setInstantiationMode(e) {
                    return this.instantiationMode = e, this
                }
                setMultipleInstances(e) {
                    return this.multipleInstances = e, this
                }
                setServiceProps(e) {
                    return this.serviceProps = e, this
                }
                setInstanceCreatedCallback(e) {
                    return this.onInstanceCreated = e, this
                }
            }
            const w = "[DEFAULT]";
            class Provider {
                constructor(e, t) {
                    this.name = e, this.container = t, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
                }
                get(e) {
                    const t = this.normalizeInstanceIdentifier(e);
                    if (!this.instancesDeferred.has(t)) {
                        const e = new Deferred;
                        if (this.instancesDeferred.set(t, e), this.isInitialized(t) || this.shouldAutoInitialize()) try {
                            const n = this.getOrInitializeService({
                                instanceIdentifier: t
                            });
                            n && e.resolve(n)
                        } catch (n) {}
                    }
                    return this.instancesDeferred.get(t).promise
                }
                getImmediate(e) {
                    const t = this.normalizeInstanceIdentifier(e ? .identifier),
                        n = e ? .optional ? ? !1;
                    if (!this.isInitialized(t) && !this.shouldAutoInitialize()) {
                        if (n) return null;
                        throw Error(`Service ${this.name} is not available`)
                    }
                    try {
                        return this.getOrInitializeService({
                            instanceIdentifier: t
                        })
                    } catch (r) {
                        if (n) return null;
                        throw r
                    }
                }
                getComponent() {
                    return this.component
                }
                setComponent(e) {
                    if (e.name !== this.name) throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);
                    if (this.component) throw Error(`Component for ${this.name} has already been provided`);
                    if (this.component = e, this.shouldAutoInitialize()) {
                        if (function(e) {
                                return "EAGER" === e.instantiationMode
                            }(e)) try {
                            this.getOrInitializeService({
                                instanceIdentifier: w
                            })
                        } catch (t) {}
                        for (const [e, n] of this.instancesDeferred.entries()) {
                            const r = this.normalizeInstanceIdentifier(e);
                            try {
                                const e = this.getOrInitializeService({
                                    instanceIdentifier: r
                                });
                                n.resolve(e)
                            } catch (t) {}
                        }
                    }
                }
                clearInstance(e = w) {
                    this.instancesDeferred.delete(e), this.instancesOptions.delete(e), this.instances.delete(e)
                }
                async delete() {
                    const e = Array.from(this.instances.values());
                    await Promise.all([...e.filter(e => "INTERNAL" in e).map(e => e.INTERNAL.delete()), ...e.filter(e => "_delete" in e).map(e => e._delete())])
                }
                isComponentSet() {
                    return null != this.component
                }
                isInitialized(e = w) {
                    return this.instances.has(e)
                }
                getOptions(e = w) {
                    return this.instancesOptions.get(e) || {}
                }
                initialize(e = {}) {
                    const {
                        options: t = {}
                    } = e, n = this.normalizeInstanceIdentifier(e.instanceIdentifier);
                    if (this.isInitialized(n)) throw Error(`${this.name}(${n}) has already been initialized`);
                    if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
                    const r = this.getOrInitializeService({
                        instanceIdentifier: n,
                        options: t
                    });
                    for (const [i, o] of this.instancesDeferred.entries()) {
                        n === this.normalizeInstanceIdentifier(i) && o.resolve(r)
                    }
                    return r
                }
                onInit(e, t) {
                    const n = this.normalizeInstanceIdentifier(t),
                        r = this.onInitCallbacks.get(n) ? ? new Set;
                    r.add(e), this.onInitCallbacks.set(n, r);
                    const i = this.instances.get(n);
                    return i && e(i, n), () => {
                        r.delete(e)
                    }
                }
                invokeOnInitCallbacks(e, t) {
                    const n = this.onInitCallbacks.get(t);
                    if (n)
                        for (const r of n) try {
                            r(e, t)
                        } catch {}
                }
                getOrInitializeService({
                    instanceIdentifier: e,
                    options: t = {}
                }) {
                    let n = this.instances.get(e);
                    if (!n && this.component && (n = this.component.instanceFactory(this.container, {
                            instanceIdentifier: (r = e, r === w ? void 0 : r),
                            options: t
                        }), this.instances.set(e, n), this.instancesOptions.set(e, t), this.invokeOnInitCallbacks(n, e), this.component.onInstanceCreated)) try {
                        this.component.onInstanceCreated(this.container, e, n)
                    } catch {}
                    var r;
                    return n || null
                }
                normalizeInstanceIdentifier(e = w) {
                    return this.component ? this.component.multipleInstances ? e : w : e
                }
                shouldAutoInitialize() {
                    return !!this.component && "EXPLICIT" !== this.component.instantiationMode
                }
            }
            class index_esm_ComponentContainer {
                constructor(e) {
                    this.name = e, this.providers = new Map
                }
                addComponent(e) {
                    const t = this.getProvider(e.name);
                    if (t.isComponentSet()) throw new Error(`Component ${e.name} has already been registered with ${this.name}`);
                    t.setComponent(e)
                }
                addOrOverwriteComponent(e) {
                    this.getProvider(e.name).isComponentSet() && this.providers.delete(e.name), this.addComponent(e)
                }
                getProvider(e) {
                    if (this.providers.has(e)) return this.providers.get(e);
                    const t = new Provider(e, this);
                    return this.providers.set(e, t), t
                }
                getProviders() {
                    return Array.from(this.providers.values())
                }
            }
            const v = [];
            var S;
            ! function(e) {
                e[e.DEBUG = 0] = "DEBUG", e[e.VERBOSE = 1] = "VERBOSE", e[e.INFO = 2] = "INFO", e[e.WARN = 3] = "WARN", e[e.ERROR = 4] = "ERROR", e[e.SILENT = 5] = "SILENT"
            }(S || (S = {}));
            const I = {
                    debug: S.DEBUG,
                    verbose: S.VERBOSE,
                    info: S.INFO,
                    warn: S.WARN,
                    error: S.ERROR,
                    silent: S.SILENT
                },
                k = S.INFO,
                E = {
                    [S.DEBUG]: "log",
                    [S.VERBOSE]: "log",
                    [S.INFO]: "info",
                    [S.WARN]: "warn",
                    [S.ERROR]: "error"
                },
                C = (e, t, ...n) => {
                    if (t < e.logLevel) return;
                    const r = (new Date).toISOString(),
                        i = E[t];
                    if (!i) throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`);
                    console[i](`[${r}]  ${e.name}:`, ...n)
                };
            let _, D;
            const P = new WeakMap,
                T = new WeakMap,
                O = new WeakMap,
                A = new WeakMap,
                N = new WeakMap;
            let j = {
                get(e, t, n) {
                    if (e instanceof IDBTransaction) {
                        if ("done" === t) return T.get(e);
                        if ("objectStoreNames" === t) return e.objectStoreNames || O.get(e);
                        if ("store" === t) return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0])
                    }
                    return B(e[t])
                },
                set: (e, t, n) => (e[t] = n, !0),
                has: (e, t) => e instanceof IDBTransaction && ("done" === t || "store" === t) || t in e
            };

            function R(e) {
                return e !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (D || (D = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(e) ? function(...t) {
                    return e.apply(L(this), t), B(P.get(this))
                } : function(...t) {
                    return B(e.apply(L(this), t))
                } : function(t, ...n) {
                    const r = e.call(L(this), t, ...n);
                    return O.set(r, t.sort ? t.sort() : [t]), B(r)
                }
            }

            function M(e) {
                return "function" == typeof e ? R(e) : (e instanceof IDBTransaction && function(e) {
                    if (T.has(e)) return;
                    const t = new Promise((t, n) => {
                        const r = () => {
                                e.removeEventListener("complete", i), e.removeEventListener("error", o), e.removeEventListener("abort", o)
                            },
                            i = () => {
                                t(), r()
                            },
                            o = () => {
                                n(e.error || new DOMException("AbortError", "AbortError")), r()
                            };
                        e.addEventListener("complete", i), e.addEventListener("error", o), e.addEventListener("abort", o)
                    });
                    T.set(e, t)
                }(e), t = e, (_ || (_ = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some(e => t instanceof e) ? new Proxy(e, j) : e);
                var t
            }

            function B(e) {
                if (e instanceof IDBRequest) return function(e) {
                    const t = new Promise((t, n) => {
                        const r = () => {
                                e.removeEventListener("success", i), e.removeEventListener("error", o)
                            },
                            i = () => {
                                t(B(e.result)), r()
                            },
                            o = () => {
                                n(e.error), r()
                            };
                        e.addEventListener("success", i), e.addEventListener("error", o)
                    });
                    return t.then(t => {
                        t instanceof IDBCursor && P.set(t, e)
                    }).catch(() => {}), N.set(t, e), t
                }(e);
                if (A.has(e)) return A.get(e);
                const t = M(e);
                return t !== e && (A.set(e, t), N.set(t, e)), t
            }
            const L = e => N.get(e);

            function H(e, t, {
                blocked: n,
                upgrade: r,
                blocking: i,
                terminated: o
            } = {}) {
                const a = indexedDB.open(e, t),
                    s = B(a);
                return r && a.addEventListener("upgradeneeded", e => {
                    r(B(a.result), e.oldVersion, e.newVersion, B(a.transaction), e)
                }), n && a.addEventListener("blocked", e => n(e.oldVersion, e.newVersion, e)), s.then(e => {
                    o && e.addEventListener("close", () => o()), i && e.addEventListener("versionchange", e => i(e.oldVersion, e.newVersion, e))
                }).catch(() => {}), s
            }

            function F(e, {
                blocked: t
            } = {}) {
                const n = indexedDB.deleteDatabase(e);
                return t && n.addEventListener("blocked", e => t(e.oldVersion, e)), B(n).then(() => {})
            }
            const x = ["get", "getKey", "getAll", "getAllKeys", "count"],
                $ = ["put", "add", "delete", "clear"],
                W = new Map;

            function K(e, t) {
                if (!(e instanceof IDBDatabase) || t in e || "string" != typeof t) return;
                if (W.get(t)) return W.get(t);
                const n = t.replace(/FromIndex$/, ""),
                    r = t !== n,
                    i = $.includes(n);
                if (!(n in (r ? IDBIndex : IDBObjectStore).prototype) || !i && !x.includes(n)) return;
                const o = async function(e, ...t) {
                    const o = this.transaction(e, i ? "readwrite" : "readonly");
                    let a = o.store;
                    return r && (a = a.index(t.shift())), (await Promise.all([a[n](...t), i && o.done]))[0]
                };
                return W.set(t, o), o
            }
            j = (e => ({ ...e,
                get: (t, n, r) => K(t, n) || e.get(t, n, r),
                has: (t, n) => !!K(t, n) || e.has(t, n)
            }))(j);
            class PlatformLoggerServiceImpl {
                constructor(e) {
                    this.container = e
                }
                getPlatformInfoString() {
                    return this.container.getProviders().map(e => {
                        if (function(e) {
                                const t = e.getComponent();
                                return "VERSION" === t ? .type
                            }(e)) {
                            const t = e.getImmediate();
                            return `${t.library}/${t.version}`
                        }
                        return null
                    }).filter(e => e).join(" ")
                }
            }
            const V = "@firebase/app",
                z = "0.14.6",
                U = new class Logger {
                    constructor(e) {
                        this.name = e, this._logLevel = k, this._logHandler = C, this._userLogHandler = null, v.push(this)
                    }
                    get logLevel() {
                        return this._logLevel
                    }
                    set logLevel(e) {
                        if (!(e in S)) throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
                        this._logLevel = e
                    }
                    setLogLevel(e) {
                        this._logLevel = "string" == typeof e ? I[e] : e
                    }
                    get logHandler() {
                        return this._logHandler
                    }
                    set logHandler(e) {
                        if ("function" != typeof e) throw new TypeError("Value assigned to `logHandler` must be a function");
                        this._logHandler = e
                    }
                    get userLogHandler() {
                        return this._userLogHandler
                    }
                    set userLogHandler(e) {
                        this._userLogHandler = e
                    }
                    debug(...e) {
                        this._userLogHandler && this._userLogHandler(this, S.DEBUG, ...e), this._logHandler(this, S.DEBUG, ...e)
                    }
                    log(...e) {
                        this._userLogHandler && this._userLogHandler(this, S.VERBOSE, ...e), this._logHandler(this, S.VERBOSE, ...e)
                    }
                    info(...e) {
                        this._userLogHandler && this._userLogHandler(this, S.INFO, ...e), this._logHandler(this, S.INFO, ...e)
                    }
                    warn(...e) {
                        this._userLogHandler && this._userLogHandler(this, S.WARN, ...e), this._logHandler(this, S.WARN, ...e)
                    }
                    error(...e) {
                        this._userLogHandler && this._userLogHandler(this, S.ERROR, ...e), this._logHandler(this, S.ERROR, ...e)
                    }
                }("@firebase/app"),
                q = "@firebase/app-compat",
                G = "@firebase/analytics-compat",
                J = "@firebase/analytics",
                Y = "@firebase/app-check-compat",
                X = "@firebase/app-check",
                Q = "@firebase/auth",
                Z = "@firebase/auth-compat",
                ee = "@firebase/database",
                te = "@firebase/data-connect",
                ne = "@firebase/database-compat",
                re = "@firebase/functions",
                ie = "@firebase/functions-compat",
                oe = "@firebase/installations",
                ae = "@firebase/installations-compat",
                se = "@firebase/messaging",
                ce = "@firebase/messaging-compat",
                ue = "@firebase/performance",
                pe = "@firebase/performance-compat",
                le = "@firebase/remote-config",
                he = "@firebase/remote-config-compat",
                fe = "@firebase/storage",
                de = "@firebase/storage-compat",
                ge = "@firebase/firestore",
                me = "@firebase/ai",
                be = "@firebase/firestore-compat",
                ye = "firebase",
                we = "[DEFAULT]",
                ve = {
                    [V]: "fire-core",
                    [q]: "fire-core-compat",
                    [J]: "fire-analytics",
                    [G]: "fire-analytics-compat",
                    [X]: "fire-app-check",
                    [Y]: "fire-app-check-compat",
                    [Q]: "fire-auth",
                    [Z]: "fire-auth-compat",
                    [ee]: "fire-rtdb",
                    [te]: "fire-data-connect",
                    [ne]: "fire-rtdb-compat",
                    [re]: "fire-fn",
                    [ie]: "fire-fn-compat",
                    [oe]: "fire-iid",
                    [ae]: "fire-iid-compat",
                    [se]: "fire-fcm",
                    [ce]: "fire-fcm-compat",
                    [ue]: "fire-perf",
                    [pe]: "fire-perf-compat",
                    [le]: "fire-rc",
                    [he]: "fire-rc-compat",
                    [fe]: "fire-gcs",
                    [de]: "fire-gcs-compat",
                    [ge]: "fire-fst",
                    [be]: "fire-fst-compat",
                    [me]: "fire-vertex",
                    "fire-js": "fire-js",
                    [ye]: "fire-js-all"
                },
                Se = new Map,
                Ie = new Map,
                ke = new Map;

            function Ee(e, t) {
                try {
                    e.container.addComponent(t)
                } catch (n) {
                    U.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`, n)
                }
            }

            function Ce(e) {
                const t = e.name;
                if (ke.has(t)) return U.debug(`There were multiple attempts to register component ${t}.`), !1;
                ke.set(t, e);
                for (const n of Se.values()) Ee(n, e);
                for (const n of Ie.values()) Ee(n, e);
                return !0
            }

            function _e(e, t) {
                const n = e.container.getProvider("heartbeat").getImmediate({
                    optional: !0
                });
                return n && n.triggerHeartbeat(), e.container.getProvider(t)
            }
            const De = new ErrorFactory("app", "Firebase", {
                "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
                "bad-app-name": "Illegal App name: '{$appName}'",
                "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
                "app-deleted": "Firebase App named '{$appName}' already deleted",
                "server-app-deleted": "Firebase Server App has been deleted",
                "no-options": "Need to provide options, when not being deployed to hosting via source.",
                "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
                "invalid-log-argument": "First argument to `onLog` must be null or a function.",
                "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
                "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
                "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
                "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
                "finalization-registry-not-supported": "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.",
                "invalid-server-app-environment": "FirebaseServerApp is not for use in browser environments."
            });
            class FirebaseAppImpl {
                constructor(e, t, n) {
                    this._isDeleted = !1, this._options = { ...e
                    }, this._config = { ...t
                    }, this._name = t.name, this._automaticDataCollectionEnabled = t.automaticDataCollectionEnabled, this._container = n, this.container.addComponent(new Component("app", () => this, "PUBLIC"))
                }
                get automaticDataCollectionEnabled() {
                    return this.checkDestroyed(), this._automaticDataCollectionEnabled
                }
                set automaticDataCollectionEnabled(e) {
                    this.checkDestroyed(), this._automaticDataCollectionEnabled = e
                }
                get name() {
                    return this.checkDestroyed(), this._name
                }
                get options() {
                    return this.checkDestroyed(), this._options
                }
                get config() {
                    return this.checkDestroyed(), this._config
                }
                get container() {
                    return this._container
                }
                get isDeleted() {
                    return this._isDeleted
                }
                set isDeleted(e) {
                    this._isDeleted = e
                }
                checkDestroyed() {
                    if (this.isDeleted) throw De.create("app-deleted", {
                        appName: this._name
                    })
                }
            }

            function Pe(e, t = {}) {
                let n = e;
                if ("object" != typeof t) {
                    t = {
                        name: t
                    }
                }
                const r = {
                        name: we,
                        automaticDataCollectionEnabled: !0,
                        ...t
                    },
                    i = r.name;
                if ("string" != typeof i || !i) throw De.create("bad-app-name", {
                    appName: String(i)
                });
                if (n || (n = h()), !n) throw De.create("no-options");
                const o = Se.get(i);
                if (o) {
                    if (m(n, o.options) && m(r, o.config)) return o;
                    throw De.create("duplicate-app", {
                        appName: i
                    })
                }
                const a = new index_esm_ComponentContainer(i);
                for (const c of ke.values()) a.addComponent(c);
                const s = new FirebaseAppImpl(n, r, a);
                return Se.set(i, s), s
            }

            function Te(e, t, n) {
                let r = ve[e] ? ? e;
                n && (r += `-${n}`);
                const i = r.match(/\s|\//),
                    o = t.match(/\s|\//);
                if (i || o) {
                    const e = [`Unable to register library "${r}" with version "${t}":`];
                    return i && e.push(`library name "${r}" contains illegal characters (whitespace or "/")`), i && o && e.push("and"), o && e.push(`version name "${t}" contains illegal characters (whitespace or "/")`), void U.warn(e.join(" "))
                }
                Ce(new Component(`${r}-version`, () => ({
                    library: r,
                    version: t
                }), "VERSION"))
            }
            const Oe = "firebase-heartbeat-store";
            let Ae = null;

            function Ne() {
                return Ae || (Ae = H("firebase-heartbeat-database", 1, {
                    upgrade: (e, t) => {
                        if (0 === t) try {
                            e.createObjectStore(Oe)
                        } catch (n) {
                            console.warn(n)
                        }
                    }
                }).catch(e => {
                    throw De.create("idb-open", {
                        originalErrorMessage: e.message
                    })
                })), Ae
            }
            async function je(e, t) {
                try {
                    const n = (await Ne()).transaction(Oe, "readwrite"),
                        r = n.objectStore(Oe);
                    await r.put(t, Re(e)), await n.done
                } catch (n) {
                    if (n instanceof FirebaseError) U.warn(n.message);
                    else {
                        const e = De.create("idb-set", {
                            originalErrorMessage: n ? .message
                        });
                        U.warn(e.message)
                    }
                }
            }

            function Re(e) {
                return `${e.name}!${e.options.appId}`
            }
            class HeartbeatServiceImpl {
                constructor(e) {
                    this.container = e, this._heartbeatsCache = null;
                    const t = this.container.getProvider("app").getImmediate();
                    this._storage = new HeartbeatStorageImpl(t), this._heartbeatsCachePromise = this._storage.read().then(e => (this._heartbeatsCache = e, e))
                }
                async triggerHeartbeat() {
                    try {
                        const e = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
                            t = Me();
                        if (null == this._heartbeatsCache ? .heartbeats && (this._heartbeatsCache = await this._heartbeatsCachePromise, null == this._heartbeatsCache ? .heartbeats)) return;
                        if (this._heartbeatsCache.lastSentHeartbeatDate === t || this._heartbeatsCache.heartbeats.some(e => e.date === t)) return;
                        if (this._heartbeatsCache.heartbeats.push({
                                date: t,
                                agent: e
                            }), this._heartbeatsCache.heartbeats.length > 30) {
                            const e = function(e) {
                                if (0 === e.length) return -1;
                                let t = 0,
                                    n = e[0].date;
                                for (let r = 1; r < e.length; r++) e[r].date < n && (n = e[r].date, t = r);
                                return t
                            }(this._heartbeatsCache.heartbeats);
                            this._heartbeatsCache.heartbeats.splice(e, 1)
                        }
                        return this._storage.overwrite(this._heartbeatsCache)
                    } catch (e) {
                        U.warn(e)
                    }
                }
                async getHeartbeatsHeader() {
                    try {
                        if (null === this._heartbeatsCache && await this._heartbeatsCachePromise, null == this._heartbeatsCache ? .heartbeats || 0 === this._heartbeatsCache.heartbeats.length) return "";
                        const e = Me(),
                            {
                                heartbeatsToSend: t,
                                unsentEntries: n
                            } = function(e, t = 1024) {
                                const n = [];
                                let r = e.slice();
                                for (const i of e) {
                                    const e = n.find(e => e.agent === i.agent);
                                    if (e) {
                                        if (e.dates.push(i.date), Be(n) > t) {
                                            e.dates.pop();
                                            break
                                        }
                                    } else if (n.push({
                                            agent: i.agent,
                                            dates: [i.date]
                                        }), Be(n) > t) {
                                        n.pop();
                                        break
                                    }
                                    r = r.slice(1)
                                }
                                return {
                                    heartbeatsToSend: n,
                                    unsentEntries: r
                                }
                            }(this._heartbeatsCache.heartbeats),
                            r = c(JSON.stringify({
                                version: 2,
                                heartbeats: t
                            }));
                        return this._heartbeatsCache.lastSentHeartbeatDate = e, n.length > 0 ? (this._heartbeatsCache.heartbeats = n, await this._storage.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this._storage.overwrite(this._heartbeatsCache)), r
                    } catch (e) {
                        return U.warn(e), ""
                    }
                }
            }

            function Me() {
                return (new Date).toISOString().substring(0, 10)
            }
            class HeartbeatStorageImpl {
                constructor(e) {
                    this.app = e, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
                }
                async runIndexedDBEnvironmentCheck() {
                    return !!f() && d().then(() => !0).catch(() => !1)
                }
                async read() {
                    if (await this._canUseIndexedDBPromise) {
                        const e = await async function(e) {
                            try {
                                const t = (await Ne()).transaction(Oe),
                                    n = await t.objectStore(Oe).get(Re(e));
                                return await t.done, n
                            } catch (t) {
                                if (t instanceof FirebaseError) U.warn(t.message);
                                else {
                                    const e = De.create("idb-get", {
                                        originalErrorMessage: t ? .message
                                    });
                                    U.warn(e.message)
                                }
                            }
                        }(this.app);
                        return e ? .heartbeats ? e : {
                            heartbeats: []
                        }
                    }
                    return {
                        heartbeats: []
                    }
                }
                async overwrite(e) {
                    if (await this._canUseIndexedDBPromise) {
                        const t = await this.read();
                        return je(this.app, {
                            lastSentHeartbeatDate: e.lastSentHeartbeatDate ? ? t.lastSentHeartbeatDate,
                            heartbeats: e.heartbeats
                        })
                    }
                }
                async add(e) {
                    if (await this._canUseIndexedDBPromise) {
                        const t = await this.read();
                        return je(this.app, {
                            lastSentHeartbeatDate: e.lastSentHeartbeatDate ? ? t.lastSentHeartbeatDate,
                            heartbeats: [...t.heartbeats, ...e.heartbeats]
                        })
                    }
                }
            }

            function Be(e) {
                return c(JSON.stringify({
                    version: 2,
                    heartbeats: e
                })).length
            }
            var Le;
            Le = "", Ce(new Component("platform-logger", e => new PlatformLoggerServiceImpl(e), "PRIVATE")), Ce(new Component("heartbeat", e => new HeartbeatServiceImpl(e), "PRIVATE")), Te(V, z, Le), Te(V, z, "esm2020"), Te("fire-js", "");
            Te("firebase", "12.6.0", "app");
            const He = "@firebase/installations",
                Fe = "0.6.19",
                xe = 1e4,
                $e = `w:${Fe}`,
                We = "FIS_v2",
                Ke = 36e5,
                Ve = new ErrorFactory("installations", "Installations", {
                    "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
                    "not-registered": "Firebase Installation is not registered.",
                    "installation-not-found": "Firebase Installation not found.",
                    "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
                    "app-offline": "Could not process request. Application offline.",
                    "delete-pending-registration": "Can't delete installation while there is a pending registration request."
                });

            function ze(e) {
                return e instanceof FirebaseError && e.code.includes("request-failed")
            }

            function Ue({
                projectId: e
            }) {
                return `https://firebaseinstallations.googleapis.com/v1/projects/${e}/installations`
            }

            function qe(e) {
                return {
                    token: e.token,
                    requestStatus: 2,
                    expiresIn: (t = e.expiresIn, Number(t.replace("s", "000"))),
                    creationTime: Date.now()
                };
                var t
            }
            async function Ge(e, t) {
                const n = (await t.json()).error;
                return Ve.create("request-failed", {
                    requestName: e,
                    serverCode: n.code,
                    serverMessage: n.message,
                    serverStatus: n.status
                })
            }

            function Je({
                apiKey: e
            }) {
                return new Headers({
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    "x-goog-api-key": e
                })
            }

            function Ye(e, {
                refreshToken: t
            }) {
                const n = Je(e);
                return n.append("Authorization", function(e) {
                    return `${We} ${e}`
                }(t)), n
            }
            async function Xe(e) {
                const t = await e();
                return t.status >= 500 && t.status < 600 ? e() : t
            }

            function Qe(e) {
                return new Promise(t => {
                    setTimeout(t, e)
                })
            }
            const Ze = /^[cdef][\w-]{21}$/;

            function et() {
                try {
                    const e = new Uint8Array(17);
                    (self.crypto || self.msCrypto).getRandomValues(e), e[0] = 112 + e[0] % 16;
                    const t = function(e) {
                        const t = (n = e, btoa(String.fromCharCode(...n)).replace(/\+/g, "-").replace(/\//g, "_"));
                        var n;
                        return t.substr(0, 22)
                    }(e);
                    return Ze.test(t) ? t : ""
                } catch {
                    return ""
                }
            }

            function tt(e) {
                return `${e.appName}!${e.appId}`
            }
            const nt = new Map;

            function rt(e, t) {
                const n = tt(e);
                it(n, t),
                    function(e, t) {
                        const n = at();
                        n && n.postMessage({
                            key: e,
                            fid: t
                        });
                        st()
                    }(n, t)
            }

            function it(e, t) {
                const n = nt.get(e);
                if (n)
                    for (const r of n) r(t)
            }
            let ot = null;

            function at() {
                return !ot && "BroadcastChannel" in self && (ot = new BroadcastChannel("[Firebase] FID Change"), ot.onmessage = e => {
                    it(e.data.key, e.data.fid)
                }), ot
            }

            function st() {
                0 === nt.size && ot && (ot.close(), ot = null)
            }
            const ct = "firebase-installations-store";
            let ut = null;

            function pt() {
                return ut || (ut = H("firebase-installations-database", 1, {
                    upgrade: (e, t) => {
                        if (0 === t) e.createObjectStore(ct)
                    }
                })), ut
            }
            async function lt(e, t) {
                const n = tt(e),
                    r = (await pt()).transaction(ct, "readwrite"),
                    i = r.objectStore(ct),
                    o = await i.get(n);
                return await i.put(t, n), await r.done, o && o.fid === t.fid || rt(e, t.fid), t
            }
            async function ht(e) {
                const t = tt(e),
                    n = (await pt()).transaction(ct, "readwrite");
                await n.objectStore(ct).delete(t), await n.done
            }
            async function ft(e, t) {
                const n = tt(e),
                    r = (await pt()).transaction(ct, "readwrite"),
                    i = r.objectStore(ct),
                    o = await i.get(n),
                    a = t(o);
                return void 0 === a ? await i.delete(n) : await i.put(a, n), await r.done, !a || o && o.fid === a.fid || rt(e, a.fid), a
            }
            async function dt(e) {
                let t;
                const n = await ft(e.appConfig, n => {
                    const r = function(e) {
                            const t = e || {
                                fid: et(),
                                registrationStatus: 0
                            };
                            return bt(t)
                        }(n),
                        i = function(e, t) {
                            if (0 === t.registrationStatus) {
                                if (!navigator.onLine) {
                                    return {
                                        installationEntry: t,
                                        registrationPromise: Promise.reject(Ve.create("app-offline"))
                                    }
                                }
                                const n = {
                                        fid: t.fid,
                                        registrationStatus: 1,
                                        registrationTime: Date.now()
                                    },
                                    r = async function(e, t) {
                                        try {
                                            const n = await async function({
                                                appConfig: e,
                                                heartbeatServiceProvider: t
                                            }, {
                                                fid: n
                                            }) {
                                                const r = Ue(e),
                                                    i = Je(e),
                                                    o = t.getImmediate({
                                                        optional: !0
                                                    });
                                                if (o) {
                                                    const e = await o.getHeartbeatsHeader();
                                                    e && i.append("x-firebase-client", e)
                                                }
                                                const a = {
                                                        fid: n,
                                                        authVersion: We,
                                                        appId: e.appId,
                                                        sdkVersion: $e
                                                    },
                                                    s = {
                                                        method: "POST",
                                                        headers: i,
                                                        body: JSON.stringify(a)
                                                    },
                                                    c = await Xe(() => fetch(r, s));
                                                if (c.ok) {
                                                    const e = await c.json();
                                                    return {
                                                        fid: e.fid || n,
                                                        registrationStatus: 2,
                                                        refreshToken: e.refreshToken,
                                                        authToken: qe(e.authToken)
                                                    }
                                                }
                                                throw await Ge("Create Installation", c)
                                            }(e, t);
                                            return lt(e.appConfig, n)
                                        } catch (n) {
                                            throw ze(n) && 409 === n.customData.serverCode ? await ht(e.appConfig) : await lt(e.appConfig, {
                                                fid: t.fid,
                                                registrationStatus: 0
                                            }), n
                                        }
                                    }(e, n);
                                return {
                                    installationEntry: n,
                                    registrationPromise: r
                                }
                            }
                            return 1 === t.registrationStatus ? {
                                installationEntry: t,
                                registrationPromise: gt(e)
                            } : {
                                installationEntry: t
                            }
                        }(e, r);
                    return t = i.registrationPromise, i.installationEntry
                });
                return "" === n.fid ? {
                    installationEntry: await t
                } : {
                    installationEntry: n,
                    registrationPromise: t
                }
            }
            async function gt(e) {
                let t = await mt(e.appConfig);
                for (; 1 === t.registrationStatus;) await Qe(100), t = await mt(e.appConfig);
                if (0 === t.registrationStatus) {
                    const {
                        installationEntry: t,
                        registrationPromise: n
                    } = await dt(e);
                    return n || t
                }
                return t
            }

            function mt(e) {
                return ft(e, e => {
                    if (!e) throw Ve.create("installation-not-found");
                    return bt(e)
                })
            }

            function bt(e) {
                return 1 === (t = e).registrationStatus && t.registrationTime + xe < Date.now() ? {
                    fid: e.fid,
                    registrationStatus: 0
                } : e;
                var t
            }
            async function yt({
                appConfig: e,
                heartbeatServiceProvider: t
            }, n) {
                const r = function(e, {
                        fid: t
                    }) {
                        return `${Ue(e)}/${t}/authTokens:generate`
                    }(e, n),
                    i = Ye(e, n),
                    o = t.getImmediate({
                        optional: !0
                    });
                if (o) {
                    const e = await o.getHeartbeatsHeader();
                    e && i.append("x-firebase-client", e)
                }
                const a = {
                        installation: {
                            sdkVersion: $e,
                            appId: e.appId
                        }
                    },
                    s = {
                        method: "POST",
                        headers: i,
                        body: JSON.stringify(a)
                    },
                    c = await Xe(() => fetch(r, s));
                if (c.ok) {
                    return qe(await c.json())
                }
                throw await Ge("Generate Auth Token", c)
            }
            async function wt(e, t = !1) {
                let n;
                const r = await ft(e.appConfig, r => {
                    if (!St(r)) throw Ve.create("not-registered");
                    const i = r.authToken;
                    if (!t && function(e) {
                            return 2 === e.requestStatus && ! function(e) {
                                const t = Date.now();
                                return t < e.creationTime || e.creationTime + e.expiresIn < t + Ke
                            }(e)
                        }(i)) return r;
                    if (1 === i.requestStatus) return n = async function(e, t) {
                        let n = await vt(e.appConfig);
                        for (; 1 === n.authToken.requestStatus;) await Qe(100), n = await vt(e.appConfig);
                        const r = n.authToken;
                        return 0 === r.requestStatus ? wt(e, t) : r
                    }(e, t), r; {
                        if (!navigator.onLine) throw Ve.create("app-offline");
                        const t = function(e) {
                            const t = {
                                requestStatus: 1,
                                requestTime: Date.now()
                            };
                            return { ...e,
                                authToken: t
                            }
                        }(r);
                        return n = async function(e, t) {
                            try {
                                const n = await yt(e, t),
                                    r = { ...t,
                                        authToken: n
                                    };
                                return await lt(e.appConfig, r), n
                            } catch (n) {
                                if (!ze(n) || 401 !== n.customData.serverCode && 404 !== n.customData.serverCode) {
                                    const n = { ...t,
                                        authToken: {
                                            requestStatus: 0
                                        }
                                    };
                                    await lt(e.appConfig, n)
                                } else await ht(e.appConfig);
                                throw n
                            }
                        }(e, t), t
                    }
                });
                return n ? await n : r.authToken
            }

            function vt(e) {
                return ft(e, e => {
                    if (!St(e)) throw Ve.create("not-registered");
                    const t = e.authToken;
                    return 1 === (n = t).requestStatus && n.requestTime + xe < Date.now() ? { ...e,
                        authToken: {
                            requestStatus: 0
                        }
                    } : e;
                    var n
                })
            }

            function St(e) {
                return void 0 !== e && 2 === e.registrationStatus
            }
            async function It(e, t = !1) {
                const n = e;
                await async function(e) {
                    const {
                        registrationPromise: t
                    } = await dt(e);
                    t && await t
                }(n);
                return (await wt(n, t)).token
            }

            function kt(e) {
                return Ve.create("missing-app-config-values", {
                    valueName: e
                })
            }
            const Et = "installations",
                Ct = e => {
                    const t = _e(e.getProvider("app").getImmediate(), Et).getImmediate();
                    return {
                        getId: () => async function(e) {
                            const t = e,
                                {
                                    installationEntry: n,
                                    registrationPromise: r
                                } = await dt(t);
                            return r ? r.catch(console.error) : wt(t).catch(console.error), n.fid
                        }(t),
                        getToken: e => It(t, e)
                    }
                };
            Ce(new Component(Et, e => {
                const t = e.getProvider("app").getImmediate(),
                    n = function(e) {
                        if (!e || !e.options) throw kt("App Configuration");
                        if (!e.name) throw kt("App Name");
                        const t = ["projectId", "apiKey", "appId"];
                        for (const n of t)
                            if (!e.options[n]) throw kt(n);
                        return {
                            appName: e.name,
                            projectId: e.options.projectId,
                            apiKey: e.options.apiKey,
                            appId: e.options.appId
                        }
                    }(t);
                return {
                    app: t,
                    appConfig: n,
                    heartbeatServiceProvider: _e(t, "heartbeat"),
                    _delete: () => Promise.resolve()
                }
            }, "PUBLIC")), Ce(new Component("installations-internal", Ct, "PRIVATE")), Te(He, Fe), Te(He, Fe, "esm2020");
            const _t = "BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",
                Dt = "google.c.a.c_id",
                Pt = 1e4;
            var Tt, Ot;

            function At(e) {
                const t = new Uint8Array(e);
                return btoa(String.fromCharCode(...t)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
            }

            function Nt(e) {
                const t = (e + "=".repeat((4 - e.length % 4) % 4)).replace(/\-/g, "+").replace(/_/g, "/"),
                    n = atob(t),
                    r = new Uint8Array(n.length);
                for (let i = 0; i < n.length; ++i) r[i] = n.charCodeAt(i);
                return r
            }! function(e) {
                e[e.DATA_MESSAGE = 1] = "DATA_MESSAGE", e[e.DISPLAY_NOTIFICATION = 3] = "DISPLAY_NOTIFICATION"
            }(Tt || (Tt = {})),
            function(e) {
                e.PUSH_RECEIVED = "push-received", e.NOTIFICATION_CLICKED = "notification-clicked"
            }(Ot || (Ot = {}));
            const jt = "fcm_token_details_db",
                Rt = "fcm_token_object_Store";
            const Mt = "firebase-messaging-store";
            let Bt = null;

            function Lt() {
                return Bt || (Bt = H("firebase-messaging-database", 1, {
                    upgrade: (e, t) => {
                        if (0 === t) e.createObjectStore(Mt)
                    }
                })), Bt
            }
            async function Ht(e) {
                const t = xt(e),
                    n = await Lt(),
                    r = await n.transaction(Mt).objectStore(Mt).get(t);
                if (r) return r; {
                    const t = await async function(e) {
                        if ("databases" in indexedDB) {
                            const e = (await indexedDB.databases()).map(e => e.name);
                            if (!e.includes(jt)) return null
                        }
                        let t = null;
                        return (await H(jt, 5, {
                                upgrade: async (n, r, i, o) => {
                                    if (r < 2) return;
                                    if (!n.objectStoreNames.contains(Rt)) return;
                                    const a = o.objectStore(Rt),
                                        s = await a.index("fcmSenderId").get(e);
                                    if (await a.clear(), s)
                                        if (2 === r) {
                                            const e = s;
                                            if (!e.auth || !e.p256dh || !e.endpoint) return;
                                            t = {
                                                token: e.fcmToken,
                                                createTime: e.createTime ? ? Date.now(),
                                                subscriptionOptions: {
                                                    auth: e.auth,
                                                    p256dh: e.p256dh,
                                                    endpoint: e.endpoint,
                                                    swScope: e.swScope,
                                                    vapidKey: "string" == typeof e.vapidKey ? e.vapidKey : At(e.vapidKey)
                                                }
                                            }
                                        } else if (3 === r) {
                                        const e = s;
                                        t = {
                                            token: e.fcmToken,
                                            createTime: e.createTime,
                                            subscriptionOptions: {
                                                auth: At(e.auth),
                                                p256dh: At(e.p256dh),
                                                endpoint: e.endpoint,
                                                swScope: e.swScope,
                                                vapidKey: At(e.vapidKey)
                                            }
                                        }
                                    } else if (4 === r) {
                                        const e = s;
                                        t = {
                                            token: e.fcmToken,
                                            createTime: e.createTime,
                                            subscriptionOptions: {
                                                auth: At(e.auth),
                                                p256dh: At(e.p256dh),
                                                endpoint: e.endpoint,
                                                swScope: e.swScope,
                                                vapidKey: At(e.vapidKey)
                                            }
                                        }
                                    }
                                }
                            })).close(), await F(jt), await F("fcm_vapid_details_db"), await F("undefined"),
                            function(e) {
                                if (!e || !e.subscriptionOptions) return !1;
                                const {
                                    subscriptionOptions: t
                                } = e;
                                return "number" == typeof e.createTime && e.createTime > 0 && "string" == typeof e.token && e.token.length > 0 && "string" == typeof t.auth && t.auth.length > 0 && "string" == typeof t.p256dh && t.p256dh.length > 0 && "string" == typeof t.endpoint && t.endpoint.length > 0 && "string" == typeof t.swScope && t.swScope.length > 0 && "string" == typeof t.vapidKey && t.vapidKey.length > 0
                            }(t) ? t : null
                    }(e.appConfig.senderId);
                    if (t) return await Ft(e, t), t
                }
            }
            async function Ft(e, t) {
                const n = xt(e),
                    r = (await Lt()).transaction(Mt, "readwrite");
                return await r.objectStore(Mt).put(t, n), await r.done, t
            }

            function xt({
                appConfig: e
            }) {
                return e.appId
            }
            const $t = new ErrorFactory("messaging", "Messaging", {
                "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
                "only-available-in-window": "This method is available in a Window context.",
                "only-available-in-sw": "This method is available in a service worker context.",
                "permission-default": "The notification permission was not granted and dismissed instead.",
                "permission-blocked": "The notification permission was not granted and blocked instead.",
                "unsupported-browser": "This browser doesn't support the API's required to use the Firebase SDK.",
                "indexed-db-unsupported": "This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)",
                "failed-service-worker-registration": "We are unable to register the default service worker. {$browserErrorMessage}",
                "token-subscribe-failed": "A problem occurred while subscribing the user to FCM: {$errorInfo}",
                "token-subscribe-no-token": "FCM returned no token when subscribing the user to push.",
                "token-unsubscribe-failed": "A problem occurred while unsubscribing the user from FCM: {$errorInfo}",
                "token-update-failed": "A problem occurred while updating the user from FCM: {$errorInfo}",
                "token-update-no-token": "FCM returned no token when updating the user to push.",
                "use-sw-after-get-token": "The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.",
                "invalid-sw-registration": "The input to useServiceWorker() must be a ServiceWorkerRegistration.",
                "invalid-bg-handler": "The input to setBackgroundMessageHandler() must be a function.",
                "invalid-vapid-key": "The public VAPID key must be a string.",
                "use-vapid-key-after-get-token": "The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used."
            });
            async function Wt(e, t) {
                const n = {
                    method: "DELETE",
                    headers: await Vt(e)
                };
                try {
                    const r = await fetch(`${Kt(e.appConfig)}/${t}`, n),
                        i = await r.json();
                    if (i.error) {
                        const e = i.error.message;
                        throw $t.create("token-unsubscribe-failed", {
                            errorInfo: e
                        })
                    }
                } catch (r) {
                    throw $t.create("token-unsubscribe-failed", {
                        errorInfo: r ? .toString()
                    })
                }
            }

            function Kt({
                projectId: e
            }) {
                return `https://fcmregistrations.googleapis.com/v1/projects/${e}/registrations`
            }
            async function Vt({
                appConfig: e,
                installations: t
            }) {
                const n = await t.getToken();
                return new Headers({
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    "x-goog-api-key": e.apiKey,
                    "x-goog-firebase-installations-auth": `FIS ${n}`
                })
            }

            function zt({
                p256dh: e,
                auth: t,
                endpoint: n,
                vapidKey: r
            }) {
                const i = {
                    web: {
                        endpoint: n,
                        auth: t,
                        p256dh: e
                    }
                };
                return r !== _t && (i.web.applicationPubKey = r), i
            }
            async function Ut(e) {
                const t = await async function(e, t) {
                        const n = await e.pushManager.getSubscription();
                        if (n) return n;
                        return e.pushManager.subscribe({
                            userVisibleOnly: !0,
                            applicationServerKey: Nt(t)
                        })
                    }(e.swRegistration, e.vapidKey),
                    n = {
                        vapidKey: e.vapidKey,
                        swScope: e.swRegistration.scope,
                        endpoint: t.endpoint,
                        auth: At(t.getKey("auth")),
                        p256dh: At(t.getKey("p256dh"))
                    },
                    r = await Ht(e.firebaseDependencies);
                if (r) {
                    if (function(e, t) {
                            const n = t.vapidKey === e.vapidKey,
                                r = t.endpoint === e.endpoint,
                                i = t.auth === e.auth,
                                o = t.p256dh === e.p256dh;
                            return n && r && i && o
                        }(r.subscriptionOptions, n)) return Date.now() >= r.createTime + 6048e5 ? async function(e, t) {
                        try {
                            const n = await async function(e, t) {
                                    const n = await Vt(e),
                                        r = zt(t.subscriptionOptions),
                                        i = {
                                            method: "PATCH",
                                            headers: n,
                                            body: JSON.stringify(r)
                                        };
                                    let o;
                                    try {
                                        const n = await fetch(`${Kt(e.appConfig)}/${t.token}`, i);
                                        o = await n.json()
                                    } catch (a) {
                                        throw $t.create("token-update-failed", {
                                            errorInfo: a ? .toString()
                                        })
                                    }
                                    if (o.error) {
                                        const e = o.error.message;
                                        throw $t.create("token-update-failed", {
                                            errorInfo: e
                                        })
                                    }
                                    if (!o.token) throw $t.create("token-update-no-token");
                                    return o.token
                                }(e.firebaseDependencies, t),
                                r = { ...t,
                                    token: n,
                                    createTime: Date.now()
                                };
                            return await Ft(e.firebaseDependencies, r), n
                        } catch (n) {
                            throw n
                        }
                    }(e, {
                        token: r.token,
                        createTime: Date.now(),
                        subscriptionOptions: n
                    }) : r.token;
                    try {
                        await Wt(e.firebaseDependencies, r.token)
                    } catch (i) {
                        console.warn(i)
                    }
                    return qt(e.firebaseDependencies, n)
                }
                return qt(e.firebaseDependencies, n)
            }
            async function qt(e, t) {
                const n = await async function(e, t) {
                        const n = await Vt(e),
                            r = zt(t),
                            i = {
                                method: "POST",
                                headers: n,
                                body: JSON.stringify(r)
                            };
                        let o;
                        try {
                            const t = await fetch(Kt(e.appConfig), i);
                            o = await t.json()
                        } catch (a) {
                            throw $t.create("token-subscribe-failed", {
                                errorInfo: a ? .toString()
                            })
                        }
                        if (o.error) {
                            const e = o.error.message;
                            throw $t.create("token-subscribe-failed", {
                                errorInfo: e
                            })
                        }
                        if (!o.token) throw $t.create("token-subscribe-no-token");
                        return o.token
                    }(e, t),
                    r = {
                        token: n,
                        createTime: Date.now(),
                        subscriptionOptions: t
                    };
                return await Ft(e, r), r.token
            }

            function Gt(e) {
                const t = {
                    from: e.from,
                    collapseKey: e.collapse_key,
                    messageId: e.fcmMessageId
                };
                return function(e, t) {
                        if (!t.notification) return;
                        e.notification = {};
                        const n = t.notification.title;
                        n && (e.notification.title = n);
                        const r = t.notification.body;
                        r && (e.notification.body = r);
                        const i = t.notification.image;
                        i && (e.notification.image = i);
                        const o = t.notification.icon;
                        o && (e.notification.icon = o)
                    }(t, e),
                    function(e, t) {
                        if (!t.data) return;
                        e.data = t.data
                    }(t, e),
                    function(e, t) {
                        if (!t.fcmOptions && !t.notification ? .click_action) return;
                        e.fcmOptions = {};
                        const n = t.fcmOptions ? .link ? ? t.notification ? .click_action;
                        n && (e.fcmOptions.link = n);
                        const r = t.fcmOptions ? .analytics_label;
                        r && (e.fcmOptions.analyticsLabel = r)
                    }(t, e), t
            }

            function Jt(e) {
                return $t.create("missing-app-config-values", {
                    valueName: e
                })
            }! function(e, t) {
                const n = [];
                for (let r = 0; r < e.length; r++) n.push(e.charAt(r)), r < t.length && n.push(t.charAt(r));
                n.join("")
            }("AzSCbw63g1R0nCw85jG8", "Iaya3yLKwmgvh7cF0q4");
            class MessagingService {
                constructor(e, t, n) {
                    this.deliveryMetricsExportedToBigQueryEnabled = !1, this.onBackgroundMessageHandler = null, this.onMessageHandler = null, this.logEvents = [], this.isLogServiceStarted = !1;
                    const r = function(e) {
                        if (!e || !e.options) throw Jt("App Configuration Object");
                        if (!e.name) throw Jt("App Name");
                        const t = ["projectId", "apiKey", "appId", "messagingSenderId"],
                            {
                                options: n
                            } = e;
                        for (const r of t)
                            if (!n[r]) throw Jt(r);
                        return {
                            appName: e.name,
                            projectId: n.projectId,
                            apiKey: n.apiKey,
                            appId: n.appId,
                            senderId: n.messagingSenderId
                        }
                    }(e);
                    this.firebaseDependencies = {
                        app: e,
                        appConfig: r,
                        installations: t,
                        analyticsProvider: n
                    }
                }
                _delete() {
                    return Promise.resolve()
                }
            }
            async function Yt(e) {
                try {
                    e.swRegistration = await navigator.serviceWorker.register("/firebase-messaging-sw.js", {
                        scope: "/firebase-cloud-messaging-push-scope"
                    }), e.swRegistration.update().catch(() => {}), await async function(e) {
                        return new Promise((t, n) => {
                            const r = setTimeout(() => n(new Error("Service worker not registered after 10000 ms")), Pt),
                                i = e.installing || e.waiting;
                            e.active ? (clearTimeout(r), t()) : i ? i.onstatechange = e => {
                                "activated" === e.target ? .state && (i.onstatechange = null, clearTimeout(r), t())
                            } : (clearTimeout(r), n(new Error("No incoming service worker found.")))
                        })
                    }(e.swRegistration)
                } catch (t) {
                    throw $t.create("failed-service-worker-registration", {
                        browserErrorMessage: t ? .message
                    })
                }
            }
            async function Xt(e, t) {
                if (!navigator) throw $t.create("only-available-in-window");
                if ("default" === Notification.permission && await Notification.requestPermission(), "granted" !== Notification.permission) throw $t.create("permission-blocked");
                return await async function(e, t) {
                    t ? e.vapidKey = t : e.vapidKey || (e.vapidKey = _t)
                }(e, t ? .vapidKey), await async function(e, t) {
                    if (t || e.swRegistration || await Yt(e), t || !e.swRegistration) {
                        if (!(t instanceof ServiceWorkerRegistration)) throw $t.create("invalid-sw-registration");
                        e.swRegistration = t
                    }
                }(e, t ? .serviceWorkerRegistration), Ut(e)
            }
            async function Qt(e, t, n) {
                const r = function(e) {
                    switch (e) {
                        case Ot.NOTIFICATION_CLICKED:
                            return "notification_open";
                        case Ot.PUSH_RECEIVED:
                            return "notification_foreground";
                        default:
                            throw new Error
                    }
                }(t);
                (await e.firebaseDependencies.analyticsProvider.get()).logEvent(r, {
                    message_id: n[Dt],
                    message_name: n["google.c.a.c_l"],
                    message_time: n["google.c.a.ts"],
                    message_device_time: Math.floor(Date.now() / 1e3)
                })
            }
            async function Zt(e, t) {
                const n = t.data;
                if (!n.isFirebaseMessaging) return;
                e.onMessageHandler && n.messageType === Ot.PUSH_RECEIVED && ("function" == typeof e.onMessageHandler ? e.onMessageHandler(Gt(n)) : e.onMessageHandler.next(Gt(n)));
                const r = n.data;
                var i;
                "object" == typeof(i = r) && i && Dt in i && "1" === r["google.c.a.e"] && await Qt(e, n.messageType, r)
            }
            const en = "@firebase/messaging",
                tn = "0.12.23",
                nn = e => {
                    const t = e.getProvider("messaging").getImmediate();
                    return {
                        getToken: e => Xt(t, e)
                    }
                };
            async function rn() {
                try {
                    await d()
                } catch (e) {
                    return !1
                }
                return "undefined" != typeof window && f() && !("undefined" == typeof navigator || !navigator.cookieEnabled) && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && "fetch" in window && ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification") && PushSubscription.prototype.hasOwnProperty("getKey")
            }

            function on(e = function(e = we) {
                const t = Se.get(e);
                if (!t && e === we && h()) return Pe();
                if (!t) throw De.create("no-app", {
                    appName: e
                });
                return t
            }()) {
                return rn().then(e => {
                    if (!e) throw $t.create("unsupported-browser")
                }, e => {
                    throw $t.create("indexed-db-unsupported")
                }), _e(y(e), "messaging").getImmediate()
            }
            Ce(new Component("messaging", e => {
                const t = new MessagingService(e.getProvider("app").getImmediate(), e.getProvider("installations-internal").getImmediate(), e.getProvider("analytics-internal"));
                return navigator.serviceWorker.addEventListener("message", e => Zt(t, e)), t
            }, "PUBLIC")), Ce(new Component("messaging-internal", nn, "PRIVATE")), Te(en, tn), Te(en, tn, "esm2020");
            var an = n(89168),
                sn = n(94204),
                cn = n(96099),
                un = n(90550);

            function pn(e) {
                return String(Number(e))
            }
            var ln = n(83633);

            function hn(e) {
                return hn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, hn(e)
            }

            function fn(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function dn(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? fn(Object(n), !0).forEach(function(t) {
                        In(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : fn(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function gn() {
                var e, t, n = "function" == typeof Symbol ? Symbol : {},
                    r = n.iterator || "@@iterator",
                    i = n.toStringTag || "@@toStringTag";

                function o(n, r, i, o) {
                    var c = r && r.prototype instanceof s ? r : s,
                        u = Object.create(c.prototype);
                    return mn(u, "_invoke", function(n, r, i) {
                        var o, s, c, u = 0,
                            p = i || [],
                            l = !1,
                            h = {
                                p: 0,
                                n: 0,
                                v: e,
                                a: f,
                                f: f.bind(e, 4),
                                d: function(t, n) {
                                    return o = t, s = 0, c = e, h.n = n, a
                                }
                            };

                        function f(n, r) {
                            for (s = n, c = r, t = 0; !l && u && !i && t < p.length; t++) {
                                var i, o = p[t],
                                    f = h.p,
                                    d = o[2];
                                n > 3 ? (i = d === r) && (c = o[(s = o[4]) ? 5 : (s = 3, 3)], o[4] = o[5] = e) : o[0] <= f && ((i = n < 2 && f < o[1]) ? (s = 0, h.v = r, h.n = o[1]) : f < d && (i = n < 3 || o[0] > r || r > d) && (o[4] = n, o[5] = r, h.n = d, s = 0))
                            }
                            if (i || n > 1) return a;
                            throw l = !0, r
                        }
                        return function(i, p, d) {
                            if (u > 1) throw TypeError("Generator is already running");
                            for (l && 1 === p && f(p, d), s = p, c = d;
                                (t = s < 2 ? e : c) || !l;) {
                                o || (s ? s < 3 ? (s > 1 && (h.n = -1), f(s, c)) : h.n = c : h.v = c);
                                try {
                                    if (u = 2, o) {
                                        if (s || (i = "next"), t = o[i]) {
                                            if (!(t = t.call(o, c))) throw TypeError("iterator result is not an object");
                                            if (!t.done) return t;
                                            c = t.value, s < 2 && (s = 0)
                                        } else 1 === s && (t = o.return) && t.call(o), s < 2 && (c = TypeError("The iterator does not provide a '" + i + "' method"), s = 1);
                                        o = e
                                    } else if ((t = (l = h.n < 0) ? c : n.call(r, h)) !== a) break
                                } catch (t) {
                                    o = e, s = 1, c = t
                                } finally {
                                    u = 1
                                }
                            }
                            return {
                                value: t,
                                done: l
                            }
                        }
                    }(n, i, o), !0), u
                }
                var a = {};

                function s() {}

                function c() {}

                function u() {}
                t = Object.getPrototypeOf;
                var p = [][r] ? t(t([][r]())) : (mn(t = {}, r, function() {
                        return this
                    }), t),
                    l = u.prototype = s.prototype = Object.create(p);

                function h(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, u) : (e.__proto__ = u, mn(e, i, "GeneratorFunction")), e.prototype = Object.create(l), e
                }
                return c.prototype = u, mn(l, "constructor", u), mn(u, "constructor", c), c.displayName = "GeneratorFunction", mn(u, i, "GeneratorFunction"), mn(l), mn(l, i, "Generator"), mn(l, r, function() {
                    return this
                }), mn(l, "toString", function() {
                    return "[object Generator]"
                }), (gn = function() {
                    return {
                        w: o,
                        m: h
                    }
                })()
            }

            function mn(e, t, n, r) {
                var i = Object.defineProperty;
                try {
                    i({}, "", {})
                } catch (e) {
                    i = 0
                }
                mn = function(e, t, n, r) {
                    if (t) i ? i(e, t, {
                        value: n,
                        enumerable: !r,
                        configurable: !r,
                        writable: !r
                    }) : e[t] = n;
                    else {
                        var o = function(t, n) {
                            mn(e, t, function(e) {
                                return this._invoke(t, n, e)
                            })
                        };
                        o("next", 0), o("throw", 1), o("return", 2)
                    }
                }, mn(e, t, n, r)
            }

            function bn(e, t, n, r, i, o, a) {
                try {
                    var s = e[o](a),
                        c = s.value
                } catch (e) {
                    return void n(e)
                }
                s.done ? t(c) : Promise.resolve(c).then(r, i)
            }

            function yn(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise(function(r, i) {
                        var o = e.apply(t, n);

                        function a(e) {
                            bn(o, r, i, a, s, "next", e)
                        }

                        function s(e) {
                            bn(o, r, i, a, s, "throw", e)
                        }
                        a(void 0)
                    })
                }
            }

            function wn(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, kn(r.key), r)
                }
            }

            function vn(e, t, n) {
                Sn(e, t), t.set(e, n)
            }

            function Sn(e, t) {
                if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
            }

            function In(e, t, n) {
                return (t = kn(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function kn(e) {
                var t = function(e, t) {
                    if ("object" != hn(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != hn(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == hn(t) ? t : t + ""
            }

            function En(e, t, n) {
                return e.set(_n(e, t), n), n
            }

            function Cn(e, t) {
                return e.get(_n(e, t))
            }

            function _n(e, t, n) {
                if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
                throw new TypeError("Private element is not present on this object")
            }
            var Dn = {
                    provider: "firebase"
                },
                Pn = new WeakMap,
                Tn = new WeakMap,
                On = new WeakMap,
                An = new WeakMap,
                Nn = new WeakMap,
                jn = new WeakMap,
                Rn = new WeakMap,
                Mn = new WeakMap,
                Bn = new WeakMap,
                Ln = new WeakMap,
                Hn = new WeakMap,
                Fn = new WeakSet;

            function xn() {
                this.isLoading = !0, Cn(jn, this).stop(), Cn(jn, this).fetch(dn({}, Dn))
            }

            function $n(e) {
                Cn(Nn, this)[e] = !Cn(Nn, this)[e], ln.Bt.emit("onPushNotificationChange", {
                    type: e,
                    value: Cn(Nn, this)[e]
                })
            }
            var Wn = new(function() {
                return e = function e() {
                    var t, n, r = this;
                    ! function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, e), Sn(t = this, n = Fn), n.add(t), In(this, "isLoading", !1), vn(this, Pn, null), vn(this, Tn, ""), vn(this, On, ""), vn(this, An, !1), vn(this, Nn, (0, cn.g)((0, an.BX)({
                        enabled: !1,
                        betResult: !1,
                        promoCampaign: !1
                    }), {
                        name: "push_notifications"
                    })), vn(this, jn, new i.hd({
                        path: function() {
                            return "".concat((0, o.GN)().push, "web/config")
                        },
                        onResponse: function(e) {
                            var t = e.data;
                            try {
                                if (Cn(On, r)) return;
                                En(Pn, r, JSON.parse(t.webIntegration)), En(Tn, r, t.vapidPublicKey), r.initMessaging()
                            } catch (n) {
                                console.error(n), r.clear()
                            }
                        }
                    })), vn(this, Rn, new i.hd({
                        path: function() {
                            return "".concat((0, o.GN)().push, "device")
                        },
                        method: "PUT",
                        onResponse: function() {
                            r.isLoading = !1, r.link()
                        },
                        onError: function() {
                            Cn(Rn, r).stop(), r.stop({
                                clear: !0
                            })
                        }
                    })), vn(this, Mn, new i.hd({
                        path: function() {
                            return "".concat((0, o.GN)().push, "device/user/link")
                        },
                        method: "PATCH",
                        useAccessTokenHeader: !0,
                        onResponse: function() {
                            En(An, r, !0)
                        },
                        onError: function() {
                            Cn(Mn, r).stop()
                        }
                    })), vn(this, Bn, new i.hd({
                        path: function() {
                            return "".concat((0, o.GN)().push, "device/user/unlink")
                        },
                        method: "PATCH",
                        useAuthorizationHeader: !0,
                        onResponse: function() {
                            En(An, r, !1)
                        },
                        onError: function() {
                            Cn(Bn, r).stop()
                        }
                    })), vn(this, Ln, new i.hd({
                        path: function() {
                            return "".concat((0, o.GN)().push, "device")
                        },
                        method: "PATCH",
                        onResponse: function() {},
                        onError: function() {
                            Cn(Ln, r).stop()
                        }
                    })), vn(this, Hn, new i.hd({
                        path: function() {
                            return "".concat((0, o.GN)().push, "device/tags")
                        },
                        method: "PATCH",
                        onResponse: function() {},
                        onError: function() {
                            Cn(Hn, r).stop()
                        }
                    })), In(this, "registerWorker", function() {
                        if ("serviceWorker" in navigator) try {
                            navigator.serviceWorker.register("/firebase-messaging-sw.js").then(function() {
                                navigator.serviceWorker.ready.then(function(e) {
                                    e.active && e.active.postMessage({
                                        type: "init",
                                        payload: {
                                            config: Cn(Pn, r)
                                        }
                                    })
                                })
                            }).catch(function(e) {
                                throw e
                            })
                        } catch (e) {
                            console.error("\u26a0\ufe0fService Worker registration error:", e)
                        } else console.warn("\u26a0\ufe0fService Worker is not supported by the browser")
                    }), window && "Notification" in window && Cn(Nn, this).enabled && this.checkPermission().then(function(e) {
                        e && _n(Fn, r, xn).call(r)
                    })
                }, t = [{
                    key: "initMessaging",
                    value: function() {
                        var e = this;
                        Cn(Pn, this) && async function(e, t) {
                            return Xt(e = y(e), t)
                        }(on(Pe(Cn(Pn, this))), {
                            vapidKey: Cn(Tn, this)
                        }).then(function(t) {
                            En(On, e, t), t ? (e.registerPushSettings(), e.registerWorker()) : console.warn("\ud83d\udea9SW: no token")
                        })
                    }
                }, {
                    key: "checkPermission",
                    value: (s = yn(gn().m(function e() {
                        return gn().w(function(e) {
                            for (;;) switch (e.n) {
                                case 0:
                                    if ("denied" !== Notification.permission) {
                                        e.n = 1;
                                        break
                                    }
                                    return e.a(2, !1);
                                case 1:
                                    if ("granted" !== Notification.permission) {
                                        e.n = 2;
                                        break
                                    }
                                    return e.a(2, !0);
                                case 2:
                                    return e.n = 3, Notification.requestPermission().then(function(e) {
                                        return "granted" === e
                                    });
                                case 3:
                                    return e.a(2, e.v)
                            }
                        }, e)
                    })), function() {
                        return s.apply(this, arguments)
                    })
                }, {
                    key: "updateDeviceSettings",
                    value: function(e) {
                        Cn(Ln, this).fetch(dn(dn({}, Dn), {}, {
                            token: Cn(On, this),
                            language: un.i.culture.split("-")[0],
                            notificationsDisabled: !Cn(Nn, this).enabled
                        }, e))
                    }
                }, {
                    key: "toggleSubscription",
                    value: (a = yn(gn().m(function e(t) {
                        return gn().w(function(e) {
                            for (;;) switch (e.n) {
                                case 0:
                                    if (window && "Notification" in window) {
                                        e.n = 1;
                                        break
                                    }
                                    return _n(Fn, this, $n).call(this, t), e.a(2);
                                case 1:
                                    return e.n = 2, this.checkPermission();
                                case 2:
                                    if (e.v) {
                                        e.n = 3;
                                        break
                                    }
                                    return e.a(2);
                                case 3:
                                    if (_n(Fn, this, $n).call(this, t), !this.isLoading) {
                                        e.n = 4;
                                        break
                                    }
                                    return e.a(2);
                                case 4:
                                    if (Cn(On, this)) {
                                        e.n = 5;
                                        break
                                    }
                                    return this.togglePushSettings(), e.a(2);
                                case 5:
                                    Cn(Hn, this).fetch(dn(dn({}, Dn), {}, {
                                        token: Cn(On, this),
                                        tags: In({}, t, pn(Cn(Nn, this)[t]))
                                    }));
                                case 6:
                                    return e.a(2)
                            }
                        }, e, this)
                    })), function(e) {
                        return a.apply(this, arguments)
                    })
                }, {
                    key: "registerPushSettings",
                    value: function() {
                        Cn(On, this) && (Cn(Rn, this).stop(), Cn(Rn, this).fetch(dn(dn({}, Dn), {}, {
                            token: Cn(On, this),
                            language: un.i.culture.split("-")[0],
                            notificationsDisabled: !Cn(Nn, this).enabled,
                            tags: {
                                os: "web",
                                betResult: pn(Cn(Nn, this).betResult),
                                promoCampaign: pn(Cn(Nn, this).promoCampaign),
                                version: "123"
                            }
                        })))
                    }
                }, {
                    key: "togglePushSettings",
                    value: (r = yn(gn().m(function e() {
                        return gn().w(function(e) {
                            for (;;) switch (e.n) {
                                case 0:
                                    return e.n = 1, this.checkPermission();
                                case 1:
                                    if (e.v) {
                                        e.n = 2;
                                        break
                                    }
                                    return e.a(2);
                                case 2:
                                    if (Cn(Nn, this).enabled = !Cn(Nn, this).enabled, Cn(On, this)) {
                                        e.n = 3;
                                        break
                                    }
                                    return _n(Fn, this, xn).call(this), e.a(2);
                                case 3:
                                    this.updateDeviceSettings({
                                        notificationsDisabled: !Cn(Nn, this).enabled
                                    }), Cn(Nn, this).enabled || (this.clear(), Cn(Hn, this).fetch(dn(dn({}, Dn), {}, {
                                        token: Cn(On, this),
                                        tags: {
                                            betResult: pn(!1),
                                            promoCampaign: pn(!1)
                                        }
                                    })));
                                case 4:
                                    return e.a(2)
                            }
                        }, e, this)
                    })), function() {
                        return r.apply(this, arguments)
                    })
                }, {
                    key: "clear",
                    value: function() {
                        Cn(Nn, this).betResult = !1, Cn(Nn, this).promoCampaign = !1
                    }
                }, {
                    key: "link",
                    value: function() {
                        Cn(On, this) && !Cn(An, this) && (Cn(Mn, this).stop(), Cn(Mn, this).fetch(dn(dn({}, Dn), {}, {
                            token: Cn(On, this)
                        })))
                    }
                }, {
                    key: "unlink",
                    value: function() {
                        Cn(On, this) && Cn(Bn, this).fetch(dn(dn({}, Dn), {}, {
                            token: Cn(On, this)
                        }))
                    }
                }, {
                    key: "stop",
                    value: function(e) {
                        Cn(jn, this).stop(), Cn(Rn, this).stop(), null != e && e.clear && (this.clear(), En(On, this, ""), this.isLoading = !1)
                    }
                }, {
                    key: "useSnap",
                    value: function() {
                        return (0, sn.s)(Cn(Nn, this))
                    }
                }], t && wn(e.prototype, t), n && wn(e, n), Object.defineProperty(e, "prototype", {
                    writable: !1
                }), e;
                var e, t, n, r, a, s
            }());
            ln.Bt.sub("onUserSignOut", function() {
                Wn.unlink()
            }), ln.Bt.sub("onUserSignIn", function() {
                Wn.link()
            });
            var Kn = n(131),
                Vn = n(24662),
                zn = n(59349),
                Un = n(52554),
                qn = (0, Vn.Ay)(Kn.dO).withConfig({
                    displayName: "ReceiptPushSettingsstyled__ReceiptPushSettingsSwitch",
                    componentId: "sc-1nrluwb-0"
                })([""]),
                Gn = Vn.Ay.div.withConfig({
                    displayName: "ReceiptPushSettingsstyled__ReceiptPushSettingsContainer",
                    componentId: "sc-1nrluwb-1"
                })(["display:grid;grid-template-columns:max-content auto max-content;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.ReceiptPushSettings;
                    return (0, Vn.AH)(["background:", ";gap:", ";box-shadow:", ";", " ", ""], null == t ? void 0 : t.background, (0, zn.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.boxShadow, zn.se.getPaddingStyles(t), zn.se.getBorderStyles(t))
                }),
                Jn = (0, Vn.Ay)(Un.Jg).attrs({
                    iconName: "BellPlaceholder"
                }).withConfig({
                    displayName: "ReceiptPushSettingsstyled__ReceiptPushSettingsIcon",
                    componentId: "sc-1nrluwb-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ReceiptPushSettingsIcon;
                    return (0, Vn.AH)(["", " color:", ";"], zn.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }), null == t ? void 0 : t.iconColor)
                }),
                Yn = Vn.Ay.div.withConfig({
                    displayName: "ReceiptPushSettingsstyled__ReceiptPushSettingsDescription",
                    componentId: "sc-1nrluwb-3"
                })(["display:grid;gap:2px;"]),
                Xn = Vn.Ay.div.withConfig({
                    displayName: "ReceiptPushSettingsstyled__ReceiptPushSettingsDescriptionTitle",
                    componentId: "sc-1nrluwb-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ReceiptPushSettingsTitle;
                    return (0, Vn.AH)(["", ""], zn.se.getTextStyles(t))
                }),
                Qn = Vn.Ay.div.withConfig({
                    displayName: "ReceiptPushSettingsstyled__ReceiptPushDescriptionText",
                    componentId: "sc-1nrluwb-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ReceiptPushSettingsDescription;
                    return (0, Vn.AH)(["", ""], zn.se.getTextStyles(t))
                }),
                Zn = n(31085),
                er = function() {
                    var e = Wn.useSnap().betResult;
                    return (0, Zn.jsxs)(Gn, {
                        children: [(0, Zn.jsx)(Jn, {}), (0, Zn.jsxs)(Yn, {
                            children: [(0, Zn.jsx)(Xn, {
                                children: (0, Zn.jsx)(r.K, {
                                    messageKey: "receiptPushTitle"
                                })
                            }), (0, Zn.jsx)(Qn, {
                                children: (0, Zn.jsx)(r.K, {
                                    messageKey: "receiptPushDescription"
                                })
                            })]
                        }), (0, Zn.jsx)(qn, {
                            checked: e,
                            onChange: function() {
                                return Wn.toggleSubscription("betResult")
                            }
                        })]
                    })
                };

            function tr(e) {
                return tr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, tr(e)
            }

            function nr(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function rr(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? nr(Object(n), !0).forEach(function(t) {
                        ir(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : nr(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ir(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != tr(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != tr(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == tr(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var or = function(e, t) {
                return {
                    ReceiptPushSettings: rr({
                        background: e.palette.common.white,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 0,
                        borderColor: "unset",
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(),
                        spacing: e.spacing()
                    }, t.ReceiptPushSettings),
                    ReceiptPushSettingsIcon: rr({
                        iconWidth: 32,
                        iconHeight: 32,
                        iconColor: "rgba(39, 68, 163, 1)"
                    }, t.ReceiptPushSettingsIcon),
                    ReceiptPushSettingsDescription: rr({
                        spacing: 4,
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontStyleNormal, "14px"]
                    }, t.ReceiptPushSettingsDescription),
                    ReceiptPushSettingsTitle: rr({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"]
                    }, t.ReceiptPushSettingsTitle)
                }
            }
        }
    }
]);