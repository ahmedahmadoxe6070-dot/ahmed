"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [131], {
        131: (t, e, n) => {
            n.d(e, {
                V_: () => g,
                Sc: () => Ue,
                Sb: () => Ke,
                lr: () => lr,
                KO: () => fn,
                cL: () => A,
                QE: () => Oe,
                ZL: () => Gt,
                a: () => rn,
                Sq: () => nn,
                sb: () => C,
                HO: () => Et,
                UH: () => v,
                ex: () => b,
                eB: () => Ve,
                Vp: () => hn,
                tC: () => gn,
                TC: () => mn,
                sA: () => j,
                yx: () => m,
                dO: () => pe,
                Ub: () => fe,
                hY: () => f,
                TW: () => d,
                tU: () => Mt,
                aW: () => s,
                wV: () => ie,
                N1: () => Ge,
                QF: () => pr,
                ed: () => l,
                a8: () => E,
                HZ: () => de,
                k5: () => Bt,
                qE: () => It,
                rY: () => Wt,
                tF: () => sn,
                gW: () => be,
                FD: () => ue
            });
            var r = n(24662),
                o = n(59349),
                i = n(5240),
                l = function(t) {
                    var e, n, l, a, c, s = t.Overlay,
                        u = t.BetSlipHeader,
                        d = t.BetSlip,
                        f = t.offset,
                        p = t.headerSize,
                        y = t.BetSlipViewTabSelected,
                        h = (0, o._h)(u),
                        m = (0, o._h)(d),
                        g = (0, o.o$)(h.top + h.bottom),
                        b = (0, o.o$)(m.top + m.bottom),
                        v = (0, o.Bc)((null == y || null === (e = y.font) || void 0 === e ? void 0 : e[4]) || 0),
                        w = (0, o.o$)(null !== (n = null !== (l = null == f ? void 0 : f[0]) && void 0 !== l ? l : null == s ? void 0 : s.insetTop) && void 0 !== n ? n : 0),
                        S = (0, o.o$)(null !== (a = null !== (c = null == f ? void 0 : f[2]) && void 0 !== c ? c : null == s ? void 0 : s.insetBottom) && void 0 !== a ? a : 0),
                        x = (0, o._u)(g, b),
                        O = p ? (0, o.o$)(p) : (0, o._u)(x, v);
                    return (0, r.AH)(["max-height:calc( 100vh - ", " - ", " - ", " - ", " );"], O, w, S, i.$0 ? "100px" : "40px")
                },
                a = n(14041),
                c = n(17712),
                s = r.Ay.div.withConfig({
                    displayName: "Tabsstyled__TabsContainer",
                    componentId: "sc-3t5kr4-0"
                })(["display:grid;grid-auto-flow:column;overflow-x:scroll;scrollbar-width:none;-webkit-overflow-scrolling:auto;grid-template-columns:", ";&::-webkit-scrollbar{display:none;}"], function(t) {
                    var e = t.tabsCount,
                        n = t.fullWidth;
                    return "repeat(".concat(e, ", ").concat(n ? "1fr" : "max-content", ")")
                }),
                u = r.Ay.div.withConfig({
                    displayName: "Tabsstyled__TabsWrapper",
                    componentId: "sc-3t5kr4-1"
                })(["display:grid;grid-auto-flow:column;"]),
                d = r.Ay.div.withConfig({
                    displayName: "Tabsstyled__TabWrapper",
                    componentId: "sc-3t5kr4-2"
                })(["flex-shrink:0;-webkit-tap-highlight-color:transparent;cursor:pointer;touch-action:manipulation;user-select:none;"]),
                f = r.Ay.button.withConfig({
                    displayName: "Tabsstyled__TabScrollButton",
                    componentId: "sc-3t5kr4-3"
                })(["display:flex;justify-content:center;align-items:center;cursor:pointer;border:none;opacity:", ";width:auto;height:100%;"], function(t) {
                    return t.disabled ? 0 : 1
                }),
                p = n(8145),
                y = n(58999),
                h = n(40858),
                m = r.Ay.div.withConfig({
                    displayName: "Scrollerstyled__SlidesWrapper",
                    componentId: "sc-l8p5g-0"
                })([""]),
                g = (0, r.Ay)(m).withConfig({
                    displayName: "Scrollerstyled__AnimatedSlidesWrapper",
                    componentId: "sc-l8p5g-1"
                })(["overflow:hidden;"]),
                b = r.Ay.div.withConfig({
                    displayName: "Scrollerstyled__ScrollerWrapper",
                    componentId: "sc-l8p5g-2"
                })(["position:relative;display:grid;align-items:center;"]),
                v = r.Ay.div.withConfig({
                    displayName: "Scrollerstyled__ScrollerSlide",
                    componentId: "sc-l8p5g-3"
                })(["-webkit-tap-highlight-color:transparent;", ""], function(t) {
                    var e = t.slideWidth,
                        n = t.maxSlideWidth;
                    return e && (0, o.J1)(e, n)
                }),
                w = (0, r.Ay)(m).withConfig({
                    displayName: "Scrollerstyled__NativeScrollerSlidesWrapper",
                    componentId: "sc-l8p5g-4"
                })(["overflow:auto hidden;scroll-snap-type:both mandatory;scrollbar-width:none;&::-webkit-scrollbar{display:none;}"]),
                S = (0, r.Ay)(v).withConfig({
                    displayName: "Scrollerstyled__NativeScrollerSlide",
                    componentId: "sc-l8p5g-5"
                })(["", ""], function(t) {
                    var e = t.snapTo;
                    return (0, r.AH)(["scroll-snap-align:", ";"], e)
                }),
                x = r.Ay.div.withConfig({
                    displayName: "Scrollerstyled__NativeSlidesContainer",
                    componentId: "sc-l8p5g-6"
                })(["display:grid;grid-column-gap:8px;", ""], function(t) {
                    var e = t.$slidesCount;
                    return (0, r.AH)(["grid-template-columns:repeat(", ",max-content);"], e)
                }),
                O = (0, r.Ay)(h.P.div).withConfig({
                    displayName: "Scrollerstyled__MotionSlidesContainer",
                    componentId: "sc-l8p5g-7"
                })(["display:grid;grid-column-gap:8px;cursor:pointer;touch-action:", ";", ""], i.Xb && "pan-y!important", function(t) {
                    var e = t.$slidesCount;
                    return (0, r.AH)(["grid-template-columns:repeat(", ",max-content);"], e)
                }),
                j = (0, r.Ay)(i.Xb ? x : O).withConfig({
                    displayName: "Scrollerstyled__SlidesContainer",
                    componentId: "sc-l8p5g-8"
                })([""]),
                k = r.Ay.div.withConfig({
                    displayName: "Scrollerstyled__ScrollerContainer",
                    componentId: "sc-l8p5g-9"
                })(["display:grid;grid-auto-flow:row;&[data-is-vertical='true']{", "{width:100%;}", "{grid-template-columns:auto;}", "{overscroll-behavior:contain;overflow:auto;scroll-snap-type:y mandatory;}}"], v, j, w),
                C = r.Ay.button.withConfig({
                    displayName: "Scrollerstyled__ScrollButton",
                    componentId: "sc-l8p5g-10"
                })(["display:flex;justify-content:center;align-items:center;padding:0;cursor:pointer;"]),
                P = (0, r.Ay)(C).withConfig({
                    displayName: "Scrollerstyled__SideScrollButton",
                    componentId: "sc-l8p5g-11"
                })(["position:absolute;z-index:2;"]),
                D = (0, r.Ay)(P).withConfig({
                    displayName: "Scrollerstyled__StartScrollButton",
                    componentId: "sc-l8p5g-12"
                })(["left:10px;"]),
                T = (0, r.Ay)(P).withConfig({
                    displayName: "Scrollerstyled__EndScrollButton",
                    componentId: "sc-l8p5g-13"
                })(["right:10px;"]),
                A = r.Ay.div.withConfig({
                    displayName: "Scrollerstyled__Dot",
                    componentId: "sc-l8p5g-14"
                })(["height:8px;cursor:pointer;transition:width 0.3s ease-in-out;", ""], function(t) {
                    var e = t.theme.preset,
                        n = e.EventsCarouselControlsDot,
                        i = e.EventsCarouselControlsDotSelected;
                    return (0, r.AH)(["background:", ";width:20px;&[data-selected='true']{background:", ";}&[data-is-mobile='true']{&[data-selected='false']{width:10px;}}", ""], null == n ? void 0 : n.background, null == i ? void 0 : i.background, o.se.getBorderRadiusStyle(null == n ? void 0 : n.borderRadius))
                }),
                _ = r.Ay.div.withConfig({
                    displayName: "Scrollerstyled__DotsContainer",
                    componentId: "sc-l8p5g-15"
                })(["display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding:16px;"]),
                E = function(t, e) {
                    return (0, r.AH)(["background:", ";", ";", ";svg{color:", ";}", ""], null == t ? void 0 : t.background, o.se.getSizeStyles(t), o.se.getBorderStyles(t), null == t ? void 0 : t.color, !i.CN && (0, r.AH)(["@media (hover:hover) and (pointer:fine){:hover{background:", ";svg{color:", ";}}}"], null == e ? void 0 : e.background, null == e ? void 0 : e.color))
                },
                I = 1,
                W = 2,
                B = function(t) {
                    var e = t.xValue,
                        n = t.scrollEnd,
                        r = t.isRTL;
                    return R(e, r) > 0 ? 0 : n > R(e, r) ? R(n, r) : e
                },
                R = function(t, e) {
                    return e ? -1 * t : t
                },
                N = function(t) {
                    var e = t.slideStepWidth,
                        n = t.stepSize,
                        r = t.slideIndex,
                        o = t.isRTL;
                    return R(-e * r * n, o)
                },
                M = function(t) {
                    var e = t.clientWidth,
                        n = t.slidesCountClientWidth,
                        r = t.slideWidth,
                        o = t.slideStartPosition,
                        i = t.isRTL;
                    return o + R((e - r * n) / 2, i)
                },
                L = function(t, e) {
                    return {
                        right: e ? R(t, e) : 0,
                        left: e ? 0 : R(t, e)
                    }
                },
                H = {
                    type: "tween",
                    ease: "easeInOut",
                    duration: .3
                },
                F = n(90550);

            function V(t) {
                return V = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, V(t)
            }

            function z(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function $(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? z(Object(n), !0).forEach(function(e) {
                        K(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : z(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function K(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != V(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != V(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == V(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var U = function(t, e) {
                    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                        r = n.duration,
                        o = n.direction,
                        i = n.timeout,
                        l = void 0 === i ? 750 : i,
                        c = (0, a.useRef)(!1);
                    (0, a.useLayoutEffect)(function() {
                        if ("end" === o && !c.current) {
                            var n = window.setTimeout(function() {
                                if (t.current) {
                                    var n = t.current,
                                        o = n.clientWidth,
                                        i = n.scrollWidth;
                                    c.current = !0, e({
                                        x: R(-i + o, "rtl" === F.i.direction),
                                        transition: $({}, void 0 !== r && {
                                            duration: r
                                        })
                                    })
                                }
                            }, l);
                            return function() {
                                window.clearTimeout(n)
                            }
                        }
                    }, [r, o, l, e, t])
                },
                Y = n(31085);

            function J(t) {
                return J = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, J(t)
            }
            var X = ["children", "scrollToConfig", "maxSlideWidth", "slideWidth"];

            function q(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function G(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? q(Object(n), !0).forEach(function(e) {
                        Q(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : q(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function Q(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != J(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != J(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == J(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }

            function Z(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, o, i, l, a = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return a
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return tt(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? tt(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function tt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var et = function(t) {
                    var e, n = t.children,
                        r = t.scrollToConfig,
                        o = t.maxSlideWidth,
                        i = t.slideWidth,
                        l = function(t, e) {
                            if (null == t) return {};
                            var n, r, o = function(t, e) {
                                if (null == t) return {};
                                var n = {};
                                for (var r in t)
                                    if ({}.hasOwnProperty.call(t, r)) {
                                        if (-1 !== e.indexOf(r)) continue;
                                        n[r] = t[r]
                                    }
                                return n
                            }(t, e);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(t);
                                for (r = 0; r < i.length; r++) n = i[r], -1 === e.indexOf(n) && {}.propertyIsEnumerable.call(t, n) && (o[n] = t[n])
                            }
                            return o
                        }(t, X),
                        s = (0, a.useContext)(p.ws),
                        u = (0, a.useRef)(null),
                        d = (0, a.useRef)(null),
                        f = Z((0, a.useState)(0), 2),
                        h = f[0],
                        m = f[1],
                        g = null !== (e = s.snapTo) && void 0 !== e ? e : y.eD.Center;
                    U(u, function(t) {
                        var e, n = t.x;
                        null === (e = u.current) || void 0 === e || e.scrollTo({
                            left: -Number(n)
                        })
                    }, r), (0, c.wY)(d, (0, a.useCallback)(function(t) {
                        var e, n, r = t.target;
                        m(null !== (e = null != i ? i : s.slideWidth) && void 0 !== e ? e : null === (n = r.children) || void 0 === n || null === (n = n[0]) || void 0 === n ? void 0 : n.scrollWidth)
                    }, [s, i]));
                    var b = a.Children.toArray(n).map(function(t, e) {
                        return (0, Y.jsx)(S, {
                            maxSlideWidth: o,
                            slideWidth: h,
                            snapTo: g,
                            children: t
                        }, e)
                    });
                    return (0, Y.jsx)(k, G(G({}, l), {}, {
                        children: (0, Y.jsx)(w, {
                            ref: u,
                            children: (0, Y.jsx)(j, {
                                ref: d,
                                $slidesCount: b.length,
                                children: b
                            })
                        })
                    }))
                },
                nt = n(1186),
                rt = n(69791),
                ot = n(5536),
                it = n(85783);

            function lt() {
                let t = !1;
                const e = new Set,
                    n = {
                        subscribe: t => (e.add(t), () => {
                            e.delete(t)
                        }),
                        start(n, r) {
                            (0, rt.V)(t, "controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");
                            const o = [];
                            return e.forEach(t => {
                                o.push((0, it._)(t, n, {
                                    transitionOverride: r
                                }))
                            }), Promise.all(o)
                        },
                        set: n => ((0, rt.V)(t, "controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."), e.forEach(t => {
                            (0, ot.VI)(t, n)
                        })),
                        stop() {
                            e.forEach(t => {
                                ! function(t) {
                                    t.values.forEach(t => t.stop())
                                }(t)
                            })
                        },
                        mount: () => (t = !0, () => {
                            t = !1, n.stop()
                        })
                    };
                return n
            }
            var at = n(29164),
                ct = n(80471);
            const st = function() {
                const t = (0, at.M)(lt);
                return (0, ct.E)(t.mount, []), t
            };
            var ut = n(29269),
                dt = n(19100);

            function ft(t) {
                return function(t) {
                    if (Array.isArray(t)) return pt(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return pt(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? pt(t, e) : void 0
                    }
                }(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var yt = function(t) {
                    var e = t.dotCount,
                        n = t.slideIndex,
                        r = t.onBottomControlClick,
                        o = (0, c.sg)(),
                        i = o.type,
                        l = o.ref,
                        a = ft(new Array(e));
                    return (0, Y.jsx)(_, {
                        ref: l,
                        children: a.map(function(t, e) {
                            return (0, Y.jsx)(A, {
                                "data-selected": e === n,
                                "data-is-mobile": i === y.Hw.Mobile,
                                onClick: function() {
                                    return r(e)
                                }
                            }, e)
                        })
                    })
                },
                ht = n(52554);

            function mt(t) {
                return mt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, mt(t)
            }
            var gt = ["children", "scrollToConfig", "maxSlideWidth", "slideWidth"],
                bt = ["newSlideIndex"];

            function vt(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function wt(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? vt(Object(n), !0).forEach(function(e) {
                        St(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : vt(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function St(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != mt(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != mt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == mt(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }

            function xt(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, o, i, l, a = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return a
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return Ot(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ot(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ot(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }

            function jt(t, e) {
                if (null == t) return {};
                var n, r, o = function(t, e) {
                    if (null == t) return {};
                    var n = {};
                    for (var r in t)
                        if ({}.hasOwnProperty.call(t, r)) {
                            if (-1 !== e.indexOf(r)) continue;
                            n[r] = t[r]
                        }
                    return n
                }(t, e);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(t);
                    for (r = 0; r < i.length; r++) n = i[r], -1 === e.indexOf(n) && {}.propertyIsEnumerable.call(t, n) && (o[n] = t[n])
                }
                return o
            }
            var kt = function(t) {
                    return t[t.ToStart = 1] = "ToStart", t[t.ToEnd = -1] = "ToEnd", t
                }(kt || {}),
                Ct = function(t) {
                    var e, n = t.children,
                        r = t.scrollToConfig,
                        o = t.maxSlideWidth,
                        l = t.slideWidth,
                        s = jt(t, gt),
                        u = "rtl" === F.i.direction,
                        d = (0, a.useContext)(p.ws),
                        f = (0, nt.d)(0),
                        h = (0, a.useRef)(null),
                        m = xt((0, a.useState)(0), 2),
                        w = m[0],
                        S = m[1],
                        x = xt((0, a.useState)(0), 2),
                        O = x[0],
                        C = x[1],
                        P = xt((0, a.useState)(!1), 2),
                        A = P[0],
                        _ = P[1],
                        E = xt((0, a.useState)(), 2),
                        V = E[0],
                        z = E[1],
                        $ = xt((0, a.useState)({
                            start: !1,
                            end: !1
                        }), 2),
                        K = $[0],
                        J = $[1],
                        X = xt((0, a.useState)({
                            right: 0,
                            left: 0
                        }), 2),
                        q = X[0],
                        G = X[1],
                        Q = (null == d ? void 0 : d.scrollerControls) === y.Uj.Bottom || (null == d ? void 0 : d.scrollerControls) === y.Uj.Enabled,
                        Z = null !== (e = d.snapTo) && void 0 !== e ? e : i.Xb ? y.eD.Center : void 0,
                        tt = st(),
                        et = a.Children.toArray(n).map(function(t, e) {
                            return (0, Y.jsx)(v, {
                                maxSlideWidth: o,
                                slideWidth: null == V ? void 0 : V.slideWidth,
                                children: t
                            }, e)
                        }),
                        rt = (0, a.useCallback)(function() {
                            if (h.current) {
                                var t = h.current,
                                    e = t.scrollWidth,
                                    n = t.clientWidth,
                                    r = R(-e + n, u);
                                J({
                                    start: u ? f.get() >= r : f.get() >= 0,
                                    end: u ? f.get() <= 0 : f.get() <= r
                                })
                            }
                        }, [f, u]),
                        ot = (0, a.useCallback)(function(t) {
                            if (h.current && V && t !== w) {
                                var e = Math.abs(f.get() / (V.slideStepWidth * V.stepSize));
                                S(null != t ? t : i.Xb ? Math.round(e) : Math.ceil(e))
                            }
                        }, [f, w, V]),
                        it = (0, a.useCallback)(function(t) {
                            var e = t.newSlideIndex,
                                n = jt(t, bt);
                            tt.stop(), tt.start(wt(wt({}, n), {}, {
                                transition: H
                            })).then(function() {
                                rt(), ot(e)
                            }).catch(function(t) {
                                return console.log(t)
                            })
                        }, [tt, rt, ot]),
                        lt = (0, a.useCallback)(function() {
                            if (h.current) {
                                var t = h.current,
                                    e = t.scrollWidth,
                                    n = t.clientWidth,
                                    r = f.get();
                                it({
                                    x: B({
                                        scrollEnd: -e + n,
                                        xValue: r,
                                        isRTL: u
                                    })
                                })
                            }
                        }, [f, it, u]),
                        at = function(t) {
                            if (h.current && V) {
                                var e = h.current,
                                    n = e.clientWidth,
                                    r = e.scrollWidth,
                                    o = V.slideStepWidth,
                                    i = V.slideWidth,
                                    l = V.slidesCountClientWidth,
                                    a = V.stepSize,
                                    c = f.get(),
                                    s = w - R(t, u),
                                    d = (0, ut.YW)({
                                        snapTo: Z,
                                        isLast: w === O - 1
                                    }).with({
                                        snapTo: y.eD.Center
                                    }, function() {
                                        return M({
                                            isRTL: u,
                                            slideWidth: i,
                                            slidesCountClientWidth: l,
                                            clientWidth: n,
                                            slideStartPosition: N({
                                                slideStepWidth: o,
                                                stepSize: a,
                                                slideIndex: s,
                                                isRTL: u
                                            })
                                        })
                                    }).with({
                                        snapTo: y.eD.Start,
                                        isLast: !0
                                    }, function() {
                                        return N({
                                            slideStepWidth: o,
                                            stepSize: a,
                                            slideIndex: w - 1,
                                            isRTL: u
                                        })
                                    }).otherwise(function() {
                                        return c + t * o * a
                                    });
                                return R(d, u) > 0 ? it({
                                    x: 0,
                                    newSlideIndex: 0
                                }) : Math.abs(d) + n > r ? it({
                                    x: R(-r + n, u),
                                    newSlideIndex: O - 1
                                }) : it({
                                    x: d,
                                    newSlideIndex: s
                                })
                            }
                        };
                    (0, a.useLayoutEffect)(function() {
                        A && rt()
                    }, [A, rt, n]), (0, a.useLayoutEffect)(function() {
                        var t = window.setTimeout(function() {
                            if (h.current) {
                                var e = h.current,
                                    n = e.scrollWidth,
                                    r = e.clientWidth;
                                G(L(-n + r, u)), clearTimeout(t)
                            }
                        }, 500);
                        return function() {
                            window.clearTimeout(t)
                        }
                    }, [n, u]), U(h, it, r);
                    var ct = (0, a.useCallback)(function(t) {
                            var e, n, r, o, a;
                            if (t) {
                                var c = t.clientWidth,
                                    s = t.scrollWidth,
                                    f = d.slideWidth,
                                    p = d.stepSize,
                                    y = l || f || (null === (e = t.children) || void 0 === e || null === (e = e[0]) || void 0 === e ? void 0 : e.scrollWidth);
                                if (y) {
                                    var h = (null === (n = t.children) || void 0 === n || null === (n = n[1]) || void 0 === n ? void 0 : n.getBoundingClientRect().left) - (null === (r = t.children) || void 0 === r || null === (r = r[0]) || void 0 === r ? void 0 : r.getBoundingClientRect().right),
                                        m = (null === (o = t.children) || void 0 === o || null === (o = o[0]) || void 0 === o ? void 0 : o.getBoundingClientRect().left) - (null === (a = t.children) || void 0 === a || null === (a = a[1]) || void 0 === a ? void 0 : a.getBoundingClientRect().right),
                                        g = u ? m : h,
                                        b = y + g,
                                        v = Math.floor((c + g) / b) || 1,
                                        w = function(t) {
                                            var e = t.stepSizeInit,
                                                n = t.slidesCountClientWidth;
                                            return void 0 !== e ? e : i.Xb ? I : 1 === n ? 1 : W
                                        }({
                                            stepSizeInit: p,
                                            slidesCountClientWidth: v
                                        });
                                    C(function(t) {
                                        var e = t.slidesCountClientWidth,
                                            n = t.stepSize,
                                            r = t.slideCount,
                                            o = t.clientWidth,
                                            i = t.scrollWidth;
                                        return e <= n ? Math.ceil(r / n) : i === o ? 1 : Math.ceil((r - e) / n) + 1
                                    }({
                                        clientWidth: c,
                                        stepSize: w,
                                        slidesCountClientWidth: v,
                                        scrollWidth: s,
                                        slideCount: et.length
                                    })), z({
                                        slideWidth: y,
                                        slideStepWidth: b,
                                        slidesCountClientWidth: v,
                                        stepSize: w
                                    })
                                }
                            }
                        }, [et.length, l, d, u]),
                        ft = (0, a.useCallback)(function(t) {
                            var e = t.target,
                                n = e.scrollWidth,
                                r = e.clientWidth;
                            G(L(-n + r, u)), _((null == d ? void 0 : d.scrollerControls) === y.Uj.Side || (null == d ? void 0 : d.scrollerControls) === y.Uj.Enabled || (null == d ? void 0 : d.scrollerControls) === y.Uj.Auto && !i.Xb && n > r), ct(e)
                        }, [null == d ? void 0 : d.scrollerControls, ct, u]);
                    (0, a.useLayoutEffect)(function() {
                        h.current && ft({
                            target: h.current
                        })
                    }, [ft]), (0, c.wY)(h, ft);
                    var pt = dt.V.theming.useThemeName();
                    return (0, Y.jsxs)(k, wt(wt({}, s), {}, {
                        children: [(0, Y.jsxs)(b, {
                            children: [A && !K.start ? (0, Y.jsx)(D, {
                                disabled: K.start,
                                onClick: function() {
                                    return at(kt.ToStart)
                                },
                                children: (0, Y.jsx)(ht.Jg, {
                                    iconName: "ChevronLeft"
                                })
                            }) : null, (0, Y.jsx)(g, {
                                children: (0, Y.jsx)(j, {
                                    drag: "x",
                                    $slidesCount: et.length,
                                    ref: h,
                                    onDragTransitionEnd: lt,
                                    dragConstraints: q,
                                    dragTransition: {
                                        min: 0,
                                        max: 0,
                                        power: .2,
                                        timeConstant: 200,
                                        modifyTarget: function(t) {
                                            var e, n, r = null === (e = h.current) || void 0 === e ? void 0 : e.scrollWidth,
                                                o = null === (n = h.current) || void 0 === n ? void 0 : n.clientWidth;
                                            if (!(r && o && V)) return t;
                                            var i = V.slideWidth,
                                                l = V.slideStepWidth,
                                                a = V.slidesCountClientWidth,
                                                c = Math.round(t / l) * l;
                                            return Z === y.eD.Start ? c : Z === y.eD.Center ? M({
                                                isRTL: u,
                                                slideWidth: i,
                                                slidesCountClientWidth: a,
                                                clientWidth: o,
                                                slideStartPosition: c
                                            }) : t
                                        }
                                    },
                                    whileDrag: {
                                        pointerEvents: "none"
                                    },
                                    animate: tt,
                                    style: {
                                        x: f
                                    },
                                    children: et
                                })
                            }), A && !K.end ? (0, Y.jsx)(T, {
                                disabled: K.end,
                                onClick: function() {
                                    return at(kt.ToEnd)
                                },
                                children: (0, Y.jsx)(ht.Jg, {
                                    iconName: "ChevronRight"
                                })
                            }) : null]
                        }), Q && O > 1 ? (0, Y.jsx)(yt, {
                            slideIndex: w,
                            dotCount: O,
                            onBottomControlClick: function(t) {
                                if (h.current && t !== w && V) {
                                    var e = h.current,
                                        n = e.clientWidth,
                                        r = e.scrollWidth;
                                    if (0 === t) return it({
                                        x: 0,
                                        newSlideIndex: t
                                    });
                                    if (t === O - 1) return it({
                                        x: R(-r + n, u),
                                        newSlideIndex: t
                                    });
                                    var o = V.slideStepWidth,
                                        i = V.slideWidth,
                                        l = V.slidesCountClientWidth,
                                        a = V.stepSize,
                                        c = N({
                                            slideStepWidth: o,
                                            stepSize: a,
                                            isRTL: u,
                                            slideIndex: t
                                        });
                                    if (Z === y.eD.Start) return it({
                                        x: c,
                                        newSlideIndex: t
                                    });
                                    var s = M({
                                        isRTL: u,
                                        slideWidth: i,
                                        slidesCountClientWidth: l,
                                        clientWidth: n,
                                        slideStartPosition: c
                                    });
                                    return it({
                                        x: s,
                                        newSlideIndex: t
                                    })
                                }
                            }
                        }) : null]
                    }), pt)
                };

            function Pt(t) {
                return Pt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, Pt(t)
            }
            var Dt = ["isNative"];

            function Tt(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function At(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? Tt(Object(n), !0).forEach(function(e) {
                        _t(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Tt(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function _t(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != Pt(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != Pt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == Pt(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var Et = function(t) {
                    var e = t.isNative,
                        n = function(t, e) {
                            if (null == t) return {};
                            var n, r, o = function(t, e) {
                                if (null == t) return {};
                                var n = {};
                                for (var r in t)
                                    if ({}.hasOwnProperty.call(t, r)) {
                                        if (-1 !== e.indexOf(r)) continue;
                                        n[r] = t[r]
                                    }
                                return n
                            }(t, e);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(t);
                                for (r = 0; r < i.length; r++) n = i[r], -1 === e.indexOf(n) && {}.propertyIsEnumerable.call(t, n) && (o[n] = t[n])
                            }
                            return o
                        }(t, Dt);
                    return e || i.Xb ? (0, Y.jsx)(et, At({}, n)) : (0, Y.jsx)(Ct, At({}, n))
                },
                It = function(t) {
                    var e, n = t.tabsContainer,
                        i = t.tab;
                    return (0, r.AH)(["", " ", "{grid-gap:", ";}", "{svg{color:", ";}background:transparent;", "}"], n && (0, r.AH)(["", " ", " background:", ";"], o.se.getPaddingStyles(n), o.se.getBorderStyles(n), null == n ? void 0 : n.background), s, (0, o.o$)(null === (e = null != n ? n : i) || void 0 === e ? void 0 : e.spacing), f, null == i ? void 0 : i.color, n && (0, r.AH)(["", " background:", ";"], o.se.getBorderStyles(i), null == i ? void 0 : i.background))
                },
                Wt = function(t, e) {
                    return t ? (0, r.AH)([""]) : (0, r.AH)(["background:", ";", ";padding-top:0;", ";border-top-left-radius:0;border-top-right-radius:0;"], null == e ? void 0 : e.background, o.se.getPaddingStyles(e), o.se.getBorderRadiusStyle(null == e ? void 0 : e.borderRadius))
                },
                Bt = function(t) {
                    var e = t.common,
                        n = t.selected,
                        i = t.disabled,
                        l = t.isSelected;
                    return (0, r.AH)(["", " ", " ", ";color:", ";background:", ";text-transform:", ";text-shadow:", ";box-shadow:", ";gap:", ";margin:0;", ":disabled{color:", ";background:", ";box-shadow:", ";cursor:auto;}"], o.se.getPaddingStyles(e), o.se.getBorderStyles(e), o.se.getFontStyles(null == e ? void 0 : e.font), null == e ? void 0 : e.color, null == e ? void 0 : e.background, null == e ? void 0 : e.textTransform, null == e ? void 0 : e.textShadow, null == e ? void 0 : e.boxShadow, (0, o.o$)(null == e ? void 0 : e.spacing), l && (0, r.AH)(["", " color:", ";background:", ";", " text-shadow:", ";box-shadow:", ";", " ", " ", ""], o.se.getFontStyles(null == n ? void 0 : n.font), null == n ? void 0 : n.color, null == n ? void 0 : n.background, o.se.getBorderStyles(n), null == n ? void 0 : n.textShadow, null == n ? void 0 : n.boxShadow, 1 === (null == n ? void 0 : n.borderWidth) && (null == n ? void 0 : n.indicatorColor) && (0, r.AH)(["border-width:0 0 2px;border-style:solid;"]), !(null != n && n.borderWidth) && (null == n ? void 0 : n.borderColor) && (0, r.AH)(["", " border-color:", ";"], o.se.getBorderStyles(e), null == n ? void 0 : n.borderColor), !(null != n && n.borderWidth) && (null == n ? void 0 : n.indicatorColor) && (0, r.AH)(["border-width:0 0 2px;border-style:solid;border-color:", ";"], null == n ? void 0 : n.indicatorColor)), null == i ? void 0 : i.color, null == i ? void 0 : i.background, null == i ? void 0 : i.boxShadow)
                };

            function Rt(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, o, i, l, a = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return a
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return Nt(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Nt(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Nt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var Mt = function(t) {
                    var e = t.className,
                        n = t.children,
                        r = t.fullWidth,
                        o = void 0 !== r && r,
                        l = t.selectedTab,
                        p = void 0 === l ? 0 : l,
                        y = (0, a.useRef)(null),
                        h = Rt((0, a.useState)(!1), 2),
                        m = h[0],
                        g = h[1],
                        b = Rt((0, a.useState)({
                            start: !1,
                            end: !1
                        }), 2),
                        v = b[0],
                        w = b[1],
                        S = Rt((0, a.useState)(!1), 2),
                        x = S[0],
                        O = S[1],
                        j = (0, a.useRef)([]),
                        k = "rtl" === F.i.direction,
                        C = function(t, e, n) {
                            y.current && (e ? Lt("scrollLeft", y.current, t, n) : (y.current.scrollLeft = t, n && n()))
                        },
                        P = function(t) {
                            var e;
                            y.current && C((null === (e = y.current) || void 0 === e ? void 0 : e.scrollLeft) + t)
                        },
                        D = function() {
                            var t, e, n = null === (t = y.current) || void 0 === t ? void 0 : t.clientWidth;
                            return null === (e = j.current) || void 0 === e ? void 0 : e.map(function(t) {
                                return (null == t ? void 0 : t.clientWidth) || 0
                            }).reduce(function(t, e) {
                                var r = t;
                                return n && n > r + e && (r += e), r
                            }, 0)
                        },
                        T = function(t, e, n) {
                            if (!x) {
                                var r = !i.Xb && e > n;
                                g(r);
                                var o = Math.abs(t) > 1,
                                    l = Math.abs(t) < e - n - 1;
                                o === v.start && l === v.end || w({
                                    start: o,
                                    end: l
                                })
                            }
                        },
                        A = (0, i.sg)(function(t) {
                            var e = t.scrollLeft,
                                n = t.scrollWidth,
                                r = t.clientWidth;
                            T(e, n, r)
                        }, 100);
                    (0, c.wY)(y, function(t) {
                        var e = t.target,
                            n = e.scrollLeft,
                            r = e.scrollWidth,
                            o = e.clientWidth;
                        T(n, r, o)
                    }),
                    function(t) {
                        var e = t.selectedTab,
                            n = t.tabRefs,
                            r = t.tabsContainerRef,
                            o = t.isSideControlVisible,
                            i = t.displayScroll,
                            l = t.isScrolling,
                            c = t.setIsSideControlVisible,
                            s = t.setDisplayScroll,
                            u = t.setIsScrolling,
                            d = t.scroll,
                            f = t.isMobileDevice,
                            p = (0, a.useRef)(null);
                        (0, a.useLayoutEffect)(function() {
                            var t, l, a, y;
                            if (p.current !== e) {
                                var h = null === (t = r.current) || void 0 === t ? void 0 : t.getBoundingClientRect(),
                                    m = null === (l = n[e]) || void 0 === l ? void 0 : l.getBoundingClientRect();
                                if (h && m && r.current) {
                                    var g = r.current.scrollLeft,
                                        b = 0;
                                    if (m.left < h.left ? b = m.left - h.left : m.right > h.right && (b = m.right - h.right), Math.abs(b) <= 1) p.current = e;
                                    else {
                                        var v = g + b,
                                            w = r.current,
                                            S = w.scrollWidth,
                                            x = w.clientWidth,
                                            O = Math.abs(v) > 1,
                                            j = Math.abs(v) < S - x - 1,
                                            k = !f && S > x;
                                        if (k !== o || O !== i.start || j !== i.end) return c(k), void s({
                                            start: O,
                                            end: j
                                        });
                                        var C = null === (a = r.current) || void 0 === a ? void 0 : a.getBoundingClientRect(),
                                            P = null === (y = n[e]) || void 0 === y ? void 0 : y.getBoundingClientRect();
                                        if (C && P && r.current) {
                                            var D = 0;
                                            P.left < C.left ? D = P.left - C.left : P.right > C.right && (D = P.right - C.right), Math.abs(D) > 1 && (u(!0), d(r.current.scrollLeft + D, !0, function() {
                                                u(!1)
                                            }))
                                        }
                                        p.current = e
                                    }
                                }
                            }
                        }, [e, n, r, o, i, l, c, s, u, d, f])
                    }({
                        selectedTab: p,
                        tabRefs: j.current,
                        tabsContainerRef: y,
                        isSideControlVisible: m,
                        displayScroll: v,
                        isScrolling: x,
                        setIsSideControlVisible: g,
                        setDisplayScroll: w,
                        setIsScrolling: O,
                        scroll: C,
                        isMobileDevice: i.Xb
                    });
                    var _ = a.Children.toArray(n).map(function(t, e) {
                        return (0, Y.jsx)(d, {
                            ref: function(t) {
                                j.current[e] = t
                            },
                            children: t
                        }, e)
                    });
                    return (0, Y.jsxs)(u, {
                        className: e,
                        children: [m && v.start ? (0, Y.jsx)(f, {
                            onClick: function() {
                                return P(R(-1 * D(), k))
                            },
                            children: (0, Y.jsx)(Ht, {
                                isRTL: k
                            })
                        }) : null, (0, Y.jsx)(s, {
                            ref: y,
                            tabsCount: _.length,
                            fullWidth: o,
                            onScroll: function(t) {
                                return A(t.currentTarget)
                            },
                            children: _
                        }), m && v.end ? (0, Y.jsx)(f, {
                            onClick: function() {
                                return P(R(D(), k))
                            },
                            children: (0, Y.jsx)(Ft, {
                                isRTL: k
                            })
                        }) : null]
                    })
                },
                Lt = function(t, e, n, r) {
                    var o = 0,
                        i = e[t],
                        l = !1,
                        a = function() {
                            l = !0
                        },
                        c = function(a) {
                            if (!l) {
                                o || (o = a);
                                var s = Math.min(1, (a - o) / 300);
                                e[t] = function(t) {
                                    return (1 + Math.sin(Math.PI * t - Math.PI / 2)) / 2
                                }(s) * (n - i) + i, s >= 1 ? r && r() : requestAnimationFrame(c)
                            }
                        };
                    return i === n || requestAnimationFrame(c), a
                },
                Ht = function(t) {
                    return t.isRTL ? (0, Y.jsx)(ht.Jg, {
                        iconName: "ChevronRight"
                    }) : (0, Y.jsx)(ht.Jg, {
                        iconName: "ChevronLeft"
                    })
                },
                Ft = function(t) {
                    return t.isRTL ? (0, Y.jsx)(ht.Jg, {
                        iconName: "ChevronLeft"
                    }) : (0, Y.jsx)(ht.Jg, {
                        iconName: "ChevronRight"
                    })
                },
                Vt = n(8671),
                zt = n(41540),
                $t = n(35696),
                Kt = n(17209),
                Ut = n(43144),
                Yt = n(5143);

            function Jt(t, e) {
                var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                if (!n) {
                    if (Array.isArray(t) || (n = function(t, e) {
                            if (t) {
                                if ("string" == typeof t) return Xt(t, e);
                                var n = {}.toString.call(t).slice(8, -1);
                                return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Xt(t, e) : void 0
                            }
                        }(t)) || e && t && "number" == typeof t.length) {
                        n && (t = n);
                        var r = 0,
                            o = function() {};
                        return {
                            s: o,
                            n: function() {
                                return r >= t.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: t[r++]
                                }
                            },
                            e: function(t) {
                                throw t
                            },
                            f: o
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var i, l = !0,
                    a = !1;
                return {
                    s: function() {
                        n = n.call(t)
                    },
                    n: function() {
                        var t = n.next();
                        return l = t.done, t
                    },
                    e: function(t) {
                        a = !0, i = t
                    },
                    f: function() {
                        try {
                            l || null == n.return || n.return()
                        } finally {
                            if (a) throw i
                        }
                    }
                }
            }

            function Xt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var qt = function(t) {
                    if (!t) return null;
                    if ("parentElement" in t && t.parentElement) return qt(t.parentElement);
                    var e, n = Jt(Yt.h.widgets);
                    try {
                        for (n.s(); !(e = n.n()).done;) {
                            var r = e.value.container;
                            if ("isEqualNode" in t && t.isEqualNode(r)) return r
                        }
                    } catch (o) {
                        n.e(o)
                    } finally {
                        n.f()
                    }
                    return null
                },
                Gt = function(t) {
                    var e = t.children,
                        n = t.portalRef,
                        r = ["storybook-root", "altbox-root"].map(function(t) {
                            return document.getElementById(t)
                        }).filter(Boolean)[0];
                    if (!Yt.h.sportsBook && 0 === Yt.h.widgets.length && r) return (0, Ut.createPortal)(e, r);
                    if (Yt.h.sportsBook) return (0, Ut.createPortal)(e, Yt.h.sportsBook.container);
                    var o = qt(n);
                    return o && (0, Ut.createPortal)(e, o)
                },
                Qt = r.Ay.div.withConfig({
                    displayName: "Tooltipstyled__ToolTipContainer",
                    componentId: "sc-1ygx408-0"
                })(["text-align:start;text-transform:none;pointer-events:none;user-select:none;&[data-is-mobile]{pointer-events:auto;}", " ", ";"], function(t) {
                    var e = t.theme.preset.ToolTip;
                    return (0, r.AH)(["", " ", " ", " color:", ";background:", ";box-shadow:", ";"], o.se.getPaddingStyles(e), o.se.getFontStyles(null == e ? void 0 : e.font), o.se.getBorderStyles(e), null == e ? void 0 : e.color, null == e ? void 0 : e.background, null == e ? void 0 : e.boxShadow)
                }, function(t) {
                    var e = t.offsetX,
                        n = t.offsetY,
                        i = t.strategy,
                        l = t.width,
                        a = t.zIndex,
                        c = void 0 === a ? 3 : a;
                    return (0, r.AH)(["width:", ";position:", ";z-index:", ";top:", ";left:", ";", ""], (0, o.o$)(l), i, c, (0, o.o$)(null != n ? n : ""), (0, o.o$)(null != e ? e : ""), !l && o.se.getClippedTextStyles())
                });

            function Zt(t) {
                return Zt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, Zt(t)
            }

            function te(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ee(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? te(Object(n), !0).forEach(function(e) {
                        ne(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : te(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function ne(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != Zt(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != Zt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == Zt(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }

            function re(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, o, i, l, a = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return a
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return oe(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oe(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var ie = function(t) {
                var e = t.className,
                    n = t.children,
                    r = t.title,
                    o = t.width,
                    l = t.strategy,
                    s = t.placement,
                    u = t.disabledTriggerByClick,
                    d = t.onlyClickBehaviour,
                    f = t.enablePortal,
                    p = (0, Kt.WD)().translate,
                    y = re((0, a.useState)(!1), 2),
                    h = y[0],
                    m = y[1],
                    g = d || i.$0 && !u,
                    b = (0, $t.useHover)(function(t) {
                        var e = t.hovering;
                        m(Boolean(e))
                    }, {
                        enabled: !d,
                        mouseOnly: g
                    }),
                    v = (0, Vt.we)({
                        middleware: [(0, zt.cY)(4), (0, zt.BN)(), (0, zt.RK)({
                            allowedPlacements: s || ["bottom", "top"]
                        })],
                        strategy: l
                    }),
                    w = v.x,
                    S = v.y,
                    x = v.refs,
                    O = v.strategy,
                    j = v.update;
                (0, c.Ls)([x.floating], function() {
                    g && m(!1)
                }, {
                    leaveDefaultActions: u
                }), (0, a.useLayoutEffect)(function() {
                    o || j()
                }, [o, j]);
                var k = (0, a.cloneElement)(n, ee(ee({}, b()), {}, {
                        ref: x.setReference
                    }, g && {
                        onClick: function(t) {
                            t.stopPropagation(), m(function(t) {
                                return !t
                            })
                        }
                    })),
                    C = (0, Y.jsx)(Qt, {
                        className: e,
                        strategy: O,
                        offsetX: w && (o ? w : Math.floor(w)),
                        offsetY: S,
                        width: o,
                        ref: x.setFloating,
                        "data-is-mobile": g,
                        onClick: function(t) {
                            return t.stopPropagation()
                        },
                        children: "string" == typeof r ? p(r) : r
                    });
                return f ? (0, Y.jsxs)(a.Fragment, {
                    children: [k, h ? (0, Y.jsx)(Gt, {
                        portalRef: x.reference.current,
                        children: C
                    }) : null]
                }) : (0, Y.jsxs)(a.Fragment, {
                    children: [k, h ? C : null]
                })
            };

            function le(t) {
                return le = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, le(t)
            }

            function ae(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ce(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? ae(Object(n), !0).forEach(function(e) {
                        se(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : ae(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function se(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != le(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != le(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == le(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var ue = function(t, e) {
                    return {
                        ToolTip: ce({
                            paddingHorizontal: t.spacing(1.5),
                            paddingVertical: t.spacing(1.5),
                            borderRadius: t.shape.borderRadius,
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightRegular, 1.4],
                            background: t.palette.common.white,
                            color: "rgba(0, 0, 0, 0.87)",
                            boxShadow: "0 15px 80px rgba(0, 0, 0, 0.18), 0 1.87823px 10.0172px rgba(0, 0, 0, 0.09)"
                        }, e.ToolTip)
                    }
                },
                de = function(t) {
                    var e = t.Switch,
                        n = t.SwitchActive,
                        i = t.SwitchThumb,
                        l = t.SwitchThumbActive;
                    return (0, r.AH)(["--isRTL:1;:dir(rtl){--isRTL:-1;}", " ", " background:", ";border-radius:calc(", " * 2);appearance:none;cursor:pointer;touch-action:pan-y;outline-offset:5px;box-sizing:content-box;margin:0;flex-shrink:0;display:grid;align-items:center;grid:[track] 1fr / [track] 1fr;transition:background-color 0.25s ease;:before{content:'';cursor:pointer;pointer-events:auto;grid-area:track;", " background:", ";border-radius:50%;transform:translateX(0%);}:indeterminate{&::before{transform:translateX(calc(", " / 2));}}:checked{background:", ";&::before{background:", ";transform:translateX( calc( calc(calc(", " * 2) - 100%) * var(--isRTL) ) );}}:disabled{cursor:not-allowed;&::before{cursor:not-allowed;}}"], o.se.getSizeStyles({
                        width: "calc(".concat((0, o.o$)(null == i ? void 0 : i.height), " * 2)"),
                        height: null == i ? void 0 : i.height
                    }), o.se.getPaddingStyles(e), null == e ? void 0 : e.background, (0, o.o$)(null == i ? void 0 : i.height), o.se.getSizeStyles({
                        width: null == i ? void 0 : i.height,
                        height: null == i ? void 0 : i.height
                    }), null == i ? void 0 : i.background, (0, o.o$)(null == i ? void 0 : i.height), null == n ? void 0 : n.background, null == l ? void 0 : l.background, (0, o.o$)(null == i ? void 0 : i.height))
                },
                fe = r.Ay.input.attrs(function() {
                    return {
                        type: "checkbox",
                        role: "checkbox",
                        indeterminate: !0
                    }
                }).withConfig({
                    displayName: "Switchstyled__SwitchBase",
                    componentId: "sc-1q63ot6-0"
                })([""]),
                pe = (0, r.Ay)(fe).withConfig({
                    displayName: "Switchstyled__Switch",
                    componentId: "sc-1q63ot6-1"
                })(["", ""], function(t) {
                    var e = t.theme.preset,
                        n = e.Switch,
                        o = e.SwitchActive,
                        i = e.SwitchThumb,
                        l = e.SwitchThumbActive;
                    return (0, r.AH)(["", ""], de({
                        Switch: n,
                        SwitchActive: o,
                        SwitchThumb: i,
                        SwitchThumbActive: l
                    }))
                });

            function ye(t) {
                return ye = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, ye(t)
            }

            function he(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function me(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? he(Object(n), !0).forEach(function(e) {
                        ge(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : he(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function ge(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != ye(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != ye(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == ye(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var be = function(t, e) {
                return {
                    Switch: me({
                        paddingVertical: 2,
                        paddingHorizontal: 2,
                        background: "hsl(80 0% 80%)"
                    }, e.Switch),
                    SwitchActive: me({
                        background: t.palette.primary.main
                    }, e.SwitchActive),
                    SwitchThumb: me({
                        height: 15,
                        background: "hsl(0 0% 100%)"
                    }, e.SwitchThumb),
                    SwitchThumbActive: me({
                        background: "hsl(0 0% 100%)"
                    }, e.SwitchThumbActive)
                }
            };

            function ve(t) {
                return ve = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, ve(t)
            }
            var we = ["isOpen"];

            function Se(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function xe(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != ve(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != ve(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == ve(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var Oe = function(t) {
                    var e = t.isOpen,
                        n = function(t, e) {
                            if (null == t) return {};
                            var n, r, o = function(t, e) {
                                if (null == t) return {};
                                var n = {};
                                for (var r in t)
                                    if ({}.hasOwnProperty.call(t, r)) {
                                        if (-1 !== e.indexOf(r)) continue;
                                        n[r] = t[r]
                                    }
                                return n
                            }(t, e);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(t);
                                for (r = 0; r < i.length; r++) n = i[r], -1 === e.indexOf(n) && {}.propertyIsEnumerable.call(t, n) && (o[n] = t[n])
                            }
                            return o
                        }(t, we);
                    return (0, Y.jsx)(ht.Jg, function(t) {
                        for (var e = 1; e < arguments.length; e++) {
                            var n = null != arguments[e] ? arguments[e] : {};
                            e % 2 ? Se(Object(n), !0).forEach(function(e) {
                                xe(t, e, n[e])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Se(Object(n)).forEach(function(e) {
                                Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                            })
                        }
                        return t
                    }({
                        iconName: e ? "Minus" : "ChevronDown"
                    }, n))
                },
                je = r.Ay.button.withConfig({
                    displayName: "SelectMenustyled__SelectMenuHeaderContainer",
                    componentId: "sc-q913sz-0"
                })(["width:100%;display:grid;grid-template-columns:1fr;user-select:none;&[data-show-indicator='true']{grid-template-columns:1fr 20px;}&[data-show-pointer='true']{cursor:pointer;}"]),
                ke = (0, r.Ay)(Oe).withConfig({
                    displayName: "SelectMenustyled__SelectMenuOpenIndicator",
                    componentId: "sc-q913sz-1"
                })([""]),
                Ce = r.Ay.div.withConfig({
                    displayName: "SelectMenustyled__SelectMenuOptionsContainer",
                    componentId: "sc-q913sz-2"
                })(["display:grid;z-index:3;box-sizing:border-box;"]),
                Pe = r.Ay.button.withConfig({
                    displayName: "SelectMenustyled__SelectMenuOptionContainer",
                    componentId: "sc-q913sz-3"
                })(["cursor:pointer;text-align:start;"]),
                De = function(t) {
                    var e = 0 !== t.length ? t : [0, 0, 0, 0];
                    return {
                        padding: {
                            top: e[0],
                            right: e[1],
                            bottom: e[2],
                            left: e[3]
                        }
                    }
                },
                Te = function(t) {
                    var e = t.availableHeight,
                        n = t.maxHeight;
                    return 0 === n ? (0, o.o$)(e) : (0, o.o$)(Number.isNaN(e) || e > n ? n : e)
                },
                Ae = ["children", "showOpenIndicator", "onClick"],
                _e = ["children", "style", "withPortal"],
                Ee = ["children", "onClick"];

            function Ie(t) {
                return Ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, Ie(t)
            }

            function We(t, e) {
                if (null == t) return {};
                var n, r, o = function(t, e) {
                    if (null == t) return {};
                    var n = {};
                    for (var r in t)
                        if ({}.hasOwnProperty.call(t, r)) {
                            if (-1 !== e.indexOf(r)) continue;
                            n[r] = t[r]
                        }
                    return n
                }(t, e);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(t);
                    for (r = 0; r < i.length; r++) n = i[r], -1 === e.indexOf(n) && {}.propertyIsEnumerable.call(t, n) && (o[n] = t[n])
                }
                return o
            }

            function Be(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, o, i, l, a = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return a
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return Re(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Re(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Re(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }

            function Ne(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Me(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? Ne(Object(n), !0).forEach(function(e) {
                        Le(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ne(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function Le(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != Ie(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != Ie(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == Ie(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var He = (0, a.createContext)(null);

            function Fe() {
                var t = (0, a.useContext)(He);
                if (!t) throw new Error("SelectMenu compound components cannot be rendered outside the SelectMenu component");
                return t
            }
            var Ve = function(t) {
                var e = t.children,
                    n = t.showOptions,
                    r = t.disabled,
                    o = t.placement,
                    i = t.middleware,
                    l = t.strategy,
                    s = t.maxHeight,
                    u = void 0 === s ? 0 : s,
                    d = dt.V.overlay.useSnap().overlayOffset,
                    f = (0, Vt.we)(Me({
                        placement: null != o ? o : "bottom",
                        middleware: null != i ? i : [(0, zt.cY)(4), (0, zt.BN)(), (0, zt.UU)(De(d)), (0, zt.Ej)(Me(Me({}, De(d)), {}, {
                            apply: function(t) {
                                var e = t.availableHeight,
                                    n = t.elements;
                                Object.assign(n.floating.style, {
                                    maxHeight: Te({
                                        availableHeight: e,
                                        maxHeight: u
                                    })
                                })
                            }
                        }))],
                        whileElementsMounted: zt.ll
                    }, l && {
                        strategy: l
                    })),
                    p = Be((0, a.useState)(!1), 2),
                    y = p[0],
                    h = p[1];
                (0, c.Ls)([f.refs.floating], function() {
                    return h(!1)
                });
                var m = (0, a.useMemo)(function() {
                    return {
                        isOpen: y,
                        setIsOpen: function(t) {
                            return h(t)
                        },
                        showOptions: n,
                        floatingProps: f,
                        disabled: r
                    }
                }, [y, n, r, h, f]);
                return e && 2 === a.Children.count(e) ? (0, Y.jsx)(He.Provider, {
                    value: m,
                    children: e
                }) : (console.warn("SelectMenu must contain 2 children"), null)
            };
            Ve.Header = function(t) {
                var e = t.children,
                    n = t.showOpenIndicator,
                    r = void 0 === n || n,
                    o = t.onClick,
                    i = We(t, Ae),
                    l = Fe(),
                    a = l.isOpen,
                    c = l.showOptions,
                    s = l.disabled,
                    u = l.setIsOpen,
                    d = l.floatingProps,
                    f = function(t) {
                        null == o || o(t), c && u(!a)
                    };
                return (0, Y.jsxs)(je, Me(Me({
                    ref: d.refs.setReference,
                    disabled: s,
                    "data-show-indicator": r,
                    "data-show-pointer": c,
                    onClick: function(t) {
                        return f(t)
                    }
                }, i), {}, {
                    children: [e, r && c ? (0, Y.jsx)(ke, {
                        isOpen: a
                    }) : null]
                }))
            }, Ve.Options = function(t) {
                var e, n = t.children,
                    r = t.style,
                    o = t.withPortal,
                    i = We(t, _e),
                    l = Fe(),
                    a = l.isOpen,
                    c = l.showOptions,
                    s = l.floatingProps,
                    u = s.x,
                    d = s.y,
                    f = s.strategy,
                    p = s.refs;
                if (!a || !c) return null;
                var y = Me({
                    ref: p.setFloating,
                    style: Me({
                        position: f,
                        top: null != d ? d : "",
                        left: null != u ? u : "",
                        width: null === (e = p.reference.current) || void 0 === e ? void 0 : e.getBoundingClientRect().width
                    }, r)
                }, i);
                return o ? (0, Y.jsx)(Gt, {
                    portalRef: p.reference.current,
                    children: (0, Y.jsx)(Ce, Me(Me({}, y), {}, {
                        children: n
                    }))
                }) : (0, Y.jsx)(Ce, Me(Me({}, y), {}, {
                    children: n
                }))
            }, Ve.Option = function(t) {
                var e = t.children,
                    n = t.onClick,
                    r = We(t, Ee),
                    o = Fe().setIsOpen,
                    i = function(t) {
                        null == n || n(t), o(!1)
                    };
                return (0, Y.jsx)(Pe, Me(Me({
                    onClick: function(t) {
                        return i(t)
                    }
                }, r), {}, {
                    children: e
                }))
            };
            var ze = (0, r.Ay)(ht.Jg).withConfig({
                    displayName: "Checkboxstyled__CheckboxIcon",
                    componentId: "sc-1oynh00-0"
                })(["", ""], function(t) {
                    var e = t.theme.preset.Checkbox;
                    return (0, r.AH)(["color:", ";", ""], null == e ? void 0 : e.color, o.se.getSizeStyles({
                        height: null == e ? void 0 : e.iconHeight,
                        width: null == e ? void 0 : e.iconWidth
                    }))
                }),
                $e = r.Ay.button.withConfig({
                    displayName: "Checkboxstyled__CheckboxContainer",
                    componentId: "sc-1oynh00-1"
                })(["display:grid;gap:8px;cursor:pointer;grid-auto-flow:column;justify-content:start;align-items:center;padding:0;margin:0;border:0;background:transparent;color:inherit;:disabled{cursor:not-allowed;}"]),
                Ke = r.Ay.div.withConfig({
                    displayName: "Checkboxstyled__CheckboxLabel",
                    componentId: "sc-1oynh00-2"
                })(["text-align:start;"]),
                Ue = function(t) {
                    var e = t.className,
                        n = t.disabled,
                        r = t.label,
                        o = t.onClick,
                        i = t.indeterminate,
                        l = void 0 !== i && i,
                        a = t.checked,
                        c = void 0 !== a && a;
                    return (0, Y.jsxs)($e, {
                        className: e,
                        disabled: n,
                        onClick: function(t) {
                            t.stopPropagation(), o()
                        },
                        children: [(0, Y.jsx)(ze, {
                            iconName: c ? "CheckboxChecked" : l ? "CheckboxIndeterminate" : "CheckboxUnchecked"
                        }), r ? (0, Y.jsx)(Ke, {
                            children: r
                        }) : null]
                    })
                };

            function Ye(t) {
                return Ye = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, Ye(t)
            }

            function Je(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Xe(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? Je(Object(n), !0).forEach(function(e) {
                        qe(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Je(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function qe(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != Ye(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != Ye(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == Ye(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var Ge = function(t, e) {
                    return {
                        Checkbox: Xe({
                            color: t.palette.primary.main,
                            iconHeight: 16,
                            iconWidth: 16
                        }, e.Checkbox)
                    }
                },
                Qe = n(74331),
                Ze = n(64968),
                tn = r.Ay.div.withConfig({
                    displayName: "RadioButtonstyled__RadioButtonContainer",
                    componentId: "sc-1v1g9m1-0"
                })(["display:grid;gap:8px;cursor:pointer;grid-auto-flow:column;justify-content:start;align-items:center;"]),
                en = r.Ay.label.withConfig({
                    displayName: "RadioButtonstyled__RadioButtonLabel",
                    componentId: "sc-1v1g9m1-1"
                })(["cursor:pointer;"]),
                nn = r.Ay.input.attrs(function() {
                    return {
                        type: "radio"
                    }
                }).withConfig({
                    displayName: "RadioButtonstyled__RadioButtonInput",
                    componentId: "sc-1v1g9m1-2"
                })(["appearance:none;margin:0;width:14px;height:14px;border-radius:50%;display:grid;place-content:center;", ""], function(t) {
                    var e = t.theme.preset.RadioButton;
                    return (0, r.AH)(["background:", ";color:", ";border:0.15em solid ", ";::before{content:'';width:8px;height:8px;border-radius:50%;transform:scale(0);transition:120ms transform ease-in-out;background:", ";}:checked{&::before{transform:scale(1);}}"], null == e ? void 0 : e.background, null == e ? void 0 : e.color, null == e ? void 0 : e.color, null == e ? void 0 : e.color)
                }),
                rn = function(t) {
                    var e = t.label,
                        n = t.className,
                        r = t.checked,
                        o = void 0 !== r && r,
                        i = t.onClick,
                        l = (0, Qe.Ak)();
                    return (0, Y.jsxs)(tn, {
                        className: n,
                        onClick: i,
                        children: [(0, Y.jsx)(nn, {
                            checked: o,
                            name: l,
                            onChange: function(t) {
                                return t.stopPropagation()
                            }
                        }), e ? (0, Y.jsx)(en, {
                            htmlFor: l,
                            children: (0, Y.jsx)(Ze.K, {
                                messageKey: e
                            })
                        }) : null]
                    })
                };

            function on(t) {
                return on = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, on(t)
            }

            function ln(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function an(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? ln(Object(n), !0).forEach(function(e) {
                        cn(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : ln(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function cn(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != on(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != on(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == on(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var sn = function(t, e) {
                    return {
                        RadioButton: an(an({}, o.Wv), {}, {
                            color: t.palette.primary.main,
                            background: "transparent"
                        }, e.RadioButton)
                    }
                },
                un = r.Ay.input.attrs(function() {
                    return {
                        type: "text"
                    }
                }).withConfig({
                    displayName: "DatePickerstyled__DateInput",
                    componentId: "sc-1g9nn6k-0"
                })(["width:100%;height:100%;box-sizing:border-box;cursor:default;&:focus{outline:none;}"]),
                dn = (0, r.Ay)(ht.Jg).withConfig({
                    displayName: "DatePickerstyled__CalendarIcon",
                    componentId: "sc-1g9nn6k-1"
                })(["position:absolute;top:50%;inset-inline-end:10px;transform:translateY(-50%);pointer-events:none;width:16px;height:16px;"]),
                fn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__DatePickerInputContainer",
                    componentId: "sc-1g9nn6k-2"
                })(["position:relative;"]),
                pn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__DatePickerContainer",
                    componentId: "sc-1g9nn6k-3"
                })(["display:grid;justify-content:center;box-sizing:border-box;", ";"], function(t) {
                    var e = t.theme.preset.DatePicker;
                    return (0, r.AH)(["", " gap:", ";box-shadow:", ";"], o.se.getPaddingStyles({
                        paddingHorizontal: null == e ? void 0 : e.paddingHorizontal,
                        paddingVertical: i.Xb ? "".concat((0, o.o$)(null == e ? void 0 : e.paddingVertical), " 40px") : null == e ? void 0 : e.paddingVertical
                    }), (0, o.o$)(null == e ? void 0 : e.spacing), null == e ? void 0 : e.boxShadow)
                }),
                yn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__DatePickerCalendarContainer",
                    componentId: "sc-1g9nn6k-4"
                })(["display:grid;width:100%;", ";"], function(t) {
                    var e = t.theme.preset.DatePicker;
                    return (0, r.AH)(["background:", ";color:", ";", " ", ""], null == e ? void 0 : e.background, null == e ? void 0 : e.color, o.se.getBorderStyles(e), o.se.getFontStyles(null == e ? void 0 : e.font))
                }),
                hn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__SelectorContainer",
                    componentId: "sc-1g9nn6k-5"
                })(["display:grid;grid-template-columns:max-content 1fr max-content;align-items:center;"]),
                mn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__SelectorSideButton",
                    componentId: "sc-1g9nn6k-6"
                })(["display:flex;justify-content:center;align-items:center;padding:0;cursor:pointer;", ""], function(t) {
                    var e = t.theme.preset,
                        n = e.DatePickerSelectorControls,
                        i = e.DatePickerSelectorControlsHovered;
                    return (0, r.AH)(["", ""], o.se.getButtonStyles({
                        common: n,
                        hovered: i
                    }))
                }),
                gn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__SelectorContent",
                    componentId: "sc-1g9nn6k-7"
                })(["text-align:center;user-select:none;", ";"], function(t) {
                    var e = t.theme.preset,
                        n = e.DatePickerSelector,
                        i = e.DatePickerSelectorClickable;
                    return (0, r.AH)(["color:", ";", ' &[data-clickable="true"]{cursor:pointer;color:', ";}"], null == n ? void 0 : n.color, o.se.getFontStyles(null == n ? void 0 : n.font), null == i ? void 0 : i.color)
                }),
                bn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__PickerTitle",
                    componentId: "sc-1g9nn6k-8"
                })(["display:grid;align-items:center;text-align:center;", ";"], function(t) {
                    var e = t.theme.preset,
                        n = e.DatePickerWeekTitle,
                        i = e.DatePickerWeekendTitle;
                    return (0, r.AH)(["color:", ";", " ", " ", ';&[data-weekend="true"]{color:', ";}"], null == n ? void 0 : n.color, o.se.getFontStyles(null == n ? void 0 : n.font), o.se.getSizeStyles({
                        height: null == n ? void 0 : n.height
                    }), o.se.getClippedTextStyles(), null == i ? void 0 : i.color)
                }),
                vn = r.Ay.button.withConfig({
                    displayName: "DatePickerstyled__DatePickerCell",
                    componentId: "sc-1g9nn6k-9"
                })(["display:flex;align-items:center;justify-content:center;cursor:pointer;box-sizing:border-box;", ""], function(t) {
                    var e = t.theme.preset,
                        n = e.DatePickerButton,
                        i = e.DatePickerCalendarTodayButton,
                        l = e.DatePickerButtonSelected,
                        a = e.DatePickerButtonDisabled,
                        c = e.DatePickerWeekendButton,
                        s = e.DatePickerOtherMonthButton;
                    return (0, r.AH)(["", " ", ';border-color:transparent;&[data-weekend="true"]:not([disabled]){color:', ';}&[data-current-month="false"]{color:', ';}&[data-today="true"]{', ";color:", ";background:", ';}&[data-selected="true"]{', " color:", ";background:", ";}"], o.se.getButtonStyles({
                        common: n,
                        disabled: a
                    }), o.se.getBorderStyles(i), null == c ? void 0 : c.color, null == s ? void 0 : s.color, o.se.getBorderStyles(i), null == i ? void 0 : i.color, null == i ? void 0 : i.background, o.se.getBorderStyles(l), null == l ? void 0 : l.color, null == l ? void 0 : l.background)
                }),
                wn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__PickerDayCellContainer",
                    componentId: "sc-1g9nn6k-10"
                })(["display:grid;grid-template-columns:repeat(7,1fr);gap:4px;"]),
                Sn = (0, r.Ay)(wn).withConfig({
                    displayName: "DatePickerstyled__PickerDayWeekContainer",
                    componentId: "sc-1g9nn6k-11"
                })([""]),
                xn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__PickerCalendarContainer",
                    componentId: "sc-1g9nn6k-12"
                })(["display:grid;grid-template-rows:max-content 1fr;", ";"], function(t) {
                    var e = t.theme.preset.DatePickerCalendar;
                    return (0, r.AH)(["", " gap:", ""], o.se.getSizeStyles(e), (0, o.o$)(null == e ? void 0 : e.spacing))
                }),
                On = (0, r.Ay)(xn).withConfig({
                    displayName: "DatePickerstyled__PickerMonthContainer",
                    componentId: "sc-1g9nn6k-13"
                })(["display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);gap:4px;"]),
                jn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__FloatingPickerWrapper",
                    componentId: "sc-1g9nn6k-14"
                })(["z-index:4;overscroll-behavior:contain;", ""], function(t) {
                    var e = t.offsetX,
                        n = t.offsetY,
                        i = t.strategy;
                    return (0, r.AH)(["top:", ";left:", ";position:", ";"], n ? (0, o.o$)(n) : "", e ? (0, o.o$)(e) : "", i)
                }),
                kn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__FixedPickerWrapper",
                    componentId: "sc-1g9nn6k-15"
                })(["z-index:15;justify-content:center;position:fixed;display:flex;align-items:flex-end;", ""], function(t) {
                    var e, n, i = t.theme,
                        l = t.offset,
                        a = i.preset.Overlay;
                    return (0, r.AH)(["inset:0 0 ", " 0;background:", ";"], (0, o.o$)(null !== (e = null !== (n = null == l ? void 0 : l[2]) && void 0 !== n ? n : null == a ? void 0 : a.insetBottom) && void 0 !== e ? e : 0), null == a ? void 0 : a.background)
                }),
                Cn = r.Ay.div.withConfig({
                    displayName: "DatePickerstyled__ControlButtons",
                    componentId: "sc-1g9nn6k-16"
                })(["display:grid;grid-template-columns:1fr max-content 1fr;gap:12px;"]),
                Pn = r.Ay.button.withConfig({
                    displayName: "DatePickerstyled__ApplyButton",
                    componentId: "sc-1g9nn6k-17"
                })(["cursor:pointer;", ""], function(t) {
                    var e = t.theme.preset,
                        n = e.DatePickerApplyButton,
                        i = e.DatePickerApplyButtonHovered;
                    return (0, r.AH)(["", ""], o.se.getButtonStyles({
                        common: n,
                        hovered: i
                    }))
                }),
                Dn = r.Ay.button.withConfig({
                    displayName: "DatePickerstyled__TodayButton",
                    componentId: "sc-1g9nn6k-18"
                })(["display:flex;align-items:center;justify-content:center;cursor:pointer;", ""], function(t) {
                    var e = t.theme.preset,
                        n = e.DatePickerTodayButton,
                        i = e.DatePickerTodayButtonDisabled,
                        l = e.DatePickerTodayButtonHovered;
                    return (0, r.AH)(["", ""], o.se.getButtonStyles({
                        common: n,
                        hovered: l,
                        disabled: i
                    }))
                }),
                Tn = r.Ay.button.withConfig({
                    displayName: "DatePickerstyled__CancelButton",
                    componentId: "sc-1g9nn6k-19"
                })(["cursor:pointer;", ""], function(t) {
                    var e = t.theme.preset,
                        n = e.DatePickerCancelButton,
                        i = e.DatePickerCancelButtonHovered;
                    return (0, r.AH)(["", ""], o.se.getButtonStyles({
                        common: n,
                        hovered: i
                    }))
                }),
                An = n(51357);

            function _n(t) {
                return function(t) {
                    if (Array.isArray(t)) return En(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return En(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? En(t, e) : void 0
                    }
                }(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function En(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var In = function(t) {
                    return t[t.Sunday = 0] = "Sunday", t[t.Monday = 1] = "Monday", t[t.Tuesday = 2] = "Tuesday", t[t.Wednesday = 3] = "Wednesday", t[t.Thursday = 4] = "Thursday", t[t.Friday = 5] = "Friday", t[t.Saturday = 6] = "Saturday", t
                }({}),
                Wn = function(t) {
                    return [In.Sunday, In.Saturday].includes(t)
                },
                Bn = function(t, e) {
                    return Kt.P9.translate(e).split("_")[t]
                },
                Rn = function(t, e) {
                    for (var n, r = null !== (n = F.i.startDayWeek) && void 0 !== n ? n : 0, o = new Date(e, t + 1, 0).getDate(), i = new Date(e, t, 0).getDate(), l = [], a = 0 === t ? 11 : t - 1, c = 0 === t ? e - 1 : e, s = 11 === t ? 0 : t + 1, u = 11 === t ? e + 1 : e, d = (new Date(e, t, 1).getDay() + 7 - r) % 7; d > 0; d--) {
                        var f = i - d + 1,
                            p = new Date(c, a, f);
                        l.push({
                            day: f,
                            month: a,
                            year: c,
                            isWeekend: Wn(p.getDay())
                        })
                    }
                    for (var y = 1; y <= o; y++) {
                        var h = new Date(e, t, y);
                        l.push({
                            day: y,
                            month: t,
                            year: e,
                            isWeekend: Wn(h.getDay())
                        })
                    }
                    for (var m = 42 - l.length, g = 1; g <= m; g++) {
                        var b = new Date(u, s, g);
                        l.push({
                            day: g,
                            month: s,
                            year: u,
                            isWeekend: Wn(b.getDay())
                        })
                    }
                    return l
                },
                Nn = function(t) {
                    if (!t) return !1;
                    var e = Mn();
                    return t.day === e.getDate() && t.month === e.getMonth() && t.year === e.getFullYear()
                },
                Mn = function() {
                    var t = new Date;
                    return t.setHours(0, 0, 0, 0), t
                },
                Ln = function(t) {
                    var e = t.value,
                        n = t.title,
                        r = t.onChange,
                        o = t.onContentClick,
                        i = t.clickable,
                        l = "rtl" === F.i.direction;
                    return (0, Y.jsxs)(hn, {
                        children: [(0, Y.jsx)(mn, {
                            onClick: function() {
                                return r(e - 1)
                            },
                            children: (0, Y.jsx)(Hn, {
                                isRTL: l
                            })
                        }), (0, Y.jsx)(gn, {
                            onClick: function() {
                                return null == o ? void 0 : o()
                            },
                            "data-clickable": i,
                            children: n
                        }), (0, Y.jsx)(mn, {
                            onClick: function() {
                                return r(e + 1)
                            },
                            children: (0, Y.jsx)(Fn, {
                                isRTL: l
                            })
                        })]
                    })
                },
                Hn = function(t) {
                    return t.isRTL ? (0, Y.jsx)(ht.Jg, {
                        iconName: "ChevronRight"
                    }) : (0, Y.jsx)(ht.Jg, {
                        iconName: "ChevronLeft"
                    })
                },
                Fn = function(t) {
                    return t.isRTL ? (0, Y.jsx)(ht.Jg, {
                        iconName: "ChevronLeft"
                    }) : (0, Y.jsx)(ht.Jg, {
                        iconName: "ChevronRight"
                    })
                },
                Vn = function(t) {
                    var e, n, r, o = t.selectedDate,
                        i = t.month,
                        l = t.year,
                        a = t.onDaySelect,
                        c = t.min,
                        s = t.max,
                        u = function(t) {
                            var e = t.day,
                                n = t.month,
                                r = t.year;
                            return o.day === e && o.month === n && o.year === r
                        },
                        d = function(t) {
                            var e = t.day,
                                n = t.month,
                                r = t.year,
                                o = new Date(r, n, e);
                            if (c && o < new Date(c.getFullYear(), c.getMonth(), c.getDate())) return !0;
                            if (s && o > new Date(s.getFullYear(), s.getMonth(), s.getDate())) return !0;
                            return !1
                        };
                    return (0, Y.jsxs)(xn, {
                        children: [(0, Y.jsx)(Sn, {
                            children: (n = null !== (e = F.i.startDayWeek) && void 0 !== e ? e : 0, r = Kt.P9.translate("weekdaysShort").split("_").map(function(t, e) {
                                return {
                                    dayName: t,
                                    isWeekend: Wn(e)
                                }
                            }), [].concat(_n(r.slice(n)), _n(r.slice(0, n)))).map(function(t) {
                                var e = t.dayName,
                                    n = t.isWeekend;
                                return (0, Y.jsx)(bn, {
                                    "data-weekend": n,
                                    children: e
                                }, e)
                            })
                        }), (0, Y.jsx)(wn, {
                            children: Rn(i, l).map(function(t) {
                                return (0, Y.jsx)(vn, {
                                    "data-current-month": t.month === i,
                                    "data-selected": u(t),
                                    "data-weekend": t.isWeekend,
                                    "data-today": Nn({
                                        day: t.day,
                                        month: t.month,
                                        year: t.year
                                    }),
                                    disabled: d(t),
                                    onClick: function() {
                                        return a(t)
                                    },
                                    children: t.day
                                }, "".concat(t.day, "_").concat(Bn(t.month, "monthsShort"), "_").concat(l))
                            })
                        })]
                    }, "".concat(i, "_").concat(l))
                };

            function zn(t) {
                return zn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, zn(t)
            }

            function $n(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Kn(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? $n(Object(n), !0).forEach(function(e) {
                        Un(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : $n(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function Un(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != zn(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != zn(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == zn(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }

            function Yn(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, o, i, l, a = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return a
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return Jn(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Jn(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Jn(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var Xn = function(t) {
                var e = t.selectedDate,
                    n = t.onMonthSelect,
                    r = Yn((0, a.useState)(e.year), 2),
                    o = r[0],
                    i = r[1];
                return (0, Y.jsxs)(a.Fragment, {
                    children: [(0, Y.jsx)(Ln, {
                        value: o,
                        title: "".concat(o),
                        onChange: function(t) {
                            return i(t)
                        }
                    }), (0, Y.jsx)(On, {
                        children: Array.from(Array(12).keys()).map(function(t) {
                            return (0, Y.jsx)(vn, {
                                "data-selected": t === e.month,
                                onClick: function() {
                                    return n(Kn(Kn({}, e), {}, {
                                        month: t,
                                        year: o
                                    }))
                                },
                                children: Bn(t, "monthsShort")
                            }, "".concat(Bn(t, "monthsShort"), "_").concat(o))
                        })
                    })]
                })
            };

            function qn(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, o, i, l, a = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return a
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return Gn(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Gn(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Gn(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var Qn = function(t) {
                var e = t.date,
                    n = void 0 === e ? Mn() : e,
                    r = t.min,
                    o = t.max,
                    i = t.onChange,
                    l = t.onCancel,
                    c = qn((0, a.useState)(n.getMonth()), 2),
                    s = c[0],
                    u = c[1],
                    d = qn((0, a.useState)(n.getFullYear()), 2),
                    f = d[0],
                    p = d[1],
                    y = qn((0, a.useState)({
                        day: n.getDate(),
                        month: n.getMonth(),
                        year: n.getFullYear()
                    }), 2),
                    h = y[0],
                    m = y[1],
                    g = qn((0, a.useState)("day"), 2),
                    b = g[0],
                    v = g[1],
                    w = Nn(h) || o && o.getTime() < Mn().getTime(),
                    S = function(t) {
                        return t > 11 ? (p(function(t) {
                            return t + 1
                        }), void u(0)) : t < 0 ? (p(function(t) {
                            return t - 1
                        }), void u(11)) : void u(t)
                    },
                    x = function(t) {
                        return m(t)
                    },
                    O = function(t) {
                        u(t.month), p(t.year), v("day")
                    },
                    j = function() {
                        "day" === b && v("month")
                    },
                    k = function() {
                        i(function(t) {
                            return "".concat(t.year, "-").concat(String(t.month + 1).padStart(2, "0"), "-").concat(String(t.day).padStart(2, "0"))
                        }(h))
                    },
                    C = function() {
                        v("day")
                    },
                    P = function() {
                        var t = new Date,
                            e = t.getDate(),
                            n = t.getMonth(),
                            r = t.getFullYear();
                        p(r), u(n), m({
                            day: e,
                            month: n,
                            year: r
                        })
                    };
                return (0, Y.jsx)(pn, {
                    children: (0, ut.YW)({
                        showMode: b
                    }).with({
                        showMode: "day"
                    }, function() {
                        return (0, Y.jsxs)(a.Fragment, {
                            children: [(0, Y.jsx)(Ln, {
                                value: s,
                                title: "".concat(Bn(s, "months"), " ").concat(f),
                                onChange: S,
                                onContentClick: j,
                                clickable: !0
                            }), (0, Y.jsx)(Vn, {
                                selectedDate: h,
                                month: s,
                                year: f,
                                onDaySelect: x,
                                min: r,
                                max: o
                            }), (0, Y.jsxs)(Cn, {
                                children: [(0, Y.jsx)(Tn, {
                                    onClick: l,
                                    children: (0, Y.jsx)(Ze.K, {
                                        messageKey: "Cancel"
                                    })
                                }), (0, Y.jsx)(Dn, {
                                    onClick: P,
                                    disabled: w,
                                    children: (0, Y.jsx)(ht.Jg, {
                                        iconName: "Event"
                                    })
                                }), (0, Y.jsx)(Pn, {
                                    onClick: k,
                                    children: (0, Y.jsx)(Ze.K, {
                                        messageKey: "Apply"
                                    })
                                })]
                            })]
                        })
                    }).with({
                        showMode: "month"
                    }, function() {
                        return (0, Y.jsxs)(a.Fragment, {
                            children: [(0, Y.jsx)(Xn, {
                                selectedDate: h,
                                onMonthSelect: O
                            }), (0, Y.jsx)(Tn, {
                                onClick: C,
                                children: (0, Y.jsx)(Ze.K, {
                                    messageKey: "Back"
                                })
                            })]
                        })
                    }).otherwise(function() {
                        return null
                    })
                })
            };

            function Zn(t) {
                return Zn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, Zn(t)
            }

            function tr(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, o, i, l, a = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return a
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return er(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? er(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function er(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }

            function nr(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function rr(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? nr(Object(n), !0).forEach(function(e) {
                        or(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : nr(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function or(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != Zn(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != Zn(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == Zn(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var ir = function(t) {
                    return "month" === t ? y.nY.DayMonth : y.nY.Date
                },
                lr = function(t) {
                    var e = dt.V.options.useOptions("datePickerOptions").mobilePosition;
                    return i.Xb && e === y._o.Bottom ? (0, Y.jsx)(ar, rr({}, t)) : (0, Y.jsx)(cr, rr({}, t))
                },
                ar = function(t) {
                    var e = t.type,
                        n = t.date,
                        r = t.min,
                        o = t.max,
                        i = t.onChange,
                        l = t.format,
                        s = tr((0, a.useState)(!1), 2),
                        u = s[0],
                        d = s[1],
                        f = (0, a.useRef)(null),
                        p = (0, a.useRef)(null),
                        y = dt.V.overlay.useSnap().overlayOffset,
                        h = null != l ? l : ir(e);
                    (0, c.Ls)([p], function() {
                        d(!1)
                    }, {
                        listenerAction: "mousedown"
                    });
                    return "day" !== e ? null : (0, Y.jsxs)(a.Fragment, {
                        children: [(0, Y.jsxs)(fn, {
                            ref: f,
                            children: [(0, Y.jsx)(un, {
                                value: n ? (0, An.po)(n, h) : void 0,
                                onClick: function(t) {
                                    t.preventDefault(), t.stopPropagation(), d(function(t) {
                                        return !t
                                    })
                                },
                                readOnly: !0,
                                placeholder: An.nE[h]
                            }), (0, Y.jsx)(dn, {
                                iconName: "Event"
                            })]
                        }), u ? (0, Y.jsx)(Gt, {
                            portalRef: f.current,
                            children: (0, Y.jsx)(kn, {
                                offset: y,
                                children: (0, Y.jsx)(yn, {
                                    ref: p,
                                    children: (0, Y.jsx)(Qn, {
                                        date: n,
                                        min: r,
                                        max: o,
                                        onChange: function(t) {
                                            i(t), d(!1)
                                        },
                                        onCancel: function() {
                                            d(!1)
                                        }
                                    })
                                })
                            })
                        }) : null]
                    })
                },
                cr = function(t) {
                    var e = t.type,
                        n = t.date,
                        r = t.min,
                        o = t.max,
                        i = t.onChange,
                        l = t.format,
                        s = tr((0, a.useState)(!1), 2),
                        u = s[0],
                        d = s[1],
                        f = null != l ? l : ir(e),
                        p = (0, Vt.we)({
                            middleware: [(0, zt.cY)(4), (0, zt.BN)(), (0, zt.RK)({
                                allowedPlacements: ["bottom"]
                            })]
                        }),
                        y = p.refs,
                        h = p.x,
                        m = p.y,
                        g = p.strategy;
                    (0, c.Ls)([y.floating], function() {
                        return d(!1)
                    }, {
                        listenerAction: "mousedown"
                    });
                    return "day" !== e ? null : (0, Y.jsxs)(a.Fragment, {
                        children: [(0, Y.jsxs)(fn, {
                            children: [(0, Y.jsx)(un, {
                                value: n ? (0, An.po)(n, f) : void 0,
                                ref: y.setReference,
                                onClick: function(t) {
                                    t.preventDefault(), t.stopPropagation(), d(function(t) {
                                        return !t
                                    })
                                },
                                readOnly: !0,
                                placeholder: An.nE[f]
                            }), (0, Y.jsx)(dn, {
                                iconName: "Event"
                            })]
                        }), u ? (0, Y.jsx)(Gt, {
                            portalRef: y.reference.current,
                            children: (0, Y.jsx)(jn, {
                                ref: y.setFloating,
                                strategy: g,
                                offsetX: h,
                                offsetY: m,
                                children: (0, Y.jsx)(yn, {
                                    children: (0, Y.jsx)(Qn, {
                                        date: n,
                                        min: r,
                                        max: o,
                                        onChange: function(t) {
                                            i(t), d(!1)
                                        },
                                        onCancel: function() {
                                            d(!1)
                                        }
                                    })
                                })
                            })
                        }) : null]
                    })
                };

            function sr(t) {
                return sr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, sr(t)
            }

            function ur(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function dr(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? ur(Object(n), !0).forEach(function(e) {
                        fr(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : ur(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }

            function fr(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != sr(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != sr(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == sr(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var pr = function(t, e) {
                return {
                    DatePicker: dr({
                        spacing: t.spacing(2),
                        borderWidth: 0,
                        borderColor: "unset",
                        background: t.palette.common.white,
                        paddingVertical: t.spacing(2),
                        paddingHorizontal: t.spacing(2),
                        borderRadius: t.shape.borderRadius,
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)"
                    }, e.DatePicker),
                    DatePickerCalendar: dr({
                        width: 305,
                        height: 285,
                        spacing: t.spacing(1)
                    }, e.DatePickerCalendar),
                    DatePickerButton: dr({
                        borderRadius: t.shape.borderRadius,
                        borderWidth: 0,
                        borderColor: "unset",
                        background: "white",
                        color: t.palette.text.primary,
                        font: [t.typography.fontFamily, 14, t.typography.fontStyleNormal, t.typography.fontWeightRegular, "110%"]
                    }, e.DatePickerButton),
                    DatePickerWeekendButton: dr({
                        color: "#FB3434"
                    }, e.DatePickerWeekendButton),
                    DatePickerOtherMonthButton: dr({
                        color: "rgba(0, 0, 0, 0.24)"
                    }, e.DatePickerOtherMonthButton),
                    DatePickerCalendarTodayButton: dr({
                        borderRadius: t.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: "#B2BEDF"
                    }, e.DatePickerCalendarTodayButton),
                    DatePickerButtonSelected: dr({
                        background: "#CED2E0",
                        color: "#2744A3"
                    }, e.DatePickerButtonSelected),
                    DatePickerButtonDisabled: dr({
                        background: "rgba(0, 0, 0, 0.1);",
                        color: "rgba(0, 0, 0, 0.2)"
                    }, e.DatePickerButtonDisabled),
                    DatePickerWeekTitle: dr({
                        color: t.palette.text.primary,
                        font: [t.typography.fontFamily, 12, t.typography.fontStyleNormal, t.typography.fontWeightLight, "110%"],
                        height: 40
                    }, e.DatePickerWeekTitle),
                    DatePickerWeekendTitle: dr({
                        color: "#FB3434"
                    }, e.DatePickerWeekendTitle),
                    DatePickerSelector: dr({
                        color: t.palette.text.primary,
                        clickableColor: "#2744A3",
                        font: [t.typography.fontFamily, 18, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "110%"]
                    }, e.DatePickerSelector),
                    DatePickerSelectorClickable: dr({
                        color: "#2744A3"
                    }, e.DatePickerSelectorClickable),
                    DatePickerSelectorControls: dr(dr({}, o.Wv), {}, {
                        borderRadius: t.shape.borderRadius,
                        borderWidth: 0,
                        borderColor: "rgba(178, 190, 223, 1)",
                        background: "rgba(238, 240, 246, 1)",
                        iconColor: "rgba(39, 68, 163, 1)",
                        iconWidth: 16,
                        iconHeight: 16,
                        paddingHorizontal: t.spacing(1),
                        paddingVertical: t.spacing(1)
                    }, e.DatePickerSelectorControls),
                    DatePickerSelectorControlsHovered: dr({
                        borderColor: "rgba(178, 190, 223, 1)",
                        background: "rgba(218, 221, 231, 1)",
                        iconColor: "rgba(39, 68, 163, 1)"
                    }, e.DatePickerSelectorControlsHovered),
                    DatePickerApplyButton: dr(dr({}, o.Wv), {}, {
                        borderRadius: t.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: "#2744A3",
                        background: "#2744A3",
                        color: t.palette.common.white,
                        paddingHorizontal: t.spacing(1),
                        paddingVertical: t.spacing(1),
                        font: [t.typography.fontFamily, 14, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "16px"]
                    }, e.DatePickerApplyButton),
                    DatePickerApplyButtonHovered: dr({
                        borderColor: "rgba(21, 39, 98, 1)",
                        background: "rgba(21, 39, 98, 1)",
                        color: t.palette.common.white
                    }, e.DatePickerApplyButtonHovered),
                    DatePickerCancelButton: dr(dr({}, o.Wv), {}, {
                        borderRadius: t.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: "#B2BEDF",
                        background: "#EEF0F6",
                        color: "#2744A3",
                        paddingHorizontal: t.spacing(1),
                        paddingVertical: t.spacing(1),
                        font: [t.typography.fontFamily, 14, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "16px"]
                    }, e.DatePickerCancelButton),
                    DatePickerCancelButtonHovered: dr({
                        borderColor: "rgba(178, 190, 223, 1)",
                        background: "rgba(218, 221, 231, 1)",
                        color: "rgba(39, 68, 163, 1)"
                    }, e.DatePickerCancelButtonHovered),
                    DatePickerTodayButton: dr(dr({}, o.Wv), {}, {
                        borderRadius: t.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: "#B2BEDF",
                        background: "#EEF0F6",
                        iconColor: "#2744A3",
                        paddingHorizontal: t.spacing(1),
                        paddingVertical: t.spacing(1),
                        iconWidth: 16,
                        iconHeight: 16
                    }, e.DatePickerTodayButton),
                    DatePickerTodayButtonHovered: dr({
                        borderColor: "rgba(178, 190, 223, 1)",
                        background: "rgba(218, 221, 231, 1)",
                        iconColor: "rgba(39, 68, 163, 1)"
                    }, e.DatePickerTodayButtonHovered),
                    DatePickerTodayButtonDisabled: dr({
                        borderColor: "rgba(178, 190, 223, 1)",
                        background: "rgba(238, 240, 246, 1)",
                        iconColor: "rgba(39, 68, 163, 0.3)"
                    }, e.DatePickerTodayButtonDisabled)
                }
            }
        },
        8671: (t, e, n) => {
            n.d(e, {
                we: () => s
            });
            var r = n(41540),
                o = n(14041),
                i = n(43144);
            var l = "undefined" != typeof document ? o.useLayoutEffect : o.useEffect;

            function a(t, e) {
                if (t === e) return !0;
                if (typeof t != typeof e) return !1;
                if ("function" == typeof t && t.toString() === e.toString()) return !0;
                let n, r, o;
                if (t && e && "object" == typeof t) {
                    if (Array.isArray(t)) {
                        if (n = t.length, n != e.length) return !1;
                        for (r = n; 0 !== r--;)
                            if (!a(t[r], e[r])) return !1;
                        return !0
                    }
                    if (o = Object.keys(t), n = o.length, n !== Object.keys(e).length) return !1;
                    for (r = n; 0 !== r--;)
                        if (!Object.prototype.hasOwnProperty.call(e, o[r])) return !1;
                    for (r = n; 0 !== r--;) {
                        const n = o[r];
                        if (("_owner" !== n || !t.$$typeof) && !a(t[n], e[n])) return !1
                    }
                    return !0
                }
                return t != t && e != e
            }

            function c(t) {
                const e = o.useRef(t);
                return l(() => {
                    e.current = t
                }), e
            }

            function s(t) {
                void 0 === t && (t = {});
                const {
                    placement: e = "bottom",
                    strategy: n = "absolute",
                    middleware: s = [],
                    platform: u,
                    whileElementsMounted: d,
                    open: f
                } = t, [p, y] = o.useState({
                    x: null,
                    y: null,
                    strategy: n,
                    placement: e,
                    middlewareData: {},
                    isPositioned: !1
                }), [h, m] = o.useState(s);
                a(h, s) || m(s);
                const g = o.useRef(null),
                    b = o.useRef(null),
                    v = o.useRef(p),
                    w = c(d),
                    S = c(u),
                    [x, O] = o.useState(null),
                    [j, k] = o.useState(null),
                    C = o.useCallback(t => {
                        g.current !== t && (g.current = t, O(t))
                    }, []),
                    P = o.useCallback(t => {
                        b.current !== t && (b.current = t, k(t))
                    }, []),
                    D = o.useCallback(() => {
                        if (!g.current || !b.current) return;
                        const t = {
                            placement: e,
                            strategy: n,
                            middleware: h
                        };
                        S.current && (t.platform = S.current), (0, r.rD)(g.current, b.current, t).then(t => {
                            const e = { ...t,
                                isPositioned: !0
                            };
                            T.current && !a(v.current, e) && (v.current = e, i.flushSync(() => {
                                y(e)
                            }))
                        })
                    }, [h, e, n, S]);
                l(() => {
                    !1 === f && v.current.isPositioned && (v.current.isPositioned = !1, y(t => ({ ...t,
                        isPositioned: !1
                    })))
                }, [f]);
                const T = o.useRef(!1);
                l(() => (T.current = !0, () => {
                    T.current = !1
                }), []), l(() => {
                    if (x && j) {
                        if (w.current) return w.current(x, j, D);
                        D()
                    }
                }, [x, j, D, w]);
                const A = o.useMemo(() => ({
                        reference: g,
                        floating: b,
                        setReference: C,
                        setFloating: P
                    }), [C, P]),
                    _ = o.useMemo(() => ({
                        reference: x,
                        floating: j
                    }), [x, j]);
                return o.useMemo(() => ({ ...p,
                    update: D,
                    refs: A,
                    elements: _,
                    reference: C,
                    floating: P
                }), [p, D, A, _, C, P])
            }
        },
        22166: (t, e, n) => {
            n.d(e, {
                B1: () => C,
                C0: () => y,
                DD: () => o,
                Dz: () => v,
                Jx: () => s,
                LI: () => a,
                PG: () => m,
                RI: () => c,
                Sg: () => h,
                T9: () => l,
                TV: () => b,
                WJ: () => S,
                _3: () => p,
                aD: () => x,
                bV: () => j,
                jk: () => i,
                lP: () => O,
                nI: () => k,
                qE: () => f,
                sq: () => g,
                w7: () => w
            });
            const r = ["start", "end"],
                o = ["top", "right", "bottom", "left"].reduce((t, e) => t.concat(e, e + "-" + r[0], e + "-" + r[1]), []),
                i = Math.min,
                l = Math.max,
                a = Math.round,
                c = Math.floor,
                s = t => ({
                    x: t,
                    y: t
                }),
                u = {
                    left: "right",
                    right: "left",
                    bottom: "top",
                    top: "bottom"
                },
                d = {
                    start: "end",
                    end: "start"
                };

            function f(t, e, n) {
                return l(t, i(e, n))
            }

            function p(t, e) {
                return "function" == typeof t ? t(e) : t
            }

            function y(t) {
                return t.split("-")[0]
            }

            function h(t) {
                return t.split("-")[1]
            }

            function m(t) {
                return "x" === t ? "y" : "x"
            }

            function g(t) {
                return "y" === t ? "height" : "width"
            }

            function b(t) {
                return ["top", "bottom"].includes(y(t)) ? "y" : "x"
            }

            function v(t) {
                return m(b(t))
            }

            function w(t, e, n) {
                void 0 === n && (n = !1);
                const r = h(t),
                    o = v(t),
                    i = g(o);
                let l = "x" === o ? r === (n ? "end" : "start") ? "right" : "left" : "start" === r ? "bottom" : "top";
                return e.reference[i] > e.floating[i] && (l = j(l)), [l, j(l)]
            }

            function S(t) {
                const e = j(t);
                return [x(t), e, x(e)]
            }

            function x(t) {
                return t.replace(/start|end/g, t => d[t])
            }

            function O(t, e, n, r) {
                const o = h(t);
                let i = function(t, e, n) {
                    const r = ["left", "right"],
                        o = ["right", "left"],
                        i = ["top", "bottom"],
                        l = ["bottom", "top"];
                    switch (t) {
                        case "top":
                        case "bottom":
                            return n ? e ? o : r : e ? r : o;
                        case "left":
                        case "right":
                            return e ? i : l;
                        default:
                            return []
                    }
                }(y(t), "start" === n, r);
                return o && (i = i.map(t => t + "-" + o), e && (i = i.concat(i.map(x)))), i
            }

            function j(t) {
                return t.replace(/left|right|bottom|top/g, t => u[t])
            }

            function k(t) {
                return "number" != typeof t ? function(t) {
                    return {
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        ...t
                    }
                }(t) : {
                    top: t,
                    right: t,
                    bottom: t,
                    left: t
                }
            }

            function C(t) {
                const {
                    x: e,
                    y: n,
                    width: r,
                    height: o
                } = t;
                return {
                    width: r,
                    height: o,
                    top: n,
                    left: e,
                    right: e + r,
                    bottom: n + o,
                    x: e,
                    y: n
                }
            }
        },
        35696: (t, e, n) => {
            n.d(e, {
                useHover: () => $
            });
            const r = {
                toVector: (t, e) => (void 0 === t && (t = e), Array.isArray(t) ? t : [t, t]),
                add: (t, e) => [t[0] + e[0], t[1] + e[1]],
                sub: (t, e) => [t[0] - e[0], t[1] - e[1]],
                addTo(t, e) {
                    t[0] += e[0], t[1] += e[1]
                },
                subTo(t, e) {
                    t[0] -= e[0], t[1] -= e[1]
                }
            };

            function o(t, e, n) {
                return 0 === e || Math.abs(e) === 1 / 0 ? Math.pow(t, 5 * n) : t * e * n / (e + n * t)
            }

            function i(t, e, n, r = .15) {
                return 0 === r ? function(t, e, n) {
                    return Math.max(e, Math.min(t, n))
                }(t, e, n) : t < e ? -o(e - t, n - e, r) + e : t > n ? +o(t - n, n - e, r) + n : t
            }

            function l(t) {
                var e = function(t, e) {
                    if ("object" != typeof t || null === t) return t;
                    var n = t[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(t, e || "default");
                        if ("object" != typeof r) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === e ? String : Number)(t)
                }(t, "string");
                return "symbol" == typeof e ? e : String(e)
            }

            function a(t, e, n) {
                return (e = l(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }

            function c(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function s(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? c(Object(n), !0).forEach(function(e) {
                        a(t, e, n[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    })
                }
                return t
            }
            const u = {
                pointer: {
                    start: "down",
                    change: "move",
                    end: "up"
                },
                mouse: {
                    start: "down",
                    change: "move",
                    end: "up"
                },
                touch: {
                    start: "start",
                    change: "move",
                    end: "end"
                },
                gesture: {
                    start: "start",
                    change: "change",
                    end: "end"
                }
            };

            function d(t) {
                return t ? t[0].toUpperCase() + t.slice(1) : ""
            }
            const f = ["enter", "leave"];

            function p(t, e = "", n = !1) {
                const r = u[t],
                    o = r && r[e] || e;
                return "on" + d(t) + d(o) + (function(t = !1, e) {
                    return t && !f.includes(e)
                }(n, o) ? "Capture" : "")
            }
            const y = ["gotpointercapture", "lostpointercapture"];

            function h(t) {
                let e = t.substring(2).toLowerCase();
                const n = !!~e.indexOf("passive");
                n && (e = e.replace("passive", ""));
                const r = y.includes(e) ? "capturecapture" : "capture",
                    o = !!~e.indexOf(r);
                return o && (e = e.replace("capture", "")), {
                    device: e,
                    capture: o,
                    passive: n
                }
            }

            function m(t) {
                return "touches" in t
            }

            function g(t) {
                return m(t) ? "touch" : "pointerType" in t ? t.pointerType : "mouse"
            }

            function b(t) {
                return m(t) ? function(t) {
                    return "touchend" === t.type || "touchcancel" === t.type ? t.changedTouches : t.targetTouches
                }(t)[0] : t
            }

            function v(t) {
                return function(t) {
                    return Array.from(t.touches).filter(e => {
                        var n, r;
                        return e.target === t.currentTarget || (null === (n = t.currentTarget) || void 0 === n || null === (r = n.contains) || void 0 === r ? void 0 : r.call(n, e.target))
                    })
                }(t).map(t => t.identifier)
            }

            function w(t) {
                const e = b(t);
                return [e.clientX, e.clientY]
            }

            function S(t, ...e) {
                return "function" == typeof t ? t(...e) : t
            }

            function x() {}

            function O(...t) {
                return 0 === t.length ? x : 1 === t.length ? t[0] : function() {
                    let e;
                    for (const n of t) e = n.apply(this, arguments) || e;
                    return e
                }
            }

            function j(t, e) {
                return Object.assign({}, e, t || {})
            }
            class Engine {
                constructor(t, e, n) {
                    this.ctrl = t, this.args = e, this.key = n, this.state || (this.state = {}, this.computeValues([0, 0]), this.computeInitial(), this.init && this.init(), this.reset())
                }
                get state() {
                    return this.ctrl.state[this.key]
                }
                set state(t) {
                    this.ctrl.state[this.key] = t
                }
                get shared() {
                    return this.ctrl.state.shared
                }
                get eventStore() {
                    return this.ctrl.gestureEventStores[this.key]
                }
                get timeoutStore() {
                    return this.ctrl.gestureTimeoutStores[this.key]
                }
                get config() {
                    return this.ctrl.config[this.key]
                }
                get sharedConfig() {
                    return this.ctrl.config.shared
                }
                get handler() {
                    return this.ctrl.handlers[this.key]
                }
                reset() {
                    const {
                        state: t,
                        shared: e,
                        ingKey: n,
                        args: r
                    } = this;
                    e[n] = t._active = t.active = t._blocked = t._force = !1, t._step = [!1, !1], t.intentional = !1, t._movement = [0, 0], t._distance = [0, 0], t._direction = [0, 0], t._delta = [0, 0], t._bounds = [
                        [-1 / 0, 1 / 0],
                        [-1 / 0, 1 / 0]
                    ], t.args = r, t.axis = void 0, t.memo = void 0, t.elapsedTime = t.timeDelta = 0, t.direction = [0, 0], t.distance = [0, 0], t.overflow = [0, 0], t._movementBound = [!1, !1], t.velocity = [0, 0], t.movement = [0, 0], t.delta = [0, 0], t.timeStamp = 0
                }
                start(t) {
                    const e = this.state,
                        n = this.config;
                    e._active || (this.reset(), this.computeInitial(), e._active = !0, e.target = t.target, e.currentTarget = t.currentTarget, e.lastOffset = n.from ? S(n.from, e) : e.offset, e.offset = e.lastOffset, e.startTime = e.timeStamp = t.timeStamp)
                }
                computeValues(t) {
                    const e = this.state;
                    e._values = t, e.values = this.config.transform(t)
                }
                computeInitial() {
                    const t = this.state;
                    t._initial = t._values, t.initial = t.values
                }
                compute(t) {
                    const {
                        state: e,
                        config: n,
                        shared: o
                    } = this;
                    e.args = this.args;
                    let l = 0;
                    if (t && (e.event = t, n.preventDefault && t.cancelable && e.event.preventDefault(), e.type = t.type, o.touches = this.ctrl.pointerIds.size || this.ctrl.touchIds.size, o.locked = !!document.pointerLockElement, Object.assign(o, function(t) {
                            const e = {};
                            if ("buttons" in t && (e.buttons = t.buttons), "shiftKey" in t) {
                                const {
                                    shiftKey: n,
                                    altKey: r,
                                    metaKey: o,
                                    ctrlKey: i
                                } = t;
                                Object.assign(e, {
                                    shiftKey: n,
                                    altKey: r,
                                    metaKey: o,
                                    ctrlKey: i
                                })
                            }
                            return e
                        }(t)), o.down = o.pressed = o.buttons % 2 == 1 || o.touches > 0, l = t.timeStamp - e.timeStamp, e.timeStamp = t.timeStamp, e.elapsedTime = e.timeStamp - e.startTime), e._active) {
                        const t = e._delta.map(Math.abs);
                        r.addTo(e._distance, t)
                    }
                    this.axisIntent && this.axisIntent(t);
                    const [a, c] = e._movement, [s, u] = n.threshold, {
                        _step: d,
                        values: f
                    } = e;
                    if (n.hasCustomTransform ? (!1 === d[0] && (d[0] = Math.abs(a) >= s && f[0]), !1 === d[1] && (d[1] = Math.abs(c) >= u && f[1])) : (!1 === d[0] && (d[0] = Math.abs(a) >= s && Math.sign(a) * s), !1 === d[1] && (d[1] = Math.abs(c) >= u && Math.sign(c) * u)), e.intentional = !1 !== d[0] || !1 !== d[1], !e.intentional) return;
                    const p = [0, 0];
                    if (n.hasCustomTransform) {
                        const [t, e] = f;
                        p[0] = !1 !== d[0] ? t - d[0] : 0, p[1] = !1 !== d[1] ? e - d[1] : 0
                    } else p[0] = !1 !== d[0] ? a - d[0] : 0, p[1] = !1 !== d[1] ? c - d[1] : 0;
                    this.restrictToAxis && !e._blocked && this.restrictToAxis(p);
                    const y = e.offset,
                        h = e._active && !e._blocked || e.active;
                    h && (e.first = e._active && !e.active, e.last = !e._active && e.active, e.active = o[this.ingKey] = e._active, t && (e.first && ("bounds" in n && (e._bounds = S(n.bounds, e)), this.setup && this.setup()), e.movement = p, this.computeOffset()));
                    const [m, g] = e.offset, [
                        [b, v],
                        [w, x]
                    ] = e._bounds;
                    e.overflow = [m < b ? -1 : m > v ? 1 : 0, g < w ? -1 : g > x ? 1 : 0], e._movementBound[0] = !!e.overflow[0] && (!1 === e._movementBound[0] ? e._movement[0] : e._movementBound[0]), e._movementBound[1] = !!e.overflow[1] && (!1 === e._movementBound[1] ? e._movement[1] : e._movementBound[1]);
                    const O = e._active && n.rubberband || [0, 0];
                    if (e.offset = function(t, [e, n], [r, o]) {
                            const [
                                [l, a],
                                [c, s]
                            ] = t;
                            return [i(e, l, a, r), i(n, c, s, o)]
                        }(e._bounds, e.offset, O), e.delta = r.sub(e.offset, y), this.computeMovement(), h && (!e.last || l > 32)) {
                        e.delta = r.sub(e.offset, y);
                        const t = e.delta.map(Math.abs);
                        r.addTo(e.distance, t), e.direction = e.delta.map(Math.sign), e._direction = e._delta.map(Math.sign), !e.first && l > 0 && (e.velocity = [t[0] / l, t[1] / l], e.timeDelta = l)
                    }
                }
                emit() {
                    const t = this.state,
                        e = this.shared,
                        n = this.config;
                    if (t._active || this.clean(), (t._blocked || !t.intentional) && !t._force && !n.triggerAllEvents) return;
                    const r = this.handler(s(s(s({}, e), t), {}, {
                        [this.aliasKey]: t.values
                    }));
                    void 0 !== r && (t.memo = r)
                }
                clean() {
                    this.eventStore.clean(), this.timeoutStore.clean()
                }
            }
            class CoordinatesEngine extends Engine {
                constructor(...t) {
                    super(...t), a(this, "aliasKey", "xy")
                }
                reset() {
                    super.reset(), this.state.axis = void 0
                }
                init() {
                    this.state.offset = [0, 0], this.state.lastOffset = [0, 0]
                }
                computeOffset() {
                    this.state.offset = r.add(this.state.lastOffset, this.state.movement)
                }
                computeMovement() {
                    this.state.movement = r.sub(this.state.offset, this.state.lastOffset)
                }
                axisIntent(t) {
                    const e = this.state,
                        n = this.config;
                    if (!e.axis && t) {
                        const r = "object" == typeof n.axisThreshold ? n.axisThreshold[g(t)] : n.axisThreshold;
                        e.axis = function([t, e], n) {
                            const r = Math.abs(t),
                                o = Math.abs(e);
                            return r > o && r > n ? "x" : o > r && o > n ? "y" : void 0
                        }(e._movement, r)
                    }
                    e._blocked = (n.lockDirection || !!n.axis) && !e.axis || !!n.axis && n.axis !== e.axis
                }
                restrictToAxis(t) {
                    if (this.config.axis || this.config.lockDirection) switch (this.state.axis) {
                        case "x":
                            t[1] = 0;
                            break;
                        case "y":
                            t[0] = 0
                    }
                }
            }
            const k = t => t,
                C = {
                    enabled: (t = !0) => t,
                    eventOptions: (t, e, n) => s(s({}, n.shared.eventOptions), t),
                    preventDefault: (t = !1) => t,
                    triggerAllEvents: (t = !1) => t,
                    rubberband(t = 0) {
                        switch (t) {
                            case !0:
                                return [.15, .15];
                            case !1:
                                return [0, 0];
                            default:
                                return r.toVector(t)
                        }
                    },
                    from: t => "function" == typeof t ? t : null != t ? r.toVector(t) : void 0,
                    transform(t, e, n) {
                        const r = t || n.shared.transform;
                        return this.hasCustomTransform = !!r, r || k
                    },
                    threshold: t => r.toVector(t, 0)
                };
            const P = s(s({}, C), {}, {
                axis(t, e, {
                    axis: n
                }) {
                    if (this.lockDirection = "lock" === n, !this.lockDirection) return n
                },
                axisThreshold: (t = 0) => t,
                bounds(t = {}) {
                    if ("function" == typeof t) return e => P.bounds(t(e));
                    if ("current" in t) return () => t.current;
                    if ("function" == typeof HTMLElement && t instanceof HTMLElement) return t;
                    const {
                        left: e = -1 / 0,
                        right: n = 1 / 0,
                        top: r = -1 / 0,
                        bottom: o = 1 / 0
                    } = t;
                    return [
                        [e, n],
                        [r, o]
                    ]
                }
            });
            const D = "undefined" != typeof window && window.document && window.document.createElement;

            function T() {
                return D && "ontouchstart" in window
            }
            const A = {
                    isBrowser: D,
                    gesture: function() {
                        try {
                            return "constructor" in GestureEvent
                        } catch (t) {
                            return !1
                        }
                    }(),
                    touch: T(),
                    touchscreen: T() || D && window.navigator.maxTouchPoints > 1,
                    pointer: D && "onpointerdown" in window,
                    pointerLock: D && "exitPointerLock" in window.document
                },
                _ = {
                    mouse: 0,
                    touch: 0,
                    pen: 8
                };
            s(s({}, P), {}, {
                device(t, e, {
                    pointer: {
                        touch: n = !1,
                        lock: r = !1,
                        mouse: o = !1
                    } = {}
                }) {
                    return this.pointerLock = r && A.pointerLock, A.touch && n ? "touch" : this.pointerLock ? "mouse" : A.pointer && !o ? "pointer" : A.touch ? "touch" : "mouse"
                },
                preventScrollAxis(t, e, {
                    preventScroll: n
                }) {
                    if (this.preventScrollDelay = "number" == typeof n ? n : n || void 0 === n && t ? 250 : void 0, A.touchscreen && !1 !== n) return t || (void 0 !== n ? "y" : void 0)
                },
                pointerCapture(t, e, {
                    pointer: {
                        capture: n = !0,
                        buttons: r = 1,
                        keys: o = !0
                    } = {}
                }) {
                    return this.pointerButtons = r, this.keys = o, !this.pointerLock && "pointer" === this.device && n
                },
                threshold(t, e, {
                    filterTaps: n = !1,
                    tapsThreshold: o = 3,
                    axis: i
                }) {
                    const l = r.toVector(t, n ? o : i ? 1 : 0);
                    return this.filterTaps = n, this.tapsThreshold = o, l
                },
                swipe({
                    velocity: t = .5,
                    distance: e = 50,
                    duration: n = 250
                } = {}) {
                    return {
                        velocity: this.transform(r.toVector(t)),
                        distance: this.transform(r.toVector(e)),
                        duration: n
                    }
                },
                delay(t = 0) {
                    switch (t) {
                        case !0:
                            return 180;
                        case !1:
                            return 0;
                        default:
                            return t
                    }
                },
                axisThreshold: t => t ? s(s({}, _), t) : _,
                keyboardDisplacement: (t = 10) => t
            });
            s(s({}, C), {}, {
                device(t, e, {
                    shared: n,
                    pointer: {
                        touch: r = !1
                    } = {}
                }) {
                    if (n.target && !A.touch && A.gesture) return "gesture";
                    if (A.touch && r) return "touch";
                    if (A.touchscreen) {
                        if (A.pointer) return "pointer";
                        if (A.touch) return "touch"
                    }
                },
                bounds(t, e, {
                    scaleBounds: n = {},
                    angleBounds: r = {}
                }) {
                    const o = t => {
                            const e = j(S(n, t), {
                                min: -1 / 0,
                                max: 1 / 0
                            });
                            return [e.min, e.max]
                        },
                        i = t => {
                            const e = j(S(r, t), {
                                min: -1 / 0,
                                max: 1 / 0
                            });
                            return [e.min, e.max]
                        };
                    return "function" != typeof n && "function" != typeof r ? [o(), i()] : t => [o(t), i(t)]
                },
                threshold(t, e, n) {
                    this.lockDirection = "lock" === n.axis;
                    return r.toVector(t, this.lockDirection ? [.1, 3] : 0)
                },
                modifierKey: t => void 0 === t ? "ctrlKey" : t,
                pinchOnWheel: (t = !0) => t
            });
            s(s({}, P), {}, {
                mouseOnly: (t = !0) => t
            });
            const E = s(s({}, P), {}, {
                    mouseOnly: (t = !0) => t
                }),
                I = new Map,
                W = new Map;
            const B = {
                key: "hover",
                engine: class HoverEngine extends CoordinatesEngine {
                    constructor(...t) {
                        super(...t), a(this, "ingKey", "hovering")
                    }
                    enter(t) {
                        this.config.mouseOnly && "mouse" !== t.pointerType || (this.start(t), this.computeValues(w(t)), this.compute(t), this.emit())
                    }
                    leave(t) {
                        if (this.config.mouseOnly && "mouse" !== t.pointerType) return;
                        const e = this.state;
                        if (!e._active) return;
                        e._active = !1;
                        const n = w(t);
                        e._movement = e._delta = r.sub(n, e._values), this.computeValues(n), this.compute(t), e.delta = e.movement, this.emit()
                    }
                    bind(t) {
                        t("pointer", "enter", this.enter.bind(this)), t("pointer", "leave", this.leave.bind(this))
                    }
                },
                resolver: E
            };
            var R = n(14041);

            function N(t, e) {
                if (null == t) return {};
                var n, r, o = function(t, e) {
                    if (null == t) return {};
                    var n, r, o = {},
                        i = Object.keys(t);
                    for (r = 0; r < i.length; r++) n = i[r], e.indexOf(n) >= 0 || (o[n] = t[n]);
                    return o
                }(t, e);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(t);
                    for (r = 0; r < i.length; r++) n = i[r], e.indexOf(n) >= 0 || Object.prototype.propertyIsEnumerable.call(t, n) && (o[n] = t[n])
                }
                return o
            }
            const M = {
                    target(t) {
                        if (t) return () => "current" in t ? t.current : t
                    },
                    enabled: (t = !0) => t,
                    window: (t = (A.isBrowser ? window : void 0)) => t,
                    eventOptions: ({
                        passive: t = !0,
                        capture: e = !1
                    } = {}) => ({
                        passive: t,
                        capture: e
                    }),
                    transform: t => t
                },
                L = ["target", "eventOptions", "window", "enabled", "transform"];

            function H(t = {}, e) {
                const n = {};
                for (const [r, o] of Object.entries(e)) switch (typeof o) {
                    case "function":
                        n[r] = o.call(n, t[r], r, t);
                        break;
                    case "object":
                        n[r] = H(t[r], o);
                        break;
                    case "boolean":
                        o && (n[r] = t[r])
                }
                return n
            }
            class EventStore {
                constructor(t, e) {
                    a(this, "_listeners", new Set), this._ctrl = t, this._gestureKey = e
                }
                add(t, e, n, r, o) {
                    const i = this._listeners,
                        l = function(t, e = "") {
                            const n = u[t];
                            return t + (n && n[e] || e)
                        }(e, n),
                        a = s(s({}, this._gestureKey ? this._ctrl.config[this._gestureKey].eventOptions : {}), o);
                    t.addEventListener(l, r, a);
                    const c = () => {
                        t.removeEventListener(l, r, a), i.delete(c)
                    };
                    return i.add(c), c
                }
                clean() {
                    this._listeners.forEach(t => t()), this._listeners.clear()
                }
            }
            class TimeoutStore {
                constructor() {
                    a(this, "_timeouts", new Map)
                }
                add(t, e, n = 140, ...r) {
                    this.remove(t), this._timeouts.set(t, window.setTimeout(e, n, ...r))
                }
                remove(t) {
                    const e = this._timeouts.get(t);
                    e && window.clearTimeout(e)
                }
                clean() {
                    this._timeouts.forEach(t => {
                        window.clearTimeout(t)
                    }), this._timeouts.clear()
                }
            }
            class Controller {
                constructor(t) {
                    a(this, "gestures", new Set), a(this, "_targetEventStore", new EventStore(this)), a(this, "gestureEventStores", {}), a(this, "gestureTimeoutStores", {}), a(this, "handlers", {}), a(this, "config", {}), a(this, "pointerIds", new Set), a(this, "touchIds", new Set), a(this, "state", {
                            shared: {
                                shiftKey: !1,
                                metaKey: !1,
                                ctrlKey: !1,
                                altKey: !1
                            }
                        }),
                        function(t, e) {
                            e.drag && F(t, "drag");
                            e.wheel && F(t, "wheel");
                            e.scroll && F(t, "scroll");
                            e.move && F(t, "move");
                            e.pinch && F(t, "pinch");
                            e.hover && F(t, "hover")
                        }(this, t)
                }
                setEventIds(t) {
                    return m(t) ? (this.touchIds = new Set(v(t)), this.touchIds) : "pointerId" in t ? ("pointerup" === t.type || "pointercancel" === t.type ? this.pointerIds.delete(t.pointerId) : "pointerdown" === t.type && this.pointerIds.add(t.pointerId), this.pointerIds) : void 0
                }
                applyHandlers(t, e) {
                    this.handlers = t, this.nativeHandlers = e
                }
                applyConfig(t, e) {
                    this.config = function(t, e, n = {}) {
                        const r = t,
                            {
                                target: o,
                                eventOptions: i,
                                window: l,
                                enabled: a,
                                transform: c
                            } = r,
                            u = N(r, L);
                        if (n.shared = H({
                                target: o,
                                eventOptions: i,
                                window: l,
                                enabled: a,
                                transform: c
                            }, M), e) {
                            const t = W.get(e);
                            n[e] = H(s({
                                shared: n.shared
                            }, u), t)
                        } else
                            for (const d in u) {
                                const t = W.get(d);
                                t && (n[d] = H(s({
                                    shared: n.shared
                                }, u[d]), t))
                            }
                        return n
                    }(t, e, this.config)
                }
                clean() {
                    this._targetEventStore.clean();
                    for (const t of this.gestures) this.gestureEventStores[t].clean(), this.gestureTimeoutStores[t].clean()
                }
                effect() {
                    return this.config.shared.target && this.bind(), () => this._targetEventStore.clean()
                }
                bind(...t) {
                    const e = this.config.shared,
                        n = {};
                    let r;
                    if (!e.target || (r = e.target(), r)) {
                        if (e.enabled) {
                            for (const e of this.gestures) {
                                const o = this.config[e],
                                    i = V(n, o.eventOptions, !!r);
                                if (o.enabled) {
                                    new(I.get(e))(this, t, e).bind(i)
                                }
                            }
                            const o = V(n, e.eventOptions, !!r);
                            for (const e in this.nativeHandlers) o(e, "", n => this.nativeHandlers[e](s(s({}, this.state.shared), {}, {
                                event: n,
                                args: t
                            })), void 0, !0)
                        }
                        for (const t in n) n[t] = O(...n[t]);
                        if (!r) return n;
                        for (const t in n) {
                            const {
                                device: e,
                                capture: o,
                                passive: i
                            } = h(t);
                            this._targetEventStore.add(r, e, "", n[t], {
                                capture: o,
                                passive: i
                            })
                        }
                    }
                }
            }

            function F(t, e) {
                t.gestures.add(e), t.gestureEventStores[e] = new EventStore(t, e), t.gestureTimeoutStores[e] = new TimeoutStore
            }
            const V = (t, e, n) => (r, o, i, l = {}, a = !1) => {
                var c, s;
                const u = null !== (c = l.capture) && void 0 !== c ? c : e.capture,
                    d = null !== (s = l.passive) && void 0 !== s ? s : e.passive;
                let f = a ? r : p(r, o, u);
                n && d && (f += "Passive"), t[f] = t[f] || [], t[f].push(i)
            };

            function z(t, e = {}, n, r) {
                const o = R.useMemo(() => new Controller(t), []);
                if (o.applyHandlers(t, r), o.applyConfig(e, n), R.useEffect(o.effect.bind(o)), R.useEffect(() => o.clean.bind(o), []), void 0 === e.target) return o.bind.bind(o)
            }

            function $(t, e) {
                var n;
                return n = B, I.set(n.key, n.engine), W.set(n.key, n.resolver), z({
                    hover: t
                }, e || {}, "hover")
            }
        },
        41540: (t, e, n) => {
            n.d(e, {
                RK: () => V,
                ll: () => H,
                rD: () => U,
                UU: () => $,
                cY: () => F,
                BN: () => z,
                Ej: () => K
            });
            var r = n(22166),
                o = n(64682);

            function i() {
                return "undefined" != typeof window
            }

            function l(t) {
                return s(t) ? (t.nodeName || "").toLowerCase() : "#document"
            }

            function a(t) {
                var e;
                return (null == t || null == (e = t.ownerDocument) ? void 0 : e.defaultView) || window
            }

            function c(t) {
                var e;
                return null == (e = (s(t) ? t.ownerDocument : t.document) || window.document) ? void 0 : e.documentElement
            }

            function s(t) {
                return !!i() && (t instanceof Node || t instanceof a(t).Node)
            }

            function u(t) {
                return !!i() && (t instanceof Element || t instanceof a(t).Element)
            }

            function d(t) {
                return !!i() && (t instanceof HTMLElement || t instanceof a(t).HTMLElement)
            }

            function f(t) {
                return !(!i() || "undefined" == typeof ShadowRoot) && (t instanceof ShadowRoot || t instanceof a(t).ShadowRoot)
            }

            function p(t) {
                const {
                    overflow: e,
                    overflowX: n,
                    overflowY: r,
                    display: o
                } = v(t);
                return /auto|scroll|overlay|hidden|clip/.test(e + r + n) && !["inline", "contents"].includes(o)
            }

            function y(t) {
                return ["table", "td", "th"].includes(l(t))
            }

            function h(t) {
                return [":popover-open", ":modal"].some(e => {
                    try {
                        return t.matches(e)
                    } catch (n) {
                        return !1
                    }
                })
            }

            function m(t) {
                const e = g(),
                    n = u(t) ? v(t) : t;
                return ["transform", "translate", "scale", "rotate", "perspective"].some(t => !!n[t] && "none" !== n[t]) || !!n.containerType && "normal" !== n.containerType || !e && !!n.backdropFilter && "none" !== n.backdropFilter || !e && !!n.filter && "none" !== n.filter || ["transform", "translate", "scale", "rotate", "perspective", "filter"].some(t => (n.willChange || "").includes(t)) || ["paint", "layout", "strict", "content"].some(t => (n.contain || "").includes(t))
            }

            function g() {
                return !("undefined" == typeof CSS || !CSS.supports) && CSS.supports("-webkit-backdrop-filter", "none")
            }

            function b(t) {
                return ["html", "body", "#document"].includes(l(t))
            }

            function v(t) {
                return a(t).getComputedStyle(t)
            }

            function w(t) {
                return u(t) ? {
                    scrollLeft: t.scrollLeft,
                    scrollTop: t.scrollTop
                } : {
                    scrollLeft: t.scrollX,
                    scrollTop: t.scrollY
                }
            }

            function S(t) {
                if ("html" === l(t)) return t;
                const e = t.assignedSlot || t.parentNode || f(t) && t.host || c(t);
                return f(e) ? e.host : e
            }

            function x(t) {
                const e = S(t);
                return b(e) ? t.ownerDocument ? t.ownerDocument.body : t.body : d(e) && p(e) ? e : x(e)
            }

            function O(t, e, n) {
                var r;
                void 0 === e && (e = []), void 0 === n && (n = !0);
                const o = x(t),
                    i = o === (null == (r = t.ownerDocument) ? void 0 : r.body),
                    l = a(o);
                if (i) {
                    const t = function(t) {
                        return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null
                    }(l);
                    return e.concat(l, l.visualViewport || [], p(o) ? o : [], t && n ? O(t) : [])
                }
                return e.concat(o, O(o, [], n))
            }

            function j(t) {
                const e = v(t);
                let n = parseFloat(e.width) || 0,
                    o = parseFloat(e.height) || 0;
                const i = d(t),
                    l = i ? t.offsetWidth : n,
                    a = i ? t.offsetHeight : o,
                    c = (0, r.LI)(n) !== l || (0, r.LI)(o) !== a;
                return c && (n = l, o = a), {
                    width: n,
                    height: o,
                    $: c
                }
            }

            function k(t) {
                return u(t) ? t : t.contextElement
            }

            function C(t) {
                const e = k(t);
                if (!d(e)) return (0, r.Jx)(1);
                const n = e.getBoundingClientRect(),
                    {
                        width: o,
                        height: i,
                        $: l
                    } = j(e);
                let a = (l ? (0, r.LI)(n.width) : n.width) / o,
                    c = (l ? (0, r.LI)(n.height) : n.height) / i;
                return a && Number.isFinite(a) || (a = 1), c && Number.isFinite(c) || (c = 1), {
                    x: a,
                    y: c
                }
            }
            const P = (0, r.Jx)(0);

            function D(t) {
                const e = a(t);
                return g() && e.visualViewport ? {
                    x: e.visualViewport.offsetLeft,
                    y: e.visualViewport.offsetTop
                } : P
            }

            function T(t, e, n, o) {
                void 0 === e && (e = !1), void 0 === n && (n = !1);
                const i = t.getBoundingClientRect(),
                    l = k(t);
                let c = (0, r.Jx)(1);
                e && (o ? u(o) && (c = C(o)) : c = C(t));
                const s = function(t, e, n) {
                    return void 0 === e && (e = !1), !(!n || e && n !== a(t)) && e
                }(l, n, o) ? D(l) : (0, r.Jx)(0);
                let d = (i.left + s.x) / c.x,
                    f = (i.top + s.y) / c.y,
                    p = i.width / c.x,
                    y = i.height / c.y;
                if (l) {
                    const t = a(l),
                        e = o && u(o) ? a(o) : o;
                    let n = t,
                        r = n.frameElement;
                    for (; r && o && e !== n;) {
                        const t = C(r),
                            e = r.getBoundingClientRect(),
                            o = v(r),
                            i = e.left + (r.clientLeft + parseFloat(o.paddingLeft)) * t.x,
                            l = e.top + (r.clientTop + parseFloat(o.paddingTop)) * t.y;
                        d *= t.x, f *= t.y, p *= t.x, y *= t.y, d += i, f += l, n = a(r), r = n.frameElement
                    }
                }
                return (0, r.B1)({
                    width: p,
                    height: y,
                    x: d,
                    y: f
                })
            }
            const A = [":popover-open", ":modal"];

            function _(t) {
                return A.some(e => {
                    try {
                        return t.matches(e)
                    } catch (n) {
                        return !1
                    }
                })
            }

            function E(t) {
                return T(c(t)).left + w(t).scrollLeft
            }

            function I(t, e, n) {
                let o;
                if ("viewport" === e) o = function(t, e) {
                    const n = a(t),
                        r = c(t),
                        o = n.visualViewport;
                    let i = r.clientWidth,
                        l = r.clientHeight,
                        s = 0,
                        u = 0;
                    if (o) {
                        i = o.width, l = o.height;
                        const t = g();
                        (!t || t && "fixed" === e) && (s = o.offsetLeft, u = o.offsetTop)
                    }
                    return {
                        width: i,
                        height: l,
                        x: s,
                        y: u
                    }
                }(t, n);
                else if ("document" === e) o = function(t) {
                    const e = c(t),
                        n = w(t),
                        o = t.ownerDocument.body,
                        i = (0, r.T9)(e.scrollWidth, e.clientWidth, o.scrollWidth, o.clientWidth),
                        l = (0, r.T9)(e.scrollHeight, e.clientHeight, o.scrollHeight, o.clientHeight);
                    let a = -n.scrollLeft + E(t);
                    const s = -n.scrollTop;
                    return "rtl" === v(o).direction && (a += (0, r.T9)(e.clientWidth, o.clientWidth) - i), {
                        width: i,
                        height: l,
                        x: a,
                        y: s
                    }
                }(c(t));
                else if (u(e)) o = function(t, e) {
                    const n = T(t, !0, "fixed" === e),
                        o = n.top + t.clientTop,
                        i = n.left + t.clientLeft,
                        l = d(t) ? C(t) : (0, r.Jx)(1);
                    return {
                        width: t.clientWidth * l.x,
                        height: t.clientHeight * l.y,
                        x: i * l.x,
                        y: o * l.y
                    }
                }(e, n);
                else {
                    const n = D(t);
                    o = { ...e,
                        x: e.x - n.x,
                        y: e.y - n.y
                    }
                }
                return (0, r.B1)(o)
            }

            function W(t, e) {
                const n = S(t);
                return !(n === e || !u(n) || b(n)) && ("fixed" === v(n).position || W(n, e))
            }

            function B(t, e, n) {
                const o = d(e),
                    i = c(e),
                    a = "fixed" === n,
                    s = T(t, !0, a, e);
                let u = {
                    scrollLeft: 0,
                    scrollTop: 0
                };
                const f = (0, r.Jx)(0);
                if (o || !o && !a)
                    if (("body" !== l(e) || p(i)) && (u = w(e)), o) {
                        const t = T(e, !0, a, e);
                        f.x = t.x + e.clientLeft, f.y = t.y + e.clientTop
                    } else i && (f.x = E(i));
                return {
                    x: s.left + u.scrollLeft - f.x,
                    y: s.top + u.scrollTop - f.y,
                    width: s.width,
                    height: s.height
                }
            }

            function R(t) {
                return "static" === v(t).position
            }

            function N(t, e) {
                return d(t) && "fixed" !== v(t).position ? e ? e(t) : t.offsetParent : null
            }

            function M(t, e) {
                const n = a(t);
                if (_(t)) return n;
                if (!d(t)) {
                    let e = S(t);
                    for (; e && !b(e);) {
                        if (u(e) && !R(e)) return e;
                        e = S(e)
                    }
                    return n
                }
                let r = N(t, e);
                for (; r && y(r) && R(r);) r = N(r, e);
                return r && b(r) && R(r) && !m(r) ? n : r || function(t) {
                    let e = S(t);
                    for (; d(e) && !b(e);) {
                        if (m(e)) return e;
                        if (h(e)) return null;
                        e = S(e)
                    }
                    return null
                }(t) || n
            }
            const L = {
                convertOffsetParentRelativeRectToViewportRelativeRect: function(t) {
                    let {
                        elements: e,
                        rect: n,
                        offsetParent: o,
                        strategy: i
                    } = t;
                    const a = "fixed" === i,
                        s = c(o),
                        u = !!e && _(e.floating);
                    if (o === s || u && a) return n;
                    let f = {
                            scrollLeft: 0,
                            scrollTop: 0
                        },
                        y = (0, r.Jx)(1);
                    const h = (0, r.Jx)(0),
                        m = d(o);
                    if ((m || !m && !a) && (("body" !== l(o) || p(s)) && (f = w(o)), d(o))) {
                        const t = T(o);
                        y = C(o), h.x = t.x + o.clientLeft, h.y = t.y + o.clientTop
                    }
                    return {
                        width: n.width * y.x,
                        height: n.height * y.y,
                        x: n.x * y.x - f.scrollLeft * y.x + h.x,
                        y: n.y * y.y - f.scrollTop * y.y + h.y
                    }
                },
                getDocumentElement: c,
                getClippingRect: function(t) {
                    let {
                        element: e,
                        boundary: n,
                        rootBoundary: o,
                        strategy: i
                    } = t;
                    const a = [..."clippingAncestors" === n ? _(e) ? [] : function(t, e) {
                            const n = e.get(t);
                            if (n) return n;
                            let r = O(t, [], !1).filter(t => u(t) && "body" !== l(t)),
                                o = null;
                            const i = "fixed" === v(t).position;
                            let a = i ? S(t) : t;
                            for (; u(a) && !b(a);) {
                                const e = v(a),
                                    n = m(a);
                                n || "fixed" !== e.position || (o = null), (i ? !n && !o : !n && "static" === e.position && o && ["absolute", "fixed"].includes(o.position) || p(a) && !n && W(t, a)) ? r = r.filter(t => t !== a) : o = e, a = S(a)
                            }
                            return e.set(t, r), r
                        }(e, this._c) : [].concat(n), o],
                        c = a[0],
                        s = a.reduce((t, n) => {
                            const o = I(e, n, i);
                            return t.top = (0, r.T9)(o.top, t.top), t.right = (0, r.jk)(o.right, t.right), t.bottom = (0, r.jk)(o.bottom, t.bottom), t.left = (0, r.T9)(o.left, t.left), t
                        }, I(e, c, i));
                    return {
                        width: s.right - s.left,
                        height: s.bottom - s.top,
                        x: s.left,
                        y: s.top
                    }
                },
                getOffsetParent: M,
                getElementRects: async function(t) {
                    const e = this.getOffsetParent || M,
                        n = this.getDimensions,
                        r = await n(t.floating);
                    return {
                        reference: B(t.reference, await e(t.floating), t.strategy),
                        floating: {
                            x: 0,
                            y: 0,
                            width: r.width,
                            height: r.height
                        }
                    }
                },
                getClientRects: function(t) {
                    return Array.from(t.getClientRects())
                },
                getDimensions: function(t) {
                    const {
                        width: e,
                        height: n
                    } = j(t);
                    return {
                        width: e,
                        height: n
                    }
                },
                getScale: C,
                isElement: u,
                isRTL: function(t) {
                    return "rtl" === v(t).direction
                }
            };

            function H(t, e, n, o) {
                void 0 === o && (o = {});
                const {
                    ancestorScroll: i = !0,
                    ancestorResize: l = !0,
                    elementResize: a = "function" == typeof ResizeObserver,
                    layoutShift: s = "function" == typeof IntersectionObserver,
                    animationFrame: u = !1
                } = o, d = k(t), f = i || l ? [...d ? O(d) : [], ...O(e)] : [];
                f.forEach(t => {
                    i && t.addEventListener("scroll", n, {
                        passive: !0
                    }), l && t.addEventListener("resize", n)
                });
                const p = d && s ? function(t, e) {
                    let n, o = null;
                    const i = c(t);

                    function l() {
                        var t;
                        clearTimeout(n), null == (t = o) || t.disconnect(), o = null
                    }
                    return function a(c, s) {
                        void 0 === c && (c = !1), void 0 === s && (s = 1), l();
                        const {
                            left: u,
                            top: d,
                            width: f,
                            height: p
                        } = t.getBoundingClientRect();
                        if (c || e(), !f || !p) return;
                        const y = {
                            rootMargin: -(0, r.RI)(d) + "px " + -(0, r.RI)(i.clientWidth - (u + f)) + "px " + -(0, r.RI)(i.clientHeight - (d + p)) + "px " + -(0, r.RI)(u) + "px",
                            threshold: (0, r.T9)(0, (0, r.jk)(1, s)) || 1
                        };
                        let h = !0;

                        function m(t) {
                            const e = t[0].intersectionRatio;
                            if (e !== s) {
                                if (!h) return a();
                                e ? a(!1, e) : n = setTimeout(() => {
                                    a(!1, 1e-7)
                                }, 1e3)
                            }
                            h = !1
                        }
                        try {
                            o = new IntersectionObserver(m, { ...y,
                                root: i.ownerDocument
                            })
                        } catch (g) {
                            o = new IntersectionObserver(m, y)
                        }
                        o.observe(t)
                    }(!0), l
                }(d, n) : null;
                let y, h = -1,
                    m = null;
                a && (m = new ResizeObserver(t => {
                    let [r] = t;
                    r && r.target === d && m && (m.unobserve(e), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
                        var t;
                        null == (t = m) || t.observe(e)
                    })), n()
                }), d && !u && m.observe(d), m.observe(e));
                let g = u ? T(t) : null;
                return u && function e() {
                    const r = T(t);
                    !g || r.x === g.x && r.y === g.y && r.width === g.width && r.height === g.height || n();
                    g = r, y = requestAnimationFrame(e)
                }(), n(), () => {
                    var t;
                    f.forEach(t => {
                        i && t.removeEventListener("scroll", n), l && t.removeEventListener("resize", n)
                    }), null == p || p(), null == (t = m) || t.disconnect(), m = null, u && cancelAnimationFrame(y)
                }
            }
            const F = o.cY,
                V = o.RK,
                z = o.BN,
                $ = o.UU,
                K = o.Ej,
                U = (t, e, n) => {
                    const r = new Map,
                        i = {
                            platform: L,
                            ...n
                        },
                        l = { ...i.platform,
                            _c: r
                        };
                    return (0, o.rD)(t, e, { ...i,
                        platform: l
                    })
                }
        },
        64682: (t, e, n) => {
            n.d(e, {
                BN: () => u,
                Ej: () => d,
                RK: () => a,
                UU: () => c,
                cY: () => s,
                rD: () => i
            });
            var r = n(22166);

            function o(t, e, n) {
                let {
                    reference: o,
                    floating: i
                } = t;
                const l = (0, r.TV)(e),
                    a = (0, r.Dz)(e),
                    c = (0, r.sq)(a),
                    s = (0, r.C0)(e),
                    u = "y" === l,
                    d = o.x + o.width / 2 - i.width / 2,
                    f = o.y + o.height / 2 - i.height / 2,
                    p = o[c] / 2 - i[c] / 2;
                let y;
                switch (s) {
                    case "top":
                        y = {
                            x: d,
                            y: o.y - i.height
                        };
                        break;
                    case "bottom":
                        y = {
                            x: d,
                            y: o.y + o.height
                        };
                        break;
                    case "right":
                        y = {
                            x: o.x + o.width,
                            y: f
                        };
                        break;
                    case "left":
                        y = {
                            x: o.x - i.width,
                            y: f
                        };
                        break;
                    default:
                        y = {
                            x: o.x,
                            y: o.y
                        }
                }
                switch ((0, r.Sg)(e)) {
                    case "start":
                        y[a] -= p * (n && u ? -1 : 1);
                        break;
                    case "end":
                        y[a] += p * (n && u ? -1 : 1)
                }
                return y
            }
            const i = async (t, e, n) => {
                const {
                    placement: r = "bottom",
                    strategy: i = "absolute",
                    middleware: l = [],
                    platform: a
                } = n, c = l.filter(Boolean), s = await (null == a.isRTL ? void 0 : a.isRTL(e));
                let u = await a.getElementRects({
                        reference: t,
                        floating: e,
                        strategy: i
                    }),
                    {
                        x: d,
                        y: f
                    } = o(u, r, s),
                    p = r,
                    y = {},
                    h = 0;
                for (let m = 0; m < c.length; m++) {
                    const {
                        name: n,
                        fn: l
                    } = c[m], {
                        x: g,
                        y: b,
                        data: v,
                        reset: w
                    } = await l({
                        x: d,
                        y: f,
                        initialPlacement: r,
                        placement: p,
                        strategy: i,
                        middlewareData: y,
                        rects: u,
                        platform: a,
                        elements: {
                            reference: t,
                            floating: e
                        }
                    });
                    d = null != g ? g : d, f = null != b ? b : f, y = { ...y,
                        [n]: { ...y[n],
                            ...v
                        }
                    }, w && h <= 50 && (h++, "object" == typeof w && (w.placement && (p = w.placement), w.rects && (u = !0 === w.rects ? await a.getElementRects({
                        reference: t,
                        floating: e,
                        strategy: i
                    }) : w.rects), ({
                        x: d,
                        y: f
                    } = o(u, p, s))), m = -1)
                }
                return {
                    x: d,
                    y: f,
                    placement: p,
                    strategy: i,
                    middlewareData: y
                }
            };
            async function l(t, e) {
                var n;
                void 0 === e && (e = {});
                const {
                    x: o,
                    y: i,
                    platform: l,
                    rects: a,
                    elements: c,
                    strategy: s
                } = t, {
                    boundary: u = "clippingAncestors",
                    rootBoundary: d = "viewport",
                    elementContext: f = "floating",
                    altBoundary: p = !1,
                    padding: y = 0
                } = (0, r._3)(e, t), h = (0, r.nI)(y), m = c[p ? "floating" === f ? "reference" : "floating" : f], g = (0, r.B1)(await l.getClippingRect({
                    element: null == (n = await (null == l.isElement ? void 0 : l.isElement(m))) || n ? m : m.contextElement || await (null == l.getDocumentElement ? void 0 : l.getDocumentElement(c.floating)),
                    boundary: u,
                    rootBoundary: d,
                    strategy: s
                })), b = "floating" === f ? {
                    x: o,
                    y: i,
                    width: a.floating.width,
                    height: a.floating.height
                } : a.reference, v = await (null == l.getOffsetParent ? void 0 : l.getOffsetParent(c.floating)), w = await (null == l.isElement ? void 0 : l.isElement(v)) && await (null == l.getScale ? void 0 : l.getScale(v)) || {
                    x: 1,
                    y: 1
                }, S = (0, r.B1)(l.convertOffsetParentRelativeRectToViewportRelativeRect ? await l.convertOffsetParentRelativeRectToViewportRelativeRect({
                    elements: c,
                    rect: b,
                    offsetParent: v,
                    strategy: s
                }) : b);
                return {
                    top: (g.top - S.top + h.top) / w.y,
                    bottom: (S.bottom - g.bottom + h.bottom) / w.y,
                    left: (g.left - S.left + h.left) / w.x,
                    right: (S.right - g.right + h.right) / w.x
                }
            }
            const a = function(t) {
                    return void 0 === t && (t = {}), {
                        name: "autoPlacement",
                        options: t,
                        async fn(e) {
                            var n, o, i;
                            const {
                                rects: a,
                                middlewareData: c,
                                placement: s,
                                platform: u,
                                elements: d
                            } = e, {
                                crossAxis: f = !1,
                                alignment: p,
                                allowedPlacements: y = r.DD,
                                autoAlignment: h = !0,
                                ...m
                            } = (0, r._3)(t, e), g = void 0 !== p || y === r.DD ? function(t, e, n) {
                                return (t ? [...n.filter(e => (0, r.Sg)(e) === t), ...n.filter(e => (0, r.Sg)(e) !== t)] : n.filter(t => (0, r.C0)(t) === t)).filter(n => !t || (0, r.Sg)(n) === t || !!e && (0, r.aD)(n) !== n)
                            }(p || null, h, y) : y, b = await l(e, m), v = (null == (n = c.autoPlacement) ? void 0 : n.index) || 0, w = g[v];
                            if (null == w) return {};
                            const S = (0, r.w7)(w, a, await (null == u.isRTL ? void 0 : u.isRTL(d.floating)));
                            if (s !== w) return {
                                reset: {
                                    placement: g[0]
                                }
                            };
                            const x = [b[(0, r.C0)(w)], b[S[0]], b[S[1]]],
                                O = [...(null == (o = c.autoPlacement) ? void 0 : o.overflows) || [], {
                                    placement: w,
                                    overflows: x
                                }],
                                j = g[v + 1];
                            if (j) return {
                                data: {
                                    index: v + 1,
                                    overflows: O
                                },
                                reset: {
                                    placement: j
                                }
                            };
                            const k = O.map(t => {
                                    const e = (0, r.Sg)(t.placement);
                                    return [t.placement, e && f ? t.overflows.slice(0, 2).reduce((t, e) => t + e, 0) : t.overflows[0], t.overflows]
                                }).sort((t, e) => t[1] - e[1]),
                                C = (null == (i = k.filter(t => t[2].slice(0, (0, r.Sg)(t[0]) ? 2 : 3).every(t => t <= 0))[0]) ? void 0 : i[0]) || k[0][0];
                            return C !== s ? {
                                data: {
                                    index: v + 1,
                                    overflows: O
                                },
                                reset: {
                                    placement: C
                                }
                            } : {}
                        }
                    }
                },
                c = function(t) {
                    return void 0 === t && (t = {}), {
                        name: "flip",
                        options: t,
                        async fn(e) {
                            var n, o;
                            const {
                                placement: i,
                                middlewareData: a,
                                rects: c,
                                initialPlacement: s,
                                platform: u,
                                elements: d
                            } = e, {
                                mainAxis: f = !0,
                                crossAxis: p = !0,
                                fallbackPlacements: y,
                                fallbackStrategy: h = "bestFit",
                                fallbackAxisSideDirection: m = "none",
                                flipAlignment: g = !0,
                                ...b
                            } = (0, r._3)(t, e);
                            if (null != (n = a.arrow) && n.alignmentOffset) return {};
                            const v = (0, r.C0)(i),
                                w = (0, r.TV)(s),
                                S = (0, r.C0)(s) === s,
                                x = await (null == u.isRTL ? void 0 : u.isRTL(d.floating)),
                                O = y || (S || !g ? [(0, r.bV)(s)] : (0, r.WJ)(s)),
                                j = "none" !== m;
                            !y && j && O.push(...(0, r.lP)(s, g, m, x));
                            const k = [s, ...O],
                                C = await l(e, b),
                                P = [];
                            let D = (null == (o = a.flip) ? void 0 : o.overflows) || [];
                            if (f && P.push(C[v]), p) {
                                const t = (0, r.w7)(i, c, x);
                                P.push(C[t[0]], C[t[1]])
                            }
                            if (D = [...D, {
                                    placement: i,
                                    overflows: P
                                }], !P.every(t => t <= 0)) {
                                var T, A;
                                const t = ((null == (T = a.flip) ? void 0 : T.index) || 0) + 1,
                                    e = k[t];
                                if (e) {
                                    if (!("alignment" === p && w !== (0, r.TV)(e)) || D.every(t => t.overflows[0] > 0 && (0, r.TV)(t.placement) === w)) return {
                                        data: {
                                            index: t,
                                            overflows: D
                                        },
                                        reset: {
                                            placement: e
                                        }
                                    }
                                }
                                let n = null == (A = D.filter(t => t.overflows[0] <= 0).sort((t, e) => t.overflows[1] - e.overflows[1])[0]) ? void 0 : A.placement;
                                if (!n) switch (h) {
                                    case "bestFit":
                                        {
                                            var _;
                                            const t = null == (_ = D.filter(t => {
                                                if (j) {
                                                    const e = (0, r.TV)(t.placement);
                                                    return e === w || "y" === e
                                                }
                                                return !0
                                            }).map(t => [t.placement, t.overflows.filter(t => t > 0).reduce((t, e) => t + e, 0)]).sort((t, e) => t[1] - e[1])[0]) ? void 0 : _[0];t && (n = t);
                                            break
                                        }
                                    case "initialPlacement":
                                        n = s
                                }
                                if (i !== n) return {
                                    reset: {
                                        placement: n
                                    }
                                }
                            }
                            return {}
                        }
                    }
                };
            const s = function(t) {
                    return void 0 === t && (t = 0), {
                        name: "offset",
                        options: t,
                        async fn(e) {
                            var n, o;
                            const {
                                x: i,
                                y: l,
                                placement: a,
                                middlewareData: c
                            } = e, s = await async function(t, e) {
                                const {
                                    placement: n,
                                    platform: o,
                                    elements: i
                                } = t, l = await (null == o.isRTL ? void 0 : o.isRTL(i.floating)), a = (0, r.C0)(n), c = (0, r.Sg)(n), s = "y" === (0, r.TV)(n), u = ["left", "top"].includes(a) ? -1 : 1, d = l && s ? -1 : 1, f = (0, r._3)(e, t);
                                let {
                                    mainAxis: p,
                                    crossAxis: y,
                                    alignmentAxis: h
                                } = "number" == typeof f ? {
                                    mainAxis: f,
                                    crossAxis: 0,
                                    alignmentAxis: null
                                } : {
                                    mainAxis: f.mainAxis || 0,
                                    crossAxis: f.crossAxis || 0,
                                    alignmentAxis: f.alignmentAxis
                                };
                                return c && "number" == typeof h && (y = "end" === c ? -1 * h : h), s ? {
                                    x: y * d,
                                    y: p * u
                                } : {
                                    x: p * u,
                                    y: y * d
                                }
                            }(e, t);
                            return a === (null == (n = c.offset) ? void 0 : n.placement) && null != (o = c.arrow) && o.alignmentOffset ? {} : {
                                x: i + s.x,
                                y: l + s.y,
                                data: { ...s,
                                    placement: a
                                }
                            }
                        }
                    }
                },
                u = function(t) {
                    return void 0 === t && (t = {}), {
                        name: "shift",
                        options: t,
                        async fn(e) {
                            const {
                                x: n,
                                y: o,
                                placement: i
                            } = e, {
                                mainAxis: a = !0,
                                crossAxis: c = !1,
                                limiter: s = {
                                    fn: t => {
                                        let {
                                            x: e,
                                            y: n
                                        } = t;
                                        return {
                                            x: e,
                                            y: n
                                        }
                                    }
                                },
                                ...u
                            } = (0, r._3)(t, e), d = {
                                x: n,
                                y: o
                            }, f = await l(e, u), p = (0, r.TV)((0, r.C0)(i)), y = (0, r.PG)(p);
                            let h = d[y],
                                m = d[p];
                            if (a) {
                                const t = "y" === y ? "bottom" : "right",
                                    e = h + f["y" === y ? "top" : "left"],
                                    n = h - f[t];
                                h = (0, r.qE)(e, h, n)
                            }
                            if (c) {
                                const t = "y" === p ? "bottom" : "right",
                                    e = m + f["y" === p ? "top" : "left"],
                                    n = m - f[t];
                                m = (0, r.qE)(e, m, n)
                            }
                            const g = s.fn({ ...e,
                                [y]: h,
                                [p]: m
                            });
                            return { ...g,
                                data: {
                                    x: g.x - n,
                                    y: g.y - o,
                                    enabled: {
                                        [y]: a,
                                        [p]: c
                                    }
                                }
                            }
                        }
                    }
                },
                d = function(t) {
                    return void 0 === t && (t = {}), {
                        name: "size",
                        options: t,
                        async fn(e) {
                            var n, o;
                            const {
                                placement: i,
                                rects: a,
                                platform: c,
                                elements: s
                            } = e, {
                                apply: u = () => {},
                                ...d
                            } = (0, r._3)(t, e), f = await l(e, d), p = (0, r.C0)(i), y = (0, r.Sg)(i), h = "y" === (0, r.TV)(i), {
                                width: m,
                                height: g
                            } = a.floating;
                            let b, v;
                            "top" === p || "bottom" === p ? (b = p, v = y === (await (null == c.isRTL ? void 0 : c.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (v = p, b = "end" === y ? "top" : "bottom");
                            const w = g - f.top - f.bottom,
                                S = m - f.left - f.right,
                                x = (0, r.jk)(g - f[b], w),
                                O = (0, r.jk)(m - f[v], S),
                                j = !e.middlewareData.shift;
                            let k = x,
                                C = O;
                            if (null != (n = e.middlewareData.shift) && n.enabled.x && (C = S), null != (o = e.middlewareData.shift) && o.enabled.y && (k = w), j && !y) {
                                const t = (0, r.T9)(f.left, 0),
                                    e = (0, r.T9)(f.right, 0),
                                    n = (0, r.T9)(f.top, 0),
                                    o = (0, r.T9)(f.bottom, 0);
                                h ? C = m - 2 * (0 !== t || 0 !== e ? t + e : (0, r.T9)(f.left, f.right)) : k = g - 2 * (0 !== n || 0 !== o ? n + o : (0, r.T9)(f.top, f.bottom))
                            }
                            await u({ ...e,
                                availableWidth: C,
                                availableHeight: k
                            });
                            const P = await c.getDimensions(s.floating);
                            return m !== P.width || g !== P.height ? {
                                reset: {
                                    rects: !0
                                }
                            } : {}
                        }
                    }
                }
        }
    }
]);