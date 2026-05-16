"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [3366, 6099, 8480], {
        96099: (t, r, n) => {
            n.d(r, {
                r: () => l,
                g: () => b
            });
            var e = n(14041),
                i = n(31085);

            function o(t) {
                return o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, o(t)
            }

            function a(t, r) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var e = Object.getOwnPropertySymbols(t);
                    r && (e = e.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(t, r).enumerable
                    })), n.push.apply(n, e)
                }
                return n
            }

            function u(t, r, n) {
                return (r = function(t) {
                    var r = function(t, r) {
                        if ("object" != o(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var e = n.call(t, r || "default");
                            if ("object" != o(e)) return e;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == o(r) ? r : r + ""
                }(r)) in t ? Object.defineProperty(t, r, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = n, t
            }

            function c(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var e, i, o, a, u = [],
                            c = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === r) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (e = o.call(n)).done) && (u.push(e.value), u.length !== r); c = !0);
                        } catch (t) {
                            s = !0, i = t
                        } finally {
                            try {
                                if (!c && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw i
                            }
                        }
                        return u
                    }
                }(t, r) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return s(t, r);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(t, r) : void 0
                    }
                }(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var n = 0, e = Array(r); n < r; n++) e[n] = t[n];
                return e
            }

            function l(t, r) {
                var n = {},
                    o = (0, e.createContext)(null);
                return {
                    Provider: function(r) {
                        var s = r.value,
                            l = r.children,
                            f = (0, e.useState)(function() {
                                return n[s.instanceKey] || (n[s.instanceKey] = new t(function(t) {
                                    for (var r = 1; r < arguments.length; r++) {
                                        var n = null != arguments[r] ? arguments[r] : {};
                                        r % 2 ? a(Object(n), !0).forEach(function(r) {
                                            u(t, r, n[r])
                                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach(function(r) {
                                            Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r))
                                        })
                                    }
                                    return t
                                }({
                                    instanceKey: s.instanceKey
                                }, s))), n[s.instanceKey]
                            }),
                            p = c(f, 1)[0];
                        return (0, i.jsx)(o.Provider, {
                            value: p,
                            children: l
                        })
                    },
                    ValueProvider: function(t) {
                        var r = t.value,
                            n = t.children;
                        return (0, i.jsx)(o.Provider, {
                            value: r.store,
                            children: n
                        })
                    },
                    StatelessProvider: function(r) {
                        var n = r.value,
                            e = r.children,
                            a = new t(n);
                        return (0, i.jsx)(o.Provider, {
                            value: a,
                            children: e
                        })
                    },
                    useContextStore: function() {
                        var t = (0, e.useContext)(o);
                        if (!t) throw new Error("Missing ".concat(r, ".Provider in the tree"));
                        return t
                    },
                    useSafeContextStore: function() {
                        var t = (0, e.useContext)(o);
                        return t || null
                    },
                    instances: n
                }
            }
            var f = n(89168),
                p = n(75337),
                b = function(t, r) {
                    var n = r.name;
                    (0, f.B1)(t, function() {
                        try {
                            p.t.save(n, {
                                version: r.version,
                                state: (0, f.P9)(t)
                            })
                        } catch (e) {
                            console.warn("LocalStorage save error:", e)
                        }
                    });
                    var e = p.t.restore(n);
                    if (!e) return t;
                    if (r.version && e.version !== r.version) return p.t.save(n, {
                        version: r.version,
                        state: (0, f.P9)(t)
                    }), t;
                    for (var i in e.state) t[i] = e.state[i];
                    return t
                }
        },
        96486: (t, r, n) => {
            n.d(r, {
                ov: () => k,
                ZA: () => j,
                D0: () => H,
                Gu: () => E,
                VL: () => O,
                cM: () => S,
                jX: () => w
            });
            var e = n(38089),
                i = n(43132),
                o = n(17266),
                a = n(19100),
                u = n(83633),
                c = n(17209),
                s = n(90550),
                l = n(33673),
                f = n(58999),
                p = function(t, r) {
                    return {
                        isBetSlipPrintingEnabled: !1,
                        enableBookPrint: !1,
                        useCustomPrint: !1,
                        printBooking: function(t) {
                            var n = a.V.options.getOptions("printOptions");
                            if (u.Bt.emit("onBetReservationPrint", t), !r().useCustomPrint) {
                                var e = (0, l.GN)().static || window.location.origin,
                                    i = new URL("".concat(e, "/printBookCode.html"));
                                if (i.searchParams.append("integration", s.i.integration), i.searchParams.append("code", t.code), i.searchParams.append("title", t.title), f.Ko.QR === (null == n ? void 0 : n.betReservationCodeType)) {
                                    var o = n.urlTemplate.replace("{0}", "reservationCode").replace("{1}", t.code);
                                    i.searchParams.append("qr", o || t.code)
                                }
                                window.open(i, "_blank")
                            }
                        }
                    }
                },
                b = function(t) {
                    return {
                        isBetHistoryCombinationsPrintingEnabled: !1,
                        isBetHistoryPrintingEnabled: !1,
                        setBetHistoryPrinting: function(r) {
                            var n = r.isBetHistoryPrintingEnabled,
                                e = r.isBetHistoryCombinationsPrintingEnabled;
                            t({
                                isBetHistoryPrintingEnabled: n,
                                isBetHistoryCombinationsPrintingEnabled: e
                            })
                        }
                    }
                },
                y = function(t, r) {
                    return {
                        useCustomPrint: !1,
                        getSearchParams: function() {
                            return new URLSearchParams({
                                integration: s.i.integration,
                                culture: s.i.culture
                            })
                        },
                        getNewPrintURL: function(t) {
                            var n = t.betIds,
                                e = t.betPrintingType,
                                i = r().getSearchParams();
                            i.append("betId", n.join()), i.append("oddsFormat", String(o.k.oddsFormat.getFormat())), i.append("currencyDisplay", String(o.k.auth.getCurrencyDisplay())), i.append("accessToken", o.k.auth.getAccessToken()), s.i.dateFormat && i.append("dateFormat", JSON.stringify(s.i.dateFormat));
                            var a = (0, l.GN)().static || window.location.origin;
                            return "".concat(a, "/").concat(e === f.$$.PrintCoupon ? "printCoupon.html" : "printCombinations.html", "?").concat(i.toString())
                        },
                        print: function(t) {
                            var n = r().useCustomPrint;
                            if (u.Bt.emit("onBetPrinted", {
                                    betIds: t.betIds
                                }), !n) {
                                var e = r().getNewPrintURL(t);
                                window.open(e, "_blank", "scrollbars")
                            }
                        }
                    }
                },
                v = n(56493);

            function d(t) {
                return d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, d(t)
            }

            function m(t, r) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var e = Object.getOwnPropertySymbols(t);
                    r && (e = e.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(t, r).enumerable
                    })), n.push.apply(n, e)
                }
                return n
            }

            function P(t) {
                for (var r = 1; r < arguments.length; r++) {
                    var n = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? m(Object(n), !0).forEach(function(r) {
                        g(t, r, n[r])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach(function(r) {
                        Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r))
                    })
                }
                return t
            }

            function g(t, r, n) {
                return (r = function(t) {
                    var r = function(t, r) {
                        if ("object" != d(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var e = n.call(t, r || "default");
                            if ("object" != d(e)) return e;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == d(r) ? r : r + ""
                }(r)) in t ? Object.defineProperty(t, r, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = n, t
            }
            var h = (0, e.vt)(function() {
                    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++) r[n] = arguments[n];
                    r[0];
                    var e = r[1];
                    return u.Bt.sub("onBetShouldBePrinted", function(t) {
                        return e().print(t)
                    }), u.Bt.sub("onBetReservation", function(t) {
                        var r = t.reservationCode,
                            n = e(),
                            i = n.enableBookPrint,
                            a = n.printBooking;
                        o.k.systemParameters.getData().isAutomatedPrintEnabled && i && a({
                            code: r,
                            title: c.P9.translate("Your code is")
                        })
                    }), P(P(P({}, p.apply(void 0, r)), b.apply(void 0, r)), y.apply(void 0, r))
                }),
                O = function() {
                    return C(function(t) {
                        return t.print
                    })
                },
                w = function() {
                    var t = a.V.options.useOptions("printOptions"),
                        r = h(function(t) {
                            return t.isBetSlipPrintingEnabled
                        });
                    return P(P({}, t), {}, {
                        isBetSlipPrintingEnabled: r
                    })
                },
                S = function() {
                    return h(function(t) {
                        var r = t.enableBookPrint;
                        return {
                            printBooking: t.printBooking,
                            enableBookPrint: r
                        }
                    })
                },
                j = function(t) {
                    return h.setState(t)
                },
                B = (0, v.rn)(function() {
                    return (0, i.y)(function() {
                        return P(P({}, y.apply(void 0, arguments)), b.apply(void 0, arguments))
                    })
                }, "BetHistoryPrintingContext"),
                C = B.useContextStore,
                k = B.Provider,
                E = function() {
                    return C(function(t) {
                        return [{
                            isBetHistoryPrintingEnabled: t.isBetHistoryPrintingEnabled,
                            isBetHistoryCombinationsPrintingEnabled: t.isBetHistoryCombinationsPrintingEnabled
                        }, t.setBetHistoryPrinting]
                    })
                },
                H = function() {
                    return C(function(t) {
                        return t.print
                    })
                }
        }
    }
]);