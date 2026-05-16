"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [1282], {
        21282: (e, t, n) => {
            n.d(t, {
                l: () => R,
                u: () => L
            });
            var r = n(14041),
                o = n(58999),
                i = n(8145),
                l = n(24662),
                u = n(59349),
                a = l.Ay.div.withConfig({
                    displayName: "EventListVariant0styled__EventsListContainer",
                    componentId: "sc-1wmokn7-0"
                })(["display:grid;overflow:auto;", ""], function(e) {
                    var t = e.theme.preset.EventList;
                    return (0, l.AH)(["grid-row-gap:", ";", ";box-shadow:", ";background:", ";"], (0, u.o$)(null == t ? void 0 : t.rowSpacing), u.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background)
                }),
                c = n(31085),
                s = n(131),
                f = n(5240),
                d = l.Ay.div.withConfig({
                    displayName: "EventListVariant1styled__EventsListContainer",
                    componentId: "sc-ay47ld-0"
                })([""]),
                m = (0, l.Ay)(s.HO).withConfig({
                    displayName: "EventListVariant1styled__EventListScroller",
                    componentId: "sc-ay47ld-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.EventList,
                        r = t.EventListControls,
                        o = t.EventListControlsHovered,
                        i = t.EventListControlsDot,
                        a = t.EventListControlsDotSelected;
                    return (0, l.AH)(["grid-gap:8px;", "{grid-gap:", ";}", "{", " & > div{height:100%;box-sizing:border-box;}& > div > div{height:100%;box-sizing:border-box;}}", "{", "}", "{background:", ";&[data-selected='true']{background:", ";}", "}"], s.sA, (0, u.o$)(null == n ? void 0 : n.columnSpacing), s.UH, u.se.getSizeStyles({
                        width: f.Xb ? 300 : 400
                    }), s.sb, (0, s.a8)(r, o), s.cL, null == i ? void 0 : i.background, null == a ? void 0 : a.background, u.se.getBorderRadiusStyle(null == i ? void 0 : i.borderRadius))
                }),
                p = n(17712),
                h = l.Ay.div.withConfig({
                    displayName: "EventListVariant2styled__EventsListContainer",
                    componentId: "sc-1e0y7eu-0"
                })(["display:grid;overflow:auto;align-items:start;grid-template-columns:repeat(auto-fill,minmax(400px,1fr));&[data-mobile='true']{grid-template-columns:repeat(auto-fill,minmax(300px,1fr));}", ""], function(e) {
                    var t = e.theme.preset.EventList;
                    return (0, l.AH)(["grid-row-gap:", ";grid-column-gap:", ";box-shadow:", ";background:", ";", ";& > div{height:100%;box-sizing:border-box;}& > div > div{height:100%;box-sizing:border-box;}"], (0, u.o$)(null == t ? void 0 : t.rowSpacing), (0, u.o$)(null == t ? void 0 : t.columnSpacing), null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, u.se.getBorderStyles(t))
                }),
                v = n(90387),
                g = l.Ay.div.withConfig({
                    displayName: "EventListVariant3styled__EventsListContainer",
                    componentId: "sc-q1ryn8-0"
                })(["overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.EventList;
                    return (0, l.AH)(["", ";box-shadow:", ";background:", ";& > *{padding-top:", ";&[data-index='0']{padding-top:0;}}"], u.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, (0, u.o$)(null == t ? void 0 : t.rowSpacing))
                }),
                y = l.Ay.div.withConfig({
                    displayName: "EventListVariant3styled__EventListWrapper",
                    componentId: "sc-q1ryn8-1"
                })(["overflow:hidden;height:100%;"]);

            function w(e) {
                return w = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, w(e)
            }

            function S(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function C(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? S(Object(n), !0).forEach(function(t) {
                        I(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : S(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function I(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != w(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != w(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == w(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function x(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, l, u = [],
                            a = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                a = !1
                            } else
                                for (; !(a = (r = i.call(n)).done) && (u.push(r.value), u.length !== t); a = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!a && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function T(e) {
                return T = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, T(e)
            }

            function E(e, t, n) {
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
            var H = E(E(E(E({}, o.TH.Default, function(e) {
                    var t = e.events,
                        n = e.children;
                    return (0, c.jsx)(a, {
                        children: t.map(function(e, t) {
                            return n({
                                event: e,
                                index: t
                            })
                        })
                    })
                }), o.TH.WithScroller, function(e) {
                    var t = e.events,
                        n = e.children;
                    return (0, c.jsx)(d, {
                        children: (0, c.jsx)(m, {
                            children: t.map(function(e, t) {
                                return n({
                                    event: e,
                                    index: t
                                })
                            })
                        })
                    })
                }), o.TH.Grid, function(e) {
                    var t = e.events,
                        n = e.children,
                        r = (0, p.sg)(),
                        i = r.type,
                        l = r.ref;
                    return (0, c.jsx)(h, {
                        ref: l,
                        "data-mobile": i === o.Hw.Mobile,
                        children: t.map(function(e, t) {
                            return n({
                                event: e,
                                index: t
                            })
                        })
                    })
                }), o.TH.Virtualized, function(e) {
                    var t = e.children,
                        n = e.events,
                        r = e.saveOpenState,
                        o = x((0, p.Ml)(), 2),
                        i = o[0],
                        l = o[1];
                    return (0, c.jsx)(y, {
                        ref: i,
                        children: (0, c.jsx)(v.aY, C({
                            useWindowScroll: !l,
                            data: n,
                            itemContent: function(e, n) {
                                return t({
                                    event: n,
                                    index: e,
                                    saveOpenState: r
                                })
                            },
                            increaseViewportBy: 400,
                            components: {
                                List: g
                            }
                        }, l && {
                            customScrollParent: l
                        }))
                    })
                }),
                R = function(e) {
                    var t = e.children,
                        n = e.variant,
                        l = e.events,
                        u = e.saveOpenState,
                        a = (0, r.useContext)(i.gI).variants,
                        s = (0, r.useMemo)(function() {
                            var e;
                            return H[null !== (e = null != n ? n : null == a ? void 0 : a.EventList) && void 0 !== e ? e : o.TH.Default]
                        }, [n, null == a ? void 0 : a.EventList]);
                    return (0, c.jsx)(s, {
                        events: l,
                        saveOpenState: u,
                        children: t
                    })
                };

            function k(e) {
                return k = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, k(e)
            }

            function z(e, t) {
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
                    t % 2 ? z(Object(n), !0).forEach(function(t) {
                        B(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : z(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function B(e, t, n) {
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
            var L = function(e, t) {
                return {
                    EventList: O({
                        rowSpacing: e.spacing(),
                        columnSpacing: e.spacing(2),
                        borderRadius: 0,
                        borderColor: "unset",
                        borderWidth: 0
                    }, t.EventList),
                    EventListControls: O({
                        borderRadius: "50%",
                        borderColor: "unset",
                        borderWidth: 0,
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        height: 32,
                        width: 32
                    }, t.EventListControls),
                    EventListControlsHovered: O({
                        background: e.palette.primary.main,
                        color: e.palette.text.primary
                    }, t.EventListControlsHovered),
                    EventListControlsDot: O({
                        background: e.palette.grey.A100,
                        borderRadius: 10
                    }, t.EventListControlsDot),
                    EventListControlsDotSelected: O({
                        background: e.palette.primary.main
                    }, t.EventListControlsDotSelected)
                }
            }
        },
        90387: (e, t, n) => {
            n.d(t, {
                kN: () => $n,
                aY: () => Kn
            });
            var r = n(14041);

            function o(e, t) {
                return function(n) {
                    return e(t(n))
                }
            }

            function i(e, t) {
                return t(e)
            }

            function l(e, t) {
                return function(n) {
                    return e(t, n)
                }
            }

            function u(e, t) {
                return function() {
                    return e(t)
                }
            }

            function a(e, t) {
                return t(e), e
            }

            function c() {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return t
            }

            function s(e) {
                e()
            }

            function f(e) {
                return function() {
                    return e
                }
            }

            function d() {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return function() {
                    t.map(s)
                }
            }

            function m() {}

            function p(e, t) {
                return e(1, t)
            }

            function h(e, t) {
                e(0, t)
            }

            function v(e) {
                e(2)
            }

            function g(e) {
                return e(4)
            }

            function y(e, t) {
                return p(e, l(t, 0))
            }

            function w(e, t) {
                var n = e(1, function(e) {
                    n(), t(e)
                });
                return n
            }

            function S() {
                var e = [];
                return function(t, n) {
                    switch (t) {
                        case 2:
                            return void e.splice(0, e.length);
                        case 1:
                            return e.push(n),
                                function() {
                                    var t = e.indexOf(n);
                                    t > -1 && e.splice(t, 1)
                                };
                        case 0:
                            return void e.slice().forEach(function(e) {
                                e(n)
                            });
                        default:
                            throw new Error("unrecognized action " + t)
                    }
                }
            }

            function C(e) {
                var t = e,
                    n = S();
                return function(e, r) {
                    switch (e) {
                        case 1:
                            r(t);
                            break;
                        case 0:
                            t = r;
                            break;
                        case 4:
                            return t
                    }
                    return n(e, r)
                }
            }

            function I(e) {
                return a(S(), function(t) {
                    return y(e, t)
                })
            }

            function x(e, t) {
                return a(C(t), function(t) {
                    return y(e, t)
                })
            }

            function b() {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return function(e) {
                    return t.reduceRight(i, e)
                }
            }

            function T(e) {
                for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
                var o = b.apply(void 0, n);
                return function(t, n) {
                    switch (t) {
                        case 1:
                            return p(e, o(n));
                        case 2:
                            return void v(e);
                        default:
                            throw new Error("unrecognized action " + t)
                    }
                }
            }

            function E(e, t) {
                return e === t
            }

            function H(e) {
                var t;
                return void 0 === e && (e = E),
                    function(n) {
                        return function(r) {
                            e(t, r) || (t = r, n(r))
                        }
                    }
            }

            function R(e) {
                return function(t) {
                    return function(n) {
                        e(n) && t(n)
                    }
                }
            }

            function k(e) {
                return function(t) {
                    return o(t, e)
                }
            }

            function z(e) {
                return function(t) {
                    return function() {
                        return t(e)
                    }
                }
            }

            function O(e, t) {
                return function(n) {
                    return function(r) {
                        return n(t = e(t, r))
                    }
                }
            }

            function B(e) {
                return function(t) {
                    return function(n) {
                        e > 0 ? e-- : t(n)
                    }
                }
            }

            function L(e) {
                var t, n;
                return function(r) {
                    return function(o) {
                        t = o, n || (n = setTimeout(function() {
                            n = void 0, r(t)
                        }, e))
                    }
                }
            }

            function P(e) {
                var t, n;
                return function(r) {
                    return function(o) {
                        t = o, n && clearTimeout(n), n = setTimeout(function() {
                            r(t)
                        }, e)
                    }
                }
            }

            function A() {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                var r = new Array(t.length),
                    o = 0,
                    i = null,
                    l = Math.pow(2, t.length) - 1;
                return t.forEach(function(e, t) {
                        var n = Math.pow(2, t);
                        p(e, function(e) {
                            var u = o;
                            o |= n, r[t] = e, u !== l && o === l && i && (i(), i = null)
                        })
                    }),
                    function(e) {
                        return function(t) {
                            var n = function() {
                                return e([t].concat(r))
                            };
                            o === l ? n() : i = n
                        }
                    }
            }

            function j() {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return function(e, n) {
                    switch (e) {
                        case 1:
                            return d.apply(void 0, t.map(function(e) {
                                return p(e, n)
                            }));
                        case 2:
                            return;
                        default:
                            throw new Error("unrecognized action " + e)
                    }
                }
            }

            function M(e, t) {
                return void 0 === t && (t = E), T(e, H(t))
            }

            function F() {
                for (var e = S(), t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
                var o = new Array(n.length),
                    i = 0,
                    l = Math.pow(2, n.length) - 1;
                return n.forEach(function(t, n) {
                        var r = Math.pow(2, n);
                        p(t, function(t) {
                            o[n] = t, (i |= r) === l && h(e, o)
                        })
                    }),
                    function(t, n) {
                        switch (t) {
                            case 1:
                                return i === l && n(o), p(e, n);
                            case 2:
                                return v(e);
                            default:
                                throw new Error("unrecognized action " + t)
                        }
                    }
            }

            function W(e, t, n) {
                void 0 === t && (t = []);
                var r = (void 0 === n ? {
                    singleton: !0
                } : n).singleton;
                return {
                    id: D(),
                    constructor: e,
                    dependencies: t,
                    singleton: r
                }
            }
            var D = function() {
                return Symbol()
            };

            function V(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function N(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (n) return (n = n.call(e)).next.bind(n);
                if (Array.isArray(e) || (n = function(e, t) {
                        if (e) {
                            if ("string" == typeof e) return V(e, t);
                            var n = Object.prototype.toString.call(e).slice(8, -1);
                            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? V(e, t) : void 0
                        }
                    }(e)) || t && e && "number" == typeof e.length) {
                    n && (e = n);
                    var r = 0;
                    return function() {
                        return r >= e.length ? {
                            done: !0
                        } : {
                            done: !1,
                            value: e[r++]
                        }
                    }
                }
                throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }
            var G = ["children"];
            var _ = "undefined" != typeof document ? r.useLayoutEffect : r.useEffect;

            function U(e, t, n) {
                var o = Object.keys(t.required || {}),
                    i = Object.keys(t.optional || {}),
                    c = Object.keys(t.methods || {}),
                    s = Object.keys(t.events || {}),
                    d = (0, r.createContext)({});

                function y(e, n) {
                    e.propsReady && h(e.propsReady, !1);
                    for (var r, l = N(o); !(r = l()).done;) {
                        var u = r.value;
                        h(e[t.required[u]], n[u])
                    }
                    for (var a, c = N(i); !(a = c()).done;) {
                        var s = a.value;
                        if (s in n) h(e[t.optional[s]], n[s])
                    }
                    e.propsReady && h(e.propsReady, !0)
                }

                function w(e) {
                    return s.reduce(function(n, r) {
                        var o, i, l, u;
                        return n[r] = (o = e[t.events[r]], u = function() {
                            return i && i()
                        }, function(e, t) {
                            switch (e) {
                                case 1:
                                    if (t) {
                                        if (l === t) return;
                                        return u(), l = t, i = p(o, t)
                                    }
                                    return u(), m;
                                case 2:
                                    return u(), void(l = null);
                                default:
                                    throw new Error("unrecognized action " + e)
                            }
                        }), n
                    }, {})
                }
                var S = (0, r.forwardRef)(function(l, m) {
                    var g = l.children,
                        S = function(e, t) {
                            if (null == e) return {};
                            var n, r, o = {},
                                i = Object.keys(e);
                            for (r = 0; r < i.length; r++) n = i[r], t.indexOf(n) >= 0 || (o[n] = e[n]);
                            return o
                        }(l, G),
                        C = (0, r.useState)(function() {
                            return a(function(e) {
                                var t = new Map;
                                return function e(n) {
                                    var r = n.id,
                                        o = n.constructor,
                                        i = n.dependencies,
                                        l = n.singleton;
                                    if (l && t.has(r)) return t.get(r);
                                    var u = o(i.map(function(t) {
                                        return e(t)
                                    }));
                                    return l && t.set(r, u), u
                                }(e)
                            }(e), function(e) {
                                return y(e, S)
                            })
                        }),
                        I = C[0],
                        x = (0, r.useState)(u(w, I))[0];
                    return _(function() {
                        for (var e, t = N(s); !(e = t()).done;) {
                            var n = e.value;
                            n in S && p(x[n], S[n])
                        }
                        return function() {
                            Object.values(x).map(v)
                        }
                    }, [S, x, I]), _(function() {
                        y(I, S)
                    }), (0, r.useImperativeHandle)(m, f(function(e) {
                        return c.reduce(function(n, r) {
                            return n[r] = function(n) {
                                h(e[t.methods[r]], n)
                            }, n
                        }, {})
                    }(I))), (0, r.createElement)(d.Provider, {
                        value: I
                    }, n ? (0, r.createElement)(n, function(e, t) {
                        for (var n = {}, r = {}, o = 0, i = e.length; o < i;) r[e[o]] = 1, o += 1;
                        for (var l in t) r.hasOwnProperty(l) || (n[l] = t[l]);
                        return n
                    }([].concat(o, i, s), S), g) : g)
                });
                return {
                    Component: S,
                    usePublisher: function(e) {
                        return (0, r.useCallback)(l(h, (0, r.useContext)(d)[e]), [e])
                    },
                    useEmitterValue: function(e) {
                        var t = (0, r.useContext)(d)[e],
                            n = (0, r.useState)(u(g, t)),
                            o = n[0],
                            i = n[1];
                        return _(function() {
                            return p(t, function(e) {
                                e !== o && i(f(e))
                            })
                        }, [t, o]), o
                    },
                    useEmitter: function(e, t) {
                        var n = (0, r.useContext)(d)[e];
                        _(function() {
                            return p(n, t)
                        }, [t, n])
                    }
                }
            }
            var K = n(43144);

            function $() {
                return $ = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }, $.apply(this, arguments)
            }

            function q(e, t) {
                if (null == e) return {};
                var n, r, o = {},
                    i = Object.keys(e);
                for (r = 0; r < i.length; r++) t.indexOf(n = i[r]) >= 0 || (o[n] = e[n]);
                return o
            }

            function Y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function Z(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (n) return (n = n.call(e)).next.bind(n);
                if (Array.isArray(e) || (n = function(e, t) {
                        if (e) {
                            if ("string" == typeof e) return Y(e, t);
                            var n = Object.prototype.toString.call(e).slice(8, -1);
                            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Y(e, t) : void 0
                        }
                    }(e)) || t && e && "number" == typeof e.length) {
                    n && (e = n);
                    var r = 0;
                    return function() {
                        return r >= e.length ? {
                            done: !0
                        } : {
                            done: !1,
                            value: e[r++]
                        }
                    }
                }
                throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }
            var J, X, Q, ee = "undefined" != typeof document ? r.useLayoutEffect : r.useEffect;
            (Q = X || (X = {}))[Q.DEBUG = 0] = "DEBUG", Q[Q.INFO = 1] = "INFO", Q[Q.WARN = 2] = "WARN", Q[Q.ERROR = 3] = "ERROR";
            var te = ((J = {})[X.DEBUG] = "debug", J[X.INFO] = "log", J[X.WARN] = "warn", J[X.ERROR] = "error", J),
                ne = W(function() {
                    var e = C(X.ERROR);
                    return {
                        log: C(function(t, n, r) {
                            var o;
                            void 0 === r && (r = X.INFO), r >= (null != (o = ("undefined" == typeof globalThis ? window : globalThis).VIRTUOSO_LOG_LEVEL) ? o : g(e)) && console[te[r]]("%creact-virtuoso: %c%s %o", "color: #0253b3; font-weight: bold", "color: initial", t, n)
                        }),
                        logLevel: e
                    }
                }, [], {
                    singleton: !0
                });

            function re(e, t) {
                void 0 === t && (t = !0);
                var n = (0, r.useRef)(null),
                    o = function(e) {};
                if ("undefined" != typeof ResizeObserver) {
                    var i = new ResizeObserver(function(t) {
                        var n = t[0].target;
                        null !== n.offsetParent && e(n)
                    });
                    o = function(e) {
                        e && t ? (i.observe(e), n.current = e) : (n.current && i.unobserve(n.current), n.current = null)
                    }
                }
                return {
                    ref: n,
                    callbackRef: o
                }
            }

            function oe(e, t) {
                return void 0 === t && (t = !0), re(e, t).callbackRef
            }

            function ie(e, t, n, r, o, i, l) {
                return re(function(n) {
                    for (var u = function(e, t, n, r) {
                            var o = e.length;
                            if (0 === o) return null;
                            for (var i = [], l = 0; l < o; l++) {
                                var u = e.item(l);
                                if (u && void 0 !== u.dataset.index) {
                                    var a = parseInt(u.dataset.index),
                                        c = parseFloat(u.dataset.knownSize),
                                        s = t(u, "offsetHeight");
                                    if (0 === s && r("Zero-sized element, this should not happen", {
                                            child: u
                                        }, X.ERROR), s !== c) {
                                        var f = i[i.length - 1];
                                        0 === i.length || f.size !== s || f.endIndex !== a - 1 ? i.push({
                                            startIndex: a,
                                            endIndex: a,
                                            size: s
                                        }) : i[i.length - 1].endIndex++
                                    }
                                }
                            }
                            return i
                        }(n.children, t, 0, o), a = n.parentElement; !a.dataset.virtuosoScroller;) a = a.parentElement;
                    var c = "window" === a.firstElementChild.dataset.viewportType,
                        s = l ? l.scrollTop : c ? window.pageYOffset || document.documentElement.scrollTop : a.scrollTop,
                        f = l ? l.scrollHeight : c ? document.documentElement.scrollHeight : a.scrollHeight,
                        d = l ? l.offsetHeight : c ? window.innerHeight : a.offsetHeight;
                    r({
                        scrollTop: Math.max(s, 0),
                        scrollHeight: f,
                        viewportHeight: d
                    }), null == i || i(function(e, t, n) {
                        return "normal" === t || null != t && t.endsWith("px") || n("row-gap was not resolved to pixel value correctly", t, X.WARN), "normal" === t ? 0 : parseInt(null != t ? t : "0", 10)
                    }(0, getComputedStyle(n).rowGap, o)), null !== u && e(u)
                }, n)
            }

            function le(e, t) {
                return Math.round(e.getBoundingClientRect()[t])
            }

            function ue(e, t) {
                return Math.abs(e - t) < 1.01
            }

            function ae(e, t, n, o, i) {
                void 0 === o && (o = m);
                var l = (0, r.useRef)(null),
                    u = (0, r.useRef)(null),
                    a = (0, r.useRef)(null),
                    c = (0, r.useRef)(!1),
                    s = (0, r.useCallback)(function(n) {
                        var r = n.target,
                            o = r === window || r === document,
                            i = o ? window.pageYOffset || document.documentElement.scrollTop : r.scrollTop,
                            l = o ? document.documentElement.scrollHeight : r.scrollHeight,
                            s = o ? window.innerHeight : r.offsetHeight,
                            f = function() {
                                e({
                                    scrollTop: Math.max(i, 0),
                                    scrollHeight: l,
                                    viewportHeight: s
                                })
                            };
                        c.current ? (0, K.flushSync)(f) : f(), c.current = !1, null !== u.current && (i === u.current || i <= 0 || i === l - s) && (u.current = null, t(!0), a.current && (clearTimeout(a.current), a.current = null))
                    }, [e, t]);
                return (0, r.useEffect)(function() {
                    var e = i || l.current;
                    return o(i || l.current), s({
                            target: e
                        }), e.addEventListener("scroll", s, {
                            passive: !0
                        }),
                        function() {
                            o(null), e.removeEventListener("scroll", s)
                        }
                }, [l, s, n, o, i]), {
                    scrollerRef: l,
                    scrollByCallback: function(e) {
                        c.current = !0, l.current.scrollBy(e)
                    },
                    scrollToCallback: function(n) {
                        var r = l.current;
                        if (r && (!("offsetHeight" in r) || 0 !== r.offsetHeight)) {
                            var o, i, c, s = "smooth" === n.behavior;
                            if (r === window ? (i = Math.max(le(document.documentElement, "height"), document.documentElement.scrollHeight), o = window.innerHeight, c = document.documentElement.scrollTop) : (i = r.scrollHeight, o = le(r, "height"), c = r.scrollTop), n.top = Math.ceil(Math.max(Math.min(i - o, n.top), 0)), ue(o, i) || n.top === c) return e({
                                scrollTop: c,
                                scrollHeight: i,
                                viewportHeight: o
                            }), void(s && t(!0));
                            s ? (u.current = n.top, a.current && clearTimeout(a.current), a.current = setTimeout(function() {
                                a.current = null, u.current = null, t(!0)
                            }, 1e3)) : u.current = null, r.scrollTo(n)
                        }
                    }
                }
            }
            var ce = W(function() {
                    var e = S(),
                        t = S(),
                        n = C(0),
                        r = S(),
                        o = C(0),
                        i = S(),
                        l = S(),
                        u = C(0),
                        a = C(0),
                        c = C(0),
                        s = C(0),
                        f = S(),
                        d = S(),
                        m = C(!1),
                        p = C(!1);
                    return y(T(e, k(function(e) {
                        return e.scrollTop
                    })), t), y(T(e, k(function(e) {
                        return e.scrollHeight
                    })), l), y(t, o), {
                        scrollContainerState: e,
                        scrollTop: t,
                        viewportHeight: i,
                        headerHeight: u,
                        fixedHeaderHeight: a,
                        fixedFooterHeight: c,
                        footerHeight: s,
                        scrollHeight: l,
                        smoothScrollTargetReached: r,
                        react18ConcurrentRendering: p,
                        scrollTo: f,
                        scrollBy: d,
                        statefulScrollTop: o,
                        deviation: n,
                        scrollingInProgress: m
                    }
                }, [], {
                    singleton: !0
                }),
                se = {
                    lvl: 0
                };

            function fe(e, t, n, r, o) {
                return void 0 === r && (r = se), void 0 === o && (o = se), {
                    k: e,
                    v: t,
                    lvl: n,
                    l: r,
                    r: o
                }
            }

            function de(e) {
                return e === se
            }

            function me() {
                return se
            }

            function pe(e, t) {
                if (de(e)) return se;
                var n = e.k,
                    r = e.l,
                    o = e.r;
                if (t === n) {
                    if (de(r)) return o;
                    if (de(o)) return r;
                    var i = we(r);
                    return xe(Ce(e, {
                        k: i[0],
                        v: i[1],
                        l: Se(r)
                    }))
                }
                return xe(Ce(e, t < n ? {
                    l: pe(r, t)
                } : {
                    r: pe(o, t)
                }))
            }

            function he(e, t, n) {
                if (void 0 === n && (n = "k"), de(e)) return [-1 / 0, void 0];
                if (e[n] === t) return [e.k, e.v];
                if (e[n] < t) {
                    var r = he(e.r, t, n);
                    return -1 / 0 === r[0] ? [e.k, e.v] : r
                }
                return he(e.l, t, n)
            }

            function ve(e, t, n) {
                return de(e) ? fe(t, n, 1) : t === e.k ? Ce(e, {
                    k: t,
                    v: n
                }) : function(e) {
                    return Ee(He(e))
                }(Ce(e, t < e.k ? {
                    l: ve(e.l, t, n)
                } : {
                    r: ve(e.r, t, n)
                }))
            }

            function ge(e, t, n) {
                if (de(e)) return [];
                var r = e.k,
                    o = e.v,
                    i = e.r,
                    l = [];
                return r > t && (l = l.concat(ge(e.l, t, n))), r >= t && r <= n && l.push({
                    k: r,
                    v: o
                }), r <= n && (l = l.concat(ge(i, t, n))), l
            }

            function ye(e) {
                return de(e) ? [] : [].concat(ye(e.l), [{
                    k: e.k,
                    v: e.v
                }], ye(e.r))
            }

            function we(e) {
                return de(e.r) ? [e.k, e.v] : we(e.r)
            }

            function Se(e) {
                return de(e.r) ? e.l : xe(Ce(e, {
                    r: Se(e.r)
                }))
            }

            function Ce(e, t) {
                return fe(void 0 !== t.k ? t.k : e.k, void 0 !== t.v ? t.v : e.v, void 0 !== t.lvl ? t.lvl : e.lvl, void 0 !== t.l ? t.l : e.l, void 0 !== t.r ? t.r : e.r)
            }

            function Ie(e) {
                return de(e) || e.lvl > e.r.lvl
            }

            function xe(e) {
                var t = e.l,
                    n = e.r,
                    r = e.lvl;
                if (n.lvl >= r - 1 && t.lvl >= r - 1) return e;
                if (r > n.lvl + 1) {
                    if (Ie(t)) return He(Ce(e, {
                        lvl: r - 1
                    }));
                    if (de(t) || de(t.r)) throw new Error("Unexpected empty nodes");
                    return Ce(t.r, {
                        l: Ce(t, {
                            r: t.r.l
                        }),
                        r: Ce(e, {
                            l: t.r.r,
                            lvl: r - 1
                        }),
                        lvl: r
                    })
                }
                if (Ie(e)) return Ee(Ce(e, {
                    lvl: r - 1
                }));
                if (de(n) || de(n.l)) throw new Error("Unexpected empty nodes");
                var o = n.l,
                    i = Ie(o) ? n.lvl - 1 : n.lvl;
                return Ce(o, {
                    l: Ce(e, {
                        r: o.l,
                        lvl: r - 1
                    }),
                    r: Ee(Ce(n, {
                        l: o.r,
                        lvl: i
                    })),
                    lvl: o.lvl + 1
                })
            }

            function be(e, t, n) {
                return de(e) ? [] : Te(ge(e, he(e, t)[0], n), function(e) {
                    return {
                        index: e.k,
                        value: e.v
                    }
                })
            }

            function Te(e, t) {
                var n = e.length;
                if (0 === n) return [];
                for (var r = t(e[0]), o = r.index, i = r.value, l = [], u = 1; u < n; u++) {
                    var a = t(e[u]),
                        c = a.index,
                        s = a.value;
                    l.push({
                        start: o,
                        end: c - 1,
                        value: i
                    }), o = c, i = s
                }
                return l.push({
                    start: o,
                    end: 1 / 0,
                    value: i
                }), l
            }

            function Ee(e) {
                var t = e.r,
                    n = e.lvl;
                return de(t) || de(t.r) || t.lvl !== n || t.r.lvl !== n ? e : Ce(t, {
                    l: Ce(e, {
                        r: t.l
                    }),
                    lvl: n + 1
                })
            }

            function He(e) {
                var t = e.l;
                return de(t) || t.lvl !== e.lvl ? e : Ce(t, {
                    r: Ce(e, {
                        l: t.r
                    })
                })
            }

            function Re(e, t, n, r) {
                void 0 === r && (r = 0);
                for (var o = e.length - 1; r <= o;) {
                    var i = Math.floor((r + o) / 2),
                        l = n(e[i], t);
                    if (0 === l) return i;
                    if (-1 === l) {
                        if (o - r < 2) return i - 1;
                        o = i - 1
                    } else {
                        if (o === r) return i;
                        r = i + 1
                    }
                }
                throw new Error("Failed binary finding record in array - " + e.join(",") + ", searched for " + t)
            }

            function ke(e, t, n) {
                return e[Re(e, t, n)]
            }
            var ze = W(function() {
                return {
                    recalcInProgress: C(!1)
                }
            }, [], {
                singleton: !0
            });

            function Oe(e) {
                var t = e.size,
                    n = e.startIndex,
                    r = e.endIndex;
                return function(e) {
                    return e.start === n && (e.end === r || 1 / 0 === e.end) && e.value === t
                }
            }

            function Be(e, t) {
                var n = e.index;
                return t === n ? 0 : t < n ? -1 : 1
            }

            function Le(e, t) {
                var n = e.offset;
                return t === n ? 0 : t < n ? -1 : 1
            }

            function Pe(e) {
                return {
                    index: e.index,
                    value: e
                }
            }

            function Ae(e, t, n, r) {
                var o = e,
                    i = 0,
                    l = 0,
                    u = 0,
                    a = 0;
                if (0 !== t) {
                    u = o[a = Re(o, t - 1, Be)].offset;
                    var c = he(n, t - 1);
                    i = c[0], l = c[1], o.length && o[a].size === he(n, t)[1] && (a -= 1), o = o.slice(0, a + 1)
                } else o = [];
                for (var s, f = Z(be(n, t, 1 / 0)); !(s = f()).done;) {
                    var d = s.value,
                        m = d.start,
                        p = d.value,
                        h = m - i,
                        v = h * l + u + h * r;
                    o.push({
                        offset: v,
                        size: p,
                        index: m
                    }), i = m, u = v, l = p
                }
                return {
                    offsetTree: o,
                    lastIndex: i,
                    lastOffset: u,
                    lastSize: l
                }
            }

            function je(e, t) {
                var n = t[0],
                    r = t[1],
                    o = t[3];
                n.length > 0 && (0, t[2])("received item sizes", n, X.DEBUG);
                var i = e.sizeTree,
                    l = i,
                    u = 0;
                if (r.length > 0 && de(i) && 2 === n.length) {
                    var a = n[0].size,
                        c = n[1].size;
                    l = r.reduce(function(e, t) {
                        return ve(ve(e, t, a), t + 1, c)
                    }, l)
                } else {
                    var s = function(e, t) {
                        for (var n, r = de(e) ? 0 : 1 / 0, o = Z(t); !(n = o()).done;) {
                            var i = n.value,
                                l = i.size,
                                u = i.startIndex,
                                a = i.endIndex;
                            if (r = Math.min(r, u), de(e)) e = ve(e, 0, l);
                            else {
                                var c = be(e, u - 1, a + 1);
                                if (!c.some(Oe(i))) {
                                    for (var s, f = !1, d = !1, m = Z(c); !(s = m()).done;) {
                                        var p = s.value,
                                            h = p.start,
                                            v = p.end,
                                            g = p.value;
                                        f ? (a >= h || l === g) && (e = pe(e, h)) : (d = g !== l, f = !0), v > a && a >= h && g !== l && (e = ve(e, a + 1, g))
                                    }
                                    d && (e = ve(e, u, l))
                                }
                            }
                        }
                        return [e, r]
                    }(l, n);
                    l = s[0], u = s[1]
                }
                if (l === i) return e;
                var f = Ae(e.offsetTree, u, l, o),
                    d = f.offsetTree;
                return {
                    sizeTree: l,
                    offsetTree: d,
                    lastIndex: f.lastIndex,
                    lastOffset: f.lastOffset,
                    lastSize: f.lastSize,
                    groupOffsetTree: r.reduce(function(e, t) {
                        return ve(e, t, Me(t, d, o))
                    }, me()),
                    groupIndices: r
                }
            }

            function Me(e, t, n) {
                if (0 === t.length) return 0;
                var r = ke(t, e, Be),
                    o = e - r.index,
                    i = r.size * o + (o - 1) * n + r.offset;
                return i > 0 ? i + n : i
            }

            function Fe(e, t, n) {
                if (function(e) {
                        return void 0 !== e.groupIndex
                    }(e)) return t.groupIndices[e.groupIndex] + 1;
                var r = We("LAST" === e.index ? n : e.index, t);
                return Math.max(0, r, Math.min(n, r))
            }

            function We(e, t) {
                if (!De(t)) return e;
                for (var n = 0; t.groupIndices[n] <= e + n;) n++;
                return e + n
            }

            function De(e) {
                return !de(e.groupOffsetTree)
            }
            var Ve = {
                    offsetHeight: "height",
                    offsetWidth: "width"
                },
                Ne = W(function(e) {
                    var t = e[0].log,
                        n = e[1].recalcInProgress,
                        r = S(),
                        o = S(),
                        i = x(o, 0),
                        l = S(),
                        u = S(),
                        a = C(0),
                        c = C([]),
                        s = C(void 0),
                        f = C(void 0),
                        d = C(function(e, t) {
                            return le(e, Ve[t])
                        }),
                        m = C(void 0),
                        v = C(0),
                        w = {
                            offsetTree: [],
                            sizeTree: me(),
                            groupOffsetTree: me(),
                            lastIndex: 0,
                            lastOffset: 0,
                            lastSize: 0,
                            groupIndices: []
                        },
                        b = x(T(r, A(c, t, v), O(je, w), H()), w);
                    y(T(c, R(function(e) {
                        return e.length > 0
                    }), A(b, v), k(function(e) {
                        var t = e[0],
                            n = e[1],
                            r = e[2],
                            o = t.reduce(function(e, t, o) {
                                return ve(e, t, Me(t, n.offsetTree, r) || o)
                            }, me());
                        return $({}, n, {
                            groupIndices: t,
                            groupOffsetTree: o
                        })
                    })), b), y(T(o, A(b), R(function(e) {
                        return e[0] < e[1].lastIndex
                    }), k(function(e) {
                        var t = e[1];
                        return [{
                            startIndex: e[0],
                            endIndex: t.lastIndex,
                            size: t.lastSize
                        }]
                    })), r), y(s, f);
                    var E = x(T(s, k(function(e) {
                        return void 0 === e
                    })), !0);
                    y(T(f, R(function(e) {
                        return void 0 !== e && de(g(b).sizeTree)
                    }), k(function(e) {
                        return [{
                            startIndex: 0,
                            endIndex: 0,
                            size: e
                        }]
                    })), r);
                    var z = I(T(r, A(b), O(function(e, t) {
                        var n = t[1];
                        return {
                            changed: n !== e.sizes,
                            sizes: n
                        }
                    }, {
                        changed: !1,
                        sizes: w
                    }), k(function(e) {
                        return e.changed
                    })));
                    p(T(a, O(function(e, t) {
                        return {
                            diff: e.prev - t,
                            prev: t
                        }
                    }, {
                        diff: 0,
                        prev: 0
                    }), k(function(e) {
                        return e.diff
                    })), function(e) {
                        e > 0 ? (h(n, !0), h(l, e)) : e < 0 && h(u, e)
                    }), p(T(a, A(t)), function(e) {
                        e[0] < 0 && (0, e[1])("`firstItemIndex` prop should not be set to less than zero. If you don't know the total count, just use a very high value", {
                            firstItemIndex: a
                        }, X.ERROR)
                    });
                    var B = I(l);
                    y(T(l, A(b), k(function(e) {
                        var t = e[0],
                            n = e[1];
                        if (n.groupIndices.length > 0) throw new Error("Virtuoso: prepending items does not work with groups");
                        return ye(n.sizeTree).reduce(function(e, n) {
                            var r = n.k,
                                o = n.v;
                            return {
                                ranges: [].concat(e.ranges, [{
                                    startIndex: e.prevIndex,
                                    endIndex: r + t - 1,
                                    size: e.prevSize
                                }]),
                                prevIndex: r + t,
                                prevSize: o
                            }
                        }, {
                            ranges: [],
                            prevIndex: 0,
                            prevSize: n.lastSize
                        }).ranges
                    })), r);
                    var L = I(T(u, A(b, v), k(function(e) {
                        return Me(-e[0], e[1].offsetTree, e[2])
                    })));
                    return y(T(u, A(b, v), k(function(e) {
                        var t = e[0],
                            n = e[1],
                            r = e[2];
                        if (n.groupIndices.length > 0) throw new Error("Virtuoso: shifting items does not work with groups");
                        var o = ye(n.sizeTree).reduce(function(e, n) {
                            var r = n.v;
                            return ve(e, Math.max(0, n.k + t), r)
                        }, me());
                        return $({}, n, {
                            sizeTree: o
                        }, Ae(n.offsetTree, 0, o, r))
                    })), b), {
                        data: m,
                        totalCount: o,
                        sizeRanges: r,
                        groupIndices: c,
                        defaultItemSize: f,
                        fixedItemSize: s,
                        unshiftWith: l,
                        shiftWith: u,
                        shiftWithOffset: L,
                        beforeUnshiftWith: B,
                        firstItemIndex: a,
                        gap: v,
                        sizes: b,
                        listRefresh: z,
                        statefulTotalCount: i,
                        trackItemSizes: E,
                        itemSize: d
                    }
                }, c(ne, ze), {
                    singleton: !0
                }),
                Ge = "undefined" != typeof document && "scrollBehavior" in document.documentElement.style;

            function _e(e) {
                var t = "number" == typeof e ? {
                    index: e
                } : e;
                return t.align || (t.align = "start"), t.behavior && Ge || (t.behavior = "auto"), t.offset || (t.offset = 0), t
            }
            var Ue = W(function(e) {
                    var t = e[0],
                        n = t.sizes,
                        r = t.totalCount,
                        o = t.listRefresh,
                        i = t.gap,
                        l = e[1],
                        u = l.scrollingInProgress,
                        a = l.viewportHeight,
                        c = l.scrollTo,
                        s = l.smoothScrollTargetReached,
                        f = l.headerHeight,
                        d = l.footerHeight,
                        m = l.fixedHeaderHeight,
                        v = l.fixedFooterHeight,
                        g = e[2].log,
                        I = S(),
                        x = C(0),
                        b = null,
                        E = null,
                        H = null;

                    function R() {
                        b && (b(), b = null), H && (H(), H = null), E && (clearTimeout(E), E = null), h(u, !1)
                    }
                    return y(T(I, A(n, a, r, x, f, d, g), A(i, m, v), k(function(e) {
                        var t = e[0],
                            n = t[0],
                            r = t[1],
                            i = t[2],
                            l = t[3],
                            a = t[4],
                            c = t[5],
                            f = t[6],
                            d = t[7],
                            m = e[1],
                            v = e[2],
                            g = e[3],
                            y = _e(n),
                            S = y.align,
                            C = y.behavior,
                            x = y.offset,
                            k = l - 1,
                            z = Fe(y, r, k),
                            O = Me(z, r.offsetTree, m) + c;
                        "end" === S ? (O += v + he(r.sizeTree, z)[1] - i + g, z === k && (O += f)) : "center" === S ? O += (v + he(r.sizeTree, z)[1] - i + g) / 2 : O -= a, x && (O += x);
                        var B = function(e) {
                            R(), e ? (d("retrying to scroll to", {
                                location: n
                            }, X.DEBUG), h(I, n)) : d("list did not change, scroll successful", {}, X.DEBUG)
                        };
                        if (R(), "smooth" === C) {
                            var L = !1;
                            H = p(o, function(e) {
                                L = L || e
                            }), b = w(s, function() {
                                B(L)
                            })
                        } else b = w(T(o, function(e) {
                            var t = setTimeout(function() {
                                e(!1)
                            }, 150);
                            return function(n) {
                                n && (e(!0), clearTimeout(t))
                            }
                        }), B);
                        return E = setTimeout(function() {
                            R()
                        }, 1200), h(u, !0), d("scrolling from index to", {
                            index: z,
                            top: O,
                            behavior: C
                        }, X.DEBUG), {
                            top: O,
                            behavior: C
                        }
                    })), c), {
                        scrollToIndex: I,
                        topListHeight: x
                    }
                }, c(Ne, ce, ne), {
                    singleton: !0
                }),
                Ke = "up",
                $e = {
                    atBottom: !1,
                    notAtBottomBecause: "NOT_SHOWING_LAST_ITEM",
                    state: {
                        offsetBottom: 0,
                        scrollTop: 0,
                        viewportHeight: 0,
                        scrollHeight: 0
                    }
                },
                qe = W(function(e) {
                    var t = e[0],
                        n = t.scrollContainerState,
                        r = t.scrollTop,
                        o = t.viewportHeight,
                        i = t.headerHeight,
                        l = t.footerHeight,
                        u = t.scrollBy,
                        a = C(!1),
                        c = C(!0),
                        s = S(),
                        f = S(),
                        d = C(4),
                        m = C(0),
                        p = x(T(j(T(M(r), B(1), z(!0)), T(M(r), B(1), z(!1), P(100))), H()), !1),
                        h = x(T(j(T(u, z(!0)), T(u, z(!1), P(200))), H()), !1);
                    y(T(F(M(r), M(m)), k(function(e) {
                        return e[0] <= e[1]
                    }), H()), c), y(T(c, L(50)), f);
                    var v = I(T(F(n, M(o), M(i), M(l), M(d)), O(function(e, t) {
                            var n, r, o = t[0],
                                i = o.scrollTop,
                                l = o.scrollHeight,
                                u = t[1],
                                a = {
                                    viewportHeight: u,
                                    scrollTop: i,
                                    scrollHeight: l
                                };
                            return i + u - l > -t[4] ? (i > e.state.scrollTop ? (n = "SCROLLED_DOWN", r = e.state.scrollTop - i) : (n = "SIZE_DECREASED", r = e.state.scrollTop - i || e.scrollTopDelta), {
                                atBottom: !0,
                                state: a,
                                atBottomBecause: n,
                                scrollTopDelta: r
                            }) : {
                                atBottom: !1,
                                notAtBottomBecause: a.scrollHeight > e.state.scrollHeight ? "SIZE_INCREASED" : u < e.state.viewportHeight ? "VIEWPORT_HEIGHT_DECREASING" : i < e.state.scrollTop ? "SCROLLING_UPWARDS" : "NOT_FULLY_SCROLLED_TO_LAST_ITEM_BOTTOM",
                                state: a
                            }
                        }, $e), H(function(e, t) {
                            return e && e.atBottom === t.atBottom
                        }))),
                        w = x(T(n, O(function(e, t) {
                            var n = t.scrollTop,
                                r = t.scrollHeight,
                                o = t.viewportHeight;
                            return ue(e.scrollHeight, r) ? {
                                scrollTop: n,
                                scrollHeight: r,
                                jump: 0,
                                changed: !1
                            } : e.scrollTop !== n && r - (n + o) < 1 ? {
                                scrollHeight: r,
                                scrollTop: n,
                                jump: e.scrollTop - n,
                                changed: !0
                            } : {
                                scrollHeight: r,
                                scrollTop: n,
                                jump: 0,
                                changed: !0
                            }
                        }, {
                            scrollHeight: 0,
                            jump: 0,
                            scrollTop: 0,
                            changed: !1
                        }), R(function(e) {
                            return e.changed
                        }), k(function(e) {
                            return e.jump
                        })), 0);
                    y(T(v, k(function(e) {
                        return e.atBottom
                    })), a), y(T(a, L(50)), s);
                    var b = C("down");
                    y(T(n, k(function(e) {
                        return e.scrollTop
                    }), H(), O(function(e, t) {
                        return g(h) ? {
                            direction: e.direction,
                            prevScrollTop: t
                        } : {
                            direction: t < e.prevScrollTop ? Ke : "down",
                            prevScrollTop: t
                        }
                    }, {
                        direction: "down",
                        prevScrollTop: 0
                    }), k(function(e) {
                        return e.direction
                    })), b), y(T(n, L(50), z("none")), b);
                    var E = C(0);
                    return y(T(p, R(function(e) {
                        return !e
                    }), z(0)), E), y(T(r, L(100), A(p), R(function(e) {
                        return !!e[1]
                    }), O(function(e, t) {
                        return [e[1], t[0]]
                    }, [0, 0]), k(function(e) {
                        return e[1] - e[0]
                    })), E), {
                        isScrolling: p,
                        isAtTop: c,
                        isAtBottom: a,
                        atBottomState: v,
                        atTopStateChange: f,
                        atBottomStateChange: s,
                        scrollDirection: b,
                        atBottomThreshold: d,
                        atTopThreshold: m,
                        scrollVelocity: E,
                        lastJumpDueToItemResize: w
                    }
                }, c(ce)),
                Ye = W(function(e) {
                    var t = e[0].log,
                        n = C(!1),
                        r = I(T(n, R(function(e) {
                            return e
                        }), H()));
                    return p(n, function(e) {
                        e && g(t)("props updated", {}, X.DEBUG)
                    }), {
                        propsReady: n,
                        didMount: r
                    }
                }, c(ne), {
                    singleton: !0
                }),
                Ze = W(function(e) {
                    var t = e[0],
                        n = t.sizes,
                        r = t.listRefresh,
                        o = t.defaultItemSize,
                        i = e[1].scrollTop,
                        l = e[2].scrollToIndex,
                        u = e[3].didMount,
                        a = C(!0),
                        c = C(0);
                    return y(T(u, A(c), R(function(e) {
                        return !!e[1]
                    }), z(!1)), a), p(T(F(r, u), A(a, n, o), R(function(e) {
                        var t = e[1],
                            n = e[3];
                        return e[0][1] && (!de(e[2].sizeTree) || void 0 !== n) && !t
                    }), A(c)), function(e) {
                        var t = e[1];
                        setTimeout(function() {
                            w(i, function() {
                                h(a, !0)
                            }), h(l, t)
                        })
                    }), {
                        scrolledToInitialItem: a,
                        initialTopMostItemIndex: c
                    }
                }, c(Ne, ce, Ue, Ye), {
                    singleton: !0
                });

            function Je(e) {
                return !!e && ("smooth" === e ? "smooth" : "auto")
            }
            var Xe = W(function(e) {
                var t = e[0],
                    n = t.totalCount,
                    r = t.listRefresh,
                    o = e[1],
                    i = o.isAtBottom,
                    l = o.atBottomState,
                    u = e[2].scrollToIndex,
                    a = e[3].scrolledToInitialItem,
                    c = e[4],
                    s = c.propsReady,
                    f = c.didMount,
                    d = e[5].log,
                    m = e[6].scrollingInProgress,
                    v = C(!1),
                    y = S(),
                    I = null;

                function x(e) {
                    h(u, {
                        index: "LAST",
                        align: "end",
                        behavior: e
                    })
                }

                function b(e) {
                    var t = w(l, function(t) {
                        !e || t.atBottom || "SIZE_INCREASED" !== t.notAtBottomBecause || I || (g(d)("scrolling to bottom due to increased size", {}, X.DEBUG), x("auto"))
                    });
                    setTimeout(t, 100)
                }
                return p(T(F(T(M(n), B(1)), f), A(M(v), i, a, m), k(function(e) {
                    var t = e[0],
                        n = t[0],
                        r = t[1] && e[3],
                        o = "auto";
                    return r && (o = function(e, t) {
                        return "function" == typeof e ? Je(e(t)) : t && Je(e)
                    }(e[1], e[2] || e[4]), r = r && !!o), {
                        totalCount: n,
                        shouldFollow: r,
                        followOutputBehavior: o
                    }
                }), R(function(e) {
                    return e.shouldFollow
                })), function(e) {
                    var t = e.totalCount,
                        n = e.followOutputBehavior;
                    I && (I(), I = null), I = w(r, function() {
                        g(d)("following output to ", {
                            totalCount: t
                        }, X.DEBUG), x(n), I = null
                    })
                }), p(T(F(M(v), n, s), R(function(e) {
                    return e[0] && e[2]
                }), O(function(e, t) {
                    var n = t[1];
                    return {
                        refreshed: e.value === n,
                        value: n
                    }
                }, {
                    refreshed: !1,
                    value: 0
                }), R(function(e) {
                    return e.refreshed
                }), A(v, n)), function(e) {
                    b(!1 !== e[1])
                }), p(y, function() {
                    b(!1 !== g(v))
                }), p(F(M(v), l), function(e) {
                    var t = e[1];
                    e[0] && !t.atBottom && "VIEWPORT_HEIGHT_DECREASING" === t.notAtBottomBecause && x("auto")
                }), {
                    followOutput: v,
                    autoscrollToBottom: y
                }
            }, c(Ne, qe, Ue, Ze, Ye, ne, ce));

            function Qe(e) {
                return e.reduce(function(e, t) {
                    return e.groupIndices.push(e.totalCount), e.totalCount += t + 1, e
                }, {
                    totalCount: 0,
                    groupIndices: []
                })
            }
            var et = W(function(e) {
                var t = e[0],
                    n = t.totalCount,
                    r = t.groupIndices,
                    o = t.sizes,
                    i = e[1],
                    l = i.scrollTop,
                    u = i.headerHeight,
                    a = S(),
                    c = S(),
                    s = I(T(a, k(Qe)));
                return y(T(s, k(function(e) {
                    return e.totalCount
                })), n), y(T(s, k(function(e) {
                    return e.groupIndices
                })), r), y(T(F(l, o, u), R(function(e) {
                    return De(e[1])
                }), k(function(e) {
                    return he(e[1].groupOffsetTree, Math.max(e[0] - e[2], 0), "v")[0]
                }), H(), k(function(e) {
                    return [e]
                })), c), {
                    groupCounts: a,
                    topItemsIndexes: c
                }
            }, c(Ne, ce));

            function tt(e, t) {
                return !(!e || e[0] !== t[0] || e[1] !== t[1])
            }

            function nt(e, t) {
                return !(!e || e.startIndex !== t.startIndex || e.endIndex !== t.endIndex)
            }

            function rt(e, t, n) {
                return "number" == typeof e ? n === Ke && "top" === t || "down" === n && "bottom" === t ? e : 0 : n === Ke ? "top" === t ? e.main : e.reverse : "bottom" === t ? e.main : e.reverse
            }

            function ot(e, t) {
                return "number" == typeof e ? e : e[t] || 0
            }
            var it = W(function(e) {
                    var t = e[0],
                        n = t.scrollTop,
                        r = t.viewportHeight,
                        o = t.deviation,
                        i = t.headerHeight,
                        l = t.fixedHeaderHeight,
                        u = S(),
                        a = C(0),
                        c = C(0),
                        s = C(0),
                        f = x(T(F(M(n), M(r), M(i), M(u, tt), M(s), M(a), M(l), M(o), M(c)), k(function(e) {
                            var t = e[0],
                                n = e[1],
                                r = e[2],
                                o = e[3],
                                i = o[0],
                                l = o[1],
                                u = e[4],
                                a = e[6],
                                c = e[7],
                                s = e[8],
                                f = t - c,
                                d = e[5] + a,
                                m = Math.max(r - f, 0),
                                p = "none",
                                h = ot(s, "top"),
                                v = ot(s, "bottom");
                            return i -= c, l += r + a, (i += r + a) > t + d - h && (p = Ke), (l -= c) < t - m + n + v && (p = "down"), "none" !== p ? [Math.max(f - r - rt(u, "top", p) - h, 0), f - m - a + n + rt(u, "bottom", p) + v] : null
                        }), R(function(e) {
                            return null != e
                        }), H(tt)), [0, 0]);
                    return {
                        listBoundary: u,
                        overscan: s,
                        topListHeight: a,
                        increaseViewportBy: c,
                        visibleRange: f
                    }
                }, c(ce), {
                    singleton: !0
                }),
                lt = {
                    items: [],
                    topItems: [],
                    offsetTop: 0,
                    offsetBottom: 0,
                    top: 0,
                    bottom: 0,
                    topListHeight: 0,
                    totalCount: 0,
                    firstItemIndex: 0
                };

            function ut(e, t, n) {
                if (0 === e.length) return [];
                if (!De(t)) return e.map(function(e) {
                    return $({}, e, {
                        index: e.index + n,
                        originalIndex: e.index
                    })
                });
                for (var r, o = [], i = be(t.groupOffsetTree, e[0].index, e[e.length - 1].index), l = void 0, u = 0, a = Z(e); !(r = a()).done;) {
                    var c = r.value;
                    (!l || l.end < c.index) && (l = i.shift(), u = t.groupIndices.indexOf(l.start)), o.push($({}, c.index === l.start ? {
                        type: "group",
                        index: u
                    } : {
                        index: c.index - (u + 1) + n,
                        groupIndex: u
                    }, {
                        size: c.size,
                        offset: c.offset,
                        originalIndex: c.index,
                        data: c.data
                    }))
                }
                return o
            }

            function at(e, t, n, r, o, i) {
                var l = 0,
                    u = 0;
                if (e.length > 0) {
                    l = e[0].offset;
                    var a = e[e.length - 1];
                    u = a.offset + a.size
                }
                var c = n - o.lastIndex,
                    s = l,
                    f = o.lastOffset + c * o.lastSize + (c - 1) * r - u;
                return {
                    items: ut(e, o, i),
                    topItems: ut(t, o, i),
                    topListHeight: t.reduce(function(e, t) {
                        return t.size + e
                    }, 0),
                    offsetTop: l,
                    offsetBottom: f,
                    top: s,
                    bottom: u,
                    totalCount: n,
                    firstItemIndex: i
                }
            }
            var ct = W(function(e) {
                    var t = e[0],
                        n = t.sizes,
                        r = t.totalCount,
                        o = t.data,
                        i = t.firstItemIndex,
                        l = t.gap,
                        u = e[1],
                        c = e[2],
                        s = c.visibleRange,
                        f = c.listBoundary,
                        d = c.topListHeight,
                        m = e[3],
                        p = m.scrolledToInitialItem,
                        h = m.initialTopMostItemIndex,
                        v = e[4].topListHeight,
                        g = e[5],
                        w = e[6].didMount,
                        b = e[7].recalcInProgress,
                        E = C([]),
                        z = S();
                    y(u.topItemsIndexes, E);
                    var O = x(T(F(w, b, M(s, tt), M(r), M(n), M(h), p, M(E), M(i), M(l), o), R(function(e) {
                        return e[0] && !e[1]
                    }), k(function(e) {
                        var t = e[2],
                            n = t[0],
                            r = t[1],
                            o = e[3],
                            i = e[5],
                            l = e[6],
                            u = e[7],
                            c = e[8],
                            s = e[9],
                            f = e[10],
                            d = e[4],
                            m = d.sizeTree,
                            p = d.offsetTree;
                        if (0 === o || 0 === n && 0 === r) return $({}, lt, {
                            totalCount: o
                        });
                        if (de(m)) return at(function(e, t, n) {
                            if (De(t)) {
                                var r = We(e, t);
                                return [{
                                    index: he(t.groupOffsetTree, r)[0],
                                    size: 0,
                                    offset: 0
                                }, {
                                    index: r,
                                    size: 0,
                                    offset: 0,
                                    data: n && n[0]
                                }]
                            }
                            return [{
                                index: e,
                                size: 0,
                                offset: 0,
                                data: n && n[0]
                            }]
                        }(function(e, t) {
                            return "number" == typeof e ? e : "LAST" === e.index ? t - 1 : e.index
                        }(i, o), d, f), [], o, s, d, c);
                        var h = [];
                        if (u.length > 0)
                            for (var v, g = u[0], y = u[u.length - 1], w = 0, S = Z(be(m, g, y)); !(v = S()).done;)
                                for (var C = v.value, I = C.value, x = Math.max(C.start, g), b = Math.min(C.end, y), T = x; T <= b; T++) h.push({
                                    index: T,
                                    size: I,
                                    offset: w,
                                    data: f && f[T]
                                }), w += I;
                        if (!l) return at([], h, o, s, d, c);
                        var E = u.length > 0 ? u[u.length - 1] + 1 : 0,
                            H = function(e, t, n, r) {
                                return void 0 === r && (r = 0), r > 0 && (t = Math.max(t, ke(e, r, Be).offset)), Te((i = n, u = Re(o = e, t, l = Le), a = Re(o, i, l, u), o.slice(u, a + 1)), Pe);
                                var o, i, l, u, a
                            }(p, n, r, E);
                        if (0 === H.length) return null;
                        var R = o - 1;
                        return at(a([], function(e) {
                            for (var t, o = Z(H); !(t = o()).done;) {
                                var i = t.value,
                                    l = i.value,
                                    u = l.offset,
                                    a = i.start,
                                    c = l.size;
                                if (l.offset < n) {
                                    var d = (a += Math.floor((n - l.offset + s) / (c + s))) - i.start;
                                    u += d * c + d * s
                                }
                                a < E && (u += (E - a) * c, a = E);
                                for (var m = Math.min(i.end, R), p = a; p <= m && !(u >= r); p++) e.push({
                                    index: p,
                                    size: c,
                                    offset: u,
                                    data: f && f[p]
                                }), u += c + s
                            }
                        }), h, o, s, d, c)
                    }), R(function(e) {
                        return null !== e
                    }), H()), lt);
                    return y(T(o, R(function(e) {
                        return void 0 !== e
                    }), k(function(e) {
                        return e.length
                    })), r), y(T(O, k(function(e) {
                        return e.topListHeight
                    })), v), y(v, d), y(T(O, k(function(e) {
                        return [e.top, e.bottom]
                    })), f), y(T(O, k(function(e) {
                        return e.items
                    })), z), $({
                        listState: O,
                        topItemsIndexes: E,
                        endReached: I(T(O, R(function(e) {
                            return e.items.length > 0
                        }), A(r, o), R(function(e) {
                            var t = e[0].items;
                            return t[t.length - 1].originalIndex === e[1] - 1
                        }), k(function(e) {
                            return [e[1] - 1, e[2]]
                        }), H(tt), k(function(e) {
                            return e[0]
                        }))),
                        startReached: I(T(O, L(200), R(function(e) {
                            var t = e.items;
                            return t.length > 0 && t[0].originalIndex === e.topItems.length
                        }), k(function(e) {
                            return e.items[0].index
                        }), H())),
                        rangeChanged: I(T(O, R(function(e) {
                            return e.items.length > 0
                        }), k(function(e) {
                            for (var t = e.items, n = 0, r = t.length - 1;
                                "group" === t[n].type && n < r;) n++;
                            for (;
                                "group" === t[r].type && r > n;) r--;
                            return {
                                startIndex: t[n].index,
                                endIndex: t[r].index
                            }
                        }), H(nt))),
                        itemsRendered: z
                    }, g)
                }, c(Ne, et, it, Ze, Ue, qe, Ye, ze), {
                    singleton: !0
                }),
                st = W(function(e) {
                    var t = e[0],
                        n = t.sizes,
                        r = t.firstItemIndex,
                        o = t.data,
                        i = t.gap,
                        l = e[1].listState,
                        u = e[2].didMount,
                        a = C(0);
                    return y(T(u, A(a), R(function(e) {
                        return 0 !== e[1]
                    }), A(n, r, i, o), k(function(e) {
                        var t = e[0][1],
                            n = e[1],
                            r = e[2],
                            o = e[3],
                            i = e[4],
                            l = void 0 === i ? [] : i,
                            u = 0;
                        if (n.groupIndices.length > 0)
                            for (var a, c = Z(n.groupIndices); !((a = c()).done || a.value - u >= t);) u++;
                        var s = t + u;
                        return at(Array.from({
                            length: s
                        }).map(function(e, t) {
                            return {
                                index: t,
                                size: 0,
                                offset: 0,
                                data: l[t]
                            }
                        }), [], s, o, n, r)
                    })), l), {
                        initialItemCount: a
                    }
                }, c(Ne, ct, Ye), {
                    singleton: !0
                }),
                ft = W(function(e) {
                    var t = e[0].scrollVelocity,
                        n = C(!1),
                        r = S(),
                        o = C(!1);
                    return y(T(t, A(o, n, r), R(function(e) {
                        return !!e[1]
                    }), k(function(e) {
                        var t = e[0],
                            n = e[1],
                            r = e[2],
                            o = e[3],
                            i = n.enter;
                        if (r) {
                            if ((0, n.exit)(t, o)) return !1
                        } else if (i(t, o)) return !0;
                        return r
                    }), H()), n), p(T(F(n, t, r), A(o)), function(e) {
                        var t = e[0],
                            n = e[1];
                        return t[0] && n && n.change && n.change(t[1], t[2])
                    }), {
                        isSeeking: n,
                        scrollSeekConfiguration: o,
                        scrollVelocity: t,
                        scrollSeekRangeChanged: r
                    }
                }, c(qe), {
                    singleton: !0
                }),
                dt = W(function(e) {
                    var t = e[0].topItemsIndexes,
                        n = C(0);
                    return y(T(n, R(function(e) {
                        return e > 0
                    }), k(function(e) {
                        return Array.from({
                            length: e
                        }).map(function(e, t) {
                            return t
                        })
                    })), t), {
                        topItemCount: n
                    }
                }, c(ct)),
                mt = W(function(e) {
                    var t = e[0],
                        n = t.footerHeight,
                        r = t.headerHeight,
                        o = t.fixedHeaderHeight,
                        i = t.fixedFooterHeight,
                        l = e[1].listState,
                        u = S(),
                        a = x(T(F(n, i, r, o, l), k(function(e) {
                            var t = e[4];
                            return e[0] + e[1] + e[2] + e[3] + t.offsetBottom + t.bottom
                        })), 0);
                    return y(M(a), u), {
                        totalListHeight: a,
                        totalListHeightChanged: u
                    }
                }, c(ce, ct), {
                    singleton: !0
                });

            function pt(e) {
                var t, n = !1;
                return function() {
                    return n || (n = !0, t = e()), t
                }
            }
            var ht = pt(function() {
                    return /iP(ad|od|hone)/i.test(navigator.userAgent) && /WebKit/i.test(navigator.userAgent)
                }),
                vt = W(function(e) {
                    var t = e[0],
                        n = t.scrollBy,
                        r = t.scrollTop,
                        o = t.deviation,
                        i = t.scrollingInProgress,
                        l = e[1],
                        u = l.isScrolling,
                        a = l.isAtBottom,
                        c = l.scrollDirection,
                        s = e[3],
                        f = s.beforeUnshiftWith,
                        d = s.shiftWithOffset,
                        m = s.sizes,
                        v = s.gap,
                        g = e[4].log,
                        w = e[5].recalcInProgress,
                        S = I(T(e[2].listState, A(l.lastJumpDueToItemResize), O(function(e, t) {
                            var n = e[1],
                                r = t[0],
                                o = r.items,
                                i = r.totalCount,
                                l = r.bottom + r.offsetBottom,
                                u = 0;
                            return e[2] === i && n.length > 0 && o.length > 0 && (0 === o[0].originalIndex && 0 === n[0].originalIndex || 0 != (u = l - e[3]) && (u += t[1])), [u, o, i, l]
                        }, [0, [], 0, 0]), R(function(e) {
                            return 0 !== e[0]
                        }), A(r, c, i, a, g), R(function(e) {
                            return !e[3] && 0 !== e[1] && e[2] === Ke
                        }), k(function(e) {
                            var t = e[0][0];
                            return (0, e[5])("Upward scrolling compensation", {
                                amount: t
                            }, X.DEBUG), t
                        })));

                    function C(e) {
                        e > 0 ? (h(n, {
                            top: -e,
                            behavior: "auto"
                        }), h(o, 0)) : (h(o, 0), h(n, {
                            top: -e,
                            behavior: "auto"
                        }))
                    }
                    return p(T(S, A(o, u)), function(e) {
                        var t = e[0],
                            n = e[1];
                        e[2] && ht() ? h(o, n - t) : C(-t)
                    }), p(T(F(x(u, !1), o, w), R(function(e) {
                        return !e[0] && !e[2] && 0 !== e[1]
                    }), k(function(e) {
                        return e[1]
                    }), L(1)), C), y(T(d, k(function(e) {
                        return {
                            top: -e
                        }
                    })), n), p(T(f, A(m, v), k(function(e) {
                        var t = e[0];
                        return t * e[1].lastSize + t * e[2]
                    })), function(e) {
                        h(o, e), requestAnimationFrame(function() {
                            h(n, {
                                top: e
                            }), requestAnimationFrame(function() {
                                h(o, 0), h(w, !1)
                            })
                        })
                    }), {
                        deviation: o
                    }
                }, c(ce, qe, ct, Ne, ne, ze)),
                gt = W(function(e) {
                    var t = e[0].totalListHeight,
                        n = e[1].didMount,
                        r = e[2].scrollTo,
                        o = C(0);
                    return p(T(n, A(o), R(function(e) {
                        return 0 !== e[1]
                    }), k(function(e) {
                        return {
                            top: e[1]
                        }
                    })), function(e) {
                        w(T(t, R(function(e) {
                            return 0 !== e
                        })), function() {
                            setTimeout(function() {
                                h(r, e)
                            })
                        })
                    }), {
                        initialScrollTop: o
                    }
                }, c(mt, Ye, ce), {
                    singleton: !0
                }),
                yt = W(function(e) {
                    var t = e[0].viewportHeight,
                        n = e[1].totalListHeight,
                        r = C(!1);
                    return {
                        alignToBottom: r,
                        paddingTopAddition: x(T(F(r, t, n), R(function(e) {
                            return e[0]
                        }), k(function(e) {
                            return Math.max(0, e[1] - e[2])
                        }), H()), 0)
                    }
                }, c(ce, mt), {
                    singleton: !0
                }),
                wt = W(function(e) {
                    var t = e[0],
                        n = t.scrollTo,
                        r = t.scrollContainerState,
                        o = S(),
                        i = S(),
                        l = S(),
                        u = C(!1),
                        a = C(void 0);
                    return y(T(F(o, i), k(function(e) {
                        var t = e[0],
                            n = t.viewportHeight,
                            r = t.scrollHeight;
                        return {
                            scrollTop: Math.max(0, t.scrollTop - e[1].offsetTop),
                            scrollHeight: r,
                            viewportHeight: n
                        }
                    })), r), y(T(n, A(i), k(function(e) {
                        var t = e[0];
                        return $({}, t, {
                            top: t.top + e[1].offsetTop
                        })
                    })), l), {
                        useWindowScroll: u,
                        customScrollParent: a,
                        windowScrollContainerState: o,
                        windowViewportRect: i,
                        windowScrollTo: l
                    }
                }, c(ce)),
                St = ["done", "behavior", "align"],
                Ct = W(function(e) {
                    var t = e[0],
                        n = t.sizes,
                        r = t.totalCount,
                        o = t.gap,
                        i = e[1],
                        l = i.scrollTop,
                        u = i.viewportHeight,
                        a = i.headerHeight,
                        c = i.fixedHeaderHeight,
                        s = i.fixedFooterHeight,
                        f = i.scrollingInProgress,
                        d = e[2].scrollToIndex,
                        m = S();
                    return y(T(m, A(n, u, r, a, c, s, l), A(o), k(function(e) {
                        var t = e[0],
                            n = t[0],
                            r = t[1],
                            o = t[2],
                            i = t[3],
                            l = t[4],
                            u = t[5],
                            a = t[6],
                            c = t[7],
                            s = e[1],
                            d = n.done,
                            m = n.behavior,
                            p = n.align,
                            h = q(n, St),
                            v = null,
                            g = Fe(n, r, i - 1),
                            y = Me(g, r.offsetTree, s) + l + u;
                        return y < c + u ? v = $({}, h, {
                            behavior: m,
                            align: null != p ? p : "start"
                        }) : y + he(r.sizeTree, g)[1] > c + o - a && (v = $({}, h, {
                            behavior: m,
                            align: null != p ? p : "end"
                        })), v ? d && w(T(f, B(1), R(function(e) {
                            return !1 === e
                        })), d) : d && d(), v
                    }), R(function(e) {
                        return null !== e
                    })), d), {
                        scrollIntoView: m
                    }
                }, c(Ne, ce, Ue, ct, ne), {
                    singleton: !0
                }),
                It = ["listState", "topItemsIndexes"],
                xt = W(function(e) {
                    return $({}, e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8])
                }, c(it, st, Ye, ft, mt, gt, yt, wt, Ct)),
                bt = W(function(e) {
                    var t = e[0],
                        n = t.totalCount,
                        r = t.sizeRanges,
                        o = t.fixedItemSize,
                        i = t.defaultItemSize,
                        l = t.trackItemSizes,
                        u = t.itemSize,
                        a = t.data,
                        c = t.firstItemIndex,
                        s = t.groupIndices,
                        f = t.statefulTotalCount,
                        d = t.gap,
                        m = e[1],
                        p = m.initialTopMostItemIndex,
                        h = m.scrolledToInitialItem,
                        v = e[2],
                        g = e[3],
                        w = e[4],
                        S = w.listState,
                        C = w.topItemsIndexes,
                        I = q(w, It),
                        x = e[5].scrollToIndex,
                        b = e[7].topItemCount,
                        E = e[8].groupCounts,
                        H = e[9],
                        R = e[10];
                    return y(I.rangeChanged, H.scrollSeekRangeChanged), y(T(H.windowViewportRect, k(function(e) {
                        return e.visibleHeight
                    })), v.viewportHeight), $({
                        totalCount: n,
                        data: a,
                        firstItemIndex: c,
                        sizeRanges: r,
                        initialTopMostItemIndex: p,
                        scrolledToInitialItem: h,
                        topItemsIndexes: C,
                        topItemCount: b,
                        groupCounts: E,
                        fixedItemHeight: o,
                        defaultItemHeight: i,
                        gap: d
                    }, g, {
                        statefulTotalCount: f,
                        listState: S,
                        scrollToIndex: x,
                        trackItemSizes: l,
                        itemSize: u,
                        groupIndices: s
                    }, I, H, v, R)
                }, c(Ne, Ze, ce, Xe, ct, Ue, vt, dt, et, xt, ne)),
                Tt = pt(function() {
                    if ("undefined" == typeof document) return "sticky";
                    var e = document.createElement("div");
                    return e.style.position = "-webkit-sticky", "-webkit-sticky" === e.style.position ? "-webkit-sticky" : "sticky"
                });

            function Et(e, t) {
                var n = (0, r.useRef)(null),
                    o = (0, r.useCallback)(function(r) {
                        if (null !== r && r.offsetParent) {
                            var o, i, l = r.getBoundingClientRect(),
                                u = l.width;
                            if (t) {
                                var a = t.getBoundingClientRect(),
                                    c = l.top - a.top;
                                o = a.height - Math.max(0, c), i = c + t.scrollTop
                            } else o = window.innerHeight - Math.max(0, l.top), i = l.top + window.pageYOffset;
                            n.current = {
                                offsetTop: i,
                                visibleHeight: o,
                                visibleWidth: u
                            }, e(n.current)
                        }
                    }, [e, t]),
                    i = re(o),
                    l = i.callbackRef,
                    u = i.ref,
                    a = (0, r.useCallback)(function() {
                        o(u.current)
                    }, [o, u]);
                return (0, r.useEffect)(function() {
                    if (t) {
                        t.addEventListener("scroll", a);
                        var e = new ResizeObserver(a);
                        return e.observe(t),
                            function() {
                                t.removeEventListener("scroll", a), e.unobserve(t)
                            }
                    }
                    return window.addEventListener("scroll", a), window.addEventListener("resize", a),
                        function() {
                            window.removeEventListener("scroll", a), window.removeEventListener("resize", a)
                        }
                }, [a, t]), l
            }
            var Ht = r.createContext(void 0),
                Rt = r.createContext(void 0),
                kt = ["placeholder"],
                zt = ["style", "children"],
                Ot = ["style", "children"];

            function Bt(e) {
                return e
            }
            var Lt = W(function() {
                var e = C(function(e) {
                        return "Item " + e
                    }),
                    t = C(null),
                    n = C(function(e) {
                        return "Group " + e
                    }),
                    r = C({}),
                    o = C(Bt),
                    i = C("div"),
                    l = C(m),
                    u = function(e, t) {
                        return void 0 === t && (t = null), x(T(r, k(function(t) {
                            return t[e]
                        }), H()), t)
                    };
                return {
                    context: t,
                    itemContent: e,
                    groupContent: n,
                    components: r,
                    computeItemKey: o,
                    headerFooterTag: i,
                    scrollerRef: l,
                    FooterComponent: u("Footer"),
                    HeaderComponent: u("Header"),
                    TopItemListComponent: u("TopItemList"),
                    ListComponent: u("List", "div"),
                    ItemComponent: u("Item", "div"),
                    GroupComponent: u("Group", "div"),
                    ScrollerComponent: u("Scroller", "div"),
                    EmptyPlaceholder: u("EmptyPlaceholder"),
                    ScrollSeekPlaceholder: u("ScrollSeekPlaceholder")
                }
            });

            function Pt(e, t) {
                var n = S();
                return p(n, function() {
                    return console.warn("react-virtuoso: You are using a deprecated property. " + t, "color: red;", "color: inherit;", "color: blue;")
                }), y(n, e), n
            }
            var At = W(function(e) {
                    var t = e[0],
                        n = e[1],
                        r = {
                            item: Pt(n.itemContent, "Rename the %citem%c prop to %citemContent."),
                            group: Pt(n.groupContent, "Rename the %cgroup%c prop to %cgroupContent."),
                            topItems: Pt(t.topItemCount, "Rename the %ctopItems%c prop to %ctopItemCount."),
                            itemHeight: Pt(t.fixedItemHeight, "Rename the %citemHeight%c prop to %cfixedItemHeight."),
                            scrollingStateChange: Pt(t.isScrolling, "Rename the %cscrollingStateChange%c prop to %cisScrolling."),
                            adjustForPrependedItems: S(),
                            maxHeightCacheSize: S(),
                            footer: S(),
                            header: S(),
                            HeaderContainer: S(),
                            FooterContainer: S(),
                            ItemContainer: S(),
                            ScrollContainer: S(),
                            GroupContainer: S(),
                            ListContainer: S(),
                            emptyComponent: S(),
                            scrollSeek: S()
                        };

                    function o(e, t, r) {
                        y(T(e, A(n.components), k(function(e) {
                            var n, o = e[0],
                                i = e[1];
                            return console.warn("react-virtuoso: " + r + " property is deprecated. Pass components." + t + " instead."), $({}, i, ((n = {})[t] = o, n))
                        })), n.components)
                    }
                    return p(r.adjustForPrependedItems, function() {
                        console.warn("react-virtuoso: adjustForPrependedItems is no longer supported. Use the firstItemIndex property instead - https://virtuoso.dev/prepend-items.", "color: red;", "color: inherit;", "color: blue;")
                    }), p(r.maxHeightCacheSize, function() {
                        console.warn("react-virtuoso: maxHeightCacheSize is no longer necessary. Setting it has no effect - remove it from your code.")
                    }), p(r.HeaderContainer, function() {
                        console.warn("react-virtuoso: HeaderContainer is deprecated. Use headerFooterTag if you want to change the wrapper of the header component and pass components.Header to change its contents.")
                    }), p(r.FooterContainer, function() {
                        console.warn("react-virtuoso: FooterContainer is deprecated. Use headerFooterTag if you want to change the wrapper of the footer component and pass components.Footer to change its contents.")
                    }), p(r.scrollSeek, function(e) {
                        var r = e.placeholder,
                            o = q(e, kt);
                        console.warn("react-virtuoso: scrollSeek property is deprecated. Pass scrollSeekConfiguration and specify the placeholder in components.ScrollSeekPlaceholder instead."), h(n.components, $({}, g(n.components), {
                            ScrollSeekPlaceholder: r
                        })), h(t.scrollSeekConfiguration, o)
                    }), o(r.footer, "Footer", "footer"), o(r.header, "Header", "header"), o(r.ItemContainer, "Item", "ItemContainer"), o(r.ListContainer, "List", "ListContainer"), o(r.ScrollContainer, "Scroller", "ScrollContainer"), o(r.emptyComponent, "EmptyPlaceholder", "emptyComponent"), o(r.GroupContainer, "Group", "GroupContainer"), $({}, t, n, r)
                }, c(bt, Lt)),
                jt = function(e) {
                    return r.createElement("div", {
                        style: {
                            height: e.height
                        }
                    })
                },
                Mt = {
                    position: Tt(),
                    zIndex: 1,
                    overflowAnchor: "none"
                },
                Ft = {
                    overflowAnchor: "none"
                },
                Wt = r.memo(function(e) {
                    var t = e.showTopList,
                        n = void 0 !== t && t,
                        o = en("listState"),
                        i = Qt("sizeRanges"),
                        l = en("useWindowScroll"),
                        u = en("customScrollParent"),
                        a = Qt("windowScrollContainerState"),
                        c = Qt("scrollContainerState"),
                        s = u || l ? a : c,
                        f = en("itemContent"),
                        d = en("context"),
                        p = en("groupContent"),
                        h = en("trackItemSizes"),
                        v = ie(i, en("itemSize"), h, n ? m : s, en("log"), Qt("gap"), u).callbackRef,
                        g = r.useState(0),
                        y = g[0],
                        w = g[1];
                    tn("deviation", function(e) {
                        y !== e && w(e)
                    });
                    var S = en("EmptyPlaceholder"),
                        C = en("ScrollSeekPlaceholder") || jt,
                        I = en("ListComponent"),
                        x = en("ItemComponent"),
                        b = en("GroupComponent"),
                        T = en("computeItemKey"),
                        E = en("isSeeking"),
                        H = en("groupIndices").length > 0,
                        R = en("paddingTopAddition"),
                        k = n ? {} : {
                            boxSizing: "border-box",
                            paddingTop: o.offsetTop + R,
                            paddingBottom: o.offsetBottom,
                            marginTop: y
                        };
                    return !n && 0 === o.totalCount && S ? (0, r.createElement)(S, Gt(S, d)) : (0, r.createElement)(I, $({}, Gt(I, d), {
                        ref: v,
                        style: k,
                        "data-test-id": n ? "virtuoso-top-item-list" : "virtuoso-item-list"
                    }), (n ? o.topItems : o.items).map(function(e) {
                        var t = e.originalIndex,
                            n = T(t + o.firstItemIndex, e.data, d);
                        return E ? (0, r.createElement)(C, $({}, Gt(C, d), {
                            key: n,
                            index: e.index,
                            height: e.size,
                            type: e.type || "item"
                        }, "group" === e.type ? {} : {
                            groupIndex: e.groupIndex
                        })) : "group" === e.type ? (0, r.createElement)(b, $({}, Gt(b, d), {
                            key: n,
                            "data-index": t,
                            "data-known-size": e.size,
                            "data-item-index": e.index,
                            style: Mt
                        }), p(e.index)) : (0, r.createElement)(x, $({}, Gt(x, d), {
                            key: n,
                            "data-index": t,
                            "data-known-size": e.size,
                            "data-item-index": e.index,
                            "data-item-group-index": e.groupIndex,
                            style: Ft
                        }), H ? f(e.index, e.groupIndex, e.data, d) : f(e.index, e.data, d))
                    }))
                }),
                Dt = {
                    height: "100%",
                    outline: "none",
                    overflowY: "auto",
                    position: "relative",
                    WebkitOverflowScrolling: "touch"
                },
                Vt = {
                    width: "100%",
                    height: "100%",
                    position: "absolute",
                    top: 0
                },
                Nt = {
                    width: "100%",
                    position: Tt(),
                    top: 0
                };

            function Gt(e, t) {
                if ("string" != typeof e) return {
                    context: t
                }
            }
            var _t = r.memo(function() {
                    var e = en("HeaderComponent"),
                        t = Qt("headerHeight"),
                        n = en("headerFooterTag"),
                        o = oe(function(e) {
                            return t(le(e, "height"))
                        }),
                        i = en("context");
                    return e ? (0, r.createElement)(n, {
                        ref: o
                    }, (0, r.createElement)(e, Gt(e, i))) : null
                }),
                Ut = r.memo(function() {
                    var e = en("FooterComponent"),
                        t = Qt("footerHeight"),
                        n = en("headerFooterTag"),
                        o = oe(function(e) {
                            return t(le(e, "height"))
                        }),
                        i = en("context");
                    return e ? (0, r.createElement)(n, {
                        ref: o
                    }, (0, r.createElement)(e, Gt(e, i))) : null
                });

            function Kt(e) {
                var t = e.usePublisher,
                    n = e.useEmitter,
                    o = e.useEmitterValue;
                return r.memo(function(e) {
                    var i = e.style,
                        l = e.children,
                        u = q(e, zt),
                        a = t("scrollContainerState"),
                        c = o("ScrollerComponent"),
                        s = t("smoothScrollTargetReached"),
                        f = o("scrollerRef"),
                        d = o("context"),
                        m = ae(a, s, c, f),
                        p = m.scrollerRef,
                        h = m.scrollByCallback;
                    return n("scrollTo", m.scrollToCallback), n("scrollBy", h), (0, r.createElement)(c, $({
                        ref: p,
                        style: $({}, Dt, i),
                        "data-test-id": "virtuoso-scroller",
                        "data-virtuoso-scroller": !0,
                        tabIndex: 0
                    }, u, Gt(c, d)), l)
                })
            }

            function $t(e) {
                var t = e.usePublisher,
                    n = e.useEmitter,
                    o = e.useEmitterValue;
                return r.memo(function(e) {
                    var i = e.style,
                        l = e.children,
                        u = q(e, Ot),
                        a = t("windowScrollContainerState"),
                        c = o("ScrollerComponent"),
                        s = t("smoothScrollTargetReached"),
                        f = o("totalListHeight"),
                        d = o("deviation"),
                        p = o("customScrollParent"),
                        h = o("context"),
                        v = ae(a, s, c, m, p),
                        g = v.scrollerRef,
                        y = v.scrollByCallback,
                        w = v.scrollToCallback;
                    return ee(function() {
                        return g.current = p || window,
                            function() {
                                g.current = null
                            }
                    }, [g, p]), n("windowScrollTo", w), n("scrollBy", y), (0, r.createElement)(c, $({
                        style: $({
                            position: "relative"
                        }, i, 0 !== f ? {
                            height: f + d
                        } : {}),
                        "data-virtuoso-scroller": !0
                    }, u, Gt(c, h)), l)
                })
            }
            var qt = function(e) {
                    var t = e.children,
                        n = (0, r.useContext)(Ht),
                        i = Qt("viewportHeight"),
                        l = Qt("fixedItemHeight"),
                        u = oe(o(i, function(e) {
                            return le(e, "height")
                        }));
                    return r.useEffect(function() {
                        n && (i(n.viewportHeight), l(n.itemHeight))
                    }, [n, i, l]), r.createElement("div", {
                        style: Vt,
                        ref: u,
                        "data-viewport-type": "element"
                    }, t)
                },
                Yt = function(e) {
                    var t = e.children,
                        n = (0, r.useContext)(Ht),
                        o = Qt("windowViewportRect"),
                        i = Qt("fixedItemHeight"),
                        l = en("customScrollParent"),
                        u = Et(o, l);
                    return r.useEffect(function() {
                        n && (i(n.itemHeight), o({
                            offsetTop: 0,
                            visibleHeight: n.viewportHeight,
                            visibleWidth: 100
                        }))
                    }, [n, o, i]), r.createElement("div", {
                        ref: u,
                        style: Vt,
                        "data-viewport-type": "window"
                    }, t)
                },
                Zt = function(e) {
                    var t = e.children,
                        n = en("TopItemListComponent"),
                        o = en("headerHeight"),
                        i = $({}, Nt, {
                            marginTop: o + "px"
                        }),
                        l = en("context");
                    return (0, r.createElement)(n || "div", {
                        style: i,
                        context: l
                    }, t)
                },
                Jt = U(At, {
                    required: {},
                    optional: {
                        context: "context",
                        followOutput: "followOutput",
                        firstItemIndex: "firstItemIndex",
                        itemContent: "itemContent",
                        groupContent: "groupContent",
                        overscan: "overscan",
                        increaseViewportBy: "increaseViewportBy",
                        totalCount: "totalCount",
                        topItemCount: "topItemCount",
                        initialTopMostItemIndex: "initialTopMostItemIndex",
                        components: "components",
                        groupCounts: "groupCounts",
                        atBottomThreshold: "atBottomThreshold",
                        atTopThreshold: "atTopThreshold",
                        computeItemKey: "computeItemKey",
                        defaultItemHeight: "defaultItemHeight",
                        fixedItemHeight: "fixedItemHeight",
                        itemSize: "itemSize",
                        scrollSeekConfiguration: "scrollSeekConfiguration",
                        headerFooterTag: "headerFooterTag",
                        data: "data",
                        initialItemCount: "initialItemCount",
                        initialScrollTop: "initialScrollTop",
                        alignToBottom: "alignToBottom",
                        useWindowScroll: "useWindowScroll",
                        customScrollParent: "customScrollParent",
                        scrollerRef: "scrollerRef",
                        logLevel: "logLevel",
                        react18ConcurrentRendering: "react18ConcurrentRendering",
                        item: "item",
                        group: "group",
                        topItems: "topItems",
                        itemHeight: "itemHeight",
                        scrollingStateChange: "scrollingStateChange",
                        maxHeightCacheSize: "maxHeightCacheSize",
                        footer: "footer",
                        header: "header",
                        ItemContainer: "ItemContainer",
                        ScrollContainer: "ScrollContainer",
                        ListContainer: "ListContainer",
                        GroupContainer: "GroupContainer",
                        emptyComponent: "emptyComponent",
                        HeaderContainer: "HeaderContainer",
                        FooterContainer: "FooterContainer",
                        scrollSeek: "scrollSeek"
                    },
                    methods: {
                        scrollToIndex: "scrollToIndex",
                        scrollIntoView: "scrollIntoView",
                        scrollTo: "scrollTo",
                        scrollBy: "scrollBy",
                        adjustForPrependedItems: "adjustForPrependedItems",
                        autoscrollToBottom: "autoscrollToBottom"
                    },
                    events: {
                        isScrolling: "isScrolling",
                        endReached: "endReached",
                        startReached: "startReached",
                        rangeChanged: "rangeChanged",
                        atBottomStateChange: "atBottomStateChange",
                        atTopStateChange: "atTopStateChange",
                        totalListHeightChanged: "totalListHeightChanged",
                        itemsRendered: "itemsRendered",
                        groupIndices: "groupIndices"
                    }
                }, r.memo(function(e) {
                    var t = en("useWindowScroll"),
                        n = en("topItemsIndexes").length > 0,
                        o = en("customScrollParent"),
                        i = o || t ? Yt : qt;
                    return r.createElement(o || t ? rn : nn, $({}, e), r.createElement(i, null, r.createElement(_t, null), r.createElement(Wt, null), r.createElement(Ut, null)), n && r.createElement(Zt, null, r.createElement(Wt, {
                        showTopList: !0
                    })))
                })),
                Xt = Jt.Component,
                Qt = Jt.usePublisher,
                en = Jt.useEmitterValue,
                tn = Jt.useEmitter,
                nn = Kt({
                    usePublisher: Qt,
                    useEmitterValue: en,
                    useEmitter: tn
                }),
                rn = $t({
                    usePublisher: Qt,
                    useEmitterValue: en,
                    useEmitter: tn
                }),
                on = {
                    items: [],
                    offsetBottom: 0,
                    offsetTop: 0,
                    top: 0,
                    bottom: 0,
                    itemHeight: 0,
                    itemWidth: 0
                },
                ln = {
                    items: [{
                        index: 0
                    }],
                    offsetBottom: 0,
                    offsetTop: 0,
                    top: 0,
                    bottom: 0,
                    itemHeight: 0,
                    itemWidth: 0
                },
                un = Math.round,
                an = Math.ceil,
                cn = Math.floor,
                sn = Math.min,
                fn = Math.max;

            function dn(e, t, n) {
                return Array.from({
                    length: t - e + 1
                }).map(function(t, r) {
                    return {
                        index: r + e,
                        data: null == n ? void 0 : n[r + e]
                    }
                })
            }

            function mn(e, t) {
                return e && e.column === t.column && e.row === t.row
            }
            var pn = W(function(e) {
                var t = e[0],
                    n = t.overscan,
                    r = t.visibleRange,
                    o = t.listBoundary,
                    i = e[1],
                    l = i.scrollTop,
                    u = i.viewportHeight,
                    a = i.scrollBy,
                    c = i.scrollTo,
                    s = i.smoothScrollTargetReached,
                    f = i.scrollContainerState,
                    d = i.footerHeight,
                    m = i.headerHeight,
                    p = e[2],
                    h = e[3],
                    v = e[4],
                    g = v.propsReady,
                    w = v.didMount,
                    b = e[5],
                    E = b.windowViewportRect,
                    O = b.windowScrollTo,
                    B = b.useWindowScroll,
                    L = b.customScrollParent,
                    P = b.windowScrollContainerState,
                    j = e[6],
                    W = C(0),
                    D = C(0),
                    V = C(on),
                    N = C({
                        height: 0,
                        width: 0
                    }),
                    G = C({
                        height: 0,
                        width: 0
                    }),
                    _ = S(),
                    U = S(),
                    K = C(0),
                    q = C(void 0),
                    Y = C({
                        row: 0,
                        column: 0
                    });
                y(T(F(w, D, q), R(function(e) {
                    return 0 !== e[1]
                }), k(function(e) {
                    return {
                        items: dn(0, e[1] - 1, e[2]),
                        top: 0,
                        bottom: 0,
                        offsetBottom: 0,
                        offsetTop: 0,
                        itemHeight: 0,
                        itemWidth: 0
                    }
                })), V), y(T(F(M(W), r, M(Y, mn), M(G, function(e, t) {
                    return e && e.width === t.width && e.height === t.height
                }), q), A(N), k(function(e) {
                    var t = e[0],
                        n = t[0],
                        r = t[1],
                        o = r[0],
                        i = r[1],
                        l = t[2],
                        u = t[3],
                        a = t[4],
                        c = e[1],
                        s = l.row,
                        f = l.column,
                        d = u.height,
                        m = u.width,
                        p = c.width;
                    if (0 === n || 0 === p) return on;
                    if (0 === m) return function(e) {
                        return $({}, ln, {
                            items: e
                        })
                    }(dn(0, 0, a));
                    var h = gn(p, m, f),
                        v = h * cn((o + s) / (d + s)),
                        g = h * an((i + s) / (d + s)) - 1;
                    g = sn(n - 1, fn(g, h - 1));
                    var y = dn(v = sn(g, fn(0, v)), g, a),
                        w = hn(c, l, u, y),
                        S = w.top,
                        C = w.bottom,
                        I = an(n / h);
                    return {
                        items: y,
                        offsetTop: S,
                        offsetBottom: I * d + (I - 1) * s - C,
                        top: S,
                        bottom: C,
                        itemHeight: d,
                        itemWidth: m
                    }
                })), V), y(T(q, R(function(e) {
                    return void 0 !== e
                }), k(function(e) {
                    return e.length
                })), W), y(T(N, k(function(e) {
                    return e.height
                })), u), y(T(F(N, G, V, Y), k(function(e) {
                    var t = hn(e[0], e[3], e[1], e[2].items);
                    return [t.top, t.bottom]
                }), H(tt)), o);
                var Z = I(T(M(V), R(function(e) {
                        return e.items.length > 0
                    }), A(W), R(function(e) {
                        var t = e[0].items;
                        return t[t.length - 1].index === e[1] - 1
                    }), k(function(e) {
                        return e[1] - 1
                    }), H())),
                    J = I(T(M(V), R(function(e) {
                        var t = e.items;
                        return t.length > 0 && 0 === t[0].index
                    }), z(0), H())),
                    X = I(T(M(V), R(function(e) {
                        return e.items.length > 0
                    }), k(function(e) {
                        var t = e.items;
                        return {
                            startIndex: t[0].index,
                            endIndex: t[t.length - 1].index
                        }
                    }), H(nt)));
                y(X, h.scrollSeekRangeChanged), y(T(_, A(N, G, W, Y), k(function(e) {
                    var t = e[1],
                        n = e[2],
                        r = e[3],
                        o = e[4],
                        i = _e(e[0]),
                        l = i.align,
                        u = i.behavior,
                        a = i.offset,
                        c = i.index;
                    "LAST" === c && (c = r - 1);
                    var s = vn(t, o, n, c = fn(0, c, sn(r - 1, c)));
                    return "end" === l ? s = un(s - t.height + n.height) : "center" === l && (s = un(s - t.height / 2 + n.height / 2)), a && (s += a), {
                        top: s,
                        behavior: u
                    }
                })), c);
                var Q = x(T(V, k(function(e) {
                    return e.offsetBottom + e.bottom
                })), 0);
                return y(T(E, k(function(e) {
                    return {
                        width: e.visibleWidth,
                        height: e.visibleHeight
                    }
                })), N), $({
                    data: q,
                    totalCount: W,
                    viewportDimensions: N,
                    itemDimensions: G,
                    scrollTop: l,
                    scrollHeight: U,
                    overscan: n,
                    scrollBy: a,
                    scrollTo: c,
                    scrollToIndex: _,
                    smoothScrollTargetReached: s,
                    windowViewportRect: E,
                    windowScrollTo: O,
                    useWindowScroll: B,
                    customScrollParent: L,
                    windowScrollContainerState: P,
                    deviation: K,
                    scrollContainerState: f,
                    footerHeight: d,
                    headerHeight: m,
                    initialItemCount: D,
                    gap: Y
                }, h, {
                    gridState: V,
                    totalListHeight: Q
                }, p, {
                    startReached: J,
                    endReached: Z,
                    rangeChanged: X,
                    propsReady: g
                }, j)
            }, c(it, ce, qe, ft, Ye, wt, ne));

            function hn(e, t, n, r) {
                var o = n.height;
                return void 0 === o || 0 === r.length ? {
                    top: 0,
                    bottom: 0
                } : {
                    top: vn(e, t, n, r[0].index),
                    bottom: vn(e, t, n, r[r.length - 1].index) + o
                }
            }

            function vn(e, t, n, r) {
                var o = gn(e.width, n.width, t.column),
                    i = cn(r / o),
                    l = i * n.height + fn(0, i - 1) * t.row;
                return l > 0 ? l + t.row : l
            }

            function gn(e, t, n) {
                return fn(1, cn((e + n) / (t + n)))
            }
            var yn = ["placeholder"],
                wn = W(function() {
                    var e = C(function(e) {
                            return "Item " + e
                        }),
                        t = C({}),
                        n = C(null),
                        r = C("virtuoso-grid-item"),
                        o = C("virtuoso-grid-list"),
                        i = C(Bt),
                        l = C("div"),
                        u = C(m),
                        a = function(e, n) {
                            return void 0 === n && (n = null), x(T(t, k(function(t) {
                                return t[e]
                            }), H()), n)
                        };
                    return {
                        context: n,
                        itemContent: e,
                        components: t,
                        computeItemKey: i,
                        itemClassName: r,
                        listClassName: o,
                        headerFooterTag: l,
                        scrollerRef: u,
                        FooterComponent: a("Footer"),
                        HeaderComponent: a("Header"),
                        ListComponent: a("List", "div"),
                        ItemComponent: a("Item", "div"),
                        ScrollerComponent: a("Scroller", "div"),
                        ScrollSeekPlaceholder: a("ScrollSeekPlaceholder", "div")
                    }
                }),
                Sn = W(function(e) {
                    var t = e[0],
                        n = e[1],
                        r = {
                            item: Pt(n.itemContent, "Rename the %citem%c prop to %citemContent."),
                            ItemContainer: S(),
                            ScrollContainer: S(),
                            ListContainer: S(),
                            emptyComponent: S(),
                            scrollSeek: S()
                        };

                    function o(e, t, r) {
                        y(T(e, A(n.components), k(function(e) {
                            var n, o = e[0],
                                i = e[1];
                            return console.warn("react-virtuoso: " + r + " property is deprecated. Pass components." + t + " instead."), $({}, i, ((n = {})[t] = o, n))
                        })), n.components)
                    }
                    return p(r.scrollSeek, function(e) {
                        var r = e.placeholder,
                            o = q(e, yn);
                        console.warn("react-virtuoso: scrollSeek property is deprecated. Pass scrollSeekConfiguration and specify the placeholder in components.ScrollSeekPlaceholder instead."), h(n.components, $({}, g(n.components), {
                            ScrollSeekPlaceholder: r
                        })), h(t.scrollSeekConfiguration, o)
                    }), o(r.ItemContainer, "Item", "ItemContainer"), o(r.ListContainer, "List", "ListContainer"), o(r.ScrollContainer, "Scroller", "ScrollContainer"), $({}, t, n, r)
                }, c(pn, wn)),
                Cn = r.memo(function() {
                    var e = Rn("gridState"),
                        t = Rn("listClassName"),
                        n = Rn("itemClassName"),
                        o = Rn("itemContent"),
                        i = Rn("computeItemKey"),
                        l = Rn("isSeeking"),
                        u = Hn("scrollHeight"),
                        a = Rn("ItemComponent"),
                        c = Rn("ListComponent"),
                        s = Rn("ScrollSeekPlaceholder"),
                        f = Rn("context"),
                        d = Hn("itemDimensions"),
                        m = Hn("gap"),
                        p = Rn("log"),
                        h = oe(function(e) {
                            u(e.parentElement.parentElement.scrollHeight);
                            var t = e.firstChild;
                            t && d(t.getBoundingClientRect()), m({
                                row: Bn("row-gap", getComputedStyle(e).rowGap, p),
                                column: Bn("column-gap", getComputedStyle(e).columnGap, p)
                            })
                        });
                    return (0, r.createElement)(c, $({
                        ref: h,
                        className: t
                    }, Gt(c, f), {
                        style: {
                            paddingTop: e.offsetTop,
                            paddingBottom: e.offsetBottom
                        }
                    }), e.items.map(function(t) {
                        var u = i(t.index, t.data, f);
                        return l ? (0, r.createElement)(s, $({
                            key: u
                        }, Gt(s, f), {
                            index: t.index,
                            height: e.itemHeight,
                            width: e.itemWidth
                        })) : (0, r.createElement)(a, $({}, Gt(a, f), {
                            className: n,
                            "data-index": t.index,
                            key: u
                        }), o(t.index, t.data, f))
                    }))
                }),
                In = r.memo(function() {
                    var e = Rn("HeaderComponent"),
                        t = Hn("headerHeight"),
                        n = Rn("headerFooterTag"),
                        o = oe(function(e) {
                            return t(le(e, "height"))
                        }),
                        i = Rn("context");
                    return e ? (0, r.createElement)(n, {
                        ref: o
                    }, (0, r.createElement)(e, Gt(e, i))) : null
                }),
                xn = r.memo(function() {
                    var e = Rn("FooterComponent"),
                        t = Hn("footerHeight"),
                        n = Rn("headerFooterTag"),
                        o = oe(function(e) {
                            return t(le(e, "height"))
                        }),
                        i = Rn("context");
                    return e ? (0, r.createElement)(n, {
                        ref: o
                    }, (0, r.createElement)(e, Gt(e, i))) : null
                }),
                bn = function(e) {
                    var t = e.children,
                        n = (0, r.useContext)(Rt),
                        o = Hn("itemDimensions"),
                        i = Hn("viewportDimensions"),
                        l = oe(function(e) {
                            i(e.getBoundingClientRect())
                        });
                    return r.useEffect(function() {
                        n && (i({
                            height: n.viewportHeight,
                            width: n.viewportWidth
                        }), o({
                            height: n.itemHeight,
                            width: n.itemWidth
                        }))
                    }, [n, i, o]), r.createElement("div", {
                        style: Vt,
                        ref: l
                    }, t)
                },
                Tn = function(e) {
                    var t = e.children,
                        n = (0, r.useContext)(Rt),
                        o = Hn("windowViewportRect"),
                        i = Hn("itemDimensions"),
                        l = Rn("customScrollParent"),
                        u = Et(o, l);
                    return r.useEffect(function() {
                        n && (i({
                            height: n.itemHeight,
                            width: n.itemWidth
                        }), o({
                            offsetTop: 0,
                            visibleHeight: n.viewportHeight,
                            visibleWidth: n.viewportWidth
                        }))
                    }, [n, o, i]), r.createElement("div", {
                        ref: u,
                        style: Vt
                    }, t)
                },
                En = U(Sn, {
                    optional: {
                        context: "context",
                        totalCount: "totalCount",
                        overscan: "overscan",
                        itemContent: "itemContent",
                        components: "components",
                        computeItemKey: "computeItemKey",
                        data: "data",
                        initialItemCount: "initialItemCount",
                        scrollSeekConfiguration: "scrollSeekConfiguration",
                        headerFooterTag: "headerFooterTag",
                        listClassName: "listClassName",
                        itemClassName: "itemClassName",
                        useWindowScroll: "useWindowScroll",
                        customScrollParent: "customScrollParent",
                        scrollerRef: "scrollerRef",
                        item: "item",
                        ItemContainer: "ItemContainer",
                        ScrollContainer: "ScrollContainer",
                        ListContainer: "ListContainer",
                        scrollSeek: "scrollSeek"
                    },
                    methods: {
                        scrollTo: "scrollTo",
                        scrollBy: "scrollBy",
                        scrollToIndex: "scrollToIndex"
                    },
                    events: {
                        isScrolling: "isScrolling",
                        endReached: "endReached",
                        startReached: "startReached",
                        rangeChanged: "rangeChanged",
                        atBottomStateChange: "atBottomStateChange",
                        atTopStateChange: "atTopStateChange"
                    }
                }, r.memo(function(e) {
                    var t = $({}, e),
                        n = Rn("useWindowScroll"),
                        o = Rn("customScrollParent"),
                        i = o || n ? Tn : bn;
                    return r.createElement(o || n ? On : zn, $({}, t), r.createElement(i, null, r.createElement(In, null), r.createElement(Cn, null), r.createElement(xn, null)))
                })),
                Hn = (En.Component, En.usePublisher),
                Rn = En.useEmitterValue,
                kn = En.useEmitter,
                zn = Kt({
                    usePublisher: Hn,
                    useEmitterValue: Rn,
                    useEmitter: kn
                }),
                On = $t({
                    usePublisher: Hn,
                    useEmitterValue: Rn,
                    useEmitter: kn
                });

            function Bn(e, t, n) {
                return "normal" === t || null != t && t.endsWith("px") || n(e + " was not resolved to pixel value correctly", t, X.WARN), "normal" === t ? 0 : parseInt(null != t ? t : "0", 10)
            }
            var Ln = W(function() {
                    var e = C(function(e) {
                            return r.createElement("td", null, "Item $", e)
                        }),
                        t = C(null),
                        n = C(null),
                        o = C(null),
                        i = C({}),
                        l = C(Bt),
                        u = C(m),
                        a = function(e, t) {
                            return void 0 === t && (t = null), x(T(i, k(function(t) {
                                return t[e]
                            }), H()), t)
                        };
                    return {
                        context: t,
                        itemContent: e,
                        fixedHeaderContent: n,
                        fixedFooterContent: o,
                        components: i,
                        computeItemKey: l,
                        scrollerRef: u,
                        TableComponent: a("Table", "table"),
                        TableHeadComponent: a("TableHead", "thead"),
                        TableFooterComponent: a("TableFoot", "tfoot"),
                        TableBodyComponent: a("TableBody", "tbody"),
                        TableRowComponent: a("TableRow", "tr"),
                        ScrollerComponent: a("Scroller", "div"),
                        EmptyPlaceholder: a("EmptyPlaceholder"),
                        ScrollSeekPlaceholder: a("ScrollSeekPlaceholder"),
                        FillerRow: a("FillerRow")
                    }
                }),
                Pn = W(function(e) {
                    return $({}, e[0], e[1])
                }, c(bt, Ln)),
                An = function(e) {
                    return r.createElement("tr", null, r.createElement("td", {
                        style: {
                            height: e.height
                        }
                    }))
                },
                jn = function(e) {
                    return r.createElement("tr", null, r.createElement("td", {
                        style: {
                            height: e.height,
                            padding: 0,
                            border: 0
                        }
                    }))
                },
                Mn = r.memo(function() {
                    var e = Nn("listState"),
                        t = Vn("sizeRanges"),
                        n = Nn("useWindowScroll"),
                        o = Nn("customScrollParent"),
                        i = Vn("windowScrollContainerState"),
                        l = Vn("scrollContainerState"),
                        u = o || n ? i : l,
                        a = Nn("itemContent"),
                        c = Nn("trackItemSizes"),
                        s = ie(t, Nn("itemSize"), c, u, Nn("log"), void 0, o),
                        f = s.callbackRef,
                        d = s.ref,
                        m = r.useState(0),
                        p = m[0],
                        h = m[1];
                    Gn("deviation", function(e) {
                        p !== e && (d.current.style.marginTop = e + "px", h(e))
                    });
                    var v = Nn("EmptyPlaceholder"),
                        g = Nn("ScrollSeekPlaceholder") || An,
                        y = Nn("FillerRow") || jn,
                        w = Nn("TableBodyComponent"),
                        S = Nn("TableRowComponent"),
                        C = Nn("computeItemKey"),
                        I = Nn("isSeeking"),
                        x = Nn("paddingTopAddition"),
                        b = Nn("firstItemIndex"),
                        T = Nn("statefulTotalCount"),
                        E = Nn("context");
                    if (0 === T && v) return (0, r.createElement)(v, Gt(v, E));
                    var H = e.offsetTop + x + p,
                        R = e.offsetBottom,
                        k = H > 0 ? r.createElement(y, {
                            height: H,
                            key: "padding-top"
                        }) : null,
                        z = R > 0 ? r.createElement(y, {
                            height: R,
                            key: "padding-bottom"
                        }) : null,
                        O = e.items.map(function(e) {
                            var t = e.originalIndex,
                                n = C(t + b, e.data, E);
                            return I ? (0, r.createElement)(g, $({}, Gt(g, E), {
                                key: n,
                                index: e.index,
                                height: e.size,
                                type: e.type || "item"
                            })) : (0, r.createElement)(S, $({}, Gt(S, E), {
                                key: n,
                                "data-index": t,
                                "data-known-size": e.size,
                                "data-item-index": e.index,
                                style: {
                                    overflowAnchor: "none"
                                }
                            }), a(e.index, e.data, E))
                        });
                    return (0, r.createElement)(w, $({
                        ref: f,
                        "data-test-id": "virtuoso-item-list"
                    }, Gt(w, E)), [k].concat(O, [z]))
                }),
                Fn = function(e) {
                    var t = e.children,
                        n = (0, r.useContext)(Ht),
                        i = Vn("viewportHeight"),
                        l = Vn("fixedItemHeight"),
                        u = oe(o(i, function(e) {
                            return le(e, "height")
                        }));
                    return r.useEffect(function() {
                        n && (i(n.viewportHeight), l(n.itemHeight))
                    }, [n, i, l]), r.createElement("div", {
                        style: Vt,
                        ref: u,
                        "data-viewport-type": "element"
                    }, t)
                },
                Wn = function(e) {
                    var t = e.children,
                        n = (0, r.useContext)(Ht),
                        o = Vn("windowViewportRect"),
                        i = Vn("fixedItemHeight"),
                        l = Nn("customScrollParent"),
                        u = Et(o, l);
                    return r.useEffect(function() {
                        n && (i(n.itemHeight), o({
                            offsetTop: 0,
                            visibleHeight: n.viewportHeight,
                            visibleWidth: 100
                        }))
                    }, [n, o, i]), r.createElement("div", {
                        ref: u,
                        style: Vt,
                        "data-viewport-type": "window"
                    }, t)
                },
                Dn = U(Pn, {
                    required: {},
                    optional: {
                        context: "context",
                        followOutput: "followOutput",
                        firstItemIndex: "firstItemIndex",
                        itemContent: "itemContent",
                        fixedHeaderContent: "fixedHeaderContent",
                        fixedFooterContent: "fixedFooterContent",
                        overscan: "overscan",
                        increaseViewportBy: "increaseViewportBy",
                        totalCount: "totalCount",
                        topItemCount: "topItemCount",
                        initialTopMostItemIndex: "initialTopMostItemIndex",
                        components: "components",
                        groupCounts: "groupCounts",
                        atBottomThreshold: "atBottomThreshold",
                        atTopThreshold: "atTopThreshold",
                        computeItemKey: "computeItemKey",
                        defaultItemHeight: "defaultItemHeight",
                        fixedItemHeight: "fixedItemHeight",
                        itemSize: "itemSize",
                        scrollSeekConfiguration: "scrollSeekConfiguration",
                        data: "data",
                        initialItemCount: "initialItemCount",
                        initialScrollTop: "initialScrollTop",
                        alignToBottom: "alignToBottom",
                        useWindowScroll: "useWindowScroll",
                        customScrollParent: "customScrollParent",
                        scrollerRef: "scrollerRef",
                        logLevel: "logLevel",
                        react18ConcurrentRendering: "react18ConcurrentRendering"
                    },
                    methods: {
                        scrollToIndex: "scrollToIndex",
                        scrollIntoView: "scrollIntoView",
                        scrollTo: "scrollTo",
                        scrollBy: "scrollBy"
                    },
                    events: {
                        isScrolling: "isScrolling",
                        endReached: "endReached",
                        startReached: "startReached",
                        rangeChanged: "rangeChanged",
                        atBottomStateChange: "atBottomStateChange",
                        atTopStateChange: "atTopStateChange",
                        totalListHeightChanged: "totalListHeightChanged",
                        itemsRendered: "itemsRendered",
                        groupIndices: "groupIndices"
                    }
                }, r.memo(function(e) {
                    var t = Nn("useWindowScroll"),
                        n = Nn("customScrollParent"),
                        i = Vn("fixedHeaderHeight"),
                        l = Vn("fixedFooterHeight"),
                        u = Nn("fixedHeaderContent"),
                        a = Nn("fixedFooterContent"),
                        c = Nn("context"),
                        s = oe(o(i, function(e) {
                            return le(e, "height")
                        })),
                        f = oe(o(l, function(e) {
                            return le(e, "height")
                        })),
                        d = n || t ? Un : _n,
                        m = n || t ? Wn : Fn,
                        p = Nn("TableComponent"),
                        h = Nn("TableHeadComponent"),
                        v = Nn("TableFooterComponent"),
                        g = u ? r.createElement(h, $({
                            key: "TableHead",
                            style: {
                                zIndex: 1,
                                position: "sticky",
                                top: 0
                            },
                            ref: s
                        }, Gt(h, c)), u()) : null,
                        y = a ? r.createElement(v, $({
                            key: "TableFoot",
                            style: {
                                zIndex: 1,
                                position: "sticky",
                                bottom: 0
                            },
                            ref: f
                        }, Gt(v, c)), a()) : null;
                    return r.createElement(d, $({}, e), r.createElement(m, null, r.createElement(p, $({
                        style: {
                            borderSpacing: 0
                        }
                    }, Gt(p, c)), [g, r.createElement(Mn, {
                        key: "TableBody"
                    }), y])))
                })),
                Vn = (Dn.Component, Dn.usePublisher),
                Nn = Dn.useEmitterValue,
                Gn = Dn.useEmitter,
                _n = Kt({
                    usePublisher: Vn,
                    useEmitterValue: Nn,
                    useEmitter: Gn
                }),
                Un = $t({
                    usePublisher: Vn,
                    useEmitterValue: Nn,
                    useEmitter: Gn
                }),
                Kn = Xt,
                $n = Xt
        }
    }
]);