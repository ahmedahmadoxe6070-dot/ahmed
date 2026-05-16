"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [2072, 2714, 3366, 6099, 6361, 8480, 9303], {
        2171: (e, t, n) => {
            n.d(t, {
                o: () => u
            });
            var r = n(14041),
                o = n(58999),
                i = n(69046),
                a = n(29269),
                s = n(5240),
                l = n(8145),
                u = function(e) {
                    var t = e.socialShareComponent,
                        n = e.nativeShareComponent,
                        u = e.copyToClipboardComponent,
                        c = (0, r.useContext)(l.rq).onShareCode,
                        d = (0, i.JI)(),
                        p = (0, i.lX)().includes(o.I9.Native),
                        f = s.Yk || Boolean(c),
                        y = 0 !== d.length;
                    return (0, a.YW)({
                        isNativeShareEnabled: p,
                        isNativeShareAvailable: f,
                        hasSocialMediaButtons: y,
                        isMobile: s.Xb || s.os
                    }).with({
                        isMobile: !1,
                        isNativeShareEnabled: !0
                    }, function() {
                        return u
                    }).with({
                        isMobile: !0,
                        isNativeShareEnabled: !0,
                        isNativeShareAvailable: !0
                    }, function() {
                        return n
                    }).with({
                        hasSocialMediaButtons: !0
                    }, function() {
                        return t
                    }).otherwise(function() {
                        return null
                    })
                }
        },
        3395: (e, t, n) => {
            n.d(t, {
                X: () => f
            });
            var r = n(14041),
                o = n(5240),
                i = n(69046),
                a = n(58999);

            function s() {
                var e, t, n = "function" == typeof Symbol ? Symbol : {},
                    r = n.iterator || "@@iterator",
                    o = n.toStringTag || "@@toStringTag";

                function i(n, r, o, i) {
                    var s = r && r.prototype instanceof u ? r : u,
                        c = Object.create(s.prototype);
                    return l(c, "_invoke", function(n, r, o) {
                        var i, s, l, u = 0,
                            c = o || [],
                            d = !1,
                            p = {
                                p: 0,
                                n: 0,
                                v: e,
                                a: f,
                                f: f.bind(e, 4),
                                d: function(t, n) {
                                    return i = t, s = 0, l = e, p.n = n, a
                                }
                            };

                        function f(n, r) {
                            for (s = n, l = r, t = 0; !d && u && !o && t < c.length; t++) {
                                var o, i = c[t],
                                    f = p.p,
                                    y = i[2];
                                n > 3 ? (o = y === r) && (l = i[(s = i[4]) ? 5 : (s = 3, 3)], i[4] = i[5] = e) : i[0] <= f && ((o = n < 2 && f < i[1]) ? (s = 0, p.v = r, p.n = i[1]) : f < y && (o = n < 3 || i[0] > r || r > y) && (i[4] = n, i[5] = r, p.n = y, s = 0))
                            }
                            if (o || n > 1) return a;
                            throw d = !0, r
                        }
                        return function(o, c, y) {
                            if (u > 1) throw TypeError("Generator is already running");
                            for (d && 1 === c && f(c, y), s = c, l = y;
                                (t = s < 2 ? e : l) || !d;) {
                                i || (s ? s < 3 ? (s > 1 && (p.n = -1), f(s, l)) : p.n = l : p.v = l);
                                try {
                                    if (u = 2, i) {
                                        if (s || (o = "next"), t = i[o]) {
                                            if (!(t = t.call(i, l))) throw TypeError("iterator result is not an object");
                                            if (!t.done) return t;
                                            l = t.value, s < 2 && (s = 0)
                                        } else 1 === s && (t = i.return) && t.call(i), s < 2 && (l = TypeError("The iterator does not provide a '" + o + "' method"), s = 1);
                                        i = e
                                    } else if ((t = (d = p.n < 0) ? l : n.call(r, p)) !== a) break
                                } catch (t) {
                                    i = e, s = 1, l = t
                                } finally {
                                    u = 1
                                }
                            }
                            return {
                                value: t,
                                done: d
                            }
                        }
                    }(n, o, i), !0), c
                }
                var a = {};

                function u() {}

                function c() {}

                function d() {}
                t = Object.getPrototypeOf;
                var p = [][r] ? t(t([][r]())) : (l(t = {}, r, function() {
                        return this
                    }), t),
                    f = d.prototype = u.prototype = Object.create(p);

                function y(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, d) : (e.__proto__ = d, l(e, o, "GeneratorFunction")), e.prototype = Object.create(f), e
                }
                return c.prototype = d, l(f, "constructor", d), l(d, "constructor", c), c.displayName = "GeneratorFunction", l(d, o, "GeneratorFunction"), l(f), l(f, o, "Generator"), l(f, r, function() {
                    return this
                }), l(f, "toString", function() {
                    return "[object Generator]"
                }), (s = function() {
                    return {
                        w: i,
                        m: y
                    }
                })()
            }

            function l(e, t, n, r) {
                var o = Object.defineProperty;
                try {
                    o({}, "", {})
                } catch (e) {
                    o = 0
                }
                l = function(e, t, n, r) {
                    if (t) o ? o(e, t, {
                        value: n,
                        enumerable: !r,
                        configurable: !r,
                        writable: !r
                    }) : e[t] = n;
                    else {
                        var i = function(t, n) {
                            l(e, t, function(e) {
                                return this._invoke(t, n, e)
                            })
                        };
                        i("next", 0), i("throw", 1), i("return", 2)
                    }
                }, l(e, t, n, r)
            }

            function u(e, t, n, r, o, i, a) {
                try {
                    var s = e[i](a),
                        l = s.value
                } catch (e) {
                    return void n(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(r, o)
            }

            function c(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise(function(r, o) {
                        var i = e.apply(t, n);

                        function a(e) {
                            u(i, r, o, a, s, "next", e)
                        }

                        function s(e) {
                            u(i, r, o, a, s, "throw", e)
                        }
                        a(void 0)
                    })
                }
            }

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var f = function(e) {
                var t = (0, i.qA)().betShareURL,
                    n = d((0, r.useState)(!1), 2),
                    l = n[0],
                    u = n[1],
                    p = d((0, r.useState)(!1), 2),
                    f = p[0],
                    y = p[1],
                    h = (0, r.useRef)(null),
                    g = function() {
                        var n = c(s().m(function n() {
                            var r;
                            return s().w(function(n) {
                                for (;;) switch (n.n) {
                                    case 0:
                                        return n.n = 1, (0, o.nU)(c(s().m(function n() {
                                            var r, o, l, c, d, p, f;
                                            return s().w(function(n) {
                                                for (;;) switch (n.n) {
                                                    case 0:
                                                        return u(!0), n.n = 1, e();
                                                    case 1:
                                                        if (p = r = n.v, !(d = null !== p)) {
                                                            n.n = 2;
                                                            break
                                                        }
                                                        d = void 0 !== r;
                                                    case 2:
                                                        if (!d) {
                                                            n.n = 3;
                                                            break
                                                        }
                                                        f = r, n.n = 4;
                                                        break;
                                                    case 3:
                                                        f = "";
                                                    case 4:
                                                        return o = f, l = i.ND.getShareParameters({
                                                            param: a.Tv.shareCode,
                                                            code: o,
                                                            shareType: a.I9.Clipboard,
                                                            betShareURL: t
                                                        }), c = l.message, n.a(2, c)
                                                }
                                            }, n)
                                        })));
                                    case 1:
                                        if (r = n.v, u(!1), r) {
                                            n.n = 2;
                                            break
                                        }
                                        return n.a(2);
                                    case 2:
                                        y(!0);
                                    case 3:
                                        return n.a(2)
                                }
                            }, n)
                        }));
                        return function() {
                            return n.apply(this, arguments)
                        }
                    }();
                return (0, r.useEffect)(function() {
                    if (f) return h.current = window.setTimeout(function() {
                            y(!1)
                        }, 2e3),
                        function() {
                            h.current && window.clearTimeout(h.current)
                        }
                }, [f]), {
                    isLoading: l,
                    isCopied: f,
                    copy: g
                }
            }
        },
        4626: (e, t, n) => {
            n.d(t, {
                dS: () => Ze,
                eY: () => k,
                Ac: () => I,
                br: () => nt,
                ao: () => tt,
                hp: () => rt,
                Kn: () => et
            });
            var r = n(14041),
                o = n(83633),
                i = n(89168),
                a = n(64349),
                s = n(33673),
                l = n(94204);

            function u(e) {
                return u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, u(e)
            }

            function c(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, d(r.key), r)
                }
            }

            function d(e) {
                var t = function(e, t) {
                    if ("object" != u(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != u(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == u(t) ? t : t + ""
            }

            function p(e, t, n) {
                f(e, t), t.set(e, n)
            }

            function f(e, t) {
                if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
            }

            function y(e, t) {
                return e.get(h(e, t))
            }

            function h(e, t, n) {
                if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
                throw new TypeError("Private element is not present on this object")
            }
            var g = function() {
                    return "".concat((0, s.GN)().betting, "WidgetBetOperations/cancelBet")
                },
                m = new WeakMap,
                b = new WeakMap,
                v = new WeakMap,
                B = new WeakSet,
                w = function() {
                    return e = function e(t) {
                        var n, r;
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), f(n = this, r = B), r.add(n), p(this, m, (0, i.BX)({
                                errors: {}
                            })), p(this, b, new a.i9({
                                method: "POST",
                                path: g,
                                useAuthorizationHeader: !0
                            })), p(this, v, void 0),
                            function(e, t, n) {
                                e.set(h(e, t), n)
                            }(v, this, t)
                    }, (t = [{
                        key: "cancelBet",
                        value: function(e) {
                            var t = this;
                            y(b, this).fetch(e).then(function(n) {
                                var r, i = n.data;
                                y(m, t).errors[e.id] = null !== (r = null == i ? void 0 : i.aamsError) && void 0 !== r ? r : null == i ? void 0 : i.error, null != i && i.success && (y(v, t).onCancel(), setTimeout(function() {
                                    o.Bt.emit("onBetCancel", {
                                        betId: e.id
                                    })
                                }, 500))
                            })
                        }
                    }, {
                        key: "clear",
                        value: function(e) {
                            y(m, this).errors[e] = null
                        }
                    }, {
                        key: "stop",
                        value: function() {
                            y(b, this).stop(), y(m, this).errors = {}
                        }
                    }, {
                        key: "useError",
                        value: function(e) {
                            return h(B, this, S).call(this).errors[e]
                        }
                    }]) && c(e.prototype, t), n && c(e, n), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, t, n
                }();

            function S() {
                return (0, l.s)(y(m, this))
            }
            var x = n(59599),
                j = [x.oQr.Open, x.oQr.Waiting, x.oQr.Pending, x.oQr.WaitingForCashout, x.oQr.WaitingForRegulator],
                O = [x.oQr.Win, x.oQr.Void],
                C = [x.oQr.Lost],
                P = [x.oQr.Cashout, x.oQr.VoidCashout],
                k = [].concat(O, C, P),
                I = [{
                    type: "open",
                    statuses: j
                }, {
                    type: "settled",
                    statuses: k
                }, {
                    type: "won",
                    statuses: O
                }, {
                    type: "lost",
                    statuses: C
                }, {
                    type: "cashOut",
                    statuses: P
                }],
                A = new Map(I.map(function(e) {
                    return [e.type, e.statuses]
                })),
                T = function(e, t) {
                    var n = A.get(e);
                    return n ? (t && "settled" === e && !n.includes(x.oQr.Rejected) && n.push(x.oQr.Rejected), n) : []
                },
                N = n(58999),
                H = n(83813);

            function _(e) {
                return _ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, _(e)
            }

            function E(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, D(r.key), r)
                }
            }

            function D(e) {
                var t = function(e, t) {
                    if ("object" != _(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != _(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == _(t) ? t : t + ""
            }

            function F(e, t, n) {
                (function(e, t) {
                    if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
                })(e, t), t.set(e, n)
            }

            function W(e, t) {
                return e.get(R(e, t))
            }

            function R(e, t, n) {
                if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
                throw new TypeError("Private element is not present on this object")
            }
            var K = function() {
                    return "".concat((0, s.GN)().betHistory, "WidgetReports/WidgetGetBetDetails")
                },
                V = function() {
                    return "".concat((0, s.GN)().betHistory, "WidgetReports/WidgetGetArchBetDetails")
                },
                L = function() {
                    return "".concat((0, s.GN)().aamsOperations, "aamsApi/Bet/PayBetImmediate")
                },
                M = function() {
                    return "".concat((0, s.GN)().aamsOperations, "aamsApi/Bet/GetPayoutStatus")
                },
                z = new WeakMap,
                G = new WeakMap,
                $ = new WeakMap,
                U = new WeakMap,
                J = new WeakMap,
                q = new WeakMap,
                X = function() {
                    return e = function e(t) {
                        var n, r, s, l = this;
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), F(this, z, (0, i.BX)({
                            betId: 0,
                            bet: null,
                            isPayOutLoading: !1,
                            isPayOutError: !1
                        })), F(this, G, new a.hd({
                            method: "POST",
                            path: K,
                            pollingDelay: 1e4,
                            useAuthorizationHeader: !0,
                            onResponse: function(e) {
                                var t, n = e.bet;
                                n && (W(z, l).bet = n), W(q, l).afterDataReceived(), !Boolean((null == n || null === (t = n.aamsPayout) || void 0 === t ? void 0 : t.status) !== N.hK.Success) && n && k.includes(n.status) && W(G, l).stop()
                            }
                        })), F(this, $, new a.hd({
                            method: "POST",
                            path: V,
                            useAuthorizationHeader: !0,
                            onResponse: function(e) {
                                var t = e.bet;
                                t && (W(z, l).bet = t), W(q, l).afterDataReceived()
                            }
                        })), F(this, U, new a.hd({
                            method: "POST",
                            path: L,
                            useAuthorizationHeader: !0,
                            onResponse: function(e) {
                                var t = e.errorCode,
                                    n = e.payoutStatus;
                                if (W(z, l).bet = (0, H.jM)(W(z, l).bet, function(e) {
                                        null != e && e.aamsPayout && (e.aamsPayout.errorCode = t)
                                    }), -1 === t && n === N.hK.Error) return W(z, l).isPayOutError = !0, void W(J, l).stop();
                                W(J, l).fetch({
                                    intBetId: W(z, l).betId
                                })
                            }
                        })), F(this, J, new a.hd({
                            method: "GET",
                            pollingDelay: 5e3,
                            path: M,
                            useAuthorizationHeader: !0,
                            onResponse: function(e) {
                                var t = e.payoutStatus;
                                W(z, l).isPayOutLoading = !1, W(z, l).bet = (0, H.jM)(W(z, l).bet, function(e) {
                                    null != e && e.aamsPayout && t && (e.aamsPayout.status = t)
                                }), t === N.hK.Success && (o.Bt.emit("onPayOutSuccess", {
                                    betId: W(z, l).betId
                                }), W(J, l).stop())
                            }
                        })), F(this, q, void 0), r = this, s = t, (n = q).set(R(n, r), s)
                    }, (t = [{
                        key: "bet",
                        get: function() {
                            return W(z, this).bet
                        }
                    }, {
                        key: "betId",
                        get: function() {
                            return W(z, this).betId
                        }
                    }, {
                        key: "fetchArchBetDetails",
                        value: function(e) {
                            this.stopBetDetails(), W(z, this).betId = e.id, W($, this).fetch(e)
                        }
                    }, {
                        key: "fetchBetDetails",
                        value: function(e) {
                            this.stopBetDetails(), W(z, this).betId = e.id, W(G, this).fetch(e)
                        }
                    }, {
                        key: "stopBetDetails",
                        value: function() {
                            W($, this).stop(), W(G, this).stop(), W(q, this).onStop({
                                betId: W(z, this).betId
                            }), W(z, this).betId = 0, W(z, this).bet = null
                        }
                    }, {
                        key: "fetchPayOut",
                        value: function(e) {
                            W(z, this).isPayOutLoading = !0, W(U, this).stop(), W(J, this).stop(), W(U, this).fetch(e)
                        }
                    }, {
                        key: "stopPayOut",
                        value: function() {
                            W(U, this).stop(), W(J, this).stop(), W(z, this).isPayOutLoading = !1, W(z, this).isPayOutError = !1
                        }
                    }, {
                        key: "openBet",
                        value: function(e) {
                            var t, n = e.id,
                                r = e.isArchive,
                                o = e.createdDate;
                            n !== (null === (t = W(z, this).bet) || void 0 === t ? void 0 : t.id) ? r ? this.fetchArchBetDetails({
                                id: n,
                                createdDate: o
                            }) : this.fetchBetDetails({
                                id: n,
                                createdDate: o
                            }) : this.stopBetDetails()
                        }
                    }, {
                        key: "useSnap",
                        value: function() {
                            return (0, l.s)(W(z, this))
                        }
                    }]) && E(e.prototype, t), n && E(e, n), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, t, n
                }(),
                Q = n(72656),
                Y = n(29269);

            function Z(e) {
                return Z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Z(e)
            }

            function ee(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, te(r.key), r)
                }
            }

            function te(e) {
                var t = function(e, t) {
                    if ("object" != Z(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != Z(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == Z(t) ? t : t + ""
            }

            function ne(e, t, n) {
                (function(e, t) {
                    if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
                })(e, t), t.set(e, n)
            }

            function re(e, t) {
                return e.get(oe(e, t))
            }

            function oe(e, t, n) {
                if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
                throw new TypeError("Private element is not present on this object")
            }
            var ie = function() {
                    return "".concat((0, s.GN)().betHistory, "WidgetCashout/GetOpenBetsCashoutValues")
                },
                ae = function() {
                    return "".concat((0, s.GN)().betting, "WidgetBetOperations/widgetCashout")
                },
                se = new WeakMap,
                le = new WeakMap,
                ue = new WeakMap,
                ce = new WeakMap,
                de = function() {
                    return e = function e(t) {
                        var n, r, o, s = this;
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), ne(this, se, (0, i.BX)({
                            values: null,
                            isLoading: !1,
                            errorMessage: null,
                            showInPreview: !1,
                            showInMarkets: !1,
                            openValues: []
                        })), ne(this, le, new a.i9({
                            method: "POST",
                            path: ae,
                            useAuthorizationHeader: !0
                        })), ne(this, ue, new a.hd({
                            method: "POST",
                            path: ie,
                            useAuthorizationHeader: !0,
                            pollingDelay: 3e4,
                            onResponse: function(e) {
                                var t = e.result;
                                t && (re(se, s).openValues = t)
                            }
                        })), ne(this, ce, void 0), r = this, o = t, (n = ce).set(oe(n, r), o)
                    }, (t = [{
                        key: "setShowInPreview",
                        value: function(e) {
                            re(se, this).showInPreview = e
                        }
                    }, {
                        key: "setShowInMarkets",
                        value: function(e) {
                            re(se, this).showInMarkets = e
                        }
                    }, {
                        key: "setIsLoading",
                        value: function(e) {
                            re(se, this).isLoading = e
                        }
                    }, {
                        key: "clearErrorMessage",
                        value: function() {
                            re(se, this).errorMessage = null
                        }
                    }, {
                        key: "fetchValues",
                        value: function(e) {
                            var t = e.filter(function(e) {
                                return !k.includes(e.status)
                            }).map(function(e) {
                                return {
                                    betId: e.id,
                                    createdDate: e.createdDate
                                }
                            });
                            re(ue, this).stop(), 0 !== t.length && re(ue, this).fetch({
                                bets: t
                            })
                        }
                    }, {
                        key: "fetch",
                        value: function(e) {
                            var t = this;
                            this.setIsLoading(!0), re(se, this).values = e, re(le, this).fetch(e).then(function(n) {
                                var r = n.data;
                                r && (0, Y.YW)(r).with({
                                    error: {
                                        errorType: Q.nX.BetCashoutValidationError
                                    }
                                }, {
                                    error: {
                                        errorType: Q.nX.BetCashoutDisabledError
                                    }
                                }, function() {
                                    o.Bt.emit("onCashOutUnavailable"), t.setIsLoading(!1)
                                }).with({
                                    error: {
                                        errorType: Q.nX.CashoutSumIsChanged
                                    }
                                }, function() {
                                    re(ce, t).onCashOutChange(), o.Bt.emit("onCashOutChange")
                                }).with({
                                    error: {
                                        errorType: Q.nX.PlatformSpecifiedError
                                    }
                                }, function() {
                                    var e, n;
                                    t.setIsLoading(!1), null !== (e = r.error) && void 0 !== e && e.message && (re(se, t).errorMessage = null === (n = r.error) || void 0 === n ? void 0 : n.message)
                                }).with({
                                    success: !0
                                }, function() {
                                    re(ce, t).onCashOut({
                                        values: re(se, t).values
                                    }), setTimeout(function() {
                                        o.Bt.emit("onCashOut", {
                                            betId: e.id
                                        })
                                    }, 500)
                                }).otherwise(function() {
                                    return t.setIsLoading(!1)
                                })
                            })
                        }
                    }, {
                        key: "stop",
                        value: function() {
                            re(le, this).stop(), re(ue, this).stop()
                        }
                    }, {
                        key: "clear",
                        value: function() {
                            re(se, this).openValues = []
                        }
                    }, {
                        key: "useSnap",
                        value: function() {
                            return (0, l.s)(re(se, this))
                        }
                    }]) && ee(e.prototype, t), n && ee(e, n), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, t, n
                }(),
                pe = n(17266);

            function fe(e) {
                return fe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, fe(e)
            }

            function ye(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, he(r.key), r)
                }
            }

            function he(e) {
                var t = function(e, t) {
                    if ("object" != fe(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != fe(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == fe(t) ? t : t + ""
            }

            function ge(e, t, n) {
                (function(e, t) {
                    if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
                })(e, t), t.set(e, n)
            }

            function me(e, t) {
                return e.get(ve(e, t))
            }

            function be(e, t, n) {
                return e.set(ve(e, t), n), n
            }

            function ve(e, t, n) {
                if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
                throw new TypeError("Private element is not present on this object")
            }
            var Be = new WeakMap,
                we = new WeakMap,
                Se = function() {
                    return e = function e(t) {
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), ge(this, Be, void 0), ge(this, we, void 0), be(we, this, t);
                        var n = new Date,
                            r = new Date(n.getTime() - 864e6);
                        n.setHours(23, 59, 59, 999), r.setHours(0, 0, 0, 0), be(Be, this, (0, i.BX)({
                            dateTo: n,
                            dateFrom: r,
                            betStatusType: "open",
                            pageNumber: 0,
                            pageSize: 10,
                            betHistoryView: N.jX.All
                        }))
                    }, (t = [{
                        key: "resetPageNumber",
                        value: function() {
                            me(Be, this).pageNumber = 0
                        }
                    }, {
                        key: "incrementPageNumber",
                        value: function() {
                            me(Be, this).pageNumber += 1
                        }
                    }, {
                        key: "setDateTo",
                        value: function(e) {
                            var t = e;
                            t.setHours(23, 59, 59, 999), me(Be, this).dateTo = t
                        }
                    }, {
                        key: "setDateFrom",
                        value: function(e) {
                            me(Be, this).dateFrom = e
                        }
                    }, {
                        key: "setBetStatusType",
                        value: function(e) {
                            var t;
                            me(Be, this).betStatusType = e, null === (t = me(we, this)) || void 0 === t || t.onBetStatusChanged()
                        }
                    }, {
                        key: "setBetHistoryView",
                        value: function(e) {
                            me(Be, this).betHistoryView = e
                        }
                    }, {
                        key: "getFilters",
                        value: function() {
                            return {
                                dateFrom: me(Be, this).dateFrom,
                                dateTo: me(Be, this).dateTo,
                                liveOnly: me(Be, this).betHistoryView === N.jX.Live,
                                pageNumber: me(Be, this).pageNumber + 1,
                                pageSize: me(Be, this).pageSize,
                                statuses: T(me(Be, this).betStatusType, pe.k.systemParameters.getData().showRejectedBetsInBetsHistory)
                            }
                        }
                    }, {
                        key: "useSnap",
                        value: function() {
                            return (0, l.s)(me(Be, this))
                        }
                    }]) && ye(e.prototype, t), n && ye(e, n), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, t, n
                }(),
                xe = n(69364);

            function je() {
                return (0, xe.T)(Object.entries, arguments)
            }

            function Oe() {
                return (0, xe.T)(Ce, arguments)
            }

            function Ce(e, t) {
                for (var n = {}, r = 0, o = je.strict(e); r < o.length; r++) {
                    var i = o[r],
                        a = i[0],
                        s = t(i[1], a);
                    n[a] = s
                }
                return n
            }! function(e) {
                e.strict = e
            }(je || (je = {}));
            var Pe = n(55840),
                ke = n(96099);

            function Ie(e) {
                return Ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ie(e)
            }

            function Ae(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Te(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ae(Object(n), !0).forEach(function(t) {
                        Ee(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ae(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Ne(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!n) {
                    if (Array.isArray(e) || (n = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return He(e, t);
                                var n = {}.toString.call(e).slice(8, -1);
                                return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? He(e, t) : void 0
                            }
                        }(e)) || t && e && "number" == typeof e.length) {
                        n && (e = n);
                        var r = 0,
                            o = function() {};
                        return {
                            s: o,
                            n: function() {
                                return r >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[r++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: o
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var i, a = !0,
                    s = !1;
                return {
                    s: function() {
                        n = n.call(e)
                    },
                    n: function() {
                        var e = n.next();
                        return a = e.done, e
                    },
                    e: function(e) {
                        s = !0, i = e
                    },
                    f: function() {
                        try {
                            a || null == n.return || n.return()
                        } finally {
                            if (s) throw i
                        }
                    }
                }
            }

            function He(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function _e(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, De(r.key), r)
                }
            }

            function Ee(e, t, n) {
                return (t = De(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function De(e) {
                var t = function(e, t) {
                    if ("object" != Ie(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != Ie(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == Ie(t) ? t : t + ""
            }

            function Fe(e, t, n) {
                We(e, t), t.set(e, n)
            }

            function We(e, t) {
                if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
            }

            function Re(e, t) {
                return e.get(Ke(e, t))
            }

            function Ke(e, t, n) {
                if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
                throw new TypeError("Private element is not present on this object")
            }
            var Ve = function() {
                    return "".concat((0, s.GN)().betHistory, "WidgetReports/widgetExpandedBetHistory")
                },
                Le = function() {
                    return "".concat((0, s.GN)().betHistory, "WidgetReports/widgetBetHistory")
                },
                Me = new WeakMap,
                ze = new WeakMap,
                Ge = new WeakMap,
                $e = new WeakSet,
                Ue = function() {
                    return e = function e(t) {
                        var n, r, o = this,
                            s = t.showExpandBets,
                            l = void 0 !== s && s,
                            u = t.showCashOutInPreview,
                            c = void 0 !== u && u,
                            d = t.showCashOutInMarkets,
                            p = void 0 !== d && d;
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), We(n = this, r = $e), r.add(n), Fe(this, Me, (0, i.BX)({
                            bets: [],
                            betOpenState: {},
                            isLastPage: !1,
                            isLoading: !1,
                            eventId: 0,
                            showExpandBets: !1,
                            showCashOutInMarkets: !1,
                            showCashOutInPreview: !1,
                            isExpanded: !1
                        })), Ee(this, "detail", new X({
                            afterDataReceived: function() {
                                o.cashOut.setIsLoading(!1)
                            },
                            onStop: function(e) {
                                var t = e.betId;
                                o.cashOut.clearErrorMessage(), o.cancel.clear(t)
                            }
                        })), Ee(this, "filters", new Se({
                            onBetStatusChanged: function() {
                                return o.cashOut.clear()
                            }
                        })), Ee(this, "cashOut", new de({
                            onCashOut: function(e) {
                                var t = e.values;
                                100 !== (null == t ? void 0 : t.percent) && o.detail.betId ? o.detail.fetchBetDetails({
                                    id: o.detail.betId
                                }) : (o.detail.stopBetDetails(), o.cashOut.setIsLoading(!1))
                            },
                            onCashOutChange: function() {
                                o.detail.betId && o.detail.fetchBetDetails({
                                    id: o.detail.betId
                                })
                            }
                        })), Ee(this, "cancel", new w({
                            onCancel: function() {}
                        })), Fe(this, ze, new a.i9({
                            method: "POST",
                            path: Ve,
                            useAuthorizationHeader: !0
                        })), Fe(this, Ge, new a.i9({
                            method: "POST",
                            path: Le,
                            useAuthorizationHeader: !0
                        })), Re(Me, this).showExpandBets = l, Re(Me, this).showCashOutInMarkets = p, Re(Me, this).showCashOutInPreview = c, this.cashOut.setShowInPreview(c), this.cashOut.setShowInMarkets(p)
                    }, (t = [{
                        key: "setIsExpanded",
                        value: function(e) {
                            Re(Me, this).isExpanded = e, Re(Me, this).showExpandBets && (Re(Me, this).betOpenState = Oe(Re(Me, this).betOpenState, function() {
                                return e
                            }))
                        }
                    }, {
                        key: "setBetOpenState",
                        value: function(e, t) {
                            if (Re(Me, this).betOpenState = Oe(Re(Me, this).betOpenState, function() {
                                    return !1
                                }), Re(Me, this).betOpenState[e] = t, !Re(Me, this).showExpandBets && !Re(Me, this).showCashOutInMarkets) {
                                var n = Re(Me, this).bets.find(function(t) {
                                    return t.id === e
                                });
                                n && this.detail.openBet({
                                    id: n.id,
                                    isArchive: n.isArchive,
                                    createdDate: n.createdDate
                                })
                            }
                        }
                    }, {
                        key: "fetchBetHistory",
                        value: function() {
                            Re(ze, this).stop(), Re(Ge, this).stop(), Re(Me, this).showExpandBets ? Ke($e, this, qe).call(this, this.filters.getFilters()) : Ke($e, this, Je).call(this, this.filters.getFilters())
                        }
                    }, {
                        key: "fetchBetsByEvent",
                        value: function(e) {
                            this.setCurrentEventId(e), Re(ze, this).stop(), Re(Ge, this).stop(), Re(Me, this).showExpandBets || Re(Me, this).showCashOutInMarkets ? Ke($e, this, qe).call(this, {
                                statuses: T("open", !1),
                                eventId: e
                            }) : Ke($e, this, Je).call(this, {
                                statuses: T("open", !1),
                                eventId: e
                            })
                        }
                    }, {
                        key: "loadMoreBets",
                        value: function() {
                            Re(Me, this).isLastPage || this.fetchBetHistory()
                        }
                    }, {
                        key: "setCurrentEventId",
                        value: function(e) {
                            e && Re(Me, this).eventId !== e && (Re(Me, this).eventId = e)
                        }
                    }, {
                        key: "clearAndFetch",
                        value: function() {
                            this.clearBetHistory(), Re(Me, this).eventId ? this.fetchBetsByEvent(Re(Me, this).eventId) : this.fetchBetHistory()
                        }
                    }, {
                        key: "clearBetHistory",
                        value: function() {
                            Re(Me, this).bets = [], this.filters.resetPageNumber()
                        }
                    }, {
                        key: "stopBetHistory",
                        value: function() {
                            Re(Me, this).eventId = 0, Re(Ge, this).stop(), Re(ze, this).stop(), this.clearBetHistory(), this.cashOut.stop(), this.detail.stopBetDetails(), this.cancel.stop()
                        }
                    }, {
                        key: "useBetHistoryMessage",
                        value: function() {
                            var e = this.useSnap().eventId,
                                t = this.filters.useSnap().betStatusType;
                            return e ? "noOpenBetsByEvent" : "open" === t ? "You have no open bets" : "You have no settled bets"
                        }
                    }, {
                        key: "useBetsByMarketType",
                        value: function(e, t) {
                            var n = this.useSnap().bets,
                                r = this.cashOut.useSnap().openValues;
                            return n.some(function(e) {
                                return "selections" in e
                            }) ? n.filter(function(n) {
                                return r.some(function(e) {
                                    return e.betId === n.id
                                }) && n.type === x.b1J.Single && !n.selections.some(function(e) {
                                    return e.isBetBuilder
                                }) && n.selections.some(function(n) {
                                    return n.marketTypeId === e || (null == t ? void 0 : t.some(function(e) {
                                        return e.typeId === n.marketTypeId
                                    }))
                                })
                            }) : []
                        }
                    }, {
                        key: "useSnap",
                        value: function() {
                            return (0, l.s)(Re(Me, this))
                        }
                    }]) && _e(e.prototype, t), n && _e(e, n), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, t, n
                }();

            function Je(e) {
                var t = this;
                Re(Me, this).isLoading = 0 === Re(Me, this).bets.length, Re(Ge, this).fetch(e).then(function(e) {
                    var n = e.data;
                    if (n) {
                        var r = n.bets,
                            o = void 0 === r ? [] : r,
                            i = n.isLastPage;
                        Ke($e, t, Xe).call(t, o), Re(Me, t).isLoading = !1, Re(Me, t).isLastPage = Boolean(i), Re(Me, t).betOpenState = (0, Pe.P)(Re(Me, t).bets.map(function(e) {
                            return [e.id, Re(Me, t).isExpanded]
                        })), t.filters.incrementPageNumber(), Re(Me, t).showCashOutInPreview && t.cashOut.fetchValues(Re(Me, t).bets)
                    }
                })
            }

            function qe(e) {
                var t = this;
                Re(Me, this).isLoading = 0 === Re(Me, this).bets.length, Re(ze, this).fetch(e).then(function(e) {
                    var n = e.data;
                    if (n) {
                        var r = n.bets,
                            o = void 0 === r ? [] : r,
                            i = n.isLastPage;
                        Ke($e, t, Xe).call(t, o), Re(Me, t).isLoading = !1, Re(Me, t).isLastPage = Boolean(i), Re(Me, t).betOpenState = (0, Pe.P)(Re(Me, t).bets.map(function(e) {
                            var n;
                            return [e.id, null !== (n = Re(Me, t).betOpenState[e.id]) && void 0 !== n ? n : Re(Me, t).isExpanded]
                        })), t.filters.incrementPageNumber(), t.cashOut.fetchValues(Re(Me, t).bets)
                    }
                })
            }

            function Xe(e) {
                var t = this;
                if (Re(Me, this).eventId) Re(Me, this).bets = e.map(function(e) {
                    return Ke($e, t, Qe).call(t, e)
                });
                else {
                    var n, r = Ne(e);
                    try {
                        var o = function() {
                            var e = n.value,
                                r = Re(Me, t).bets.findIndex(function(t) {
                                    return t.id === e.id
                                }); - 1 !== r ? Re(Me, t).bets.splice(r, 1, Ke($e, t, Qe).call(t, e)) : Re(Me, t).bets.push(Ke($e, t, Qe).call(t, e))
                        };
                        for (r.s(); !(n = r.n()).done;) o()
                    } catch (i) {
                        r.e(i)
                    } finally {
                        r.f()
                    }
                }
            }

            function Qe(e) {
                var t, n, r;
                return Te(Te({}, e), {}, {
                    isArchive: !1,
                    remainingTotalWin: null !== (t = e.remainingTotalWin) && void 0 !== t ? t : 0,
                    openStake: null !== (n = e.openStake) && void 0 !== n ? n : 0,
                    totalOdds: null !== (r = e.totalOdds) && void 0 !== r ? r : 0
                })
            }
            var Ye = (0, ke.r)(Ue, "BetHistoryContext"),
                Ze = Ye.Provider,
                et = Ye.useContextStore,
                tt = function(e) {
                    var t = et();
                    t.setCurrentEventId(e), (0, o.iX)("onCashOut", function() {
                        return t.clearAndFetch()
                    }), (0, o.iX)("onBetCancel", function() {
                        return t.clearAndFetch()
                    }), (0, o.iX)("onBetPlacement", function() {
                        return t.clearAndFetch()
                    })
                },
                nt = function(e) {
                    var t = et(),
                        n = pe.k.auth.useAccessToken();
                    (0, r.useEffect)(function() {
                        return n ? t.detail.fetchBetDetails({
                                id: e
                            }) : t.detail.stopBetDetails(),
                            function() {
                                return t.detail.stopBetDetails()
                            }
                    }, [n, t.detail.fetchBetDetails, t.detail.stopBetDetails, e])
                },
                rt = function() {
                    var e = et(),
                        t = pe.k.auth.useAccessToken();
                    (0, r.useEffect)(function() {
                        return t ? e.clearAndFetch() : e.stopBetHistory(),
                            function() {
                                return e.stopBetHistory()
                            }
                    }, [t, e])
                }
        },
        12565: (e, t, n) => {
            n.d(t, {
                G: () => tn,
                h: () => cn
            });
            var r = n(19100),
                o = n(14041),
                i = n(17712),
                a = n(64968),
                s = n(131),
                l = n(69046),
                u = n(58999),
                c = n(51357),
                d = n(8145),
                p = n(5240),
                f = n(27141),
                y = n(21974),
                h = n(45049),
                g = n(24662),
                m = n(59349),
                b = n(23888),
                v = n(90550),
                B = n(52554),
                w = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__PortalWrapper",
                    componentId: "sc-1a482ig-0"
                })(["z-index:14;display:flex;justify-content:center;position:fixed;flex-direction:column;align-items:center;transition:all 0.3s ease-in-out;overflow:hidden;", ""], function(e) {
                    var t, n, r = e.theme,
                        o = e.offset,
                        i = r.preset.Overlay;
                    return (0, g.AH)(["background:rgba(0,0,0,0.6);inset:", " 0 0 0;"], (0, m.o$)(null !== (t = null !== (n = null == o ? void 0 : o[0]) && void 0 !== n ? n : null == i ? void 0 : i.insetTop) && void 0 !== t ? t : 0))
                }),
                S = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__PortalContainer",
                    componentId: "sc-1a482ig-1"
                })(["overflow:hidden;max-height:80vh;display:flex;flex-direction:column;", ""], function(e) {
                    var t = e.theme.preset.BetShareImage;
                    return (0, g.AH)(["box-shadow:", ";width:", ";", ""], null == t ? void 0 : t.boxShadow, (0, m.o$)(null == t ? void 0 : t.width), m.se.getBorderStyles(t))
                }),
                x = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__BetShareImageBody",
                    componentId: "sc-1a482ig-2"
                })(["overflow-y:auto;", "{& > div{cursor:auto;}}", ";"], y.gt, function(e) {
                    var t = e.theme,
                        n = e.$logo,
                        r = t.preset.BetShareImage;
                    return (0, g.AH)(["background:url('", "') top left / ", " auto no-repeat;background-color:", ";", ";"], n, (0, m.o$)(null == r ? void 0 : r.width), null == r ? void 0 : r.background, m.se.getPaddingStyles(r))
                }),
                j = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__BetShareImageHeader",
                    componentId: "sc-1a482ig-3"
                })(["display:flex;justify-content:space-between;", ""], function(e) {
                    var t = e.theme.preset.BetShareImageHeader;
                    return (0, g.AH)(["background:", ";color:", ";", ""], null == t ? void 0 : t.background, null == t ? void 0 : t.color, m.se.getPaddingStyles(t))
                }),
                O = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__BetShareImageHeaderTitle",
                    componentId: "sc-1a482ig-4"
                })(["flex-grow:1;", ""], function(e) {
                    var t = e.theme.preset.BetShareImageHeader;
                    return (0, g.AH)(["", " ", ""], m.se.getFontStyles(null == t ? void 0 : t.font), m.se.getFadedTextStyles("rtl" === v.i.direction))
                }),
                C = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__BetShareImageHeaderButtons",
                    componentId: "sc-1a482ig-5"
                })(["display:flex;align-items:center;gap:8px;"]),
                P = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__BetShareImageSwitchContainer",
                    componentId: "sc-1a482ig-6"
                })(["display:flex;align-items:center;gap:8px;"]),
                k = (0, g.Ay)(s.Ub).withConfig({
                    displayName: "BetShareImagestyled__BetShareImageSwitch",
                    componentId: "sc-1a482ig-7"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetShareImageSwitch,
                        r = t.BetShareImageSwitchActive,
                        o = t.BetShareImageSwitchThumb,
                        i = t.BetShareImageSwitchThumbActive;
                    return (0, s.HZ)({
                        Switch: n,
                        SwitchActive: r,
                        SwitchThumb: o,
                        SwitchThumbActive: i
                    })
                }),
                I = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__BetShareImageSwitchLabel",
                    componentId: "sc-1a482ig-8"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetShareImageHeaderSwitch;
                    return (0, g.AH)(["color:", ";", ""], null == t ? void 0 : t.color, m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                A = (0, g.Ay)(B.Jg).withConfig({
                    displayName: "BetShareImagestyled__BetShareImageCloseIcon",
                    componentId: "sc-1a482ig-9"
                })(["cursor:pointer;"]),
                T = (0, g.Ay)(s.eB.Header).withConfig({
                    displayName: "BetShareImagestyled__BetShareImageSelectMenuCopyButton",
                    componentId: "sc-1a482ig-10"
                })(["display:flex;align-items:center;justify-content:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetShareImageCopyButton,
                        r = t.BetShareImageCopyButtonHovered;
                    return (0, g.AH)(["", ""], m.se.getButtonStyles({
                        common: n,
                        hovered: r
                    }))
                }),
                N = g.Ay.button.withConfig({
                    displayName: "BetShareImagestyled__BetShareImageCopyButton",
                    componentId: "sc-1a482ig-11"
                })(["display:flex;align-items:center;justify-content:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetShareImageCopyButton,
                        r = t.BetShareImageCopyButtonHovered;
                    return (0, g.AH)(["", ""], m.se.getButtonStyles({
                        common: n,
                        hovered: r
                    }))
                }),
                H = g.Ay.button.withConfig({
                    displayName: "BetShareImagestyled__BetShareImageButtonContainer",
                    componentId: "sc-1a482ig-12"
                })(["display:flex;align-items:center;justify-content:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetShareImageButton,
                        r = t.BetShareImageButtonHovered;
                    return (0, g.AH)(["", ""], m.se.getButtonStyles({
                        common: n,
                        hovered: r
                    }))
                }),
                _ = (0, g.Ay)(s.eB.Options).withConfig({
                    displayName: "BetShareImagestyled__BetShareImageOptions",
                    componentId: "sc-1a482ig-13"
                })(["display:grid;grid-auto-flow:column;gap:10px;padding:9.5px;", ""], function(e) {
                    var t = e.theme.preset.BetBoxShareOptions;
                    return (0, g.AH)(["", " grid-gap:", ";background:", ";box-shadow:", ";"], m.se.getBorderStyles(t), (0, m.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow)
                }),
                E = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__BetShareImageButtonsContainer",
                    componentId: "sc-1a482ig-14"
                })(["display:grid;grid-auto-flow:column;grid-auto-columns:1fr;", ""], function(e) {
                    var t = e.theme.preset.BetShareImageButtons;
                    return (0, g.AH)(["gap:", ";background:", ";", ""], (0, m.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, m.se.getPaddingStyles(t))
                }),
                D = (0, g.i7)(["100%{transform:rotate(360deg);}"]),
                F = (0, g.i7)(["0%{stroke-dasharray:1,150;stroke-dashoffset:0;}50%{stroke-dasharray:90,150;stroke-dashoffset:-35;}100%{stroke-dasharray:90,150;stroke-dashoffset:-124;}"]),
                W = (0, g.Ay)(b.h).withConfig({
                    displayName: "BetShareImagestyled__LoadingIcon",
                    componentId: "sc-1a482ig-15"
                })(["justify-self:center;width:16px;height:16px;animation:", " 2s linear infinite;circle{stroke-linecap:round;animation:", " 1.5s ease-in-out infinite;}"], D, F),
                R = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__BetTotalsContainer",
                    componentId: "sc-1a482ig-16"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, g.AH)(["", ""], m.se.getPaddingStyles(t))
                }),
                K = g.Ay.div.withConfig({
                    displayName: "BetShareImagestyled__BetIdContainer",
                    componentId: "sc-1a482ig-17"
                })(["display:flex;align-items:center;gap:6px;", ""], function(e) {
                    var t = e.theme.preset.BetBoxDate;
                    return (0, g.AH)(["", ""], m.se.getTextStyles(t))
                }),
                V = (0, g.Ay)(B.Jg).withConfig({
                    displayName: "BetShareImagestyled__BetIdIcon",
                    componentId: "sc-1a482ig-18"
                })(["cursor:pointer;user-select:none;"]),
                L = g.Ay.span.withConfig({
                    displayName: "BetShareImagestyled__BetIdValue",
                    componentId: "sc-1a482ig-19"
                })(['&[data-show="false"]{height:11px;}']),
                M = n(41540),
                z = n(52263),
                G = n(2171),
                $ = n(93129),
                U = n(31085),
                J = function(e) {
                    var t = e.bet,
                        n = (0, l.zN)(),
                        r = n.shareBet,
                        i = n.shareBetHistory,
                        a = (0, o.useCallback)(function(e) {
                            return "selections" in t && t.selections.some(function(e) {
                                return !e.id
                            }) ? r(e) : i(t, e)
                        }, [t.id]);
                    return (0, U.jsx)(G.o, {
                        copyToClipboardComponent: (0, U.jsx)(Q, {
                            onShare: a
                        }),
                        nativeShareComponent: (0, U.jsx)(X, {
                            onShare: a
                        }),
                        socialShareComponent: (0, U.jsx)(q, {
                            onShare: a
                        })
                    })
                },
                q = function(e) {
                    var t = e.onShare,
                        n = (0, l.MI)(),
                        r = (0, l.qA)().useCustomShare,
                        o = (0, l.JI)();
                    return (0, U.jsxs)(s.eB, {
                        showOptions: !r,
                        disabled: n,
                        middleware: [(0, M.cY)(10), (0, M.BN)(), (0, M.UU)()],
                        children: [(0, U.jsxs)(T, {
                            showOpenIndicator: !1,
                            onClick: function() {
                                r && t()
                            },
                            children: [(0, U.jsx)(B.Jg, {
                                iconName: "Link"
                            }), (0, U.jsx)(a.K, {
                                messageKey: "shareLink"
                            })]
                        }), (0, U.jsx)(_, {
                            style: {
                                width: "max-content"
                            },
                            children: (0, U.jsx)(z.RA, {
                                isDisabled: n,
                                shareTypes: o,
                                onShare: function(e) {
                                    return t(e)
                                }
                            })
                        })]
                    })
                },
                X = function(e) {
                    var t = e.onShare,
                        n = (0, l.MI)();
                    return (0, U.jsx)(N, {
                        onClick: function() {
                            return t(u.I9.Native)
                        },
                        children: n ? (0, U.jsx)(W, {}) : (0, U.jsxs)(o.Fragment, {
                            children: [(0, U.jsx)(B.Jg, {
                                iconName: "Share"
                            }), (0, U.jsx)(a.K, {
                                messageKey: "shareLink"
                            })]
                        })
                    })
                },
                Q = function(e) {
                    var t = e.onShare,
                        n = (0, $.XW)(function() {
                            return t(u.I9.Clipboard)
                        }),
                        r = n.isLoading,
                        i = n.isCopied,
                        s = n.copy;
                    return (0, U.jsx)(N, {
                        onClick: s,
                        children: r ? (0, U.jsx)(W, {}) : (0, U.jsxs)(o.Fragment, {
                            children: [(0, U.jsx)(B.Jg, {
                                iconName: "Link"
                            }), (0, U.jsx)(a.K, {
                                messageKey: i ? "copied" : "copyLink"
                            })]
                        })
                    })
                },
                Y = n(70572);

            function Z(e) {
                return Z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Z(e)
            }
            var ee = ["skipSuspense"];

            function te(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ne(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? te(Object(n), !0).forEach(function(t) {
                        re(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : te(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function re(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Z(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Z(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Z(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var oe = function(e) {
                    var t = e.skipSuspense,
                        n = function(e, t) {
                            if (null == e) return {};
                            var n, r, o = function(e, t) {
                                if (null == e) return {};
                                var n = {};
                                for (var r in e)
                                    if ({}.hasOwnProperty.call(e, r)) {
                                        if (-1 !== t.indexOf(r)) continue;
                                        n[r] = e[r]
                                    }
                                return n
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (r = 0; r < i.length; r++) n = i[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (o[n] = e[n])
                            }
                            return o
                        }(e, ee),
                        r = (0, o.useContext)(d.gI).variants,
                        i = (0, o.useMemo)(function() {
                            var e;
                            return Y.Dp[null !== (e = null == r ? void 0 : r.BetBox) && void 0 !== e ? e : u.Po.Default]
                        }, [null == r ? void 0 : r.BetBox]);
                    return t ? (0, U.jsx)(i, ne({}, n)) : (0, U.jsx)(o.Suspense, {
                        children: (0, U.jsx)(i, ne({}, n))
                    })
                },
                ie = n(89679);

            function ae(e) {
                return ae = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ae(e)
            }
            var se = ["skipSuspense"];

            function le(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ue(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? le(Object(n), !0).forEach(function(t) {
                        ce(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : le(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ce(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ae(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != ae(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ae(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var de = function(e) {
                    var t = e.skipSuspense,
                        n = function(e, t) {
                            if (null == e) return {};
                            var n, r, o = function(e, t) {
                                if (null == e) return {};
                                var n = {};
                                for (var r in e)
                                    if ({}.hasOwnProperty.call(e, r)) {
                                        if (-1 !== t.indexOf(r)) continue;
                                        n[r] = e[r]
                                    }
                                return n
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (r = 0; r < i.length; r++) n = i[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (o[n] = e[n])
                            }
                            return o
                        }(e, se),
                        r = (0, o.useContext)(d.gI).variants,
                        i = (0, o.useMemo)(function() {
                            var e;
                            return Y.HS[null !== (e = null == r ? void 0 : r.BetBox) && void 0 !== e ? e : u.Po.Default]
                        }, [null == r ? void 0 : r.BetBox]);
                    return n.bet.toto ? (0, U.jsx)(y.HN, {
                        children: (0, U.jsx)(ie.r, {
                            bet: n.bet
                        })
                    }) : t ? (0, U.jsx)(i, ue({}, n)) : (0, U.jsx)(o.Suspense, {
                        children: (0, U.jsx)(i, ue({}, n))
                    })
                },
                pe = n(89168);
            const fe = (() => {
                let e = 0;
                return () => (e += 1, `u${`0000${(Math.random()*36**4|0).toString(36)}`.slice(-4)}${e}`)
            })();

            function ye(e) {
                const t = [];
                for (let n = 0, r = e.length; n < r; n++) t.push(e[n]);
                return t
            }
            let he = null;

            function ge(e = {}) {
                return he || (e.includeStyleProperties ? (he = e.includeStyleProperties, he) : (he = ye(window.getComputedStyle(document.documentElement)), he))
            }

            function me(e, t) {
                const n = (e.ownerDocument.defaultView || window).getComputedStyle(e).getPropertyValue(t);
                return n ? parseFloat(n.replace("px", "")) : 0
            }

            function be(e, t = {}) {
                return {
                    width: t.width || function(e) {
                        const t = me(e, "border-left-width"),
                            n = me(e, "border-right-width");
                        return e.clientWidth + t + n
                    }(e),
                    height: t.height || function(e) {
                        const t = me(e, "border-top-width"),
                            n = me(e, "border-bottom-width");
                        return e.clientHeight + t + n
                    }(e)
                }
            }
            const ve = 16384;

            function Be(e) {
                return new Promise((t, n) => {
                    const r = new Image;
                    r.onload = () => {
                        r.decode().then(() => {
                            requestAnimationFrame(() => t(r))
                        })
                    }, r.onerror = n, r.crossOrigin = "anonymous", r.decoding = "async", r.src = e
                })
            }
            async function we(e, t, n) {
                const r = "http://www.w3.org/2000/svg",
                    o = document.createElementNS(r, "svg"),
                    i = document.createElementNS(r, "foreignObject");
                return o.setAttribute("width", `${t}`), o.setAttribute("height", `${n}`), o.setAttribute("viewBox", `0 0 ${t} ${n}`), i.setAttribute("width", "100%"), i.setAttribute("height", "100%"), i.setAttribute("x", "0"), i.setAttribute("y", "0"), i.setAttribute("externalResourcesRequired", "true"), o.appendChild(i), i.appendChild(e), async function(e) {
                    return Promise.resolve().then(() => (new XMLSerializer).serializeToString(e)).then(encodeURIComponent).then(e => `data:image/svg+xml;charset=utf-8,${e}`)
                }(o)
            }
            const Se = (e, t) => {
                if (e instanceof t) return !0;
                const n = Object.getPrototypeOf(e);
                return null !== n && (n.constructor.name === t.name || Se(n, t))
            };

            function xe(e, t, n, r) {
                const o = `.${e}:${t}`,
                    i = n.cssText ? function(e) {
                        const t = e.getPropertyValue("content");
                        return `${e.cssText} content: '${t.replace(/'|"/g,"")}';`
                    }(n) : function(e, t) {
                        return ge(t).map(t => `${t}: ${e.getPropertyValue(t)}${e.getPropertyPriority(t)?" !important":""};`).join(" ")
                    }(n, r);
                return document.createTextNode(`${o}{${i}}`)
            }

            function je(e, t, n, r) {
                const o = window.getComputedStyle(e, n),
                    i = o.getPropertyValue("content");
                if ("" === i || "none" === i) return;
                const a = fe();
                try {
                    t.className = `${t.className} ${a}`
                } catch (l) {
                    return
                }
                const s = document.createElement("style");
                s.appendChild(xe(a, n, o, r)), t.appendChild(s)
            }
            const Oe = "application/font-woff",
                Ce = "image/jpeg",
                Pe = {
                    woff: Oe,
                    woff2: Oe,
                    ttf: "application/font-truetype",
                    eot: "application/vnd.ms-fontobject",
                    png: "image/png",
                    jpg: Ce,
                    jpeg: Ce,
                    gif: "image/gif",
                    tiff: "image/tiff",
                    svg: "image/svg+xml",
                    webp: "image/webp"
                };

            function ke(e) {
                const t = function(e) {
                    const t = /\.([^./]*?)$/g.exec(e);
                    return t ? t[1] : ""
                }(e).toLowerCase();
                return Pe[t] || ""
            }

            function Ie(e) {
                return -1 !== e.search(/^(data:)/)
            }

            function Ae(e, t) {
                return `data:${t};base64,${e}`
            }
            async function Te(e, t, n) {
                const r = await fetch(e, t);
                if (404 === r.status) throw new Error(`Resource "${r.url}" not found`);
                const o = await r.blob();
                return new Promise((e, t) => {
                    const i = new FileReader;
                    i.onerror = t, i.onloadend = () => {
                        try {
                            e(n({
                                res: r,
                                result: i.result
                            }))
                        } catch (o) {
                            t(o)
                        }
                    }, i.readAsDataURL(o)
                })
            }
            const Ne = {};
            async function He(e, t, n) {
                const r = function(e, t, n) {
                    let r = e.replace(/\?.*/, "");
                    return n && (r = e), /ttf|otf|eot|woff2?/i.test(r) && (r = r.replace(/.*\//, "")), t ? `[${t}]${r}` : r
                }(e, t, n.includeQueryParams);
                if (null != Ne[r]) return Ne[r];
                let o;
                n.cacheBust && (e += (/\?/.test(e) ? "&" : "?") + (new Date).getTime());
                try {
                    const r = await Te(e, n.fetchRequestInit, ({
                        res: e,
                        result: n
                    }) => (t || (t = e.headers.get("Content-Type") || ""), function(e) {
                        return e.split(/,/)[1]
                    }(n)));
                    o = Ae(r, t)
                } catch (i) {
                    o = n.imagePlaceholder || "";
                    let t = `Failed to fetch resource: ${e}`;
                    i && (t = "string" == typeof i ? i : i.message), t && console.warn(t)
                }
                return Ne[r] = o, o
            }
            async function _e(e, t) {
                return Se(e, HTMLCanvasElement) ? async function(e) {
                    const t = e.toDataURL();
                    return "data:," === t ? e.cloneNode(!1) : Be(t)
                }(e) : Se(e, HTMLVideoElement) ? async function(e, t) {
                    if (e.currentSrc) {
                        const t = document.createElement("canvas"),
                            n = t.getContext("2d");
                        return t.width = e.clientWidth, t.height = e.clientHeight, null == n || n.drawImage(e, 0, 0, t.width, t.height), Be(t.toDataURL())
                    }
                    const n = e.poster,
                        r = ke(n);
                    return Be(await He(n, r, t))
                }(e, t) : Se(e, HTMLIFrameElement) ? async function(e, t) {
                    var n;
                    try {
                        if (null === (n = null == e ? void 0 : e.contentDocument) || void 0 === n ? void 0 : n.body) return await We(e.contentDocument.body, t, !0)
                    } catch (r) {}
                    return e.cloneNode(!1)
                }(e, t) : e.cloneNode(De(e))
            }
            const Ee = e => null != e.tagName && "SLOT" === e.tagName.toUpperCase(),
                De = e => null != e.tagName && "SVG" === e.tagName.toUpperCase();

            function Fe(e, t, n) {
                return Se(t, Element) && (function(e, t, n) {
                    const r = t.style;
                    if (!r) return;
                    const o = window.getComputedStyle(e);
                    o.cssText ? (r.cssText = o.cssText, r.transformOrigin = o.transformOrigin) : ge(n).forEach(n => {
                        let i = o.getPropertyValue(n);
                        if ("font-size" === n && i.endsWith("px")) {
                            const e = Math.floor(parseFloat(i.substring(0, i.length - 2))) - .1;
                            i = `${e}px`
                        }
                        Se(e, HTMLIFrameElement) && "display" === n && "inline" === i && (i = "block"), "d" === n && t.getAttribute("d") && (i = `path(${t.getAttribute("d")})`), r.setProperty(n, i, o.getPropertyPriority(n))
                    })
                }(e, t, n), function(e, t, n) {
                    je(e, t, ":before", n), je(e, t, ":after", n)
                }(e, t, n), function(e, t) {
                    Se(e, HTMLTextAreaElement) && (t.innerHTML = e.value), Se(e, HTMLInputElement) && t.setAttribute("value", e.value)
                }(e, t), function(e, t) {
                    if (Se(e, HTMLSelectElement)) {
                        const n = t,
                            r = Array.from(n.children).find(t => e.value === t.getAttribute("value"));
                        r && r.setAttribute("selected", "")
                    }
                }(e, t)), t
            }
            async function We(e, t, n) {
                return n || !t.filter || t.filter(e) ? Promise.resolve(e).then(e => _e(e, t)).then(n => async function(e, t, n) {
                    var r, o;
                    if (De(t)) return t;
                    let i = [];
                    return i = Ee(e) && e.assignedNodes ? ye(e.assignedNodes()) : Se(e, HTMLIFrameElement) && (null === (r = e.contentDocument) || void 0 === r ? void 0 : r.body) ? ye(e.contentDocument.body.childNodes) : ye((null !== (o = e.shadowRoot) && void 0 !== o ? o : e).childNodes), 0 === i.length || Se(e, HTMLVideoElement) || await i.reduce((e, r) => e.then(() => We(r, n)).then(e => {
                        e && t.appendChild(e)
                    }), Promise.resolve()), t
                }(e, n, t)).then(n => Fe(e, n, t)).then(e => async function(e, t) {
                    const n = e.querySelectorAll ? e.querySelectorAll("use") : [];
                    if (0 === n.length) return e;
                    const r = {};
                    for (let i = 0; i < n.length; i++) {
                        const o = n[i].getAttribute("xlink:href");
                        if (o) {
                            const n = e.querySelector(o),
                                i = document.querySelector(o);
                            n || !i || r[o] || (r[o] = await We(i, t, !0))
                        }
                    }
                    const o = Object.values(r);
                    if (o.length) {
                        const t = "http://www.w3.org/1999/xhtml",
                            n = document.createElementNS(t, "svg");
                        n.setAttribute("xmlns", t), n.style.position = "absolute", n.style.width = "0", n.style.height = "0", n.style.overflow = "hidden", n.style.display = "none";
                        const r = document.createElementNS(t, "defs");
                        n.appendChild(r);
                        for (let e = 0; e < o.length; e++) r.appendChild(o[e]);
                        e.appendChild(n)
                    }
                    return e
                }(e, t)) : null
            }
            const Re = /url\((['"]?)([^'"]+?)\1\)/g,
                Ke = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,
                Ve = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
            async function Le(e, t, n, r, o) {
                try {
                    const i = n ? function(e, t) {
                            if (e.match(/^[a-z]+:\/\//i)) return e;
                            if (e.match(/^\/\//)) return window.location.protocol + e;
                            if (e.match(/^[a-z]+:/i)) return e;
                            const n = document.implementation.createHTMLDocument(),
                                r = n.createElement("base"),
                                o = n.createElement("a");
                            return n.head.appendChild(r), n.body.appendChild(o), t && (r.href = t), o.href = e, o.href
                        }(t, n) : t,
                        a = ke(t);
                    let s;
                    if (o) {
                        s = Ae(await o(i), a)
                    } else s = await He(i, a, r);
                    return e.replace(function(e) {
                        const t = e.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
                        return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`, "g")
                    }(t), `$1${s}$3`)
                } catch (i) {}
                return e
            }

            function Me(e) {
                return -1 !== e.search(Re)
            }
            async function ze(e, t, n) {
                if (!Me(e)) return e;
                const r = function(e, {
                        preferredFontFormat: t
                    }) {
                        return t ? e.replace(Ve, e => {
                            for (;;) {
                                const [n, , r] = Ke.exec(e) || [];
                                if (!r) return "";
                                if (r === t) return `src: ${n};`
                            }
                        }) : e
                    }(e, n),
                    o = function(e) {
                        const t = [];
                        return e.replace(Re, (e, n, r) => (t.push(r), e)), t.filter(e => !Ie(e))
                    }(r);
                return o.reduce((e, r) => e.then(e => Le(e, r, t, n)), Promise.resolve(r))
            }
            async function Ge(e, t, n) {
                var r;
                const o = null === (r = t.style) || void 0 === r ? void 0 : r.getPropertyValue(e);
                if (o) {
                    const r = await ze(o, null, n);
                    return t.style.setProperty(e, r, t.style.getPropertyPriority(e)), !0
                }
                return !1
            }
            async function $e(e, t) {
                Se(e, Element) && (await async function(e, t) {
                    await Ge("background", e, t) || await Ge("background-image", e, t), await Ge("mask", e, t) || await Ge("-webkit-mask", e, t) || await Ge("mask-image", e, t) || await Ge("-webkit-mask-image", e, t)
                }(e, t), await async function(e, t) {
                    const n = Se(e, HTMLImageElement);
                    if ((!n || Ie(e.src)) && (!Se(e, SVGImageElement) || Ie(e.href.baseVal))) return;
                    const r = n ? e.src : e.href.baseVal,
                        o = await He(r, ke(r), t);
                    await new Promise((r, i) => {
                        e.onload = r, e.onerror = t.onImageErrorHandler ? (...e) => {
                            try {
                                r(t.onImageErrorHandler(...e))
                            } catch (n) {
                                i(n)
                            }
                        } : i;
                        const a = e;
                        a.decode && (a.decode = r), "lazy" === a.loading && (a.loading = "eager"), n ? (e.srcset = "", e.src = o) : e.href.baseVal = o
                    })
                }(e, t), await async function(e, t) {
                    const n = ye(e.childNodes).map(e => $e(e, t));
                    await Promise.all(n).then(() => e)
                }(e, t))
            }
            const Ue = {};
            async function Je(e) {
                let t = Ue[e];
                if (null != t) return t;
                const n = await fetch(e);
                return t = {
                    url: e,
                    cssText: await n.text()
                }, Ue[e] = t, t
            }
            async function qe(e, t) {
                let n = e.cssText;
                const r = /url\(["']?([^"')]+)["']?\)/g,
                    o = (n.match(/url\([^)]+\)/g) || []).map(async o => {
                        let i = o.replace(r, "$1");
                        return i.startsWith("https://") || (i = new URL(i, e.url).href), Te(i, t.fetchRequestInit, ({
                            result: e
                        }) => (n = n.replace(o, `url(${e})`), [o, e]))
                    });
                return Promise.all(o).then(() => n)
            }

            function Xe(e) {
                if (null == e) return [];
                const t = [];
                let n = e.replace(/(\/\*[\s\S]*?\*\/)/gi, "");
                const r = new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
                for (;;) {
                    const e = r.exec(n);
                    if (null === e) break;
                    t.push(e[0])
                }
                n = n.replace(r, "");
                const o = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,
                    i = new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})", "gi");
                for (;;) {
                    let e = o.exec(n);
                    if (null === e) {
                        if (e = i.exec(n), null === e) break;
                        o.lastIndex = i.lastIndex
                    } else i.lastIndex = o.lastIndex;
                    t.push(e[0])
                }
                return t
            }
            async function Qe(e, t) {
                if (null == e.ownerDocument) throw new Error("Provided element is not within a Document");
                const n = ye(e.ownerDocument.styleSheets),
                    r = await async function(e, t) {
                        const n = [],
                            r = [];
                        return e.forEach(n => {
                            if ("cssRules" in n) try {
                                ye(n.cssRules || []).forEach((e, o) => {
                                    if (e.type === CSSRule.IMPORT_RULE) {
                                        let i = o + 1;
                                        const a = Je(e.href).then(e => qe(e, t)).then(e => Xe(e).forEach(e => {
                                            try {
                                                n.insertRule(e, e.startsWith("@import") ? i += 1 : n.cssRules.length)
                                            } catch (t) {
                                                console.error("Error inserting rule from remote css", {
                                                    rule: e,
                                                    error: t
                                                })
                                            }
                                        })).catch(e => {
                                            console.error("Error loading remote css", e.toString())
                                        });
                                        r.push(a)
                                    }
                                })
                            } catch (o) {
                                const i = e.find(e => null == e.href) || document.styleSheets[0];
                                null != n.href && r.push(Je(n.href).then(e => qe(e, t)).then(e => Xe(e).forEach(e => {
                                    i.insertRule(e, i.cssRules.length)
                                })).catch(e => {
                                    console.error("Error loading remote stylesheet", e)
                                })), console.error("Error inlining remote css file", o)
                            }
                        }), Promise.all(r).then(() => (e.forEach(e => {
                            if ("cssRules" in e) try {
                                ye(e.cssRules || []).forEach(e => {
                                    n.push(e)
                                })
                            } catch (t) {
                                console.error(`Error while reading CSS rules from ${e.href}`, t)
                            }
                        }), n))
                    }(n, t);
                return function(e) {
                    return e.filter(e => e.type === CSSRule.FONT_FACE_RULE).filter(e => Me(e.style.getPropertyValue("src")))
                }(r)
            }

            function Ye(e) {
                return e.trim().replace(/["']/g, "")
            }
            async function Ze(e, t) {
                const n = await Qe(e, t),
                    r = function(e) {
                        const t = new Set;
                        return function e(n) {
                            (n.style.fontFamily || getComputedStyle(n).fontFamily).split(",").forEach(e => {
                                t.add(Ye(e))
                            }), Array.from(n.children).forEach(t => {
                                t instanceof HTMLElement && e(t)
                            })
                        }(e), t
                    }(e);
                return (await Promise.all(n.filter(e => r.has(Ye(e.style.fontFamily))).map(e => {
                    const n = e.parentStyleSheet ? e.parentStyleSheet.href : null;
                    return ze(e.cssText, n, t)
                }))).join("\n")
            }
            async function et(e, t = {}) {
                const {
                    width: n,
                    height: r
                } = be(e, t), o = await We(e, t, !0);
                await async function(e, t) {
                    const n = null != t.fontEmbedCSS ? t.fontEmbedCSS : t.skipFonts ? null : await Ze(e, t);
                    if (n) {
                        const t = document.createElement("style"),
                            r = document.createTextNode(n);
                        t.appendChild(r), e.firstChild ? e.insertBefore(t, e.firstChild) : e.appendChild(t)
                    }
                }(o, t), await $e(o, t),
                    function(e, t) {
                        const {
                            style: n
                        } = e;
                        t.backgroundColor && (n.backgroundColor = t.backgroundColor), t.width && (n.width = `${t.width}px`), t.height && (n.height = `${t.height}px`);
                        const r = t.style;
                        null != r && Object.keys(r).forEach(e => {
                            n[e] = r[e]
                        })
                    }(o, t);
                return await we(o, n, r)
            }
            async function tt(e, t = {}) {
                const {
                    width: n,
                    height: r
                } = be(e, t), o = await et(e, t), i = await Be(o), a = document.createElement("canvas"), s = a.getContext("2d"), l = t.pixelRatio || function() {
                    let e, t;
                    try {
                        t = process
                    } catch (r) {}
                    const n = t && t.env ? t.env.devicePixelRatio : null;
                    return n && (e = parseInt(n, 10), Number.isNaN(e) && (e = 1)), e || window.devicePixelRatio || 1
                }(), u = t.canvasWidth || n, c = t.canvasHeight || r;
                return a.width = u * l, a.height = c * l, t.skipAutoScale || function(e) {
                    (e.width > ve || e.height > ve) && (e.width > ve && e.height > ve ? e.width > e.height ? (e.height *= ve / e.width, e.width = ve) : (e.width *= ve / e.height, e.height = ve) : e.width > ve ? (e.height *= ve / e.width, e.width = ve) : (e.width *= ve / e.height, e.height = ve))
                }(a), a.style.width = `${u}`, a.style.height = `${c}`, t.backgroundColor && (s.fillStyle = t.backgroundColor, s.fillRect(0, 0, a.width, a.height)), s.drawImage(i, 0, 0, a.width, a.height), a
            }
            async function nt(e, t = {}) {
                return (await tt(e, t)).toDataURL()
            }
            async function rt(e, t = {}) {
                const n = await tt(e, t),
                    r = await
                function(e, t = {}) {
                    return e.toBlob ? new Promise(n => {
                        e.toBlob(n, t.type ? t.type : "image/png", t.quality ? t.quality : 1)
                    }) : new Promise(n => {
                        const r = window.atob(e.toDataURL(t.type ? t.type : void 0, t.quality ? t.quality : void 0).split(",")[1]),
                            o = r.length,
                            i = new Uint8Array(o);
                        for (let e = 0; e < o; e += 1) i[e] = r.charCodeAt(e);
                        n(new Blob([i], {
                            type: t.type ? t.type : "image/png"
                        }))
                    })
                }(n);
                return r
            }

            function ot(e) {
                return ot = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ot(e)
            }
            var it, at;

            function st(e) {
                return function(e) {
                    if (Array.isArray(e)) return dt(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ct(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function lt(e) {
                if (null != e) {
                    var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"],
                        n = 0;
                    if (t) return t.call(e);
                    if ("function" == typeof e.next) return e;
                    if (!isNaN(e.length)) return {
                        next: function() {
                            return e && n >= e.length && (e = void 0), {
                                value: e && e[n++],
                                done: !e
                            }
                        }
                    }
                }
                throw new TypeError(ot(e) + " is not iterable")
            }

            function ut(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!n) {
                    if (Array.isArray(e) || (n = ct(e)) || t && e && "number" == typeof e.length) {
                        n && (e = n);
                        var r = 0,
                            o = function() {};
                        return {
                            s: o,
                            n: function() {
                                return r >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[r++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: o
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var i, a = !0,
                    s = !1;
                return {
                    s: function() {
                        n = n.call(e)
                    },
                    n: function() {
                        var e = n.next();
                        return a = e.done, e
                    },
                    e: function(e) {
                        s = !0, i = e
                    },
                    f: function() {
                        try {
                            a || null == n.return || n.return()
                        } finally {
                            if (s) throw i
                        }
                    }
                }
            }

            function ct(e, t) {
                if (e) {
                    if ("string" == typeof e) return dt(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? dt(e, t) : void 0
                }
            }

            function dt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function pt() {
                var e, t, n = "function" == typeof Symbol ? Symbol : {},
                    r = n.iterator || "@@iterator",
                    o = n.toStringTag || "@@toStringTag";

                function i(n, r, o, i) {
                    var l = r && r.prototype instanceof s ? r : s,
                        u = Object.create(l.prototype);
                    return ft(u, "_invoke", function(n, r, o) {
                        var i, s, l, u = 0,
                            c = o || [],
                            d = !1,
                            p = {
                                p: 0,
                                n: 0,
                                v: e,
                                a: f,
                                f: f.bind(e, 4),
                                d: function(t, n) {
                                    return i = t, s = 0, l = e, p.n = n, a
                                }
                            };

                        function f(n, r) {
                            for (s = n, l = r, t = 0; !d && u && !o && t < c.length; t++) {
                                var o, i = c[t],
                                    f = p.p,
                                    y = i[2];
                                n > 3 ? (o = y === r) && (l = i[(s = i[4]) ? 5 : (s = 3, 3)], i[4] = i[5] = e) : i[0] <= f && ((o = n < 2 && f < i[1]) ? (s = 0, p.v = r, p.n = i[1]) : f < y && (o = n < 3 || i[0] > r || r > y) && (i[4] = n, i[5] = r, p.n = y, s = 0))
                            }
                            if (o || n > 1) return a;
                            throw d = !0, r
                        }
                        return function(o, c, y) {
                            if (u > 1) throw TypeError("Generator is already running");
                            for (d && 1 === c && f(c, y), s = c, l = y;
                                (t = s < 2 ? e : l) || !d;) {
                                i || (s ? s < 3 ? (s > 1 && (p.n = -1), f(s, l)) : p.n = l : p.v = l);
                                try {
                                    if (u = 2, i) {
                                        if (s || (o = "next"), t = i[o]) {
                                            if (!(t = t.call(i, l))) throw TypeError("iterator result is not an object");
                                            if (!t.done) return t;
                                            l = t.value, s < 2 && (s = 0)
                                        } else 1 === s && (t = i.return) && t.call(i), s < 2 && (l = TypeError("The iterator does not provide a '" + o + "' method"), s = 1);
                                        i = e
                                    } else if ((t = (d = p.n < 0) ? l : n.call(r, p)) !== a) break
                                } catch (t) {
                                    i = e, s = 1, l = t
                                } finally {
                                    u = 1
                                }
                            }
                            return {
                                value: t,
                                done: d
                            }
                        }
                    }(n, o, i), !0), u
                }
                var a = {};

                function s() {}

                function l() {}

                function u() {}
                t = Object.getPrototypeOf;
                var c = [][r] ? t(t([][r]())) : (ft(t = {}, r, function() {
                        return this
                    }), t),
                    d = u.prototype = s.prototype = Object.create(c);

                function p(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, u) : (e.__proto__ = u, ft(e, o, "GeneratorFunction")), e.prototype = Object.create(d), e
                }
                return l.prototype = u, ft(d, "constructor", u), ft(u, "constructor", l), l.displayName = "GeneratorFunction", ft(u, o, "GeneratorFunction"), ft(d), ft(d, o, "Generator"), ft(d, r, function() {
                    return this
                }), ft(d, "toString", function() {
                    return "[object Generator]"
                }), (pt = function() {
                    return {
                        w: i,
                        m: p
                    }
                })()
            }

            function ft(e, t, n, r) {
                var o = Object.defineProperty;
                try {
                    o({}, "", {})
                } catch (e) {
                    o = 0
                }
                ft = function(e, t, n, r) {
                    if (t) o ? o(e, t, {
                        value: n,
                        enumerable: !r,
                        configurable: !r,
                        writable: !r
                    }) : e[t] = n;
                    else {
                        var i = function(t, n) {
                            ft(e, t, function(e) {
                                return this._invoke(t, n, e)
                            })
                        };
                        i("next", 0), i("throw", 1), i("return", 2)
                    }
                }, ft(e, t, n, r)
            }

            function yt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ht(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? yt(Object(n), !0).forEach(function(t) {
                        gt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function gt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ot(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != ot(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ot(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function mt(e, t, n, r, o, i, a) {
                try {
                    var s = e[i](a),
                        l = s.value
                } catch (e) {
                    return void n(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(r, o)
            }

            function bt(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise(function(r, o) {
                        var i = e.apply(t, n);

                        function a(e) {
                            mt(i, r, o, a, s, "next", e)
                        }

                        function s(e) {
                            mt(i, r, o, a, s, "throw", e)
                        }
                        a(void 0)
                    })
                }
            }
            var vt = (null === (it = window.navigator) || void 0 === it ? void 0 : it.userAgent.includes("AppleWebKit")) && !(null !== (at = window.navigator) && void 0 !== at && at.userAgent.includes("Chrome")) ? 3 : 1,
                Bt = function() {
                    var e = bt(pt().m(function e(t, n) {
                        var r, o, i, a, s;
                        return pt().w(function(e) {
                            for (;;) switch (e.n) {
                                case 0:
                                    return o = document.querySelector("link[data-wsdk-fonts]"), i = null !== (r = null == o ? void 0 : o.href) && void 0 !== r ? r : "", e.n = 1, fetch(i, {
                                        signal: n
                                    }).then(function(e) {
                                        return e.text()
                                    }).catch(function() {
                                        throw new Error("Failed to fetch: ".concat(i))
                                    });
                                case 1:
                                    return a = e.v, e.n = 2, xt(a, n);
                                case 2:
                                    return s = e.v, e.a(2, ht({
                                        width: t.clientWidth,
                                        height: t.scrollHeight,
                                        pixelRatio: 3
                                    }, s && {
                                        fontEmbedCSS: s
                                    }))
                            }
                        }, e)
                    }));
                    return function(t, n) {
                        return e.apply(this, arguments)
                    }
                }(),
                wt = function() {
                    var e = bt(pt().m(function e(t, n) {
                        var r, o, i;
                        return pt().w(function(e) {
                            for (;;) switch (e.n) {
                                case 0:
                                    return r = "", e.n = 1, Bt(t, n);
                                case 1:
                                    o = e.v, i = 0;
                                case 2:
                                    if (!(i < vt)) {
                                        e.n = 5;
                                        break
                                    }
                                    return e.n = 3, nt(t, o);
                                case 3:
                                    r = e.v;
                                case 4:
                                    i += 1, e.n = 2;
                                    break;
                                case 5:
                                    return e.a(2, r)
                            }
                        }, e)
                    }));
                    return function(t, n) {
                        return e.apply(this, arguments)
                    }
                }(),
                St = function() {
                    var e = bt(pt().m(function e(t, n) {
                        var r, o, i;
                        return pt().w(function(e) {
                            for (;;) switch (e.n) {
                                case 0:
                                    return r = null, e.n = 1, Bt(t, n);
                                case 1:
                                    o = e.v, i = 0;
                                case 2:
                                    if (!(i < vt)) {
                                        e.n = 5;
                                        break
                                    }
                                    return e.n = 3, rt(t, o);
                                case 3:
                                    r = e.v;
                                case 4:
                                    i += 1, e.n = 2;
                                    break;
                                case 5:
                                    return e.a(2, r)
                            }
                        }, e)
                    }));
                    return function(t, n) {
                        return e.apply(this, arguments)
                    }
                }(),
                xt = function() {
                    var e = bt(pt().m(function e(t, n) {
                        var r, o, i, a, s, l;
                        return pt().w(function(e) {
                            for (;;) switch (e.n) {
                                case 0:
                                    return r = t, e.n = 1, jt(t, n);
                                case 1:
                                    o = e.v, i = ut(o), e.p = 2, s = pt().m(function e() {
                                        var t, n, o, i, s, l;
                                        return pt().w(function(e) {
                                            for (;;) switch (e.n) {
                                                case 0:
                                                    return t = a.value, n = t.blob, o = t.fontUrl, i = t.fontFormat, e.n = 1, new Promise(function(e) {
                                                        var t = new FileReader;
                                                        t.onloadend = function() {
                                                            return e(String(t.result).split(",")[1])
                                                        }, t.readAsDataURL(n)
                                                    });
                                                case 1:
                                                    s = e.v, l = "data:application/font-".concat(i, ";base64,").concat(s), r = r.replace(o, '"'.concat(l, '"'));
                                                case 2:
                                                    return e.a(2)
                                            }
                                        }, e)
                                    }), i.s();
                                case 3:
                                    if ((a = i.n()).done) {
                                        e.n = 5;
                                        break
                                    }
                                    return e.d(lt(s()), 4);
                                case 4:
                                    e.n = 3;
                                    break;
                                case 5:
                                    e.n = 7;
                                    break;
                                case 6:
                                    e.p = 6, l = e.v, i.e(l);
                                case 7:
                                    return e.p = 7, i.f(), e.f(7);
                                case 8:
                                    return e.a(2, r)
                            }
                        }, e, null, [
                            [2, 6, 7, 8]
                        ])
                    }));
                    return function(t, n) {
                        return e.apply(this, arguments)
                    }
                }(),
                jt = function() {
                    var e = bt(pt().m(function e(t, n) {
                        var r, o, i, a, s, l;
                        return pt().w(function(e) {
                            for (;;) switch (e.n) {
                                case 0:
                                    if (r = st(t.matchAll(/url\((.*?)\)/g)), o = [], 0 !== r.length) {
                                        e.n = 1;
                                        break
                                    }
                                    return e.a(2, []);
                                case 1:
                                    i = ut(r), e.p = 2, s = pt().m(function e() {
                                        var t, r;
                                        return pt().w(function(e) {
                                            for (;;) switch (e.n) {
                                                case 0:
                                                    t = a.value, r = t[1].replace(/['"]/g, ""), o.push(fetch(r, {
                                                        signal: n
                                                    }).then(function(e) {
                                                        return e.blob()
                                                    }).then(function(e) {
                                                        return {
                                                            blob: e,
                                                            fontUrl: r,
                                                            fontFormat: r.endsWith(".woff2") ? "woff2" : "woff"
                                                        }
                                                    }).catch(function() {
                                                        throw new Error("Failed to fetch: ".concat(r))
                                                    }));
                                                case 1:
                                                    return e.a(2)
                                            }
                                        }, e)
                                    }), i.s();
                                case 3:
                                    if ((a = i.n()).done) {
                                        e.n = 5;
                                        break
                                    }
                                    return e.d(lt(s()), 4);
                                case 4:
                                    e.n = 3;
                                    break;
                                case 5:
                                    e.n = 7;
                                    break;
                                case 6:
                                    e.p = 6, l = e.v, i.e(l);
                                case 7:
                                    return e.p = 7, i.f(), e.f(7);
                                case 8:
                                    return e.n = 9, Promise.all(o);
                                case 9:
                                    return e.a(2, e.v)
                            }
                        }, e, null, [
                            [2, 6, 7, 8]
                        ])
                    }));
                    return function(t, n) {
                        return e.apply(this, arguments)
                    }
                }(),
                Ot = n(94204);

            function Ct(e) {
                return Ct = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ct(e)
            }

            function Pt() {
                var e, t, n = "function" == typeof Symbol ? Symbol : {},
                    r = n.iterator || "@@iterator",
                    o = n.toStringTag || "@@toStringTag";

                function i(n, r, o, i) {
                    var l = r && r.prototype instanceof s ? r : s,
                        u = Object.create(l.prototype);
                    return kt(u, "_invoke", function(n, r, o) {
                        var i, s, l, u = 0,
                            c = o || [],
                            d = !1,
                            p = {
                                p: 0,
                                n: 0,
                                v: e,
                                a: f,
                                f: f.bind(e, 4),
                                d: function(t, n) {
                                    return i = t, s = 0, l = e, p.n = n, a
                                }
                            };

                        function f(n, r) {
                            for (s = n, l = r, t = 0; !d && u && !o && t < c.length; t++) {
                                var o, i = c[t],
                                    f = p.p,
                                    y = i[2];
                                n > 3 ? (o = y === r) && (l = i[(s = i[4]) ? 5 : (s = 3, 3)], i[4] = i[5] = e) : i[0] <= f && ((o = n < 2 && f < i[1]) ? (s = 0, p.v = r, p.n = i[1]) : f < y && (o = n < 3 || i[0] > r || r > y) && (i[4] = n, i[5] = r, p.n = y, s = 0))
                            }
                            if (o || n > 1) return a;
                            throw d = !0, r
                        }
                        return function(o, c, y) {
                            if (u > 1) throw TypeError("Generator is already running");
                            for (d && 1 === c && f(c, y), s = c, l = y;
                                (t = s < 2 ? e : l) || !d;) {
                                i || (s ? s < 3 ? (s > 1 && (p.n = -1), f(s, l)) : p.n = l : p.v = l);
                                try {
                                    if (u = 2, i) {
                                        if (s || (o = "next"), t = i[o]) {
                                            if (!(t = t.call(i, l))) throw TypeError("iterator result is not an object");
                                            if (!t.done) return t;
                                            l = t.value, s < 2 && (s = 0)
                                        } else 1 === s && (t = i.return) && t.call(i), s < 2 && (l = TypeError("The iterator does not provide a '" + o + "' method"), s = 1);
                                        i = e
                                    } else if ((t = (d = p.n < 0) ? l : n.call(r, p)) !== a) break
                                } catch (t) {
                                    i = e, s = 1, l = t
                                } finally {
                                    u = 1
                                }
                            }
                            return {
                                value: t,
                                done: d
                            }
                        }
                    }(n, o, i), !0), u
                }
                var a = {};

                function s() {}

                function l() {}

                function u() {}
                t = Object.getPrototypeOf;
                var c = [][r] ? t(t([][r]())) : (kt(t = {}, r, function() {
                        return this
                    }), t),
                    d = u.prototype = s.prototype = Object.create(c);

                function p(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, u) : (e.__proto__ = u, kt(e, o, "GeneratorFunction")), e.prototype = Object.create(d), e
                }
                return l.prototype = u, kt(d, "constructor", u), kt(u, "constructor", l), l.displayName = "GeneratorFunction", kt(u, o, "GeneratorFunction"), kt(d), kt(d, o, "Generator"), kt(d, r, function() {
                    return this
                }), kt(d, "toString", function() {
                    return "[object Generator]"
                }), (Pt = function() {
                    return {
                        w: i,
                        m: p
                    }
                })()
            }

            function kt(e, t, n, r) {
                var o = Object.defineProperty;
                try {
                    o({}, "", {})
                } catch (e) {
                    o = 0
                }
                kt = function(e, t, n, r) {
                    if (t) o ? o(e, t, {
                        value: n,
                        enumerable: !r,
                        configurable: !r,
                        writable: !r
                    }) : e[t] = n;
                    else {
                        var i = function(t, n) {
                            kt(e, t, function(e) {
                                return this._invoke(t, n, e)
                            })
                        };
                        i("next", 0), i("throw", 1), i("return", 2)
                    }
                }, kt(e, t, n, r)
            }

            function It(e, t, n, r, o, i, a) {
                try {
                    var s = e[i](a),
                        l = s.value
                } catch (e) {
                    return void n(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(r, o)
            }

            function At(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise(function(r, o) {
                        var i = e.apply(t, n);

                        function a(e) {
                            It(i, r, o, a, s, "next", e)
                        }

                        function s(e) {
                            It(i, r, o, a, s, "throw", e)
                        }
                        a(void 0)
                    })
                }
            }

            function Tt(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, Ht(r.key), r)
                }
            }

            function Nt(e, t, n) {
                return (t = Ht(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Ht(e) {
                var t = function(e, t) {
                    if ("object" != Ct(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != Ct(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == Ct(t) ? t : t + ""
            }

            function _t(e, t, n) {
                (function(e, t) {
                    if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
                })(e, t), t.set(e, n)
            }

            function Et(e, t, n) {
                return e.set(Ft(e, t), n), n
            }

            function Dt(e, t) {
                return e.get(Ft(e, t))
            }

            function Ft(e, t, n) {
                if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
                throw new TypeError("Private element is not present on this object")
            }
            var Wt = "bet.png",
                Rt = new WeakMap,
                Kt = new WeakMap,
                Vt = new WeakMap,
                Lt = new WeakMap,
                Mt = new WeakMap,
                zt = new(function() {
                    return e = function e() {
                        var t = this;
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), _t(this, Rt, (0, pe.BX)({
                            isLoading: !1,
                            imageTarget: null,
                            isContentReady: !1,
                            onShareImage: void 0
                        })), _t(this, Kt, null), _t(this, Vt, ""), _t(this, Lt, 0), Nt(this, "setImageTarget", function(e) {
                            Dt(Rt, t).imageTarget = e ? (0, pe.KR)(e) : e
                        }), Nt(this, "setIsContentReady", function(e) {
                            Dt(Rt, t).isContentReady = e
                        }), Nt(this, "setShareImageCallback", function(e) {
                            Dt(Rt, t).onShareImage = e
                        }), Nt(this, "prepareMobileImage", At(Pt().m(function e() {
                            var n, r, o, i, a, s, l;
                            return Pt().w(function(e) {
                                for (;;) switch (e.n) {
                                    case 0:
                                        if (p.Xb && Dt(Rt, t).isContentReady) {
                                            e.n = 1;
                                            break
                                        }
                                        return e.a(2);
                                    case 1:
                                        if (Dt(Mt, t).call(t), Et(Kt, t, new AbortController), n = Dt(Lt, t) + 1, Et(Lt, t, n), Dt(Rt, t).imageTarget) {
                                            e.n = 2;
                                            break
                                        }
                                        return e.a(2);
                                    case 2:
                                        if (Dt(Rt, t).isLoading = !0, e.p = 3, !Dt(Rt, t).onShareImage) {
                                            e.n = 5;
                                            break
                                        }
                                        return o = Et, i = Vt, a = t, e.n = 4, wt(Dt(Rt, t).imageTarget, Dt(Kt, t).signal);
                                    case 4:
                                        return s = e.v, o(i, a, s), e.a(2);
                                    case 5:
                                        return e.n = 6, St(Dt(Rt, t).imageTarget, Dt(Kt, t).signal);
                                    case 6:
                                        if (r = e.v) {
                                            e.n = 7;
                                            break
                                        }
                                        return e.a(2);
                                    case 7:
                                        Et(Vt, t, new File([r], Wt, {
                                            type: "image/png"
                                        })), e.n = 9;
                                        break;
                                    case 8:
                                        e.p = 8, l = e.v, console.error(l);
                                    case 9:
                                        return e.p = 9, n !== Dt(Lt, t) || (Dt(Rt, t).isLoading = !1), e.f(9);
                                    case 10:
                                        return e.a(2)
                                }
                            }, e, null, [
                                [3, 8, 9, 10]
                            ])
                        }))), _t(this, Mt, function() {
                            var e;
                            Dt(Rt, t).isLoading = !1, Et(Vt, t, ""), null === (e = Dt(Kt, t)) || void 0 === e || e.abort()
                        }), Nt(this, "shareImage", function() {
                            var e, n;
                            Dt(Vt, t) instanceof File ? navigator.share({
                                files: [Dt(Vt, t)]
                            }).catch(function(e) {
                                return console.error(e)
                            }) : null === (e = (n = Dt(Rt, t)).onShareImage) || void 0 === e || e.call(n, Dt(Vt, t))
                        }), Nt(this, "downloadImage", At(Pt().m(function e() {
                            var n, r;
                            return Pt().w(function(e) {
                                for (;;) switch (e.n) {
                                    case 0:
                                        if (Dt(Rt, t).imageTarget) {
                                            e.n = 1;
                                            break
                                        }
                                        return e.a(2);
                                    case 1:
                                        return Dt(Rt, t).isLoading = !0, e.n = 2, wt(Dt(Rt, t).imageTarget);
                                    case 2:
                                        n = e.v, Dt(Rt, t).isLoading = !1, (r = document.createElement("a")).download = Wt, r.href = n, r.click();
                                    case 3:
                                        return e.a(2)
                                }
                            }, e)
                        })))
                    }, (t = [{
                        key: "isContentReady",
                        get: function() {
                            return Dt(Rt, this).isContentReady
                        }
                    }, {
                        key: "useSnap",
                        value: function() {
                            return (0, Ot.s)(Dt(Rt, this))
                        }
                    }]) && Tt(e.prototype, t), n && Tt(e, n), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, t, n
                }());

            function Gt(e) {
                return Gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Gt(e)
            }

            function $t(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Ut(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? $t(Object(n), !0).forEach(function(t) {
                        Jt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $t(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Jt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Gt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Gt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Gt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var qt = function(e) {
                    return p.Xb ? (0, U.jsx)(Xt, Ut({}, e)) : (0, U.jsx)(Qt, Ut({}, e))
                },
                Xt = function(e) {
                    var t = e.bet,
                        n = zt.useSnap().isLoading || !(0, $.Av)(t);
                    return (0, U.jsx)(H, {
                        disabled: n,
                        onClick: function() {
                            zt.shareImage()
                        },
                        children: n ? (0, U.jsx)(W, {}) : (0, U.jsxs)(o.Fragment, {
                            children: [(0, U.jsx)(B.Jg, {
                                iconName: "Sharing"
                            }), (0, U.jsx)(a.K, {
                                messageKey: "shareScreenshot"
                            })]
                        })
                    })
                },
                Qt = function(e) {
                    var t = e.bet,
                        n = zt.useSnap().isLoading || !(0, $.Av)(t);
                    return (0, U.jsx)(H, {
                        onClick: function() {
                            zt.downloadImage()
                        },
                        disabled: n,
                        children: n ? (0, U.jsx)(W, {}) : (0, U.jsxs)(o.Fragment, {
                            children: [(0, U.jsx)(B.Jg, {
                                iconName: "Download"
                            }), (0, U.jsx)(a.K, {
                                messageKey: "downloadScreenshot"
                            })]
                        })
                    })
                };

            function Yt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Zt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Zt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Zt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var en = "BetShareImage",
                tn = function(e) {
                    var t = e.trigger,
                        n = e.bet,
                        c = e.skipHidingOffers,
                        y = r.V.overlay.useSnap().overlayOffset,
                        h = (0, o.useRef)(null),
                        g = (0, o.useRef)(null),
                        m = Yt((0, o.useState)(!1), 2),
                        b = m[0],
                        v = m[1],
                        B = Yt((0, o.useState)(!1), 2),
                        T = B[0],
                        N = B[1],
                        H = (0, o.useContext)(d.rq).onShareImage,
                        _ = (0, l.w$)(),
                        D = (0, l.lX)().includes(u.I9.Image) && p.Yk,
                        F = function() {
                            v(!1), zt.setIsContentReady(!1), l.XF.methods.remove(en)
                        };
                    if ((0, i.Ls)([g], function(e) {
                            e.preventDefault(), F()
                        }), (0, o.useEffect)(function() {
                            zt.setShareImageCallback(H)
                        }, [H]), !D && !H) return null;
                    return (0, U.jsxs)(o.Fragment, {
                        children: [(0, o.cloneElement)(t, {
                            ref: h,
                            onClick: function() {
                                var e, n;
                                null === (e = (n = t.props).onClick) || void 0 === e || e.call(n), v(!0), l.XF.methods.add(en)
                            }
                        }), b ? (0, U.jsx)(s.ZL, {
                            portalRef: h.current,
                            children: (0, U.jsx)(w, {
                                offset: y,
                                children: (0, U.jsxs)(S, {
                                    ref: g,
                                    children: [(0, U.jsxs)(j, {
                                        children: [(0, U.jsx)(O, {
                                            children: (0, U.jsx)(a.K, {
                                                messageKey: "Share"
                                            })
                                        }), (0, U.jsxs)(C, {
                                            children: [(0, U.jsxs)(P, {
                                                children: [(0, U.jsx)(I, {
                                                    children: (0, U.jsx)(a.K, {
                                                        messageKey: "hideAmounts"
                                                    })
                                                }), (0, U.jsx)(k, {
                                                    checked: T,
                                                    onChange: function() {
                                                        N(function(e) {
                                                            return !e
                                                        }), zt.prepareMobileImage()
                                                    }
                                                })]
                                            }), (0, U.jsx)(A, {
                                                iconName: "Close",
                                                onClick: F
                                            })]
                                        })]
                                    }), (0, U.jsx)(x, {
                                        ref: zt.setImageTarget,
                                        $logo: _,
                                        children: (0, f.Av)(n) ? (0, U.jsx)(o.Suspense, {
                                            fallback: (0, U.jsx)(on, {
                                                bet: n,
                                                hideAmounts: T
                                            }),
                                            children: (0, U.jsx)(nn, {
                                                bet: n,
                                                hideAmounts: T,
                                                skipHidingOffers: c
                                            })
                                        }) : (0, U.jsx)(on, {
                                            bet: n,
                                            hideAmounts: T
                                        })
                                    }), (0, U.jsxs)(E, {
                                        children: [f.nG.includes(n.status) ? (0, U.jsx)(J, {
                                            bet: n
                                        }) : null, (0, U.jsx)(qt, {
                                            bet: n
                                        })]
                                    })]
                                })
                            })
                        }) : null]
                    })
                },
                nn = function(e) {
                    var t = e.bet,
                        n = e.skipHidingOffers,
                        r = e.hideAmounts;
                    return (0, o.useEffect)(function() {
                        zt.isContentReady || (zt.setIsContentReady(!0), zt.prepareMobileImage())
                    }, []), (0, U.jsxs)(y.gt, {
                        children: [(0, U.jsxs)(o.Fragment, {
                            children: [(0, U.jsx)(oe, {
                                bet: t,
                                showOpenIndicator: !1,
                                skipSuspense: !0
                            }), (0, U.jsx)(de, {
                                bet: t,
                                skipHidingOffers: Boolean(n),
                                showDate: !1,
                                skipSuspense: !0
                            })]
                        }), (0, U.jsx)(rn, {
                            bet: t,
                            hideAmounts: r
                        })]
                    })
                },
                rn = function(e) {
                    var t = e.bet,
                        n = e.hideAmounts,
                        r = Yt((0, o.useState)(!0), 2),
                        i = r[0],
                        s = r[1],
                        l = i ? t.id : "*".repeat(String(t.id).length);
                    return (0, U.jsxs)(o.Fragment, {
                        children: [(0, U.jsx)(R, {
                            children: (0, U.jsx)(h.td, {
                                bet: t,
                                hideAmounts: n
                            })
                        }), (0, U.jsx)(y.iF, {}), (0, U.jsxs)(y.xY, {
                            children: [(0, U.jsx)(y.s5, {
                                children: (0, c.po)(t.createdDate, u.nY.DateFullTime)
                            }), (0, U.jsxs)(K, {
                                children: [(0, U.jsx)(a.K, {
                                    messageKey: "ID"
                                }), ": ", (0, U.jsx)(L, {
                                    "data-show": i,
                                    children: l
                                }), (0, U.jsx)(V, {
                                    iconName: i ? "PasswordHide" : "PasswordView",
                                    onClick: function() {
                                        s(function(e) {
                                            return !e
                                        }), zt.prepareMobileImage()
                                    }
                                })]
                            })]
                        })]
                    })
                },
                on = function(e) {
                    var t = e.bet,
                        n = e.hideAmounts;
                    return (0, U.jsx)(y.gt, {
                        children: (0, U.jsx)(rn, {
                            bet: t,
                            hideAmounts: n
                        })
                    })
                };

            function an(e) {
                return an = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, an(e)
            }

            function sn(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ln(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? sn(Object(n), !0).forEach(function(t) {
                        un(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : sn(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function un(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != an(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != an(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == an(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var cn = function(e, t) {
                return {
                    BetShareImage: ln({
                        paddingVertical: 40,
                        paddingHorizontal: 40,
                        background: e.palette.primary.main,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, "24px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "26px"],
                        borderColor: "unset",
                        boxShadow: "unset",
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 0,
                        backgroundLogo: e.palette.secondary.main,
                        textTransform: "uppercase",
                        width: 380
                    }, t.BetShareImage),
                    BetShareImageHeader: ln({
                        background: e.palette.primary.light,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, "16px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "17px"],
                        paddingHorizontal: 12,
                        paddingVertical: 12
                    }, t.BetShareImageHeader),
                    BetShareImageHeaderSwitch: ln({
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, "14px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "15px"]
                    }, t.BetShareImageHeaderSwitch),
                    BetShareImageButtons: ln({
                        paddingVertical: 16,
                        paddingHorizontal: 16,
                        background: e.palette.background.default,
                        spacing: 12
                    }, t.BetShareImageButtons),
                    BetShareImageButton: ln(ln({}, m.Wv), {}, {
                        background: e.palette.primary.main,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "17px"],
                        paddingHorizontal: 12,
                        paddingVertical: 12,
                        spacing: 8,
                        borderRadius: e.shape.borderRadius,
                        iconColor: e.palette.text.primary
                    }, t.BetShareImageButton),
                    BetShareImageButtonHovered: ln(ln({}, m.HR), {}, {
                        background: e.palette.primary.main,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "17px"],
                        paddingHorizontal: 12,
                        paddingVertical: 12,
                        spacing: 8,
                        iconColor: e.palette.text.primary
                    }, t.BetShareImageButtonHovered),
                    BetShareImageCopyButton: ln(ln({}, m.Wv), {}, {
                        background: e.palette.primary.main,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "17px"],
                        paddingHorizontal: 12,
                        paddingVertical: 12,
                        spacing: 8,
                        borderRadius: e.shape.borderRadius,
                        iconColor: e.palette.text.primary
                    }, t.BetShareImageCopyButton),
                    BetShareImageCopyButtonHovered: ln(ln({}, m.HR), {}, {
                        background: e.palette.primary.main,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "17px"],
                        paddingHorizontal: 12,
                        paddingVertical: 12,
                        spacing: 8,
                        iconColor: e.palette.text.primary
                    }, t.BetShareImageCopyButtonHovered),
                    BetShareImageSwitch: {
                        paddingVertical: 2,
                        paddingHorizontal: 2,
                        background: "hsl(80 0% 80%)"
                    },
                    BetShareImageSwitchActive: ln({
                        background: e.palette.secondary.main
                    }, t.BetShareImageSwitchActive),
                    BetShareImageSwitchThumb: ln({
                        height: 15,
                        background: "hsl(0 0% 100%)"
                    }, t.BetShareImageSwitchThumb),
                    BetShareImageSwitchThumbActive: ln({
                        background: "hsl(0 0% 100%)"
                    }, t.BetShareImageSwitchThumbActive)
                }
            }
        },
        21974: (e, t, n) => {
            n.d(t, {
                zz: () => Be,
                uU: () => xe,
                KM: () => Pe,
                O: () => _e,
                gt: () => B,
                qq: () => ie,
                bT: () => re,
                XE: () => se,
                iF: () => S,
                vQ: () => te,
                xY: () => w,
                cF: () => ve,
                NT: () => ye,
                AE: () => ee,
                xV: () => ge,
                mA: () => he,
                jB: () => ne,
                R9: () => ae,
                ue: () => T,
                m9: () => Ae,
                o4: () => Ne,
                tJ: () => Te,
                Ld: () => me,
                BO: () => Se,
                IL: () => we,
                M1: () => oe,
                OV: () => be,
                s9: () => C,
                OH: () => He,
                s5: () => Z,
                Be: () => O,
                OJ: () => x,
                cA: () => A,
                NA: () => X,
                _s: () => de,
                Uj: () => pe,
                V1: () => ce,
                ji: () => le,
                DU: () => Q,
                F5: () => E,
                ZP: () => _,
                qQ: () => H,
                fu: () => N,
                h7: () => fe,
                mP: () => Ce,
                CR: () => z,
                Dp: () => M,
                f7: () => U,
                te: () => G,
                sc: () => q,
                z2: () => J,
                Hx: () => ke,
                $p: () => ue,
                GL: () => W,
                Vn: () => j,
                I1: () => R,
                TA: () => Y,
                HT: () => k,
                Ox: () => L,
                u9: () => F,
                HN: () => Ie,
                z: () => K,
                NN: () => P,
                a: () => I,
                oU: () => $
            });
            var r = n(24662),
                o = n(72656),
                i = n(131),
                a = n(59349),
                s = n(23888),
                l = n(14041),
                u = n(19100),
                c = n(31085);

            function d(e) {
                return d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, d(e)
            }

            function p(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function f(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? p(Object(n), !0).forEach(function(t) {
                        y(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function y(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != d(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != d(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == d(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return g(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function g(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var m = (0, l.forwardRef)(function(e, t) {
                    var n = h((0, l.useState)(!1), 2),
                        r = n[0],
                        o = n[1],
                        i = u.V.options.useOptions("iconOverrideOptions");
                    return r || null == i || !i.iconName.betShare ? (0, c.jsx)(we, f(f({}, e), {}, {
                        ref: t,
                        iconName: "Share"
                    })) : (0, c.jsx)("img", f(f({}, e), {}, {
                        ref: t,
                        src: null == i ? void 0 : i.iconName.betShare,
                        loading: "lazy",
                        alt: "betShare",
                        onError: function() {
                            return o(!0)
                        }
                    }))
                }),
                b = n(52554),
                v = n(39303),
                B = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxContainer",
                    componentId: "sc-lu4hpj-0"
                })(["display:grid;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["background:", ";color:", ";grid-gap:", ";", " ", " box-shadow:", ";"], null == t ? void 0 : t.background, null == t ? void 0 : t.color, (0, a.o$)(null == t ? void 0 : t.spacing), a.se.getBorderStyles(t), a.se.getFontStyles(null == t ? void 0 : t.font), null == t ? void 0 : t.boxShadow)
                }),
                w = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxFooterContainer",
                    componentId: "sc-lu4hpj-1"
                })(["display:grid;grid-gap:4px;grid-template-columns:auto auto;justify-content:space-between;user-select:text;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["", ""], a.se.getPaddingStyles(t))
                }),
                S = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxDivider",
                    componentId: "sc-lu4hpj-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetBoxDivider;
                    return (0, r.AH)(["", " background:", ";"], a.se.getSizeStyles(t), null == t ? void 0 : t.background)
                }),
                x = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetSelectionsContainer",
                    componentId: "sc-lu4hpj-3"
                })(["display:grid;grid-gap:2px;"]),
                j = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__TotoCampaignDescription",
                    componentId: "sc-lu4hpj-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBoxMarketName;
                    return (0, r.AH)(["color:", ";", ""], null == t ? void 0 : t.color, a.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                O = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetSelectionContainer",
                    componentId: "sc-lu4hpj-5"
                })(["display:grid;grid-gap:8px;grid-template-columns:1fr auto;cursor:auto;pointer-events:none;&[data-clickable='true']{cursor:pointer;pointer-events:all;}", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBox;
                    return (0, r.AH)(["background:", ";", " ", ""], null == t ? void 0 : t.background, a.se.getPaddingStyles(t), a.se.getBorderStyles(t))
                }),
                C = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxTitleWrapper",
                    componentId: "sc-lu4hpj-6"
                })(["display:flex;gap:8px;justify-content:space-between;align-items:center;min-width:0;"]),
                P = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__TypeAndStatusWrapper",
                    componentId: "sc-lu4hpj-7"
                })(["display:flex;align-items:center;gap:8px;flex-grow:1;min-width:0;svg{flex-shrink:0;}"]),
                k = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__TotoLabel",
                    componentId: "sc-lu4hpj-8"
                })(["", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.BetBox,
                        i = n.BetStatus,
                        s = n.BetStatusToto;
                    return (0, r.AH)(["text-transform:", ";background:", ";color:", ";", ";", ";", " ", ""], null == i ? void 0 : i.textTransform, null == s ? void 0 : s.background, null !== (t = null == s ? void 0 : s.color) && void 0 !== t ? t : null == i ? void 0 : i.color, a.se.getPaddingStyles(i), a.se.getBorderStyles(s), !(null != s && s.color) && (0, r.AH)(["border:1px solid ", ";color:inherit;"], null == o ? void 0 : o.color), null != i && i.font ? (0, r.AH)(["", ";"], a.se.getFontStyles(null == i ? void 0 : i.font)) : (0, r.AH)(["font-size:12px;font-weight:600;"]))
                }),
                I = (0, r.Ay)(P).withConfig({
                    displayName: "BetBoxstyled__TypeContainer",
                    componentId: "sc-lu4hpj-9"
                })([""]),
                A = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetTitle",
                    componentId: "sc-lu4hpj-10"
                })(["", ""], a.se.getClippedTextStyles()),
                T = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxSelectionCount",
                    componentId: "sc-lu4hpj-11"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetBoxSelectionCount;
                    return (0, r.AH)(["", ";color:", ";", " background:", ";", ""], a.se.getPaddingStyles(t), null == t ? void 0 : t.color, a.se.getFontStyles(null == t ? void 0 : t.font), null == t ? void 0 : t.background, a.se.getBorderStyles(t))
                }),
                N = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__EventNameWrapper",
                    componentId: "sc-lu4hpj-12"
                })(["display:grid;grid-gap:8px;"]),
                H = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__EventNameWithIconWrapper",
                    componentId: "sc-lu4hpj-13"
                })(["display:flex;gap:4px;"]),
                _ = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__EventNameContainer",
                    componentId: "sc-lu4hpj-14"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBoxEventName;
                    return (0, r.AH)(["color:", ";", ""], null == t ? void 0 : t.color, a.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                E = (0, r.Ay)(_).withConfig({
                    displayName: "BetBoxstyled__EventExtraInfo",
                    componentId: "sc-lu4hpj-15"
                })([""]),
                D = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBuilderOddsWrapper",
                    componentId: "sc-lu4hpj-16"
                })(["display:grid;grid-gap:4px;"]),
                F = (0, r.Ay)(D).withConfig({
                    displayName: "BetBoxstyled__TotoOddsWrapper",
                    componentId: "sc-lu4hpj-17"
                })(["grid-column:span 2;"]),
                W = (0, r.Ay)(b.Jg).withConfig({
                    displayName: "BetBoxstyled__TotalGoalRangeIcon",
                    componentId: "sc-lu4hpj-18"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetBoxTgg;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                R = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__TotoCampaignDivider",
                    componentId: "sc-lu4hpj-19"
                })(["grid-column:1 / -1;", ""], function(e) {
                    var t = e.theme.preset.BetBoxDivider;
                    return (0, r.AH)(["height:", ";background:", ";"], (0, a.o$)(null == t ? void 0 : t.height), null == t ? void 0 : t.background)
                }),
                K = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__TotoTotalGoalRange",
                    componentId: "sc-lu4hpj-20"
                })(["display:grid;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBoxMarketName;
                    return (0, r.AH)(["color:", ";", ""], null == t ? void 0 : t.color, a.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                V = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBuilderOdd",
                    componentId: "sc-lu4hpj-21"
                })(["display:grid;grid-gap:8px;border-radius:4px;border-left-width:2px;border-left-style:solid;", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.BetSelectionBoxOddName,
                        i = n.BetSelectionBoxBetBuilder;
                    return (0, r.AH)(["border-inline-start-color:", ";", ";padding-left:8px;"], null !== (t = null == i ? void 0 : i.borderColor) && void 0 !== t ? t : null == o ? void 0 : o.color, a.se.getPaddingStyles({
                        paddingVertical: 4
                    }))
                }),
                L = (0, r.Ay)(V).withConfig({
                    displayName: "BetBoxstyled__TotoOdd",
                    componentId: "sc-lu4hpj-22"
                })([""]),
                M = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__MarketNameWrapper",
                    componentId: "sc-lu4hpj-23"
                })(["display:flex;gap:8px;justify-items:start;align-items:center;"]),
                z = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__MarketName",
                    componentId: "sc-lu4hpj-24"
                })(["display:flex;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBoxMarketName;
                    return (0, r.AH)(["color:", ";", ""], null == t ? void 0 : t.color, a.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                G = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__OddNameList",
                    componentId: "sc-lu4hpj-25"
                })(["display:flex;flex-wrap:wrap;gap:8px;align-items:center;"]),
                $ = function(e, t) {
                    var n = t.preset,
                        r = n.BetSelectionBoxOddName,
                        i = n.BetSelectionBoxWin,
                        a = n.BetSelectionBoxLost;
                    return e === o.oQ.Win ? null == i ? void 0 : i.color : e === o.oQ.Lost ? null == a ? void 0 : a.color : null == r ? void 0 : r.color
                },
                U = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__OddName",
                    componentId: "sc-lu4hpj-26"
                })(["display:flex;gap:8px;", ""], function(e) {
                    var t = e.theme,
                        n = e.status,
                        o = t.preset.BetSelectionBoxOddName;
                    return (0, r.AH)(["color:", ";", " &[data-is-cast='true']{grid-column:span 2;}"], $(n, t), a.se.getFontStyles(null == o ? void 0 : o.font))
                }),
                J = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__OddValue",
                    componentId: "sc-lu4hpj-27"
                })(["text-align:end;", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBoxOddValue;
                    return (0, r.AH)(["color:", ";", ""], null == t ? void 0 : t.color, a.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                q = (0, r.Ay)(J).withConfig({
                    displayName: "BetBoxstyled__OddStrikethroughValue",
                    componentId: "sc-lu4hpj-28"
                })(["text-decoration:line-through;", ";"], function(e) {
                    var t = e.theme.preset.BetSelectionBoxOddPreBoostedValue;
                    return (0, r.AH)(["", ";"], a.se.getTextStyles(t))
                }),
                X = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BoostedPriceContainer",
                    componentId: "sc-lu4hpj-29"
                })(["display:grid;grid-auto-flow:column;align-items:center;justify-content:end;align-self:start;gap:4px;"]),
                Q = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__EventDate",
                    componentId: "sc-lu4hpj-30"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBoxEventDate;
                    return (0, r.AH)(["color:", ";", ""], null == t ? void 0 : t.color, a.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Y = (0, r.Ay)(Q).withConfig({
                    displayName: "BetBoxstyled__TotoEventDate",
                    componentId: "sc-lu4hpj-31"
                })(["grid-column:1 / -1;"]),
                Z = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetDate",
                    componentId: "sc-lu4hpj-32"
                })(["display:grid;grid-auto-flow:column;grid-column-gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BetBoxDate;
                    return (0, r.AH)(["", ""], a.se.getTextStyles(t))
                }),
                ee = (0, r.Ay)(i.QE).withConfig({
                    displayName: "BetBoxstyled__BetBoxOpenIndicator",
                    componentId: "sc-lu4hpj-33"
                })([""]),
                te = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxFooterButtons",
                    componentId: "sc-lu4hpj-34"
                })(["display:grid;grid-auto-flow:column;grid-column-gap:13px;align-items:center;"]),
                ne = (0, r.Ay)(b.Jg).withConfig({
                    displayName: "BetBoxstyled__BetBoxPrintIcon",
                    componentId: "sc-lu4hpj-35"
                })(["width:16px;height:16px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                re = (0, r.Ay)(b.Jg).withConfig({
                    displayName: "BetBoxstyled__BetBoxCopyIcon",
                    componentId: "sc-lu4hpj-36"
                })(["width:26px;height:16px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                oe = (0, r.Ay)(b.Jg).withConfig({
                    displayName: "BetBoxstyled__BetBoxShareKebabIcon",
                    componentId: "sc-lu4hpj-37"
                })(["width:26px;height:16px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                ie = (0, r.Ay)(b.Jg).withConfig({
                    displayName: "BetBoxstyled__BetBoxCopiedIcon",
                    componentId: "sc-lu4hpj-38"
                })(["width:26px;height:16px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                ae = (0, r.Ay)(b.Jg).withConfig({
                    displayName: "BetBoxstyled__BetBoxPrintSelectionIcon",
                    componentId: "sc-lu4hpj-39"
                })(["width:26px;height:16px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                se = (0, r.Ay)(b.Jg).withConfig({
                    displayName: "BetBoxstyled__BetBoxDeleteIcon",
                    componentId: "sc-lu4hpj-40"
                })(["width:16px;height:16px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                le = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__CompetitorsWrapper",
                    componentId: "sc-lu4hpj-41"
                })(["display:grid;grid-auto-flow:column;grid-gap:8px;grid-template-columns:1fr max-content 1fr;align-items:start;", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBoxEventName;
                    return (0, r.AH)(["color:", ";", ""], null == t ? void 0 : t.color, a.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                ue = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__Score",
                    componentId: "sc-lu4hpj-42"
                })([""]),
                ce = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__CompetitorsContainer",
                    componentId: "sc-lu4hpj-43"
                })(["display:flex;gap:4px;"]),
                de = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__CompetitorName",
                    componentId: "sc-lu4hpj-44"
                })(["", ""], function(e) {
                    var t = e.isLast;
                    return (0, r.AH)(["", ""], t && (0, r.AH)(["text-align:right;"]))
                }),
                pe = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__CompetitorPitcher",
                    componentId: "sc-lu4hpj-45"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBoxPitcher;
                    return (0, r.AH)(["", ""], a.se.getTextStyles(t))
                }),
                fe = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__LiveIndicatorContainer",
                    componentId: "sc-lu4hpj-46"
                })(["display:flex;justify-self:start;align-items:center;gap:4px;"]),
                ye = (0, r.Ay)(i.eB.Header).withConfig({
                    displayName: "BetBoxstyled__BetBoxHeaderContainer",
                    componentId: "sc-lu4hpj-47"
                })(["border:none;background:transparent;padding:0;"]),
                he = (0, r.Ay)(i.eB.Options).withConfig({
                    displayName: "BetBoxstyled__BetBoxOptionsContainer",
                    componentId: "sc-lu4hpj-48"
                })(["z-index:3;display:grid;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.BetBoxOptions;
                    return (0, r.AH)(["grid-row-gap:", ";background:", ";", " box-shadow:", ";"], (0, a.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, a.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                ge = (0, r.Ay)(i.eB.Option).withConfig({
                    displayName: "BetBoxstyled__BetBoxOptionContainer",
                    componentId: "sc-lu4hpj-49"
                })(["border:none;width:100%;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetBoxOption,
                        o = t.BetBoxOptions,
                        i = t.BetBoxOptionHovered;
                    return (0, r.AH)(["", " ", " color:", ";background:", ";", " box-shadow:", ";text-shadow:", ";&:hover{color:", ";background:", ";box-shadow:", ";text-shadow:", ";}"], a.se.getClippedTextStyles(), a.se.getPaddingStyles(n), (null == o ? void 0 : o.color) || (null == n ? void 0 : n.color), null == n ? void 0 : n.background, a.se.getFontStyles(null == o ? void 0 : o.font), null == n ? void 0 : n.boxShadow, null == n ? void 0 : n.textShadow, null == i ? void 0 : i.color, null == i ? void 0 : i.background, null == i ? void 0 : i.boxShadow, null == i ? void 0 : i.textShadow)
                }),
                me = (0, r.Ay)(i.eB.Header).withConfig({
                    displayName: "BetBoxstyled__BetBoxShareHeader",
                    componentId: "sc-lu4hpj-50"
                })(["border:none;background:transparent;padding:0;"]),
                be = (0, r.Ay)(i.eB.Options).withConfig({
                    displayName: "BetBoxstyled__BetBoxShareOptions",
                    componentId: "sc-lu4hpj-51"
                })(["display:grid;grid-auto-flow:column;gap:10px;padding:9.5px;", ""], function(e) {
                    var t = e.theme.preset.BetBoxShareOptions;
                    return (0, r.AH)(["", " grid-gap:", ";background:", ";box-shadow:", ";"], a.se.getBorderStyles(t), (0, a.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow)
                }),
                ve = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxGuidePricesWrapper",
                    componentId: "sc-lu4hpj-52"
                })(["display:grid;grid-column:span 2;grid-row-gap:4px;"]),
                Be = (0, r.Ay)(b.Jg).withConfig({
                    displayName: "BetBoxstyled__BetBoxBankerSelected",
                    componentId: "sc-lu4hpj-53"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSelectionBoxEventName;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                we = (0, r.Ay)(b.Jg).withConfig({
                    displayName: "BetBoxstyled__BetBoxShareImageIcon",
                    componentId: "sc-lu4hpj-54"
                })(["cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                Se = (0, r.Ay)(m).withConfig({
                    displayName: "BetBoxstyled__BetBoxShareIcon",
                    componentId: "sc-lu4hpj-55"
                })(["cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;width:16px;height:16px;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                xe = r.Ay.button.withConfig({
                    displayName: "BetBoxstyled__BetBoxBetReuseButton",
                    componentId: "sc-lu4hpj-56"
                })(["cursor:pointer;grid-column:1 / -1;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetBoxBetReuseButton,
                        o = t.BetBoxBetReuseButtonHovered;
                    return (0, r.AH)(["", ";"], a.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                je = (0, r.i7)(["100%{transform:rotate(360deg);}"]),
                Oe = (0, r.i7)(["0%{stroke-dasharray:1,150;stroke-dashoffset:0;}50%{stroke-dasharray:90,150;stroke-dashoffset:-35;}100%{stroke-dasharray:90,150;stroke-dashoffset:-124;}"]),
                Ce = (0, r.Ay)(s.h).withConfig({
                    displayName: "BetBoxstyled__LoadingIcon",
                    componentId: "sc-lu4hpj-57"
                })(["justify-self:center;width:16px;height:16px;animation:", " 2s linear infinite;circle{stroke-linecap:round;animation:", " 1.5s ease-in-out infinite;}", ""], je, Oe, function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                Pe = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxBoostedLabelContainer",
                    componentId: "sc-lu4hpj-58"
                })(["display:flex;grid-column:span 2;"]),
                ke = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__ReuseBetButtonContainer",
                    componentId: "sc-lu4hpj-59"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["", ";padding-block-end:0;"], a.se.getPaddingStyles(t))
                }),
                Ie = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__TotoSelectionsContainer",
                    componentId: "sc-lu4hpj-60"
                })(["display:grid;grid-gap:4px;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["", ""], a.se.getPaddingStyles(t))
                }),
                Ae = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxSettledByContainer",
                    componentId: "sc-lu4hpj-61"
                })(["display:flex;gap:8px;align-items:center;"]),
                Te = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxSettledByOffer",
                    componentId: "sc-lu4hpj-62"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetStatusWin,
                        o = t.Offer;
                    return (0, r.AH)(["background:", ";color:", ";", ";", ";", ";"], null == n ? void 0 : n.background, null == n ? void 0 : n.color, a.se.getFontStyles(null == o ? void 0 : o.font), a.se.getBorderStyles({
                        borderRadius: null == o ? void 0 : o.borderRadius,
                        borderColor: null == n ? void 0 : n.borderColor,
                        borderWidth: null == n ? void 0 : n.borderWidth
                    }), a.se.getPaddingStyles(o))
                }),
                Ne = r.Ay.span.withConfig({
                    displayName: "BetBoxstyled__BetBoxSettledByMessage",
                    componentId: "sc-lu4hpj-63"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetStatusWin,
                        o = t.BetStatus;
                    return (0, r.AH)(["color:", ";", ";"], null == n ? void 0 : n.background, a.se.getFontStyles(null == o ? void 0 : o.font))
                }),
                He = r.Ay.div.withConfig({
                    displayName: "BetBoxstyled__BetBoxWarningContainer",
                    componentId: "sc-lu4hpj-64"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, r.AH)(["&[data-container=true]{", ";}"], a.se.getPaddingStyles(t))
                }),
                _e = (0, r.Ay)(v.Fc).withConfig({
                    displayName: "BetBoxstyled__BetBoxCancelBetAlert",
                    componentId: "sc-lu4hpj-65"
                })(["min-height:auto;"])
        },
        23888: (e, t, n) => {
            n.d(t, {
                h: () => s
            });
            var r, o = n(14041);

            function i() {
                return i = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }, i.apply(null, arguments)
            }
            var a = function(e, t) {
                    return o.createElement("svg", i({
                        width: 32,
                        height: 32,
                        viewBox: "0 0 50 50",
                        xmlns: "http://www.w3.org/2000/svg",
                        ref: t
                    }, e), r || (r = o.createElement("circle", {
                        cx: 25,
                        cy: 25,
                        r: 20,
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 5
                    })))
                },
                s = (0, o.forwardRef)(a)
        },
        27141: (e, t, n) => {
            n.d(t, {
                Pb: () => r.P,
                qF: () => u,
                nG: () => r.n,
                Av: () => c.Av,
                XW: () => d.X
            });
            var r = n(32383),
                o = n(59349);

            function i(e) {
                return i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, i(e)
            }

            function a(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? a(Object(n), !0).forEach(function(t) {
                        l(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function l(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != i(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != i(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var u = function(e, t) {
                    return {
                        BetBoxHeader: s({
                            background: e.palette.grey[300],
                            color: e.palette.text.primary,
                            paddingHorizontal: e.spacing(1.5),
                            paddingVertical: e.spacing()
                        }, t.BetBoxHeader),
                        BetBox: s({
                            borderColor: "unset",
                            borderWidth: 0,
                            background: e.palette.background.paper,
                            borderRadius: e.shape.borderRadius,
                            color: e.palette.text.primary,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                            paddingHorizontal: e.spacing(1.5),
                            paddingVertical: e.spacing(),
                            iconColor: e.palette.text.secondary
                        }, t.BetBox),
                        BetBoxDivider: s({
                            background: e.palette.divider,
                            width: "100%",
                            height: 1
                        }, t.BetBoxDivider),
                        BetBoxDate: s({
                            font: [e.typography.fontFamily, 13, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                            color: "#5F5F5F"
                        }, t.BetBoxDate),
                        BetSelectionBoxOddName: s({
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                            color: e.palette.text.primary
                        }, t.BetSelectionBoxOddName),
                        BetSelectionBoxOddValue: s({
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                            color: e.palette.text.primary
                        }, t.BetSelectionBoxOddValue),
                        BetSelectionBoxMarketName: s({
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                            color: e.palette.text.primary
                        }, t.BetSelectionBoxMarketName),
                        BetBoxTgg: s({
                            iconColor: e.palette.primary.main
                        }, t.BetBoxTgg),
                        BetBoxShareOptions: s({
                            spacing: e.spacing(1.5),
                            borderRadius: e.shape.borderRadius,
                            background: e.palette.background.paper,
                            boxShadow: "0 15px 80px rgba(0, 0, 0, 0.18), 0 1.87823px 10.0172px rgba(0, 0, 0, 0.09)"
                        }, t.BetBoxShareOptions),
                        BetBoxOptions: s({
                            spacing: 1,
                            borderRadius: e.shape.borderRadius,
                            background: e.palette.background.paper,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                            color: e.palette.text.primary,
                            boxShadow: "0 15px 80px rgba(0, 0, 0, 0.18), 0 1.87823px 10.0172px rgba(0, 0, 0, 0.09)"
                        }, t.BetBoxOptions),
                        BetBoxOption: s({
                            paddingHorizontal: e.spacing(),
                            paddingVertical: e.spacing(),
                            background: e.palette.common.white
                        }, t.BetBoxOption),
                        BetBoxOptionHovered: s({
                            background: e.palette.action.hover
                        }, t.BetBoxOptionHovered),
                        BetStatus: s({
                            paddingVertical: 4,
                            paddingHorizontal: 8
                        }, t.BetStatus),
                        BetStatusPending: s({
                            background: e.palette.warning.main,
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 20,
                            color: "white"
                        }, t.BetStatusPending),
                        BetStatusWin: s({
                            background: e.palette.success.main,
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 20,
                            color: "white"
                        }, t.BetStatusWin),
                        BetStatusOpen: s({
                            background: e.palette.success.main,
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 20,
                            color: "white"
                        }, t.BetStatusOpen),
                        BetStatusLost: s({
                            background: e.palette.error.main,
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 20,
                            color: "white"
                        }, t.BetStatusLost),
                        BetStatusVoid: s({
                            background: "#424242",
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 20,
                            color: "white"
                        }, t.BetStatusVoid),
                        BetStatusToto: s({
                            background: "#424242",
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 20,
                            color: "white"
                        }, t.BetStatusToto),
                        BetStatusCashOut: s({
                            background: e.palette.info.main,
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 20,
                            color: "white"
                        }, t.BetStatusCashOut),
                        BetSelectionBox: s({
                            borderWidth: 0,
                            borderColor: "unset",
                            background: e.palette.common.white,
                            borderRadius: 0,
                            paddingHorizontal: e.spacing(2),
                            paddingVertical: e.spacing(2)
                        }, t.BetSelectionBox),
                        BetSelectionBoxPitcher: s({
                            font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"],
                            color: e.palette.text.primary
                        }, t.BetSelectionBoxPitcher),
                        BetSelectionBoxBetBuilder: s({
                            borderColor: e.palette.secondary.dark
                        }, t.BetSelectionBoxBetBuilder),
                        BetSelectionBoxEventName: s({
                            color: e.palette.text.primary,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"]
                        }, t.BetSelectionBoxEventName),
                        BetSelectionBoxEventDate: s({
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "18px"],
                            color: e.palette.text.secondary
                        }, t.BetSelectionBoxEventDate),
                        BetSelectionBoxOddPreBoostedValue: s({
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "18px"],
                            color: "#7D8BB9"
                        }, t.BetSelectionBoxOddPreBoostedValue),
                        BetSelectionBoxWin: s({
                            color: e.palette.success.main
                        }, t.BetSelectionBoxWin),
                        BetSelectionBoxLost: s({
                            color: e.palette.error.main
                        }, t.BetSelectionBoxLost),
                        BetBoxSelectionCount: s({
                            background: "rgba(100, 100, 100, 0.5)",
                            color: "white",
                            font: [e.typography.fontFamily, 10, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: e.shape.borderRadius,
                            paddingHorizontal: e.spacing(.5),
                            paddingVertical: e.spacing(.25)
                        }, t.BetBoxSelectionCount),
                        BetBoxBetReuseButton: s(s({}, o.Wv), {}, {
                            background: e.palette.secondary.main,
                            borderColor: e.palette.secondary.main,
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            color: e.palette.secondary.contrastText,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                            paddingHorizontal: e.spacing(1.5),
                            paddingVertical: e.spacing(1.5),
                            textTransform: "uppercase"
                        }, t.BetBoxBetReuseButton),
                        BetBoxBetReuseButtonHovered: s(s({}, o.HR), {}, {
                            background: e.palette.secondary.dark,
                            borderColor: e.palette.secondary.dark,
                            color: e.palette.secondary.contrastText
                        }, t.BetBoxBetReuseButtonHovered),
                        BetBoxBonus: s({
                            iconColor: e.palette.secondary.main
                        }, t.BetBoxBonus)
                    }
                },
                c = n(72906),
                d = n(3395)
        },
        29453: (e, t, n) => {
            n.d(t, {
                X: () => W,
                a: () => J
            });
            var r = n(14041),
                o = n(64968),
                i = n(4626),
                a = n(58999),
                s = n(8145),
                l = n(24662),
                u = n(59349),
                c = n(5240),
                d = n(39303),
                p = n(52554),
                f = n(23888),
                y = l.Ay.button.withConfig({
                    displayName: "BetCashOutstyled__CashOutButton",
                    componentId: "sc-1ivkn7u-0"
                })(["display:grid;width:100%;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.CashOutButton,
                        r = t.CashOutButtonHovered;
                    return (0, l.AH)(["", ""], u.se.getButtonStyles({
                        common: n,
                        hovered: r
                    }))
                }),
                h = l.Ay.span.withConfig({
                    displayName: "BetCashOutstyled__CashOutButtonValue",
                    componentId: "sc-1ivkn7u-1"
                })(["display:flex;align-items:center;justify-content:center;gap:4px;"]),
                g = (0, l.Ay)(d.Fc).withConfig({
                    displayName: "BetCashOutstyled__CashOutWarning",
                    componentId: "sc-1ivkn7u-2"
                })([""]),
                m = l.Ay.div.withConfig({
                    displayName: "BetCashOutstyled__BetCashOutContainer",
                    componentId: "sc-1ivkn7u-3"
                })(["display:grid;gap:8px;"]),
                b = l.Ay.div.withConfig({
                    displayName: "BetCashOutstyled__CashOutButtonContainer",
                    componentId: "sc-1ivkn7u-4"
                })(["display:grid;grid-template-columns:1fr auto;grid-gap:8px;"]),
                v = l.Ay.button.withConfig({
                    displayName: "BetCashOutstyled__PartialCashOutOpenIcon",
                    componentId: "sc-1ivkn7u-5"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.CashOutButton,
                        r = t.CashOutButtonHovered;
                    return (0, l.AH)(["", ""], u.se.getButtonStyles({
                        common: n,
                        hovered: r
                    }))
                }),
                B = (0, l.Ay)(p.Jg).withConfig({
                    displayName: "BetCashOutstyled__PartialCashOutIcon",
                    componentId: "sc-1ivkn7u-6"
                })(["", " ", ""], u.se.getSizeStyles({
                    width: "auto"
                }), function(e) {
                    var t = e.theme.preset,
                        n = t.CashOutButton,
                        r = t.CashOutButtonHovered;
                    return (0, l.AH)(["color:", ";", ""], null == n ? void 0 : n.color, !c.CN && (0, l.AH)(["@media (hover:hover) and (pointer:fine){:hover{color:", ";}}"], null == r ? void 0 : r.color))
                }),
                w = l.Ay.div.withConfig({
                    displayName: "BetCashOutstyled__PartialCashOutWrapper",
                    componentId: "sc-1ivkn7u-7"
                })(["display:grid;grid-auto-flow:row;text-align:center;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.CashOutButton,
                        r = t.PartialCashOutHelper;
                    return (0, l.AH)(["", " ", ";accent-color:", ";"], u.se.getPaddingStyles({
                        paddingVertical: null == n ? void 0 : n.paddingVertical
                    }), u.se.getTextStyles(r), null == n ? void 0 : n.background)
                }),
                S = l.Ay.input.attrs(function() {
                    return {
                        type: "range"
                    }
                }).withConfig({
                    displayName: "BetCashOutstyled__PartialCashOutInputRange",
                    componentId: "sc-1ivkn7u-8"
                })(["&::-webkit-slider-thumb{cursor:pointer;}&::-moz-range-thumb{cursor:pointer;}"]),
                x = l.Ay.div.withConfig({
                    displayName: "BetCashOutstyled__ConfirmationButtonsContainer",
                    componentId: "sc-1ivkn7u-9"
                })(["display:grid;grid-gap:8px;grid-template-columns:1fr 1fr;"]),
                j = l.Ay.button.withConfig({
                    displayName: "BetCashOutstyled__ConfirmButton",
                    componentId: "sc-1ivkn7u-10"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.CashOutConfirmButton,
                        r = t.CashOutConfirmButtonHovered;
                    return (0, l.AH)(["", ""], u.se.getButtonStyles({
                        common: n,
                        hovered: r
                    }))
                }),
                O = l.Ay.button.withConfig({
                    displayName: "BetCashOutstyled__CancelButton",
                    componentId: "sc-1ivkn7u-11"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.CashOutCancelButton,
                        r = t.CashOutCancelButtonHovered;
                    return (0, l.AH)(["", ""], u.se.getButtonStyles({
                        common: n,
                        hovered: r
                    }))
                }),
                C = (0, l.i7)(["100%{transform:rotate(360deg);}"]),
                P = (0, l.i7)(["0%{stroke-dasharray:1,150;stroke-dashoffset:0;}50%{stroke-dasharray:90,150;stroke-dashoffset:-35;}100%{stroke-dasharray:90,150;stroke-dashoffset:-124;}"]),
                k = (0, l.Ay)(f.h).withConfig({
                    displayName: "BetCashOutstyled__LoadingIcon",
                    componentId: "sc-1ivkn7u-12"
                })(["justify-self:center;width:16px;height:16px;animation:", " 2s linear infinite;circle{stroke-linecap:round;animation:", " 1.5s ease-in-out infinite;}"], C, P),
                I = n(23730),
                A = n(31085);

            function T(e) {
                return T = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, T(e)
            }

            function N(e) {
                return F(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || E(e) || _()
            }

            function H(e, t) {
                return F(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || E(e, t) || _()
            }

            function _() {
                throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }

            function E(e, t) {
                if (e) {
                    if ("string" == typeof e) return D(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? D(e, t) : void 0
                }
            }

            function D(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function F(e) {
                if (Array.isArray(e)) return e
            }
            var W = function(e) {
                    var t = e.bet,
                        n = (0, i.Kn)().cashOut.useSnap().openValues.find(function(e) {
                            return e.betId === t.id
                        });
                    return t.toto ? null : t.cashOutValue ? (0, A.jsxs)(r.Fragment, {
                        children: [(0, A.jsx)(R, {}), (0, A.jsx)(m, {
                            children: (0, A.jsx)(K, {
                                cashOutValue: t.cashOutValue,
                                partialCashOutValues: t.partialCashOutValues,
                                id: t.id,
                                openStake: t.openStake,
                                currency: t.currency
                            })
                        })]
                    }) : null != n && n.cashoutValue ? (0, A.jsxs)(r.Fragment, {
                        children: [(0, A.jsx)(R, {}), (0, A.jsx)(m, {
                            children: (0, A.jsx)(K, {
                                cashOutValue: n.cashoutValue,
                                id: t.id,
                                currency: t.currency,
                                openStake: t.openStake,
                                partialCashOutValues: n.partialCashoutValues ? JSON.stringify(n.partialCashoutValues) : void 0
                            })
                        })]
                    }) : null
                },
                R = function() {
                    var e = (0, r.useContext)(s.GV).showCashOutWarning,
                        t = (0, i.Kn)().cashOut.useSnap().errorMessage;
                    return (0, A.jsxs)(r.Fragment, {
                        children: [e ? (0, A.jsx)(g, {
                            id: "cashOutWarning",
                            type: a.vT.Warning,
                            message: {
                                key: "cashOutWarning"
                            },
                            autoRemove: !1,
                            actions: []
                        }) : null, t ? (0, A.jsx)(g, {
                            id: "cashOutPlatformMessage",
                            type: a.vT.Warning,
                            message: {
                                key: t
                            },
                            autoRemove: !1,
                            actions: []
                        }) : null]
                    })
                },
                K = function(e) {
                    var t = e.partialCashOutValues,
                        n = e.id,
                        r = e.cashOutValue,
                        o = e.openStake,
                        a = e.currency,
                        s = (0, i.Kn)().cashOut.useSnap().isLoading,
                        l = t ? JSON.parse(t) : null;
                    return s ? (0, A.jsx)(y, {
                        children: (0, A.jsx)(k, {})
                    }) : l ? (0, A.jsx)(M, {
                        id: n,
                        currency: a,
                        openStake: o,
                        partialCashOut: l,
                        cashOutValue: r
                    }) : (0, A.jsx)(L, {
                        cashOutValue: r,
                        id: n,
                        currency: a
                    })
                },
                V = function(e) {
                    var t = e.onConfirmClick,
                        n = e.onCancelClick;
                    return (0, A.jsxs)(x, {
                        children: [(0, A.jsx)(O, {
                            onClick: function() {
                                return n()
                            },
                            children: (0, A.jsx)(o.K, {
                                messageKey: "cancelCashOut"
                            })
                        }), (0, A.jsx)(j, {
                            onClick: function() {
                                return t()
                            },
                            children: (0, A.jsx)(o.K, {
                                messageKey: "Confirm"
                            })
                        })]
                    })
                },
                L = function(e) {
                    var t = e.cashOutValue,
                        n = e.id,
                        a = e.currency,
                        s = (0, i.Kn)(),
                        l = H((0, r.useState)(!1), 2),
                        u = l[0],
                        c = l[1];
                    return (0, A.jsxs)(r.Fragment, {
                        children: [(0, A.jsx)(y, {
                            onClick: function() {
                                return c(!0)
                            },
                            children: (0, A.jsxs)(h, {
                                children: [(0, A.jsx)(o.K, {
                                    messageKey: "Cashout"
                                }), " ", (0, A.jsx)(I.a, {
                                    value: t,
                                    currency: a
                                })]
                            })
                        }), u ? (0, A.jsx)(V, {
                            onConfirmClick: function() {
                                s.cashOut.fetch({
                                    id: n,
                                    amount: t,
                                    percent: 100
                                }), c(!1)
                            },
                            onCancelClick: function() {
                                return c(!1)
                            }
                        }) : null]
                    })
                },
                M = function(e) {
                    var t = e.partialCashOut,
                        n = e.cashOutValue,
                        a = e.openStake,
                        s = e.currency,
                        l = e.id,
                        u = H((0, r.useState)(50), 2),
                        c = u[0],
                        d = u[1],
                        p = (0, i.Kn)(),
                        f = H((0, r.useState)(!1), 2),
                        g = f[0],
                        m = f[1],
                        x = H((0, r.useState)(!1), 2),
                        j = x[0],
                        O = x[1],
                        C = N(Object.keys(t)),
                        P = C[0],
                        k = H(C.slice(1).reverse(), 1)[0],
                        _ = t[c],
                        E = "object" === T(_) ? _.A : _,
                        D = "object" === T(_) ? _.S : (null != a ? a : 0) / 100 * c;
                    return (0, A.jsxs)(r.Fragment, {
                        children: [(0, A.jsxs)(b, {
                            children: [g ? (0, A.jsxs)(y, {
                                onClick: function() {
                                    return O(!0)
                                },
                                children: [(0, A.jsxs)(h, {
                                    children: [(0, A.jsx)(o.K, {
                                        messageKey: "Cashout"
                                    }), " ", (0, A.jsx)(I.a, {
                                        value: E,
                                        currency: s
                                    })]
                                }), (0, A.jsxs)(h, {
                                    children: [(0, A.jsx)(I.a, {
                                        value: D,
                                        currency: s
                                    }), " ", (0, A.jsx)(o.K, {
                                        messageKey: "of your stake"
                                    })]
                                })]
                            }) : (0, A.jsx)(y, {
                                onClick: function() {
                                    return O(!0)
                                },
                                children: (0, A.jsxs)(h, {
                                    children: [(0, A.jsx)(o.K, {
                                        messageKey: "Cashout"
                                    }), " ", (0, A.jsx)(I.a, {
                                        value: n,
                                        currency: s
                                    })]
                                })
                            }), (0, A.jsx)(v, {
                                onClick: function() {
                                    return m(!g)
                                },
                                children: (0, A.jsx)(B, {
                                    iconName: "Configuration"
                                })
                            })]
                        }), g ? (0, A.jsxs)(w, {
                            children: [(0, A.jsx)(o.K, {
                                messageKey: "Choose how much to cash out"
                            }), (0, A.jsx)(S, {
                                onChange: function(e) {
                                    return d(Number(e.target.value))
                                },
                                value: c,
                                min: P,
                                max: null != k ? k : P
                            })]
                        }) : null, j ? (0, A.jsx)(V, {
                            onConfirmClick: function() {
                                p.cashOut.fetch(g ? {
                                    id: l,
                                    amount: E,
                                    percent: c
                                } : {
                                    id: l,
                                    amount: n,
                                    percent: 100
                                }), O(!1)
                            },
                            onCancelClick: function() {
                                return O(!1)
                            }
                        }) : null]
                    })
                };

            function z(e) {
                return z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, z(e)
            }

            function G(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function $(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? G(Object(n), !0).forEach(function(t) {
                        U(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : G(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function U(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != z(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != z(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == z(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var J = function(e, t) {
                return {
                    CashOutButton: $($({}, u.Wv), {}, {
                        borderWidth: 0,
                        borderColor: "unset",
                        background: e.palette.primary.main,
                        borderRadius: e.shape.borderRadius,
                        color: e.palette.primary.contrastText,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing(1.5),
                        textTransform: "uppercase"
                    }, t.CashOutButton),
                    CashOutButtonHovered: $({
                        color: e.palette.primary.contrastText,
                        background: e.palette.primary.dark
                    }, t.CashOutButtonHovered),
                    CashOutButtonDisabled: $({
                        color: e.palette.grey[300],
                        background: e.palette.primary.dark
                    }, t.CashOutButtonDisabled),
                    CashOutButtonSuccess: $({
                        color: "white",
                        background: "#4CAF50"
                    }, t.CashOutButtonSuccess),
                    CashOutConfirmButton: $($({}, u.Wv), {}, {
                        borderColor: "unset",
                        borderWidth: 0,
                        background: e.palette.success.main,
                        borderRadius: e.shape.borderRadius,
                        color: e.palette.success.light,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing(1.5),
                        textTransform: "uppercase"
                    }, t.CashOutConfirmButton),
                    CashOutConfirmButtonHovered: $({
                        color: e.palette.success.contrastText,
                        background: e.palette.success.dark
                    }, t.CashOutConfirmButtonHovered),
                    CashOutCancelButton: $($({}, u.Wv), {}, {
                        borderColor: "unset",
                        borderWidth: 0,
                        background: e.palette.error.main,
                        borderRadius: e.shape.borderRadius,
                        color: e.palette.error.contrastText,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing(1.5),
                        textTransform: "uppercase"
                    }, t.CashOutCancelButton),
                    CashOutCancelButtonHovered: $({
                        color: e.palette.error.contrastText,
                        background: e.palette.error.dark
                    }, t.CashOutCancelButtonHovered),
                    PartialCashOutHelper: $({
                        color: e.palette.error.contrastText,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, t.PartialCashOutHelper)
                }
            }
        },
        32383: (e, t, n) => {
            n.d(t, {
                P: () => d,
                n: () => c
            });
            var r = n(58999),
                o = n(59599),
                i = n(14041),
                a = n(8145),
                s = n(4626),
                l = n(70572),
                u = n(31085),
                c = [o.oQr.Open, o.oQr.PartialCashout, o.oQr.Pending, o.oQr.WaitingForRegulator],
                d = function(e) {
                    var t = e.bet,
                        n = e.showOpenIndicator,
                        o = void 0 === n || n,
                        c = e.useBetsOverlay,
                        d = e.skipHidingOffers,
                        p = e.isOpen,
                        f = (0, i.useContext)(a.gI).variants,
                        y = (0, s.Kn)().useSnap().isExpanded,
                        h = (0, i.useMemo)(function() {
                            var e;
                            return l.aO[null !== (e = null == f ? void 0 : f.BetBox) && void 0 !== e ? e : r.Po.Default]
                        }, [null == f ? void 0 : f.BetBox]);
                    return (0, u.jsx)(i.Suspense, {
                        fallback: (0, u.jsx)("div", {}),
                        children: (0, u.jsx)(h, {
                            bet: t,
                            isOpen: p,
                            skipHidingOffers: Boolean(d),
                            showOpenIndicator: Boolean(o && !y),
                            useBetsOverlay: Boolean(c)
                        })
                    })
                }
        },
        39303: (e, t, n) => {
            n.d(t, {
                Fc: () => C,
                C0: () => x,
                Wh: () => O,
                iX: () => N
            });
            var r = n(58999),
                o = n(64968),
                i = n(24662),
                a = n(59349),
                s = n(5240);

            function l(e) {
                return l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, l(e)
            }

            function u(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != l(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != l(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == l(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var c = function(e) {
                    var t = e.alertType,
                        n = e.theme.preset,
                        o = n.AlertInfo,
                        i = n.AlertError,
                        a = n.AlertSuccess,
                        s = n.AlertWarning;
                    return u(u(u(u({}, r.vT.Info, o), r.vT.Error, i), r.vT.Success, a), r.vT.Warning, s)[t]
                },
                d = n(52554);

            function p(e) {
                return p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, p(e)
            }

            function f(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function y(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? f(Object(n), !0).forEach(function(t) {
                        h(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function h(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != p(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != p(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == p(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var g = i.Ay.div.withConfig({
                    displayName: "Alertstyled__AlertMessage",
                    componentId: "sc-327nv7-0"
                })([""]),
                m = (0, i.Ay)(d.Jg).withConfig({
                    displayName: "Alertstyled__AlertSystemIcon",
                    componentId: "sc-327nv7-1"
                })([""]),
                b = i.Ay.button.withConfig({
                    displayName: "Alertstyled__AlertButton",
                    componentId: "sc-327nv7-2"
                })(["cursor:pointer;border:1px solid rgb(102,60,0);border-radius:4px;background:transparent;color:rgb(102,60,0);padding:8px;pointer-events:auto;", " ", ""], !s.CN && (0, i.AH)(["@media (hover:hover) and (pointer:fine){:hover{background:rgba(255,255,255,0.4);}}"]), function(e) {
                    var t = e.theme,
                        n = e.alertType,
                        r = c({
                            alertType: n,
                            theme: t
                        });
                    return (0, i.AH)(["border-color:", ";color:", ";"], null == r ? void 0 : r.borderColor, null == r ? void 0 : r.color)
                }),
                v = (0, i.i7)(["from{opacity:0}to{opacity:1}"]),
                B = (0, i.i7)(["from{opacity:1}to{opacity:0}"]),
                w = i.Ay.div.withConfig({
                    displayName: "Alertstyled__AlertContainer",
                    componentId: "sc-327nv7-3"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:auto 1fr auto;grid-gap:16px;align-items:center;min-height:40px;backdrop-filter:blur(10px);", ""], function(e) {
                    var t = e.theme,
                        n = e.alertType,
                        r = t.preset.Alert,
                        o = c({
                            alertType: n,
                            theme: t
                        });
                    return (0, i.AH)(["", " background:", ";color:", ";", "{color:", ";}", " ", ""], a.se.getPaddingStyles(r), null == o ? void 0 : o.background, null == o ? void 0 : o.color, m, null == o ? void 0 : o.iconColor, a.se.getBorderStyles(y(y({}, r), {}, {
                        borderColor: null == o ? void 0 : o.borderColor
                    })), a.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                S = i.Ay.div.withConfig({
                    displayName: "Alertstyled__AlertsContainer",
                    componentId: "sc-327nv7-4"
                })(["display:grid;grid-gap:8px;transition:all 0.3s ease-in-out;", "{&[data-self-distructable='false']{animation:", " 0.5s ease forwards;}&[data-self-distructable='true']{animation:", " 0.5s ease forwards,", " 0.3s ease forwards 8s;}}"], w, v, v, B),
                x = i.Ay.div.withConfig({
                    displayName: "Alertstyled__AlertProcessedButtons",
                    componentId: "sc-327nv7-5"
                })(["display:grid;grid-gap:8px;grid-auto-flow:column;"]),
                j = n(31085),
                O = function(e) {
                    var t = e.children;
                    return (0, j.jsx)(S, {
                        children: t
                    })
                },
                C = function(e) {
                    var t = e.className,
                        n = e.type,
                        r = e.message,
                        i = e.actions,
                        a = e.autoRemove;
                    return (0, j.jsxs)(w, {
                        alertType: n,
                        className: t,
                        "data-self-distructable": a,
                        children: [(0, j.jsx)(P, {
                            type: n
                        }), r ? (0, j.jsx)(g, {
                            children: (0, j.jsx)(o.K, {
                                messageKey: r.key,
                                values: r.values
                            })
                        }) : null, i.length > 0 ? (0, j.jsx)(x, {
                            children: i.map(function(e) {
                                return (0, j.jsx)(b, {
                                    alertType: n,
                                    onClick: function() {
                                        return e.onClick()
                                    },
                                    children: (0, j.jsx)(o.K, {
                                        messageKey: e.key
                                    })
                                }, e.key)
                            })
                        }) : null]
                    })
                },
                P = function(e) {
                    switch (e.type) {
                        case r.vT.Success:
                            return (0, j.jsx)(m, {
                                iconName: "Check"
                            });
                        case r.vT.Error:
                            return (0, j.jsx)(m, {
                                iconName: "Info"
                            });
                        case r.vT.Warning:
                            return (0, j.jsx)(m, {
                                iconName: "Warning"
                            });
                        case r.vT.Info:
                            return (0, j.jsx)(m, {
                                iconName: "Info"
                            })
                    }
                };

            function k(e) {
                return k = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, k(e)
            }

            function I(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function A(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? I(Object(n), !0).forEach(function(t) {
                        T(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : I(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function T(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != k(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != k(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == k(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var N = function(e, t) {
                return {
                    Alert: A({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: e.shape.borderRadius,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing(2)
                    }, t.Alert),
                    AlertWarning: A({
                        background: e.palette.warning.light,
                        iconColor: e.palette.warning.dark,
                        color: e.palette.warning.contrastText
                    }, t.AlertWarning),
                    AlertInfo: A({
                        background: e.palette.info.light,
                        iconColor: e.palette.info.dark,
                        color: e.palette.info.contrastText
                    }, t.AlertInfo),
                    AlertSuccess: A({
                        background: e.palette.success.light,
                        iconColor: e.palette.success.dark,
                        color: e.palette.success.contrastText
                    }, t.AlertSuccess),
                    AlertError: A({
                        background: e.palette.error.light,
                        iconColor: e.palette.error.dark,
                        color: e.palette.error.contrastText
                    }, t.AlertError)
                }
            }
        },
        45049: (e, t, n) => {
            n.d(t, {
                td: () => _,
                _i: () => E,
                Aj: () => L
            });
            var r = n(59599),
                o = n(64968),
                i = n(58769),
                a = n(17266),
                s = n(14041),
                l = n(79323),
                u = n(24662),
                c = n(59349),
                d = n(52554),
                p = n(49476),
                f = u.Ay.div.withConfig({
                    displayName: "BetTotalsstyled__BetTotalsWrapper",
                    componentId: "sc-1mee06p-0"
                })(["display:flex;flex-direction:column;", ""], function(e) {
                    var t = e.theme.preset.BetTotals;
                    return (0, u.AH)(["gap:", ";background:", ";", ""], (0, c.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, c.se.getBorderStyles(t))
                }),
                y = u.Ay.div.withConfig({
                    displayName: "BetTotalsstyled__BetTotalsContainer",
                    componentId: "sc-1mee06p-1"
                })(["display:grid;grid-template-columns:minmax(0,max-content) 1fr;", ""], function(e) {
                    var t = e.theme.preset.BetTotals;
                    return (0, u.AH)(["grid-gap:", ";color:", ";", ""], (0, c.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.color, c.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                h = u.Ay.span.withConfig({
                    displayName: "BetTotalsstyled__BetTotalsLabel",
                    componentId: "sc-1mee06p-2"
                })([""]),
                g = u.Ay.span.withConfig({
                    displayName: "BetTotalsstyled__BetTotalsValue",
                    componentId: "sc-1mee06p-3"
                })(["text-align:end;align-self:center;", ""], function(e) {
                    var t = e.theme.preset.BetTotalsValue;
                    return (0, u.AH)(["color:", ";", ""], null == t ? void 0 : t.color, c.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                m = (0, u.Ay)(g).withConfig({
                    displayName: "BetTotalsstyled__BetTotalsTicket",
                    componentId: "sc-1mee06p-4"
                })(["display:flex;align-items:center;justify-content:end;gap:4px;"]),
                b = u.Ay.span.withConfig({
                    displayName: "BetTotalsstyled__BetTotalWinLabel",
                    componentId: "sc-1mee06p-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetTotalsWinLabel;
                    return (0, u.AH)(["color:", ";", ""], null == t ? void 0 : t.color, c.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                v = u.Ay.span.withConfig({
                    displayName: "BetTotalsstyled__BetTotalWinValue",
                    componentId: "sc-1mee06p-6"
                })(["text-align:end;align-self:center;", ""], function(e) {
                    var t = e.theme.preset.BetTotalsWinValue;
                    return (0, u.AH)(["color:", ";", ""], null == t ? void 0 : t.color, c.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                B = (0, u.Ay)(g).withConfig({
                    displayName: "BetTotalsstyled__BetTotalBonusValue",
                    componentId: "sc-1mee06p-7"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:max-content max-content;grid-column-gap:8px;place-self:center end;align-items:center;"]),
                w = (0, u.Ay)(g).withConfig({
                    displayName: "BetTotalsstyled__BetBonusPartValue",
                    componentId: "sc-1mee06p-8"
                })(["display:grid;grid-auto-flow:column;grid-column-gap:4px;align-items:center;place-self:center end;"]),
                S = u.Ay.span.withConfig({
                    displayName: "BetTotalsstyled__BetBonusPartValueParentheses",
                    componentId: "sc-1mee06p-9"
                })(["display:flex;"]),
                x = u.Ay.span.withConfig({
                    displayName: "BetTotalsstyled__BetTotalBoostTitle",
                    componentId: "sc-1mee06p-10"
                })(["display:flex;gap:4px;align-items:center;"]),
                j = (0, u.Ay)(p.a).withConfig({
                    displayName: "BetTotalsstyled__BetTotalBoostIcon",
                    componentId: "sc-1mee06p-11"
                })(["", ""], function(e) {
                    var t, n, r = e.theme.preset.BetTotals;
                    return (0, u.AH)(["", " color:", ";"], c.se.getSizeStyles({
                        width: null !== (t = null == r ? void 0 : r.iconWidth) && void 0 !== t ? t : 16,
                        height: null !== (n = null == r ? void 0 : r.iconHeight) && void 0 !== n ? n : 16
                    }), null == r ? void 0 : r.iconColor)
                }),
                O = u.Ay.span.withConfig({
                    displayName: "BetTotalsstyled__BetTotalPreBoostValue",
                    componentId: "sc-1mee06p-12"
                })(["text-decoration:line-through;"]),
                C = u.Ay.span.withConfig({
                    displayName: "BetTotalsstyled__BetTotalBoostValue",
                    componentId: "sc-1mee06p-13"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetTotalsBoostValue;
                    return (0, u.AH)(["", " background:", ";color:", ";", " ", ""], c.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, c.se.getBorderStyles(t), c.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                P = u.Ay.span.withConfig({
                    displayName: "BetTotalsstyled__BetTotalBoostValueContainer",
                    componentId: "sc-1mee06p-14"
                })(["align-self:center;display:flex;gap:4px;justify-content:right;align-items:center;flex-wrap:wrap-reverse;"]),
                k = (0, u.Ay)(d.Jg).withConfig({
                    displayName: "BetTotalsstyled__BetBonusIcon",
                    componentId: "sc-1mee06p-15"
                })(["", ""], function(e) {
                    var t, n = e.theme.preset,
                        r = n.BetBoxBonus,
                        o = n.BetSlipBonus;
                    return (0, u.AH)(["color:", ";"], null === (t = null != r ? r : o) || void 0 === t ? void 0 : t.iconColor)
                }),
                I = (0, u.Ay)(d.Jg).withConfig({
                    displayName: "BetTotalsstyled__TicketIcon",
                    componentId: "sc-1mee06p-16"
                })(["", ""], function(e) {
                    var t, n, r = e.theme.preset.BetTotals;
                    return (0, u.AH)(["", ""], c.se.getSizeStyles({
                        width: null !== (t = null == r ? void 0 : r.iconWidth) && void 0 !== t ? t : 16,
                        height: null !== (n = null == r ? void 0 : r.iconHeight) && void 0 !== n ? n : 16
                    }))
                }),
                A = n(19100),
                T = n(23730),
                N = n(5240),
                H = n(31085),
                _ = function(e) {
                    var t = e.bet,
                        n = e.hideAmounts,
                        i = t.totalStake,
                        u = t.totalWin,
                        c = t.taxedWin,
                        d = t.currency,
                        p = t.totalOdds,
                        m = t.type,
                        B = a.k.useFormatActions(),
                        w = B.formatTotalOdds,
                        S = B.formatOdd;
                    return n ? p ? (0, H.jsxs)(f, {
                        children: [(0, H.jsx)(l._, {
                            type: "totals"
                        }), (0, H.jsx)(y, {
                            children: (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "Total odds"
                                    })
                                }), (0, H.jsx)(g, {
                                    children: m === r.b1J.Single ? S(p) : w(p)
                                })]
                            })
                        })]
                    }) : null : (0, H.jsxs)(f, {
                        children: [(0, H.jsx)(l._, {
                            type: "totals"
                        }), (0, H.jsxs)(y, {
                            children: [p ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "Total odds"
                                    })
                                }), (0, H.jsx)(g, {
                                    children: m === r.b1J.Single ? S(p) : w(p)
                                })]
                            }) : null, (0, H.jsx)(h, {
                                children: (0, H.jsx)(o.K, {
                                    messageKey: "Total stake"
                                })
                            }), (0, H.jsx)(g, {
                                children: (0, H.jsx)(T.a, {
                                    value: i,
                                    currency: d
                                })
                            }), (0, H.jsx)(b, {
                                children: (0, H.jsx)(o.K, {
                                    messageKey: "Total win"
                                })
                            }), (0, H.jsx)(v, {
                                children: c || u ? (0, H.jsx)(T.a, {
                                    value: null != c ? c : u,
                                    currency: d
                                }) : ""
                            })]
                        })]
                    })
                },
                E = function(e) {
                    var t = e.bet,
                        n = t.totalStake,
                        u = t.bonus,
                        c = t.initBonusPart,
                        d = t.bonusInsurance,
                        p = t.bonusPartPercent,
                        b = t.finalStake,
                        v = t.taxes,
                        O = t.toto,
                        C = t.currency,
                        P = t.totalOdds,
                        _ = t.type,
                        E = t.selections,
                        F = t.boostedBet,
                        W = t.device,
                        R = t.rewardTicketsCount,
                        K = a.k.useFormatActions(),
                        V = K.formatTotalOdds,
                        L = K.formatOdd,
                        M = null == v ? void 0 : v.find(function(e) {
                            return e.type === i.U0.Stake
                        }),
                        z = A.V.options.useOptions("betHistoryOptions").showDeviceType;
                    return (0, H.jsxs)(f, {
                        children: [(0, H.jsx)(l._, {
                            type: "totals"
                        }), (0, H.jsxs)(y, {
                            children: [null != F && F.boostPercentage ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsxs)(x, {
                                    children: [(0, H.jsx)(o.K, {
                                        messageKey: "boostTitle"
                                    }), (0, H.jsx)(j, {})]
                                }), (0, H.jsx)(g, {
                                    children: "+".concat(F.boostPercentage, "%")
                                })]
                            }) : null, P ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "Total odds"
                                    })
                                }), (0, H.jsx)(g, {
                                    children: _ === r.b1J.Single ? L(P, E[0].isBetBuilder) : V(P)
                                })]
                            }) : null, (0, H.jsx)(h, {
                                children: (0, H.jsx)(o.K, {
                                    messageKey: "Total stake"
                                })
                            }), (0, H.jsx)(g, {
                                children: (0, H.jsx)(T.a, {
                                    value: n,
                                    currency: C
                                })
                            }), M ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "Stake tax",
                                        values: [M.value]
                                    })
                                }), (0, H.jsx)(g, {
                                    children: (0, H.jsx)(T.a, {
                                        value: Number((n - b).toFixed(2)),
                                        currency: C
                                    })
                                }), (0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "Final stake"
                                    })
                                }), (0, H.jsx)(g, {
                                    children: (0, H.jsx)(T.a, {
                                        value: b,
                                        currency: C
                                    })
                                })]
                            }) : null, u ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "Extra Winnings"
                                    })
                                }), (0, H.jsxs)(B, {
                                    children: [(0, H.jsx)(k, {
                                        iconName: "Gift"
                                    }), (0, H.jsx)(T.a, {
                                        value: u,
                                        currency: C
                                    })]
                                })]
                            }) : null, null != O && O.extraWin ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "Extra Winnings"
                                    })
                                }), (0, H.jsx)(g, {
                                    children: (0, H.jsx)(T.a, {
                                        value: O.extraWin,
                                        currency: C
                                    })
                                })]
                            }) : null, (0, H.jsx)(D, {
                                bet: t
                            }), c > 0 ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "BonusPart"
                                    })
                                }), (0, H.jsxs)(w, {
                                    children: [(0, H.jsx)(k, {
                                        iconName: "Gift"
                                    }), "".concat(p, "%"), (0, H.jsxs)(S, {
                                        children: [" ", "(", (0, H.jsx)(T.a, {
                                            value: c,
                                            currency: C
                                        }), ")"]
                                    })]
                                })]
                            }) : null, d > 0 ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "CashbackInsurance"
                                    })
                                }), (0, H.jsx)(g, {
                                    children: (0, H.jsx)(T.a, {
                                        value: d,
                                        currency: C
                                    })
                                })]
                            }) : null, z && void 0 !== W ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "usedDeviceType"
                                    })
                                }), (0, H.jsx)(g, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: (0, N.v7)(W)
                                    })
                                })]
                            }) : null, R ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "rewardsTicketsEarned"
                                    })
                                }), (0, H.jsxs)(m, {
                                    children: [(0, H.jsx)(I, {
                                        iconName: "Ticket"
                                    }), R]
                                })]
                            }) : null]
                        })]
                    })
                },
                D = function(e) {
                    var t = e.bet,
                        n = t.totalWin,
                        r = t.partialCashOut,
                        a = t.taxes,
                        l = t.taxedWin,
                        u = t.openPotWin,
                        c = t.currency,
                        d = t.remainingTotalWin,
                        p = t.openStake,
                        f = t.boostedBet,
                        y = null == a ? void 0 : a.find(function(e) {
                            return [i.U0.Winnings, i.U0.NetWinnings].includes(e.type)
                        }),
                        m = y && (0 === l || l),
                        B = null != u ? u : n,
                        w = null == a ? void 0 : a.some(function(e) {
                            return e.ladder
                        });
                    return (0, H.jsxs)(s.Fragment, {
                        children: [r ? (0, H.jsxs)(s.Fragment, {
                            children: [(0, H.jsx)(h, {
                                children: (0, H.jsx)(o.K, {
                                    messageKey: "Partial Cashout"
                                })
                            }), (0, H.jsx)(g, {
                                children: (0, H.jsx)(T.a, {
                                    value: r,
                                    currency: c
                                })
                            }), p ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "Remaining Total Stake"
                                    })
                                }), (0, H.jsx)(g, {
                                    children: (0, H.jsx)(T.a, {
                                        value: p,
                                        currency: c
                                    })
                                })]
                            }) : null, d ? (0, H.jsxs)(s.Fragment, {
                                children: [(0, H.jsx)(h, {
                                    children: (0, H.jsx)(o.K, {
                                        messageKey: "Remaining Total Win"
                                    })
                                }), (0, H.jsx)(F, {
                                    boostValue: d,
                                    boostedBet: f,
                                    currency: c,
                                    children: (0, H.jsx)(g, {
                                        children: (0, H.jsx)(T.a, {
                                            value: d,
                                            currency: c
                                        })
                                    })
                                })]
                            }) : null]
                        }) : null, (0, H.jsx)(b, {
                            children: (0, H.jsx)(o.K, {
                                messageKey: m ? "Winnings before fee" : "Total win"
                            })
                        }), (0, H.jsx)(F, {
                            boostValue: B,
                            boostedBet: f,
                            currency: c,
                            showBoost: !r && !m,
                            children: (0, H.jsx)(v, {
                                children: B ? (0, H.jsx)(T.a, {
                                    value: B,
                                    currency: c
                                }) : ""
                            })
                        }), m ? (0, H.jsxs)(s.Fragment, {
                            children: [(0, H.jsx)(h, {
                                children: w ? (0, H.jsx)(o.K, {
                                    messageKey: "clearFee"
                                }) : (0, H.jsx)(o.K, {
                                    messageKey: "Fee",
                                    values: [y.value]
                                })
                            }), (0, H.jsx)(g, {
                                children: (0, H.jsx)(T.a, {
                                    value: Number((n - l).toFixed(2)),
                                    currency: c
                                })
                            }), (0, H.jsx)(h, {
                                children: (0, H.jsx)(o.K, {
                                    messageKey: "Total win"
                                })
                            }), (0, H.jsx)(F, {
                                boostValue: l,
                                boostedBet: f,
                                currency: c,
                                showBoost: !r,
                                children: (0, H.jsx)(g, {
                                    children: l ? (0, H.jsx)(T.a, {
                                        value: l,
                                        currency: c
                                    }) : ""
                                })
                            })]
                        }) : null]
                    })
                },
                F = function(e) {
                    var t = e.children,
                        n = e.boostedBet,
                        r = e.boostValue,
                        o = e.currency,
                        i = e.showBoost;
                    return (void 0 === i || i) && null != n && n.boostPercentage && null != n && n.preBoostedPotWin ? (0, H.jsxs)(P, {
                        children: [(0, H.jsx)(O, {
                            children: (0, H.jsx)(T.a, {
                                value: n.preBoostedPotWin,
                                currency: o
                            })
                        }), (0, H.jsx)(C, {
                            children: r ? (0, H.jsx)(T.a, {
                                value: r,
                                currency: o
                            }) : ""
                        })]
                    }) : t
                };

            function W(e) {
                return W = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, W(e)
            }

            function R(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function K(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? R(Object(n), !0).forEach(function(t) {
                        V(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : R(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function V(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != W(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != W(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == W(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var L = function(e, t) {
                return {
                    BetTotals: K({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: 0,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        spacing: e.spacing(.5),
                        background: e.palette.background.paper,
                        color: e.palette.grey[600],
                        paddingVertical: e.spacing(1),
                        paddingHorizontal: e.spacing(1.5),
                        iconColor: "rgba(255, 152, 0, 1)",
                        iconWidth: 16,
                        iconHeight: 16
                    }, t.BetTotals),
                    BetTotalsValue: K({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "21px"],
                        color: e.palette.text.primary
                    }, t.BetTotalsValue),
                    BetTotalsWinValue: K({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "21px"],
                        color: e.palette.text.primary
                    }, t.BetTotalsWinValue),
                    BetTotalsWinLabel: K({}, t.BetTotalsWinLabel),
                    BetTotalsBoostValue: K({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: e.shape.borderRadius,
                        paddingHorizontal: e.spacing(1),
                        paddingVertical: e.spacing(.5),
                        font: [e.typography.fontFamily, 13, e.typography.fontStyleNormal, e.typography.fontWeightLight, "15px"],
                        color: e.palette.common.white,
                        background: "rgba(98, 180, 96, 1)"
                    }, t.BetTotalsBoostValue)
                }
            }
        },
        51749: (e, t, n) => {
            n.d(t, {
                l: () => W,
                L: () => M
            });
            var r = n(14041),
                o = n(43132),
                i = n(38089),
                a = n(64349),
                s = n(33673),
                l = function() {
                    return "".concat((0, s.GN)().race, "Race/GetGuidePrices")
                },
                u = {},
                c = function(e) {
                    var t = e.instanceKey;
                    return u[t] || (u[t] = (0, o.y)(function(e, t) {
                        return {
                            data: void 0,
                            service: new a.hd({
                                useValidation: !0,
                                method: "POST",
                                path: l,
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                pollingDelay: 2e4,
                                onResponse: function(t) {
                                    e({
                                        data: t
                                    })
                                }
                            }),
                            actions: {
                                stop: function() {
                                    t().service.stop(), e({
                                        data: void 0
                                    })
                                },
                                toggleGuidePrices: function(e) {
                                    t().data ? t().actions.stop() : t().service.fetch(e)
                                }
                            }
                        }
                    })), u[t]
                },
                d = n(24662),
                p = n(59349),
                f = n(131),
                y = d.Ay.div.withConfig({
                    displayName: "BetHorseRacingGuidePricesstyled__BetHorseRacingGuidePricesContainer",
                    componentId: "sc-nrk2rj-0"
                })([""]),
                h = d.Ay.div.withConfig({
                    displayName: "BetHorseRacingGuidePricesstyled__BetGuidePriceContainer",
                    componentId: "sc-nrk2rj-1"
                })(["max-height:300px;overflow:auto;pointer-events:auto;", ""], function(e) {
                    var t = e.theme.preset.BetHorseRacingGuidePrices;
                    return (0, d.AH)(["background:", ";", ""], null == t ? void 0 : t.background, p.se.getBorderStyles(t))
                }),
                g = d.Ay.div.withConfig({
                    displayName: "BetHorseRacingGuidePricesstyled__BetGuidePriceTable",
                    componentId: "sc-nrk2rj-2"
                })(["display:grid;grid-template-columns:max-content 1fr 1.5fr 2fr;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BetHorseRacingGuidePrices;
                    return (0, d.AH)(["", ""], p.se.getPaddingStyles(t))
                }),
                m = d.Ay.div.withConfig({
                    displayName: "BetHorseRacingGuidePricesstyled__BetGuidePriceDataBase",
                    componentId: "sc-nrk2rj-3"
                })(["text-align:right;&[data-first-col='true']{text-align:left;}"]),
                b = (0, d.Ay)(m).withConfig({
                    displayName: "BetHorseRacingGuidePricesstyled__BetGuidePriceColumnTitle",
                    componentId: "sc-nrk2rj-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetHorseRacingGuidePricesTitle;
                    return (0, d.AH)(["", ""], p.se.getTextStyles(t))
                }),
                v = (0, d.Ay)(m).withConfig({
                    displayName: "BetHorseRacingGuidePricesstyled__BetGuidePriceColumnData",
                    componentId: "sc-nrk2rj-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetHorseRacingGuidePricesData;
                    return (0, d.AH)(["", " color:", ";", ""], p.se.getFontStyles(null == t ? void 0 : t.font), null == t ? void 0 : t.color, p.se.getClippedTextStyles())
                }),
                B = d.Ay.div.withConfig({
                    displayName: "BetHorseRacingGuidePricesstyled__BetGuidePriceTrigger",
                    componentId: "sc-nrk2rj-6"
                })(["display:grid;grid-auto-columns:max-content;grid-auto-flow:column;justify-content:space-between;align-items:center;pointer-events:auto;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset.BetHorseRacingGuidePricesTrigger;
                    return (0, d.AH)(["color:", ";background:", ";grid-gap:", ";", " ", " ", ""], null == t ? void 0 : t.color, null == t ? void 0 : t.background, (0, p.o$)(null == t ? void 0 : t.spacing), p.se.getBorderStyles(t), p.se.getFontStyles(null == t ? void 0 : t.font), p.se.getPaddingStyles(t))
                }),
                w = (0, d.Ay)(f.QE).withConfig({
                    displayName: "BetHorseRacingGuidePricesstyled__BetGuidePriceOpenIndicator",
                    componentId: "sc-nrk2rj-7"
                })([""]),
                S = n(66857),
                x = n(17209),
                j = n(64968),
                O = n(31794),
                C = n(31085),
                P = d.Ay.div.withConfig({
                    displayName: "BetHorseRacingGuidePricesskeleton__BetHorseRacingGuidePriceContainer",
                    componentId: "sc-80tuu0-0"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.BetHorseRacingGuidePrices;
                    return (0, d.AH)(["", " gap:", ";"], p.se.getPaddingStyles(t), (0, p.o$)(null == t ? void 0 : t.spacing))
                }),
                k = (0, d.Ay)(O.EA).withConfig({
                    displayName: "BetHorseRacingGuidePricesskeleton__BetHorseRacingGuidePriceSkeleton",
                    componentId: "sc-80tuu0-1"
                })(["", ""], function(e) {
                    var t, n = e.theme.preset.BetHorseRacingGuidePricesData;
                    return (0, d.AH)(["height:", ";"], (0, p.Bc)(null == n || null === (t = n.font) || void 0 === t ? void 0 : t[4]))
                }),
                I = function() {
                    return (0, C.jsxs)(P, {
                        children: [(0, C.jsx)(k, {}), (0, C.jsx)(k, {}), (0, C.jsx)(k, {}), (0, C.jsx)(k, {}), (0, C.jsx)(k, {})]
                    })
                },
                A = n(23730);

            function T(e) {
                return T = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, T(e)
            }

            function N(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function H(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? N(Object(n), !0).forEach(function(t) {
                        _(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : N(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function _(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != T(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != T(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == T(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var E = ["Selection", "Stake", "GuideOdds", "ToReturn"],
                D = function(e) {
                    var t = e.data,
                        n = e.stake,
                        o = (0, x.WD)().translate;
                    if (!t) return (0, C.jsx)(I, {});
                    var i = t.map(function(e) {
                        var t = e.price && n ? Number((0, S.A)(e.price).times((0, S.A)(n)).round(2, S.A.roundHalfUp)) : null;
                        return H(H({}, e), {}, {
                            price: e.price || o("hrSP"),
                            selectionTotal: t,
                            stake: null != n ? n : 0
                        })
                    });
                    return (0, C.jsx)(h, {
                        children: (0, C.jsxs)(g, {
                            children: [E.map(function(e, t) {
                                return (0, C.jsx)(b, {
                                    "data-first-col": 0 === t,
                                    children: (0, C.jsx)(j.K, {
                                        messageKey: e
                                    })
                                }, e)
                            }), i.map(function(e) {
                                return (0, C.jsxs)(r.Fragment, {
                                    children: [(0, C.jsx)(v, {
                                        "data-first-col": !0,
                                        children: e.selection
                                    }), (0, C.jsx)(v, {
                                        children: (0, C.jsx)(A.a, {
                                            value: e.stake
                                        })
                                    }), (0, C.jsx)(v, {
                                        children: e.price
                                    }), (0, C.jsx)(v, {
                                        children: null !== e.selectionTotal ? (0, C.jsx)(A.a, {
                                            value: e.selectionTotal
                                        }) : ""
                                    })]
                                }, e.selection)
                            })]
                        })
                    })
                },
                F = function(e) {
                    var t = e.isOpen,
                        n = e.title,
                        r = e.onTriggerClick,
                        o = (0, x.WD)().translate;
                    return (0, C.jsxs)(B, {
                        onClick: function(e) {
                            e.stopPropagation(), r()
                        },
                        children: [n || o(t ? "ShowOdds" : "HideOdds"), (0, C.jsx)(w, {
                            isOpen: t
                        })]
                    })
                },
                W = function(e) {
                    var t, n, o = e.runners,
                        a = e.isReversed,
                        s = e.marketTypeId,
                        l = e.triggerTitle,
                        u = e.eventId,
                        d = e.stake,
                        p = e.id,
                        f = (t = p, n = (0, r.useRef)(c({
                            instanceKey: t
                        })).current, (0, i.Pj)(n, function(e) {
                            return e.actions
                        })),
                        h = f.toggleGuidePrices,
                        g = f.stop,
                        m = function(e) {
                            var t = (0, r.useRef)(c({
                                instanceKey: e
                            })).current;
                            return (0, i.Pj)(t, function(e) {
                                return e.data
                            })
                        }(p),
                        b = Boolean(m),
                        v = {
                            eventId: u,
                            combination: o.map(function(e) {
                                return e.order
                            }),
                            marketTypeId: s,
                            isAny: a
                        };
                    return (0, r.useEffect)(function() {
                        return function() {
                            g()
                        }
                    }, [g]), (0, C.jsxs)(r.Fragment, {
                        children: [(0, C.jsx)(F, {
                            isOpen: b,
                            onTriggerClick: function() {
                                return h(v)
                            },
                            title: l
                        }), (0, C.jsx)(y, {
                            children: b ? (0, C.jsx)(D, {
                                data: null == m ? void 0 : m.prices,
                                stake: d
                            }) : null
                        })]
                    })
                };

            function R(e) {
                return R = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, R(e)
            }

            function K(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function V(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? K(Object(n), !0).forEach(function(t) {
                        L(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : K(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function L(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != R(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != R(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == R(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var M = function(e, t) {
                return {
                    BetHorseRacingGuidePricesTrigger: V({
                        background: e.palette.background.paper,
                        borderColor: e.palette.background.paper,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        color: e.palette.common.black,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                        spacing: e.spacing(),
                        paddingHorizontal: e.spacing(.75),
                        paddingVertical: e.spacing(.75)
                    }, t.BetHorseRacingGuidePricesTrigger),
                    BetHorseRacingGuidePrices: V({
                        paddingHorizontal: e.spacing(1),
                        paddingVertical: e.spacing(1),
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: "6px",
                        background: "#F4F4F5"
                    }, t.BetHorseRacingGuidePrices),
                    BetHorseRacingGuidePricesTitle: V({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"]
                    }, t.BetHorseRacingGuidePricesTitle),
                    BetHorseRacingGuidePricesData: V({
                        dataColor: e.palette.text.primary,
                        dataFont: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.BetHorseRacingGuidePricesData)
                }
            }
        },
        52263: (e, t, n) => {
            n.d(t, {
                RA: () => m,
                W7: () => S
            });
            var r = n(58999),
                o = n(131),
                i = n(24662),
                a = n(52554),
                s = i.Ay.button.withConfig({
                    displayName: "ShareButtonsstyled__ShareButton",
                    componentId: "sc-1q2v2zw-0"
                })(["background:transparent;cursor:pointer;padding:0;border:0;height:min-content;width:fit-content;", ""], function(e) {
                    var t = e.disabled;
                    return (0, i.AH)(["cursor:", ";filter:", ";"], t ? "auto" : "pointer", t ? "opacity(30%)" : "")
                }),
                l = (0, i.Ay)(a.Jg).withConfig({
                    displayName: "ShareButtonsstyled__FacebookIcon",
                    componentId: "sc-1q2v2zw-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ShareButtonFacebook;
                    return (0, i.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                u = (0, i.Ay)(a.Jg).withConfig({
                    displayName: "ShareButtonsstyled__TwitterIcon",
                    componentId: "sc-1q2v2zw-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ShareButtonTwitter;
                    return (0, i.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                c = (0, i.Ay)(a.Jg).withConfig({
                    displayName: "ShareButtonsstyled__WhatsAppIcon",
                    componentId: "sc-1q2v2zw-3"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ShareButtonWhatsApp;
                    return (0, i.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                d = (0, i.Ay)(a.Jg).withConfig({
                    displayName: "ShareButtonsstyled__EmailIcon",
                    componentId: "sc-1q2v2zw-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ShareButtonEmail;
                    return (0, i.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                p = (0, i.Ay)(a.Jg).withConfig({
                    displayName: "ShareButtonsstyled__TelegramIcon",
                    componentId: "sc-1q2v2zw-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ShareButtonTelegram;
                    return (0, i.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                f = n(31085);

            function y(e) {
                return y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, y(e)
            }

            function h(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != y(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != y(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == y(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var g = h(h(h(h(h({}, r.I9.Facebook, (0, f.jsx)(l, {
                    iconName: "Facebook"
                })), r.I9.Twitter, (0, f.jsx)(u, {
                    iconName: "X"
                })), r.I9.WhatsApp, (0, f.jsx)(c, {
                    iconName: "Whatsapp"
                })), r.I9.Email, (0, f.jsx)(d, {
                    iconName: "Messages"
                })), r.I9.Telegram, (0, f.jsx)(p, {
                    iconName: "Telegram"
                })),
                m = function(e) {
                    var t = e.isDisabled,
                        n = e.shareTypes,
                        i = e.onShare;
                    return null == n ? void 0 : n.map(function(e) {
                        return (0, f.jsx)(o.wV, {
                            title: r.I9[e],
                            disabledTriggerByClick: !0,
                            children: (0, f.jsx)(s, {
                                onClick: function() {
                                    return i(e)
                                },
                                disabled: t,
                                children: g[e]
                            })
                        }, e)
                    })
                };

            function b(e) {
                return b = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, b(e)
            }

            function v(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function B(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? v(Object(n), !0).forEach(function(t) {
                        w(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : v(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function w(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != b(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != b(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == b(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var S = function(e, t) {
                return {
                    ShareButtonEmail: B({
                        iconColor: "#697077"
                    }, t.ShareButtonEmail),
                    ShareButtonFacebook: B({
                        iconColor: "#3B5998"
                    }, t.ShareButtonFacebook),
                    ShareButtonTelegram: B({
                        iconColor: "#229ED9"
                    }, t.ShareButtonTelegram),
                    ShareButtonTwitter: B({
                        iconColor: "#1DA1F2"
                    }, t.ShareButtonTwitter),
                    ShareButtonWhatsApp: B({
                        iconColor: "#25D366"
                    }, t.ShareButtonWhatsApp)
                }
            }
        },
        58108: (e, t, n) => {
            n.d(t, {
                u: () => h
            });
            var r = n(14041),
                o = n(60042),
                i = n(58999),
                a = n(8145);

            function s(e) {
                return s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, s(e)
            }

            function l(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != s(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != s(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == s(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var u = l(l(l({}, i.QA.Default, (0, r.lazy)(function() {
                    return n.e(9956).then(n.bind(n, 59956))
                })), i.QA.Column, (0, r.lazy)(function() {
                    return n.e(2291).then(n.bind(n, 62291))
                })), i.QA.DynamicColumn, (0, r.lazy)(function() {
                    return n.e(3260).then(n.bind(n, 13260))
                })),
                c = n(31085);

            function d(e) {
                return d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, d(e)
            }

            function p(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function f(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? p(Object(n), !0).forEach(function(t) {
                        y(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function y(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != d(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != d(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == d(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var h = function(e) {
                var t, n = (0, r.useContext)(a.gI).variants,
                    s = e.bets,
                    l = e.emptyMessage,
                    d = e.showChildrenOnEmpty,
                    p = e.children,
                    y = u[null !== (t = null == n ? void 0 : n.BetList) && void 0 !== t ? t : i.QA.Default];
                return 0 === s.length ? (0, c.jsxs)(o.$j, {
                    children: [l, d && p]
                }) : (0, c.jsx)(r.Suspense, {
                    children: (0, c.jsx)(y, f({}, e))
                })
            }
        },
        60042: (e, t, n) => {
            n.d(t, {
                $j: () => f,
                DP: () => l,
                EE: () => y,
                I6: () => h,
                Jj: () => s,
                Lg: () => a,
                X1: () => c,
                aw: () => u,
                fr: () => d
            });
            var r = n(24662),
                o = n(59349),
                i = n(131),
                a = r.Ay.div.withConfig({
                    displayName: "BetHistorystyled__BetHistoryContainer",
                    componentId: "sc-ig0x2s-0"
                })(["display:grid;grid-auto-flow:row;grid-gap:8px;"]),
                s = r.Ay.div.withConfig({
                    displayName: "BetHistorystyled__FiltersContainer",
                    componentId: "sc-ig0x2s-1"
                })(["display:grid;gap:8px;"]),
                l = r.Ay.span.withConfig({
                    displayName: "BetHistorystyled__ExpandBetsLabel",
                    componentId: "sc-ig0x2s-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetHistoryExpandBets;
                    return (0, r.AH)(["", ";"], o.se.getTextStyles(t))
                }),
                u = r.Ay.div.withConfig({
                    displayName: "BetHistorystyled__ExpandBetsContainer",
                    componentId: "sc-ig0x2s-3"
                })(["display:flex;align-items:center;justify-content:space-between;", ""], function(e) {
                    var t = e.theme.preset.BetHistoryExpandBets;
                    return (0, r.AH)(["background:", ";gap:", ";", ";", ";"], null == t ? void 0 : t.background, (0, o.o$)(null == t ? void 0 : t.spacing), o.se.getPaddingStyles(t), o.se.getBorderStyles(t))
                }),
                c = (0, r.Ay)(i.dO).withConfig({
                    displayName: "BetHistorystyled__ExpandBetsSwitch",
                    componentId: "sc-ig0x2s-4"
                })([""]),
                d = r.Ay.button.withConfig({
                    displayName: "BetHistorystyled__ShowMoreBetsButton",
                    componentId: "sc-ig0x2s-5"
                })(["", " justify-self:center;cursor:pointer;", ""], o.se.getSizeStyles({
                    width: "250px"
                }), function(e) {
                    var t = e.theme.preset,
                        n = t.BetHistoryShowMoreButton,
                        i = t.BetHistoryShowMoreButtonHovered;
                    return (0, r.AH)(["", ""], o.se.getButtonStyles({
                        common: n,
                        hovered: i
                    }))
                }),
                p = r.Ay.div.withConfig({
                    displayName: "BetHistorystyled__PlaceHolderContainerBase",
                    componentId: "sc-ig0x2s-6"
                })(["display:grid;place-items:center;align-content:center;justify-content:center;gap:12px;padding:40px 0;box-sizing:border-box;"]),
                f = (0, r.Ay)(p).withConfig({
                    displayName: "BetHistorystyled__PlaceHolderContainer",
                    componentId: "sc-ig0x2s-7"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetHistoryHelper;
                    return (0, r.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, o.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                y = r.Ay.span.withConfig({
                    displayName: "BetHistorystyled__HelperText",
                    componentId: "sc-ig0x2s-8"
                })([""]),
                h = r.Ay.div.withConfig({
                    displayName: "BetHistorystyled__DateInputContainer",
                    componentId: "sc-ig0x2s-9"
                })(["display:grid;gap:16px;grid-template-columns:1fr 1fr;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetHistoryDateInput,
                        a = t.BetHistoryDateInputFocused;
                    return (0, r.AH)(["", "{", "}"], i.KO, o.se.getDateInputStyles({
                        dateInput: n,
                        dateInputFocused: a
                    }))
                })
        },
        63926: (e, t, n) => {
            n.d(t, {
                z: () => S,
                O: () => P
            });
            var r = n(14041),
                o = n(64968),
                i = n(51357),
                a = n(58999),
                s = n(17209),
                l = n(21974),
                u = n(24662),
                c = n(131),
                d = n(59349),
                p = u.Ay.div.withConfig({
                    displayName: "BetCashOutDetailsstyled__BetCashOutDetailsContainer",
                    componentId: "sc-1b3g6eg-0"
                })(["", ""], function(e) {
                    var t = e.theme.preset.CashOutDetails;
                    return (0, u.AH)(["background:", ";"], null == t ? void 0 : t.background)
                }),
                f = u.Ay.div.withConfig({
                    displayName: "BetCashOutDetailsstyled__BetCashOutDetailsHeader",
                    componentId: "sc-1b3g6eg-1"
                })(["display:grid;grid-template-columns:max-content 1fr;align-items:center;cursor:pointer;grid-gap:12px;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, u.AH)(["", ""], d.se.getPaddingStyles(t))
                }),
                y = u.Ay.div.withConfig({
                    displayName: "BetCashOutDetailsstyled__BetCashOutDetailsBody",
                    componentId: "sc-1b3g6eg-2"
                })([""]),
                h = u.Ay.div.withConfig({
                    displayName: "BetCashOutDetailsstyled__BetCashOutDetailsItem",
                    componentId: "sc-1b3g6eg-3"
                })(["display:grid;grid-template-columns:2fr 1fr;", ""], function(e) {
                    var t = e.theme.preset.BetTotals;
                    return (0, u.AH)(["", " grid-gap:", ";color:", ";", " ", ""], d.se.getPaddingStyles(t), (0, d.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.color, d.se.getBorderStyles(t), d.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                g = u.Ay.span.withConfig({
                    displayName: "BetCashOutDetailsstyled__BetCashOutDetailsLabel",
                    componentId: "sc-1b3g6eg-4"
                })([""]),
                m = u.Ay.span.withConfig({
                    displayName: "BetCashOutDetailsstyled__BetCashOutDetailsValue",
                    componentId: "sc-1b3g6eg-5"
                })(["text-align:right;", ""], function(e) {
                    var t = e.theme.preset.BetTotalsValue;
                    return (0, u.AH)(["color:", ";", ""], null == t ? void 0 : t.color, d.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                b = (0, u.Ay)(c.QE).withConfig({
                    displayName: "BetCashOutDetailsstyled__BetCashOutDetailsOpenIndicator",
                    componentId: "sc-1b3g6eg-6"
                })([""]),
                v = n(31085);

            function B(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return w(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? w(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var S = function(e) {
                var t = e.partialCashouts,
                    n = B((0, r.useState)(!1), 2),
                    u = n[0],
                    c = n[1];
                return null != t && t.length ? (0, v.jsxs)(r.Fragment, {
                    children: [(0, v.jsx)(l.iF, {}), (0, v.jsxs)(p, {
                        children: [(0, v.jsxs)(f, {
                            onClick: function() {
                                return c(!u)
                            },
                            children: [(0, v.jsx)(b, {
                                isOpen: u
                            }), (0, v.jsx)(o.K, {
                                messageKey: "cashOutDetails"
                            })]
                        }), u && (0, v.jsx)(y, {
                            children: null == t ? void 0 : t.map(function(e) {
                                return (0, v.jsxs)(r.Fragment, {
                                    children: [(0, v.jsx)(l.iF, {}), (0, v.jsxs)(h, {
                                        children: [(0, v.jsx)(g, {
                                            children: (0, v.jsx)(o.K, {
                                                messageKey: "RegId"
                                            })
                                        }), (0, v.jsx)(m, {
                                            children: e.regId
                                        }), (0, v.jsx)(g, {
                                            children: (0, v.jsx)(o.K, {
                                                messageKey: "Date created"
                                            })
                                        }), (0, v.jsx)(m, {
                                            children: (0, i.po)(e.creationDate, a.nY.DateFullTime)
                                        }), (0, v.jsx)(g, {
                                            children: (0, v.jsx)(o.K, {
                                                messageKey: "Total stake"
                                            })
                                        }), (0, v.jsx)(m, {
                                            children: e.totalStake
                                        }), (0, v.jsx)(g, {
                                            children: (0, v.jsx)(o.K, {
                                                messageKey: "Total win"
                                            })
                                        }), (0, v.jsx)(m, {
                                            children: e.winnings
                                        }), (0, v.jsx)(g, {
                                            children: (0, v.jsx)(o.K, {
                                                messageKey: "Status"
                                            })
                                        }), (0, v.jsx)(m, {
                                            children: (0, v.jsx)(o.K, {
                                                messageKey: (0, s.yC)(e.status)
                                            })
                                        })]
                                    })]
                                }, e.regId)
                            })
                        })]
                    })]
                }) : null
            };

            function x(e) {
                return x = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, x(e)
            }

            function j(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function O(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? j(Object(n), !0).forEach(function(t) {
                        C(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : j(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function C(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != x(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != x(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == x(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var P = function(e, t) {
                return {
                    CashOutDetails: O({
                        background: e.palette.grey[300]
                    }, t.CashOutDetails)
                }
            }
        },
        65079: (e, t, n) => {
            n.d(t, {
                _: () => y,
                n: () => B
            });
            var r = n(14041),
                o = n(64968),
                i = n(4626),
                a = n(29269),
                s = n(8145),
                l = n(59349),
                u = n(24662),
                c = n(131),
                d = u.Ay.button.withConfig({
                    displayName: "BetHistoryTabsstyled__BetHistoryTab",
                    componentId: "sc-9yct17-0"
                })(["cursor:pointer;touch-action:manipulation;width:100%;", ""], function(e) {
                    var t = e.theme,
                        n = e.selected,
                        r = t.preset,
                        o = r.BetHistoryTab,
                        i = r.BetHistoryTabSelected,
                        a = r.BetHistoryFilterButton,
                        s = r.BetHistoryFilterButtonHovered;
                    return (0, u.AH)(["", ";"], (0, c.k5)({
                        common: null != o ? o : a,
                        selected: null != i ? i : s,
                        isSelected: n
                    }))
                }),
                p = (0, u.Ay)(c.tU).withConfig({
                    displayName: "BetHistoryTabsstyled__BetHistoryTabsContainer",
                    componentId: "sc-9yct17-1"
                })(["", ""], function(e) {
                    var t, n, r = e.theme.preset,
                        o = r.BetHistoryTabs,
                        i = r.BetHistoryTab;
                    return (0, u.AH)(["", " ", "{grid-gap:", ";}"], (0, c.qE)({
                        tabsContainer: o,
                        tab: i
                    }), c.aW, (0, l.o$)(o ? null !== (t = null == o ? void 0 : o.spacing) && void 0 !== t ? t : 4 : null !== (n = null == i ? void 0 : i.spacing) && void 0 !== n ? n : 4))
                }),
                f = n(31085),
                y = function() {
                    var e = (0, r.useContext)(s.GV).showStatusFilter,
                        t = (0, i.Kn)(),
                        n = t.filters.useSnap().betStatusType,
                        a = e ? i.Ac : i.Ac.filter(function(e) {
                            return "open" === e.type || "settled" === e.type
                        });
                    return (0, f.jsx)(p, {
                        selectedTab: a.findIndex(function(e) {
                            return e.type === n
                        }),
                        children: a.map(function(e) {
                            var r = e.type;
                            return (0, f.jsx)(d, {
                                selected: n === r,
                                onClick: function() {
                                    t.filters.setBetStatusType(r), t.stopBetHistory(), t.fetchBetHistory()
                                },
                                children: (0, f.jsx)(o.K, {
                                    messageKey: h(r)
                                })
                            }, r)
                        })
                    })
                },
                h = function(e) {
                    return (0, a.YW)(e).with("open", function() {
                        return "Open"
                    }).with("settled", function() {
                        return "Settled"
                    }).with("won", function() {
                        return "Won"
                    }).with("lost", function() {
                        return "Lost"
                    }).with("cashOut", function() {
                        return "Cashout"
                    }).otherwise(function() {
                        return "Lost"
                    })
                };

            function g(e) {
                return g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, g(e)
            }

            function m(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function b(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? m(Object(n), !0).forEach(function(t) {
                        v(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function v(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != g(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != g(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == g(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var B = function(e, t) {
                return {
                    BetHistoryTabs: b({
                        borderRadius: 0,
                        borderWidth: 0,
                        borderColor: "unset",
                        spacing: e.spacing(2)
                    }, t.BetHistoryTabs),
                    BetHistoryTab: b(b({}, l.TV), {}, {
                        borderRadius: 0,
                        borderWidth: 0,
                        borderColor: "unset",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        color: e.palette.text.secondary,
                        background: e.palette.common.white,
                        textTransform: "capitalize",
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing()
                    }, t.BetHistoryTab),
                    BetHistoryTabSelected: b({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        borderColor: e.palette.primary.main,
                        borderWidth: "0 0 2px 0",
                        color: e.palette.text.primary
                    }, t.BetHistoryTabSelected),
                    BetHistoryFilterButton: b(b({}, l.Wv), {}, {
                        borderColor: "unset",
                        borderWidth: 0,
                        background: e.palette.background.paper,
                        borderRadius: e.shape.borderRadius,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "uppercase"
                    }, t.BetHistoryFilterButton),
                    BetHistoryFilterButtonHovered: b({
                        background: "rgba(0, 0, 0, 0.1)",
                        borderColor: e.palette.secondary.dark,
                        color: e.palette.text.primary
                    }, t.BetHistoryFilterButtonHovered)
                }
            }
        },
        70572: (e, t, n) => {
            n.d(t, {
                Dp: () => u,
                HS: () => l,
                aO: () => s
            });
            var r = n(58999),
                o = n(14041);

            function i(e) {
                return i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, i(e)
            }

            function a(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != i(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != i(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var s = a(a({}, r.Po.Default, (0, o.lazy)(function() {
                    return Promise.all([n.e(564), n.e(5088), n.e(9790), n.e(8190), n.e(1591), n.e(7796), n.e(3125), n.e(3373), n.e(1585)]).then(n.bind(n, 71585))
                })), r.Po.PaintedHeader, (0, o.lazy)(function() {
                    return Promise.all([n.e(564), n.e(5088), n.e(9790), n.e(8190), n.e(1591), n.e(7796), n.e(3125), n.e(3373), n.e(5018), n.e(3775)]).then(n.bind(n, 43775))
                })),
                l = a(a({}, r.Po.Default, (0, o.lazy)(function() {
                    return Promise.all([n.e(564), n.e(5088), n.e(9790), n.e(8190), n.e(1591), n.e(7796), n.e(3125), n.e(3908)]).then(n.bind(n, 83908))
                })), r.Po.PaintedHeader, (0, o.lazy)(function() {
                    return Promise.all([n.e(564), n.e(5088), n.e(9790), n.e(8190), n.e(1591), n.e(7796), n.e(3125), n.e(5018), n.e(5581)]).then(n.bind(n, 5018))
                })),
                u = a(a({}, r.Po.Default, (0, o.lazy)(function() {
                    return n.e(8110).then(n.bind(n, 38110))
                })), r.Po.PaintedHeader, (0, o.lazy)(function() {
                    return Promise.all([n.e(564), n.e(5088), n.e(9790), n.e(8190), n.e(1591), n.e(7796), n.e(668)]).then(n.bind(n, 10668))
                }))
        },
        72906: (e, t, n) => {
            n.d(t, {
                Av: () => c,
                TR: () => u,
                Zn: () => l,
                pB: () => s,
                qI: () => d
            });
            var r = n(5240),
                o = n(59599);

            function i(e) {
                return function(e) {
                    if (Array.isArray(e)) return a(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return a(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? a(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function a(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var s = function(e, t) {
                    if (e) return t ? i(e.split(":")).reverse().join(":") : e
                },
                l = function(e, t) {
                    return t && !e.isVirtual && e.status === o.oQr.Open
                },
                u = function(e) {
                    var t;
                    return (null === (t = e.bbOdds) || void 0 === t ? void 0 : t.length) && !(0, r.u8)(e.marketTypeId)
                },
                c = function(e) {
                    return "selections" in e
                },
                d = function(e) {
                    return {
                        id: e.sportId,
                        typeId: e.sportTypeId
                    }
                }
        },
        75817: (e, t, n) => {
            n.r(t), n.d(t, {
                BetHistory: () => w,
                default: () => x
            });
            var r = n(17712),
                o = n(64968),
                i = n(4626),
                a = n(17266),
                s = n(5240),
                l = n(31794),
                u = n(58108),
                c = n(51357),
                d = n(65079),
                p = n(60042),
                f = n(58999),
                y = n(131),
                h = n(31085),
                g = function(e) {
                    var t = e.type,
                        n = (0, i.Kn)().useSnap().showExpandBets;
                    return (0, h.jsxs)(p.Jj, {
                        style: {
                            gridTemplateColumns: "mobile" === t ? "1fr" : "1fr ".concat(n ? "max-content " : "", "max-content")
                        },
                        children: [(0, h.jsx)(d._, {}), n ? (0, h.jsx)(b, {
                            type: t
                        }) : null, (0, h.jsx)(m, {})]
                    })
                },
                m = function() {
                    var e = (0, i.Kn)(),
                        t = e.filters.useSnap(),
                        n = t.dateFrom,
                        r = t.dateTo;
                    return (0, h.jsxs)(p.I6, {
                        children: [(0, h.jsx)(y.lr, {
                            type: "day",
                            date: n,
                            max: r,
                            onChange: function(t) {
                                e.filters.setDateFrom((0, c.S7)(t, !0)), e.clearAndFetch()
                            }
                        }), (0, h.jsx)(y.lr, {
                            type: "day",
                            min: n,
                            date: r,
                            max: new Date,
                            onChange: function(t) {
                                e.filters.setDateTo((0, c.S7)(t)), e.clearAndFetch()
                            }
                        })]
                    })
                },
                b = function(e) {
                    var t = e.type,
                        n = (0, i.Kn)(),
                        r = n.useSnap().isExpanded;
                    return (0, h.jsxs)(p.aw, {
                        style: {
                            order: t === f.Hw.Mobile ? 1 : 0
                        },
                        children: [(0, h.jsx)(p.DP, {
                            children: (0, h.jsx)(o.K, {
                                messageKey: "betHistoryExpandBets"
                            })
                        }), (0, h.jsx)(p.X1, {
                            checked: r,
                            onChange: function() {
                                return n.setIsExpanded(!r)
                            }
                        })]
                    })
                },
                v = n(33737),
                B = n(52554),
                w = function(e) {
                    var t = e.useFilters,
                        n = void 0 === t || t,
                        c = (0, i.Kn)(),
                        d = c.useBetHistoryMessage(),
                        f = (0, r.sg)(),
                        y = f.type,
                        m = f.ref,
                        b = a.k.auth.useAccessToken(),
                        w = c.useSnap(),
                        x = w.bets,
                        j = w.isLoading,
                        O = c.detail.useSnap().bet;
                    return b ? (0, h.jsx)(v.J, {
                        value: {
                            enableFiat: !0
                        },
                        children: (0, h.jsxs)(p.Lg, {
                            ref: m,
                            children: [n && (0, h.jsx)(g, {
                                type: y
                            }), j ? (0, h.jsx)(l.vo, {}) : (0, h.jsx)(u.u, {
                                type: y,
                                bets: x,
                                betDetails: O,
                                useBetsOverlay: !s.$0,
                                emptyMessage: (0, h.jsxs)(h.Fragment, {
                                    children: [(0, h.jsx)(B.Jg, {
                                        iconName: "HistoryPlaceholder"
                                    }), (0, h.jsx)(p.EE, {
                                        children: (0, h.jsx)(o.K, {
                                            messageKey: d
                                        })
                                    })]
                                }),
                                children: (0, h.jsx)(S, {})
                            })]
                        })
                    }) : null
                },
                S = function() {
                    var e = (0, i.Kn)();
                    return e.useSnap().isLastPage ? null : (0, h.jsx)(p.fr, {
                        onClick: function() {
                            return e.loadMoreBets()
                        },
                        children: (0, h.jsx)(o.K, {
                            messageKey: "showMoreBets"
                        })
                    })
                };
            const x = w
        },
        79323: (e, t, n) => {
            n.d(t, {
                _: () => d
            });
            var r = n(14041),
                o = n(8145),
                i = n(24662),
                a = i.Ay.div.withConfig({
                    displayName: "BetBrandLogostyled__BetBrandLogoContainer",
                    componentId: "sc-1exor1k-0"
                })([""]),
                s = i.Ay.img.withConfig({
                    displayName: "BetBrandLogostyled__BetBrandLogoImg",
                    componentId: "sc-1exor1k-1"
                })(["width:100%;"]),
                l = n(31085);

            function u(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var d = function(e) {
                var t = e.type,
                    n = (0, r.useContext)(o.qO),
                    i = u((0, r.useState)(!1), 2),
                    c = i[0],
                    d = i[1],
                    p = n[t];
                return !p || c ? null : (0, l.jsx)(a, {
                    children: (0, l.jsx)(s, {
                        src: p,
                        alt: "brand-logo",
                        loading: "lazy",
                        onError: function() {
                            return d(!0)
                        }
                    })
                })
            }
        },
        89679: (e, t, n) => {
            n.d(t, {
                r: () => f
            });
            var r = n(14041),
                o = n(17209),
                i = n(51357),
                a = n(58999),
                s = n(5240),
                l = n(64968),
                u = n(21974),
                c = n(31085);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var f = function(e) {
                var t, n = e.bet,
                    p = e.renderOddIcon,
                    f = (0, r.useMemo)(function() {
                        var e = {},
                            t = [];
                        return n.selections.forEach(function(n) {
                            n.marketTypeId === a.dE.TotalGoalGame ? t.push(n) : e[n.eventId] ? e[n.eventId].push(n) : e[n.eventId] = [n]
                        }), {
                            selectionsByEvents: e,
                            tggSelections: t
                        }
                    }, [n.selections]),
                    y = f.selectionsByEvents,
                    h = f.tggSelections;
                return (0, c.jsx)(u.OJ, {
                    children: (0, c.jsxs)(u.Be, {
                        children: [n.toto ? (0, c.jsxs)(r.Fragment, {
                            children: [(0, c.jsx)(u.Vn, {
                                children: (0, s.Zg)({
                                    sportName: n.toto.sportName,
                                    type: o.P9.translate(o.Eq[n.toto.typeId]),
                                    campaignName: n.toto.campaignName
                                })
                            }), null !== (t = n.toto) && void 0 !== t && t.hasTotalGoals ? (0, c.jsx)(u.GL, {
                                iconName: "TotalGoalRange"
                            }) : null, (0, c.jsx)(u.I1, {})]
                        }) : null, (0, c.jsx)(u.u9, {
                            children: Object.entries(y).map(function(e) {
                                var t = d(e, 2),
                                    n = t[0],
                                    r = t[1];
                                return (0, c.jsxs)(u.Ox, {
                                    children: [(0, c.jsx)(u.te, {
                                        children: r.map(function(e) {
                                            return (0, c.jsxs)(u.f7, {
                                                status: p ? null : e.status,
                                                children: [e.name, p ? p({
                                                    status: e.status
                                                }) : null]
                                            }, e.id)
                                        })
                                    }), (0, c.jsx)(u.CR, {
                                        children: r[0].eventName
                                    }), (0, c.jsx)(u.TA, {
                                        children: (0, i.po)(r[0].eventDate, a.nY.DateFullTime)
                                    })]
                                }, n)
                            })
                        }), 0 !== h.length ? (0, c.jsxs)(u.z, {
                            children: [(0, c.jsx)("span", {
                                children: (0, c.jsx)(l.K, {
                                    messageKey: "totalGoalRange"
                                })
                            }), (0, c.jsx)(u.te, {
                                children: h.map(function(e) {
                                    return (0, c.jsx)(u.f7, {
                                        status: e.status,
                                        children: e.name
                                    }, e.id)
                                })
                            })]
                        }) : null]
                    })
                })
            }
        },
        93129: (e, t, n) => {
            n.d(t, {
                Pb: () => r.Pb,
                _1: () => C._,
                Xh: () => o.X,
                Q$: () => s.BetHistory,
                mz: () => g,
                lP: () => O.l,
                um: () => l.u,
                qR: () => X,
                GB: () => P.G,
                o1: () => k.o,
                qF: () => r.qF,
                O1: () => i.O,
                an: () => o.a,
                Pi: () => x,
                n0: () => a.n,
                Lc: () => O.L,
                hB: () => P.h,
                Aj: () => j.Aj,
                Av: () => r.Av,
                XW: () => r.XW
            });
            var r = n(27141),
                o = n(29453),
                i = n(63926),
                a = n(65079),
                s = n(75817),
                l = n(58108),
                u = n(14041),
                c = n(31085);

            function d(e) {
                return d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, d(e)
            }

            function p(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function f(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? p(Object(n), !0).forEach(function(t) {
                        y(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function y(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != d(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != d(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == d(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var h = (0, u.lazy)(function() {
                    return Promise.resolve().then(n.bind(n, 75817))
                }),
                g = function(e) {
                    return (0, c.jsx)(u.Suspense, {
                        fallback: (0, c.jsx)("div", {}),
                        children: (0, c.jsx)(h, f({}, e))
                    })
                },
                m = n(59349);

            function b(e) {
                return b = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, b(e)
            }

            function v(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function B(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? v(Object(n), !0).forEach(function(t) {
                        w(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : v(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function w(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != b(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != b(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == b(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var S, x = function(e, t) {
                    return {
                        BetHistoryDateInput: B(B({}, m.cH), {}, {
                            background: "#F3F3F4",
                            borderColor: "#F3F3F4",
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            color: e.palette.common.black,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                            paddingHorizontal: e.spacing(),
                            paddingVertical: e.spacing()
                        }, t.BetHistoryDateInput),
                        BetHistoryDateInputFocused: B({
                            background: "white",
                            borderColor: e.palette.primary.main,
                            color: "currentColor"
                        }, t.BetHistoryDateInputFocused),
                        BetHistoryHelper: B({
                            font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                            color: e.palette.text.primary
                        }, t.BetHistoryHelper),
                        BetHistoryShowMoreButton: B(B({}, m.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            borderRadius: e.shape.borderRadius,
                            background: e.palette.background.paper,
                            color: e.palette.text.primary,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                            paddingHorizontal: e.spacing(),
                            paddingVertical: e.spacing(),
                            textTransform: "uppercase"
                        }, t.BetHistoryShowMoreButton),
                        BetHistoryShowMoreButtonHovered: B({
                            background: e.palette.grey[300],
                            color: e.palette.text.primary
                        }, t.BetHistoryShowMoreButtonHovered),
                        BetHistoryExpandBets: B({
                            background: "#F3F3F4",
                            color: e.palette.text.primary,
                            paddingHorizontal: e.spacing(),
                            paddingVertical: e.spacing(),
                            borderColor: "#F3F3F4",
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                        }, t.BetHistoryExpandBets)
                    }
                },
                j = n(45049),
                O = n(51749),
                C = n(79323),
                P = n(12565),
                k = n(2171),
                I = n(24662),
                A = n(39303);

            function T() {
                return T = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }, T.apply(null, arguments)
            }
            var N = function(e, t) {
                    return u.createElement("svg", T({
                        width: 16,
                        height: 16,
                        viewBox: "0 0 16 16",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        ref: t
                    }, e), S || (S = u.createElement("path", {
                        d: "M1 9.24695C1.59284 12.518 4.53217 15 8 15C11.8968 15 15 11.866 15 8C15 4.13401 11.8968 1 8 1C5.03045 1 2.43355 2.81996 1.39237 5.39691",
                        stroke: "white",
                        strokeWidth: 1.5,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })))
                },
                H = (0, u.forwardRef)(N);
            var _ = n(52554);

            function E(e) {
                return E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, E(e)
            }

            function D(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function F(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? D(Object(n), !0).forEach(function(t) {
                        W(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : D(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function W(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != E(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != E(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == E(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var R = (0, I.i7)(["0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}"]),
                K = (0, I.Ay)(H).withConfig({
                    displayName: "BetPayOutstyled__PayoutButtonLoadingIcon",
                    componentId: "sc-q00xlz-0"
                })(["path{stroke:currentColor;}width:14px;height:14px;animation:", " 1s linear infinite;"], R),
                V = (0, I.Ay)(_.Jg).withConfig({
                    displayName: "BetPayOutstyled__PayOutButtonSuccessIcon",
                    componentId: "sc-q00xlz-1"
                })(["width:16px;height:16px;"]),
                L = (0, I.Ay)(A.Fc).withConfig({
                    displayName: "BetPayOutstyled__PayOutWarning",
                    componentId: "sc-q00xlz-2"
                })([""]),
                M = I.Ay.button.withConfig({
                    displayName: "BetPayOutstyled__PayOutButton",
                    componentId: "sc-q00xlz-3"
                })(["display:flex;align-items:center;justify-content:center;width:100%;gap:8px;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.CashOutButton,
                        r = t.CashOutButtonHovered,
                        o = t.CashOutButtonDisabled,
                        i = t.CashOutButtonSuccess;
                    return (0, I.AH)(["", ';&[data-is-success="true"]{', ";}"], m.se.getButtonStyles({
                        common: n,
                        hovered: r,
                        disabled: o
                    }), m.se.getButtonStyles({
                        common: F(F({}, n), i)
                    }))
                }),
                z = n(64968),
                G = n(58999),
                $ = n(29269),
                U = n(4626),
                J = n(17209),
                q = n(17266),
                X = function(e) {
                    var t, n, r = e.bet,
                        o = (0, U.Kn)(),
                        i = o.detail.useSnap(),
                        a = i.isPayOutLoading,
                        s = i.isPayOutError,
                        l = null === (t = r.aamsPayout) || void 0 === t ? void 0 : t.errorCode,
                        d = null === (n = r.aamsPayout) || void 0 === n ? void 0 : n.status,
                        p = a || G.hK.InProgress === d,
                        f = p || l || d !== G.hK.Ready;
                    (0, u.useEffect)(function() {
                        return function() {
                            return o.detail.stopPayOut()
                        }
                    }, [o.detail.stopPayOut]);
                    var y = !s && l !== G.p$.NotFound && l !== G.p$.NotPayable && l !== G.p$.AlreadyPaid && l !== G.p$.Canceled;
                    return r.aamsPayout ? (0, c.jsxs)(c.Fragment, {
                        children: [l || d === G.hK.Error ? (0, c.jsx)(L, {
                            id: "payOutWarning",
                            type: G.vT.Warning,
                            message: (0, J.uS)(l),
                            autoRemove: !1,
                            actions: []
                        }) : null, y ? (0, c.jsxs)(M, {
                            "data-is-success": d === G.hK.Success,
                            disabled: Boolean(f),
                            onClick: function() {
                                return o.detail.fetchPayOut({
                                    intBetId: r.id,
                                    accountCode: q.k.auth.getAccountCode()
                                })
                            },
                            children: [(0, c.jsx)(z.K, {
                                messageKey: (0, J.I0)(p ? G.hK.InProgress : d)
                            }), (0, $.YW)({
                                statusCode: d,
                                isLoading: p
                            }).with({
                                isLoading: !0
                            }, function() {
                                return (0, c.jsx)(K, {})
                            }).with({
                                statusCode: G.hK.Success
                            }, function() {
                                return (0, c.jsx)(V, {
                                    iconName: "Done"
                                })
                            }).otherwise(function() {
                                return null
                            })]
                        }) : null]
                    }) : null
                }
        },
        96099: (e, t, n) => {
            n.d(t, {
                r: () => c,
                g: () => f
            });
            var r = n(14041),
                o = n(31085);

            function i(e) {
                return i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, i(e)
            }

            function a(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function s(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != i(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != i(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function c(e, t) {
                var n = {},
                    i = (0, r.createContext)(null);
                return {
                    Provider: function(t) {
                        var u = t.value,
                            c = t.children,
                            d = (0, r.useState)(function() {
                                return n[u.instanceKey] || (n[u.instanceKey] = new e(function(e) {
                                    for (var t = 1; t < arguments.length; t++) {
                                        var n = null != arguments[t] ? arguments[t] : {};
                                        t % 2 ? a(Object(n), !0).forEach(function(t) {
                                            s(e, t, n[t])
                                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach(function(t) {
                                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                                        })
                                    }
                                    return e
                                }({
                                    instanceKey: u.instanceKey
                                }, u))), n[u.instanceKey]
                            }),
                            p = l(d, 1)[0];
                        return (0, o.jsx)(i.Provider, {
                            value: p,
                            children: c
                        })
                    },
                    ValueProvider: function(e) {
                        var t = e.value,
                            n = e.children;
                        return (0, o.jsx)(i.Provider, {
                            value: t.store,
                            children: n
                        })
                    },
                    StatelessProvider: function(t) {
                        var n = t.value,
                            r = t.children,
                            a = new e(n);
                        return (0, o.jsx)(i.Provider, {
                            value: a,
                            children: r
                        })
                    },
                    useContextStore: function() {
                        var e = (0, r.useContext)(i);
                        if (!e) throw new Error("Missing ".concat(t, ".Provider in the tree"));
                        return e
                    },
                    useSafeContextStore: function() {
                        var e = (0, r.useContext)(i);
                        return e || null
                    },
                    instances: n
                }
            }
            var d = n(89168),
                p = n(75337),
                f = function(e, t) {
                    var n = t.name;
                    (0, d.B1)(e, function() {
                        try {
                            p.t.save(n, {
                                version: t.version,
                                state: (0, d.P9)(e)
                            })
                        } catch (r) {
                            console.warn("LocalStorage save error:", r)
                        }
                    });
                    var r = p.t.restore(n);
                    if (!r) return e;
                    if (t.version && r.version !== t.version) return p.t.save(n, {
                        version: t.version,
                        state: (0, d.P9)(e)
                    }), e;
                    for (var o in r.state) e[o] = r.state[o];
                    return e
                }
        },
        96486: (e, t, n) => {
            n.d(t, {
                ov: () => P,
                ZA: () => j,
                D0: () => I,
                Gu: () => k,
                VL: () => w,
                cM: () => x,
                jX: () => S
            });
            var r = n(38089),
                o = n(43132),
                i = n(17266),
                a = n(19100),
                s = n(83633),
                l = n(17209),
                u = n(90550),
                c = n(33673),
                d = n(58999),
                p = function(e, t) {
                    return {
                        isBetSlipPrintingEnabled: !1,
                        enableBookPrint: !1,
                        useCustomPrint: !1,
                        printBooking: function(e) {
                            var n = a.V.options.getOptions("printOptions");
                            if (s.Bt.emit("onBetReservationPrint", e), !t().useCustomPrint) {
                                var r = (0, c.GN)().static || window.location.origin,
                                    o = new URL("".concat(r, "/printBookCode.html"));
                                if (o.searchParams.append("integration", u.i.integration), o.searchParams.append("code", e.code), o.searchParams.append("title", e.title), d.Ko.QR === (null == n ? void 0 : n.betReservationCodeType)) {
                                    var i = n.urlTemplate.replace("{0}", "reservationCode").replace("{1}", e.code);
                                    o.searchParams.append("qr", i || e.code)
                                }
                                window.open(o, "_blank")
                            }
                        }
                    }
                },
                f = function(e) {
                    return {
                        isBetHistoryCombinationsPrintingEnabled: !1,
                        isBetHistoryPrintingEnabled: !1,
                        setBetHistoryPrinting: function(t) {
                            var n = t.isBetHistoryPrintingEnabled,
                                r = t.isBetHistoryCombinationsPrintingEnabled;
                            e({
                                isBetHistoryPrintingEnabled: n,
                                isBetHistoryCombinationsPrintingEnabled: r
                            })
                        }
                    }
                },
                y = function(e, t) {
                    return {
                        useCustomPrint: !1,
                        getSearchParams: function() {
                            return new URLSearchParams({
                                integration: u.i.integration,
                                culture: u.i.culture
                            })
                        },
                        getNewPrintURL: function(e) {
                            var n = e.betIds,
                                r = e.betPrintingType,
                                o = t().getSearchParams();
                            o.append("betId", n.join()), o.append("oddsFormat", String(i.k.oddsFormat.getFormat())), o.append("currencyDisplay", String(i.k.auth.getCurrencyDisplay())), o.append("accessToken", i.k.auth.getAccessToken()), u.i.dateFormat && o.append("dateFormat", JSON.stringify(u.i.dateFormat));
                            var a = (0, c.GN)().static || window.location.origin;
                            return "".concat(a, "/").concat(r === d.$$.PrintCoupon ? "printCoupon.html" : "printCombinations.html", "?").concat(o.toString())
                        },
                        print: function(e) {
                            var n = t().useCustomPrint;
                            if (s.Bt.emit("onBetPrinted", {
                                    betIds: e.betIds
                                }), !n) {
                                var r = t().getNewPrintURL(e);
                                window.open(r, "_blank", "scrollbars")
                            }
                        }
                    }
                },
                h = n(56493);

            function g(e) {
                return g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, g(e)
            }

            function m(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function b(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? m(Object(n), !0).forEach(function(t) {
                        v(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function v(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != g(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != g(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == g(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var B = (0, r.vt)(function() {
                    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    t[0];
                    var r = t[1];
                    return s.Bt.sub("onBetShouldBePrinted", function(e) {
                        return r().print(e)
                    }), s.Bt.sub("onBetReservation", function(e) {
                        var t = e.reservationCode,
                            n = r(),
                            o = n.enableBookPrint,
                            a = n.printBooking;
                        i.k.systemParameters.getData().isAutomatedPrintEnabled && o && a({
                            code: t,
                            title: l.P9.translate("Your code is")
                        })
                    }), b(b(b({}, p.apply(void 0, t)), f.apply(void 0, t)), y.apply(void 0, t))
                }),
                w = function() {
                    return C(function(e) {
                        return e.print
                    })
                },
                S = function() {
                    var e = a.V.options.useOptions("printOptions"),
                        t = B(function(e) {
                            return e.isBetSlipPrintingEnabled
                        });
                    return b(b({}, e), {}, {
                        isBetSlipPrintingEnabled: t
                    })
                },
                x = function() {
                    return B(function(e) {
                        var t = e.enableBookPrint;
                        return {
                            printBooking: e.printBooking,
                            enableBookPrint: t
                        }
                    })
                },
                j = function(e) {
                    return B.setState(e)
                },
                O = (0, h.rn)(function() {
                    return (0, o.y)(function() {
                        return b(b({}, y.apply(void 0, arguments)), f.apply(void 0, arguments))
                    })
                }, "BetHistoryPrintingContext"),
                C = O.useContextStore,
                P = O.Provider,
                k = function() {
                    return C(function(e) {
                        return [{
                            isBetHistoryPrintingEnabled: e.isBetHistoryPrintingEnabled,
                            isBetHistoryCombinationsPrintingEnabled: e.isBetHistoryCombinationsPrintingEnabled
                        }, e.setBetHistoryPrinting]
                    })
                },
                I = function() {
                    return C(function(e) {
                        return e.print
                    })
                }
        }
    }
]);