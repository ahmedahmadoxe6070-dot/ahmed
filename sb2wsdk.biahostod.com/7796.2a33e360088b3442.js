"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [7796], {
        2912: (e, t, n) => {
            n.d(t, {
                $B: () => T,
                cW: () => S,
                e9: () => R,
                jA: () => O
            });
            var r = n(14041),
                o = n(8671),
                i = n(41540),
                a = n(5240),
                l = n(41591),
                d = n(58999),
                s = n(17712),
                c = n(131),
                u = n(24662),
                p = n(43132),
                y = n(21668),
                f = n(64349),
                m = n(33673),
                g = n(74617),
                v = n(96858),
                h = n(31085);

            function x(e) {
                return x = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, x(e)
            }

            function b(e, t) {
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
                    t % 2 ? b(Object(n), !0).forEach(function(t) {
                        w(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function w(e, t, n) {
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
            var j = (0, r.createContext)(null),
                S = function(e) {
                    var t = e.children,
                        n = (0, r.useRef)((0, p.y)()((0, y.D)(function(e, t) {
                            return {
                                data: {
                                    odds: new Map,
                                    markets: []
                                },
                                isLoading: !0,
                                marketTypeId: 0,
                                eventId: 0,
                                period: void 0,
                                service: new f.hd({
                                    useValidation: !0,
                                    path: m.T9.markets.moreMarkets,
                                    onResponse: function(t) {
                                        e({
                                            isLoading: !0,
                                            data: {
                                                markets: t.markets,
                                                odds: (0, a.Pe)(t.odds)
                                            },
                                            marketTypeId: 0 !== t.markets.length ? t.markets[0].typeId : 0
                                        })
                                    }
                                }),
                                fetch: function(n) {
                                    var r = t(),
                                        o = r.eventId,
                                        i = r.period;
                                    if (o === n.eventId) return t().clear(), void t().setPeriod(void 0);
                                    t().service.fetch(B(B({}, n), i && {
                                        period: i
                                    })), e({
                                        eventId: n.eventId
                                    })
                                },
                                setPeriod: function(t) {
                                    e({
                                        period: t
                                    })
                                },
                                clear: function() {
                                    e({
                                        eventId: 0,
                                        data: {
                                            markets: [],
                                            odds: new Map
                                        }
                                    })
                                }
                            }
                        }))).current;
                    return (0, r.useEffect)(function() {
                        return function() {
                            n.getState().clear()
                        }
                    }, [n]), (0, h.jsx)(j.Provider, {
                        value: n,
                        children: t
                    })
                },
                O = function() {
                    var e = (0, r.useContext)(j);
                    if (!e) throw new Error("Missing MarketsByTypeContext.Provider in the tree");
                    return (0, v.n)(e, function(e) {
                        return {
                            fetch: e.fetch,
                            setPeriod: e.setPeriod,
                            clear: e.clear
                        }
                    }, g.x)
                },
                C = n(59349),
                k = u.Ay.button.withConfig({
                    displayName: "AdditionalMarketsstyled__AdditionalMarketsButton",
                    componentId: "sc-ntq36a-0"
                })(["cursor:pointer;display:grid;place-items:center;width:100%;height:100%;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.AdditionalMarketsButton,
                        r = t.AdditionalMarketsButtonHovered;
                    return (0, u.AH)(["", ""], C.se.getButtonStyles({
                        common: n,
                        hovered: r
                    }))
                }),
                E = u.Ay.div.withConfig({
                    displayName: "AdditionalMarketsstyled__AdditionalMarketsContainer",
                    componentId: "sc-ntq36a-1"
                })(["display:grid;grid-template-columns:1fr 1fr;z-index:3;overflow:auto;overscroll-behavior:contain;", " ", ""], function(e) {
                    var t = e.theme.preset.AdditionalMarkets;
                    return (0, u.AH)(["row-gap:", ";column-gap:", ";background:", ";", ";", ";box-shadow:", ";"], (0, C.o$)(null == t ? void 0 : t.rowSpacing), (0, C.o$)(null == t ? void 0 : t.columnSpacing), null == t ? void 0 : t.background, C.se.getPaddingStyles(t), C.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }, function(e) {
                    var t = e.maxHeight,
                        n = e.offsetX,
                        r = e.offsetY,
                        o = e.strategy,
                        i = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                    return (0, u.AH)(["max-height:", ";min-width:", ";top:", ";left:", ";position:", ";"], (0, C.o$)(i ? t - 50 : 500), (0, C.o$)(i ? "calc(100vw - 20px)" : 400), r ? (0, C.o$)(r) : "", n ? (0, C.o$)(n) : "", o)
                }),
                A = (0, u.Ay)(c.QE).withConfig({
                    displayName: "AdditionalMarketsstyled__AdditionalMarketsOpenIndicator",
                    componentId: "sc-ntq36a-2"
                })([""]),
                _ = n(29269);

            function I(e) {
                return I = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, I(e)
            }

            function H(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function P(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? H(Object(n), !0).forEach(function(t) {
                        N(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : H(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function N(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != I(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != I(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == I(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return V(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? V(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function V(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var T = function(e) {
                    var t = e.eventId,
                        n = e.typeId,
                        u = e.onOddSelect,
                        p = e.isLive,
                        y = function() {
                            var e = (0, r.useContext)(j);
                            if (!e) throw new Error("Missing MarketsByTypeContext.Provider in the tree");
                            return (0, v.n)(e, function(e) {
                                return {
                                    data: e.data,
                                    eventId: e.eventId,
                                    marketTypeId: e.marketTypeId
                                }
                            }, g.x)
                        }(),
                        f = y.data,
                        m = y.marketTypeId,
                        x = y.eventId,
                        b = O(),
                        B = b.clear,
                        w = b.fetch,
                        S = M((0, r.useState)(400), 2),
                        C = S[0],
                        _ = S[1],
                        I = (0, o.we)({
                            middleware: [(0, i.cY)(4), (0, i.BN)(), (0, i.RK)(), (0, i.Ej)({
                                apply: function(e) {
                                    var t = e.availableHeight;
                                    _(t)
                                }
                            })]
                        }),
                        H = I.x,
                        P = I.y,
                        N = I.strategy,
                        V = I.refs;
                    (0, s.Ls)([V.floating], function() {
                        B()
                    });
                    var T = function() {
                        return m === n && x === t && 0 !== f.markets.length
                    };
                    return (0, h.jsxs)(D, {
                        isLive: p,
                        children: [(0, h.jsx)(k, {
                            ref: V.setReference,
                            onClick: function(e) {
                                w({
                                    eventId: t,
                                    typeId: n
                                }), e.preventDefault(), e.stopPropagation()
                            },
                            children: (0, h.jsx)(A, {
                                isOpen: T()
                            })
                        }), T() ? (0, h.jsx)(c.ZL, {
                            portalRef: V.reference.current,
                            children: (0, h.jsx)(E, {
                                ref: V.setFloating,
                                strategy: N,
                                offsetX: H,
                                offsetY: P,
                                maxHeight: C,
                                children: f.markets.map(function(e) {
                                    return (0, a.Hc)(f.odds, e.oddIds).map(function(t) {
                                        return (0, h.jsx)(l.Z9, {
                                            odd: t,
                                            variant: d.TF.American,
                                            onOddSelect: function(t, n) {
                                                u({
                                                    odd: t,
                                                    market: e
                                                }, n), null != n && n.isLongPress || B()
                                            }
                                        }, t.id)
                                    })
                                })
                            })
                        }) : null]
                    })
                },
                D = function(e) {
                    var t = e.children,
                        n = e.isLive,
                        o = (0, r.useContext)(u.Dx),
                        i = function(e) {
                            var t = e.preLive,
                                r = e.live;
                            return (0, _.YW)({
                                isLive: n
                            }).with({
                                isLive: !0
                            }, function() {
                                var e;
                                return null !== (e = o.preset[r]) && void 0 !== e ? e : o.preset[t]
                            }).otherwise(function() {
                                return o.preset[t]
                            })
                        },
                        a = P(P({}, o), {}, {
                            preset: P(P({}, o.preset), {}, {
                                AdditionalMarketsButton: i({
                                    preLive: "AdditionalMarketsButton",
                                    live: "LiveAdditionalMarketsButton"
                                }),
                                AdditionalMarketsButtonHovered: i({
                                    preLive: "AdditionalMarketsButtonHovered",
                                    live: "LiveAdditionalMarketsButtonHovered"
                                }),
                                AdditionalMarkets: i({
                                    preLive: "AdditionalMarkets",
                                    live: "LiveAdditionalMarkets"
                                })
                            })
                        });
                    return n ? (0, h.jsx)(u.NP, {
                        theme: a,
                        children: t
                    }) : t
                };

            function L(e) {
                return L = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, L(e)
            }

            function W(e, t) {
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
                    t % 2 ? W(Object(n), !0).forEach(function(t) {
                        z(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : W(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function z(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != L(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != L(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == L(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var R = function(e, t) {
                return {
                    AdditionalMarketsButton: F(F({}, C.Wv), {}, {
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.grey.A100,
                        background: e.palette.grey.A100,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        color: e.palette.text.primary
                    }, t.AdditionalMarketsButton),
                    AdditionalMarketsButtonHovered: F({
                        borderColor: e.palette.grey[400],
                        background: e.palette.grey[400],
                        color: e.palette.text.primary
                    }, t.AdditionalMarketsButtonHovered),
                    AdditionalMarkets: F({
                        borderWidth: 0,
                        borderColor: "unset",
                        rowSpacing: e.spacing(.5),
                        columnSpacing: e.spacing(),
                        background: e.palette.common.white,
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(),
                        borderRadius: e.shape.borderRadius,
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)"
                    }, t.AdditionalMarkets)
                }
            }
        },
        13087: (e, t, n) => {
            n.d(t, {
                mK: () => w,
                _l: () => j,
                Bv: () => E
            });
            var r = n(14041),
                o = n(58999),
                i = n(8145),
                a = n(64968),
                l = n(59349),
                d = n(24662),
                s = d.Ay.div.withConfig({
                    displayName: "LiveIndicatorVariant0styled__LiveIndicatorContainer",
                    componentId: "sc-1mrhjx9-0"
                })(["white-space:nowrap;", ""], function(e) {
                    var t = e.theme.preset.LiveIndicator;
                    return (0, d.AH)(["", " background:", ";color:", ";text-transform:", ";", " ", ""], l.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, l.se.getBorderStyles(t), l.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                c = n(31085),
                u = n(52554);

            function p(e) {
                return p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, p(e)
            }

            function y(e, t) {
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
                    t % 2 ? y(Object(n), !0).forEach(function(t) {
                        m(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : y(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function m(e, t, n) {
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
            var g = (0, d.Ay)(function(e) {
                    return (0, c.jsx)(u.Jg, f(f({}, e), {}, {
                        iconName: "LiveIndicator"
                    }))
                }).withConfig({
                    displayName: "LiveIndicatorstyled__LiveIndicatorIcon",
                    componentId: "sc-jpsxut-0"
                })(["width:100%;height:100%;", ""], function(e) {
                    var t = e.theme.preset.LiveIndicator;
                    return (0, d.AH)(["color:", ";"], null == t ? void 0 : t.background)
                }),
                v = (0, d.Ay)(g).withConfig({
                    displayName: "LiveIndicatorstyled__HorseRacingLiveIndicatorIcon",
                    componentId: "sc-jpsxut-1"
                })(["width:13px;height:10px;"]),
                h = d.Ay.div.withConfig({
                    displayName: "LiveIndicatorVariant1styled__LiveIndicatorContainer",
                    componentId: "sc-kqlhn7-0"
                })(["align-self:center;", ""], function(e) {
                    var t, n, r = e.theme.preset.LiveIndicator;
                    return (0, d.AH)(["", ""], l.se.getSizeStyles({
                        width: null !== (t = null == r ? void 0 : r.iconWidth) && void 0 !== t ? t : 20,
                        height: null !== (n = null == r ? void 0 : r.iconHeight) && void 0 !== n ? n : 16
                    }))
                });

            function x(e) {
                return x = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, x(e)
            }

            function b(e, t, n) {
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
            var B = b(b({}, o.sA.Default, function() {
                    return (0, c.jsx)(s, {
                        children: (0, c.jsx)(a.K, {
                            messageKey: "Live"
                        })
                    })
                }), o.sA.WithIcon, function() {
                    return (0, c.jsx)(h, {
                        children: (0, c.jsx)(g, {})
                    })
                }),
                w = function() {
                    var e = (0, r.useContext)(i.gI).variants,
                        t = (0, r.useMemo)(function() {
                            var t;
                            return B[null !== (t = null == e ? void 0 : e.LiveIndicator) && void 0 !== t ? t : o.sA.Default]
                        }, [null == e ? void 0 : e.LiveIndicator]);
                    return (0, c.jsx)(t, {})
                },
                j = function() {
                    return (0, c.jsx)(v, {})
                };

            function S(e) {
                return S = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, S(e)
            }

            function O(e, t) {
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
                    t % 2 ? O(Object(n), !0).forEach(function(t) {
                        k(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : O(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function k(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != S(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != S(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == S(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var E = function(e, t) {
                return {
                    LiveIndicator: C({
                        borderColor: "unset",
                        borderWidth: 0,
                        font: [e.typography.fontFamily, 10, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "12px"],
                        textTransform: "uppercase",
                        background: e.palette.error.dark,
                        color: e.palette.common.white,
                        borderRadius: e.shape.borderRadius,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: 2,
                        clipPath: "unset",
                        iconWidth: 16,
                        iconHeight: 16
                    }, t.LiveIndicator)
                }
            }
        },
        20475: (e, t, n) => {
            n.d(t, {
                W_: () => p,
                XN: () => d,
                cL: () => u,
                ew: () => v,
                g2: () => m,
                gX: () => s,
                n9: () => c,
                pI: () => y,
                rS: () => g,
                t: () => b,
                tv: () => x,
                vB: () => f,
                vM: () => h
            });
            var r = n(59349),
                o = n(24662),
                i = n(33220),
                a = n(67527),
                l = n(98293),
                d = (0, o.Ay)(l.En).withConfig({
                    displayName: "BannerEventBoxVariant4styled__BannerEventBoxContainer",
                    componentId: "sc-1tepxgl-0"
                })(["display:grid;grid-template-columns:1fr;grid-template-rows:auto 1fr max-content;height:100%;box-sizing:border-box;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBox,
                        i = t.BannerEventBoxCompact,
                        a = null != i ? i : n;
                    return (0, o.AH)(["gap:", ";", " ", ""], (0, r.o$)(null == a ? void 0 : a.spacing), r.se.getPaddingStyles(a), r.se.getBorderStyles(a))
                }),
                s = (0, o.Ay)(l.ZG).withConfig({
                    displayName: "BannerEventBoxVariant4styled__Time",
                    componentId: "sc-1tepxgl-1"
                })([""]),
                c = (0, o.Ay)(l.l2).withConfig({
                    displayName: "BannerEventBoxVariant4styled__Date",
                    componentId: "sc-1tepxgl-2"
                })([""]),
                u = o.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant4styled__Dot",
                    componentId: "sc-1tepxgl-3"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBoxChampionship,
                        r = t.BannerEventBoxCompactChampionship,
                        i = null != r ? r : n;
                    return (0, o.AH)(["color:", ";"], null == i ? void 0 : i.color)
                }),
                p = (0, o.Ay)(l.Tv).withConfig({
                    displayName: "BannerEventBoxVariant4styled__Championship",
                    componentId: "sc-1tepxgl-4"
                })(["flex:1 1;", ""], r.se.getClippedTextStyles()),
                y = (0, o.Ay)(l.k0).withConfig({
                    displayName: "BannerEventBoxVariant4styled__MarketBoxWrapper",
                    componentId: "sc-1tepxgl-5"
                })([""]),
                f = o.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant4styled__TimeDateChampionship",
                    componentId: "sc-1tepxgl-6"
                })(["display:flex;gap:8px;align-items:center;min-width:0;"]),
                m = (0, o.Ay)(l.RT).withConfig({
                    displayName: "BannerEventBoxVariant4styled__LiveTime",
                    componentId: "sc-1tepxgl-7"
                })(["", ""], r.se.getClippedTextStyles()),
                g = (0, o.Ay)(i.Z$).withConfig({
                    displayName: "BannerEventBoxVariant4styled__SportIconWrapper",
                    componentId: "sc-1tepxgl-8"
                })(["width:16px;height:16px;flex-shrink:0;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBox,
                        r = t.BannerEventBoxCompact,
                        a = null != r ? r : n;
                    return (0, o.AH)(["", ""], (0, i.RX)(a))
                }),
                v = o.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant4styled__BannerEventBoxCompetitorsIconsWrapper",
                    componentId: "sc-1tepxgl-9"
                })(["display:flex;justify-content:space-between;gap:8px;"]),
                h = o.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant4styled__BannerEventBoxIconsContainer",
                    componentId: "sc-1tepxgl-10"
                })(["display:grid;grid-auto-flow:column;grid-auto-columns:min-content;gap:8px;align-items:center;"]),
                x = (0, o.Ay)(a.eF).withConfig({
                    displayName: "BannerEventBoxVariant4styled__BannerEventBoxStreamingIcon",
                    componentId: "sc-1tepxgl-11"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBoxStreamingIcon,
                        r = t.BannerEventBoxCompactStreamingIcon,
                        i = null != r ? r : n;
                    return (0, o.AH)(["color:", ";min-width:16px;"], null == i ? void 0 : i.iconColor)
                }),
                b = o.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant4styled__StatIconWrapper",
                    componentId: "sc-1tepxgl-12"
                })(["", "}"], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBoxStats,
                        r = t.BannerEventBoxCompactStats,
                        i = null != r ? r : n;
                    return (0, o.AH)(["svg{color:", ";}"], null == i ? void 0 : i.iconColor)
                })
        },
        21913: (e, t, n) => {
            n.d(t, {
                Tt: () => c,
                h4: () => g,
                _b: () => B
            });
            var r = n(19100),
                o = n(64968),
                i = n(131),
                a = n(33673),
                l = n(59349),
                d = n(24662),
                s = n(52554),
                c = d.Ay.span.withConfig({
                    displayName: "ZeroMarginstyled__ZeroMargin",
                    componentId: "sc-1fjhuff-0"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ZeroMargin;
                    return (0, d.AH)(["color:", ";", " background-color:", ";", ""], null == t ? void 0 : t.color, l.se.getClippedTextStyles(), null == t ? void 0 : t.background, l.se.getBorderStyles(t))
                }),
                u = (0, d.Ay)(s.Jg).withConfig({
                    displayName: "ZeroMarginstyled__ZeroMarginIcon",
                    componentId: "sc-1fjhuff-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ZeroMargin;
                    return (0, d.AH)(["color:", ";"], null == t ? void 0 : t.background)
                }),
                p = d.Ay.img.withConfig({
                    displayName: "ZeroMarginstyled__ZeroMarginImage",
                    componentId: "sc-1fjhuff-2"
                })([""]),
                y = n(29269),
                f = n(58999),
                m = n(31085),
                g = function(e) {
                    var t = e.tooltipStrategy,
                        n = e.tooltipPlacement,
                        l = e.children,
                        d = (0, a.Bp)().imageBucket,
                        s = r.V.options.useOptions("offerOptions"),
                        c = r.V.icons.useSnap().zeroMargin;
                    return (0, m.jsx)(i.wV, {
                        title: "zeroMarginMessage",
                        width: 300,
                        strategy: t,
                        placement: n,
                        children: (0, y.YW)({
                            zeroMargin: c,
                            singleOfferDisplay: s.singleOfferDisplay
                        }).with({
                            zeroMargin: y.P.string
                        }, function() {
                            return (0, m.jsx)(p, {
                                src: "".concat(d).concat(c),
                                loading: "lazy"
                            })
                        }).with({
                            singleOfferDisplay: f.lm.Icon
                        }, function() {
                            return (0, m.jsx)(u, {
                                iconName: "ZeroMargin"
                            })
                        }).otherwise(function() {
                            return l((0, m.jsx)(o.K, {
                                messageKey: "zeroMarginLabel"
                            }))
                        })
                    })
                };

            function v(e) {
                return v = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, v(e)
            }

            function h(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function x(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? h(Object(n), !0).forEach(function(t) {
                        b(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function b(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != v(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != v(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == v(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var B = function(e, t) {
                return {
                    ZeroMargin: x({
                        borderColor: "unset",
                        borderWidth: 0,
                        color: e.palette.primary.contrastText,
                        background: e.palette.primary.main,
                        borderRadius: 50
                    }, t.ZeroMargin)
                }
            }
        },
        27322: (e, t, n) => {
            n.d(t, {
                mZ: () => ne,
                Hp: () => $,
                le: () => le
            });
            var r = n(19100),
                o = n(14041),
                i = n(8671),
                a = n(41540),
                l = n(35696),
                d = n(5240),
                s = n(94135),
                c = n(17712),
                u = n(52045),
                p = n(64968),
                y = n(58999),
                f = n(37498),
                m = n(31085),
                g = function(e) {
                    var t = e.offer,
                        n = e.short,
                        r = (0, f.m)();
                    return null != r && r.typeId ? (0, m.jsx)(p.K, {
                        messageKey: v({
                            type: t.type,
                            short: n,
                            sportTypeId: r.typeId
                        })
                    }) : null
                },
                v = function(e) {
                    var t = e.type,
                        n = e.sportTypeId,
                        r = e.short,
                        o = void 0 !== r && r;
                    switch (t) {
                        case s.p4R.EarlyPayout:
                            switch (n) {
                                case y.de.Soccer:
                                    return o ? "shortEarlyPayoutSoccer" : "longEarlyPayoutSoccer";
                                case y.de.Basketball:
                                    return o ? "shortEarlyPayoutBasketball" : "longEarlyPayoutBasketball";
                                case y.de.Tennis:
                                    return o ? "shortEarlyPayoutTennis" : "longEarlyPayoutTennis";
                                case y.de.IceHockey:
                                    return o ? "shortEarlyPayoutIceHockey" : "longEarlyPayoutIceHockey";
                                case y.de.AmericanFootball:
                                    return o ? "shortEarlyPayoutAmFootball" : "longEarlyPayoutAmFootball";
                                case y.de.Baseball:
                                    return o ? "shortEarlyPayoutBaseball" : "longEarlyPayoutBaseball";
                                case y.de.RugbyUnion:
                                case y.de.RugbyLeague:
                                    return o ? "shortEarlyPayoutRugby" : "longEarlyPayoutRugby";
                                default:
                                    return o ? "shortearly-payout" : "longearly-payout"
                            }
                        case s.p4R.BoreDraw:
                            return o ? "shortbore-draw" : "longbore-draw";
                        case y.AX.Parlay:
                            return o ? "shortparlay" : "longparlay";
                        case y.AX.Teaser:
                            return o ? "shortteaser" : "longteaser";
                        case y.AX.EachWay:
                            return "hrEWLabel";
                        case s.p4R.Promo:
                            return "Promo";
                        case s.p4R.ZeroMargin:
                            return "zeroMarginLabel";
                        case s.p4R.EnhancedOdds:
                            return "enhancedMarketLabel";
                        case s.p4R.BlitzBet:
                            return "blitzBetLabel";
                        case s.p4R.BetBuilder:
                            return "betBuilderShort"
                    }
                },
                h = function(e) {
                    var t = e.offer,
                        n = e.useDelimiter,
                        r = (0, f.m)();
                    if (null == r || !r.typeId) return null;
                    var i = x(t, r.typeId);
                    return i ? (0, m.jsxs)(o.Fragment, {
                        children: [n ? ": " : null, (0, m.jsx)(p.K, {
                            messageKey: i.key,
                            values: i.values
                        })]
                    }) : null
                },
                x = function(e, t) {
                    switch (e.type) {
                        case s.p4R.EarlyPayout:
                            var n = function(e) {
                                switch (e) {
                                    case y.de.AmericanFootball:
                                        return "epAmFootball";
                                    case y.de.Baseball:
                                        return "epBaseball";
                                    case y.de.Basketball:
                                        return "epBasketball";
                                    case y.de.IceHockey:
                                        return "epIceHockey";
                                    case y.de.Soccer:
                                        return "epSoccer";
                                    case y.de.Tennis:
                                        return "epTennis";
                                    default:
                                        return
                                }
                            }(t);
                            return n ? {
                                key: n,
                                values: [e.parameter]
                            } : void 0;
                        case s.p4R.BoreDraw:
                            return {
                                key: "bdDescription"
                            };
                        case s.p4R.BetBuilder:
                            return {
                                key: "bet builder"
                            };
                        case s.p4R.ZeroMargin:
                        case s.p4R.Promo:
                        case s.p4R.EnhancedOdds:
                        case y.AX.Parlay:
                        case y.AX.Teaser:
                        case y.AX.EachWay:
                            return
                    }
                },
                b = n(24662),
                B = n(59349),
                w = n(52554),
                j = b.Ay.div.withConfig({
                    displayName: "Offersstyled__OfferWrapper",
                    componentId: "sc-4toq7d-0"
                })(["display:flex;align-items:center;"]),
                S = b.Ay.div.withConfig({
                    displayName: "Offersstyled__BetBuilderOfferContainer",
                    componentId: "sc-4toq7d-1"
                })(["white-space:nowrap;pointer-events:all;", ""], function(e) {
                    var t = e.theme.preset.BetBuilderOffer;
                    return (0, b.AH)(["", ";", ";", ";background:", ";"], B.se.getPaddingStyles(t), B.se.getBorderStyles(t), B.se.getTextStyles(t), null == t ? void 0 : t.background)
                }),
                O = b.Ay.div.withConfig({
                    displayName: "Offersstyled__OfferContainer",
                    componentId: "sc-4toq7d-2"
                })(["white-space:nowrap;pointer-events:all;", ""], function(e) {
                    var t = e.theme.preset.Offer;
                    return (0, b.AH)(["background:", ";color:", ";", " ", " ", ""], null == t ? void 0 : t.background, null == t ? void 0 : t.color, B.se.getPaddingStyles(t), B.se.getBorderStyles(t), B.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                C = b.Ay.div.withConfig({
                    displayName: "Offersstyled__OffersContainer",
                    componentId: "sc-4toq7d-3"
                })(["user-select:none;display:grid;gap:8px;align-items:center;width:max-content;z-index:14;max-width:300px;", ""], function(e) {
                    var t = e.theme.preset.ToolTip;
                    return (0, b.AH)(["background:", ";color:", ";", ";", ";", ";box-shadow:", ";"], null == t ? void 0 : t.background, null == t ? void 0 : t.color, B.se.getPaddingStyles(t), B.se.getBorderStyles(t), B.se.getFontStyles(null == t ? void 0 : t.font), null == t ? void 0 : t.boxShadow)
                }),
                k = (0, b.Ay)(w.Jg).withConfig({
                    displayName: "Offersstyled__GiftIcon",
                    componentId: "sc-4toq7d-4"
                })(["cursor:help;flex-shrink:0;pointer-events:all;", ""], function(e) {
                    var t = e.theme.preset.Offer;
                    return (0, b.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                E = (0, b.Ay)(w.Jg).withConfig({
                    displayName: "Offersstyled__BoreDrawIcon",
                    componentId: "sc-4toq7d-5"
                })(["cursor:help;flex-shrink:0;pointer-events:all;", ""], function(e) {
                    var t = e.theme.preset.Offer;
                    return (0, b.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                A = (0, b.Ay)(w.Jg).withConfig({
                    displayName: "Offersstyled__EarlyPayoutIcon",
                    componentId: "sc-4toq7d-6"
                })(["cursor:help;flex-shrink:0;pointer-events:all;", ""], function(e) {
                    var t = e.theme.preset.Offer;
                    return (0, b.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                _ = b.Ay.div.withConfig({
                    displayName: "Offersstyled__LabelContainer",
                    componentId: "sc-4toq7d-7"
                })(["display:flex;", ""], function(e) {
                    var t, n = e.theme.preset.Offer,
                        r = (0, B._h)(n).normalized;
                    return (0, b.AH)(["", " img{height:calc( ", " + ", " + ", " );}"], B.se.getFontStyles(null == n ? void 0 : n.font), (0, B.a0)(null == n || null === (t = n.font) || void 0 === t ? void 0 : t[4]), r.top, r.bottom)
                }),
                I = b.Ay.div.withConfig({
                    displayName: "Offersstyled__SeparateMultipleOffersContainer",
                    componentId: "sc-4toq7d-8"
                })(["display:flex;gap:8px;flex-wrap:wrap;"]),
                H = n(29269),
                P = function() {
                    return (0, m.jsx)(S, {
                        children: (0, m.jsx)(g, {
                            offer: {
                                type: s.p4R.BetBuilder
                            },
                            short: !1
                        })
                    })
                },
                N = n(13983),
                M = n(64191),
                V = n(21913);

            function T(e) {
                return T = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, T(e)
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

            function L(e) {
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

            function F(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return z(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? z(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var R = [s.p4R.EarlyPayout, s.p4R.BoreDraw, s.p4R.BetBuilder],
                $ = function(e) {
                    var t = e.offer,
                        n = e.showDescription,
                        s = e.short,
                        u = e.offerOptions,
                        p = e.allowedPlacements,
                        f = r.V.useSnap().resolutionType,
                        g = (0, N.tl)().widget,
                        v = r.V.options.useShortOfferTranslation({
                            offerType: t.type,
                            resolutionType: f,
                            widget: g,
                            defaultValue: Boolean(s)
                        }),
                        x = F((0, o.useState)(!1), 2),
                        b = x[0],
                        B = x[1],
                        w = (0, i.we)({
                            middleware: [(0, a.cY)(4), (0, a.BN)(), (0, a.RK)({
                                allowedPlacements: null != p ? p : ["bottom", "top"]
                            })]
                        }),
                        S = w.x,
                        O = w.y,
                        k = w.refs,
                        E = w.strategy,
                        A = (0, l.useHover)(function(e) {
                            var t = e.hovering;
                            B(Boolean(t))
                        }, {}),
                        _ = b && R.includes(t.type) && n && !u.hideOfferDescription.includes(t.type);
                    return (0, c.Ls)([k.floating], function() {
                        d.$0 && B(!1)
                    }), (0, m.jsxs)(o.Fragment, {
                        children: [(0, m.jsx)(j, L(L(L({}, A()), {}, {
                            ref: k.setReference
                        }, d.$0 && {
                            onClick: function(e) {
                                e.stopPropagation(), B(function(e) {
                                    return !e
                                })
                            }
                        }), {}, {
                            children: (0, H.YW)({
                                singleOfferDisplay: u.singleOfferDisplay,
                                type: t.type
                            }).with({
                                type: H.P.union(y.AX.Parlay, y.AX.EachWay, y.AX.Teaser)
                            }, function() {
                                return (0, m.jsx)(q, {
                                    offer: t,
                                    short: v
                                })
                            }).with({
                                singleOfferDisplay: y.lm.Label
                            }, function() {
                                return (0, m.jsx)(q, {
                                    offer: t,
                                    short: v
                                })
                            }).with({
                                singleOfferDisplay: y.lm.Icon
                            }, function() {
                                return (0, m.jsx)(U, {
                                    offer: t
                                })
                            }).otherwise(function() {
                                return null
                            })
                        })), _ ? (0, m.jsx)(C, {
                            ref: k.setFloating,
                            style: {
                                position: E,
                                top: null != O ? O : "",
                                left: null != S ? S : "",
                                whiteSpace: "break-spaces"
                            },
                            onClick: function(e) {
                                return e.stopPropagation()
                            },
                            children: (0, m.jsx)(h, {
                                offer: t,
                                useDelimiter: !1
                            })
                        }) : null]
                    })
                },
                q = function(e) {
                    var t = e.offer,
                        n = e.short;
                    return (0, H.YW)(t).with({
                        type: s.p4R.EnhancedOdds
                    }, function() {
                        return (0, m.jsx)(_, {
                            children: (0, m.jsx)(u.r, {})
                        })
                    }).with({
                        type: s.p4R.BetBuilder
                    }, function() {
                        return (0, m.jsx)(P, {})
                    }).otherwise(function() {
                        return (0, m.jsx)(O, {
                            children: (0, m.jsx)(g, {
                                offer: t,
                                short: Boolean(n)
                            })
                        })
                    })
                },
                U = function(e) {
                    var t = e.offer;
                    return (0, H.YW)(t).with({
                        type: s.p4R.EnhancedOdds
                    }, function() {
                        return (0, m.jsx)(_, {
                            children: (0, m.jsx)(u.r, {})
                        })
                    }).with({
                        type: s.p4R.BoreDraw
                    }, function() {
                        return (0, m.jsx)(E, {
                            iconName: "BD"
                        })
                    }).with({
                        type: s.p4R.ZeroMargin
                    }, function() {
                        return (0, m.jsx)(V.h4, {
                            children: function(e) {
                                return (0, m.jsx)(M.Tt, {
                                    children: e
                                })
                            }
                        })
                    }).with({
                        type: s.p4R.EarlyPayout
                    }, function() {
                        return (0, m.jsx)(A, {
                            iconName: "EP"
                        })
                    }).with({
                        type: s.p4R.BetBuilder
                    }, function() {
                        return (0, m.jsx)(P, {})
                    }).otherwise(function() {
                        return null
                    })
                };

            function Z(e) {
                return Z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Z(e)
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

            function G(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? K(Object(n), !0).forEach(function(t) {
                        Y(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : K(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Y(e, t, n) {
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

            function X(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return J(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? J(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function J(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Q = function(e) {
                    var t = e.short,
                        n = e.offers,
                        r = e.showDescription,
                        o = e.offerOptions,
                        i = e.allowedPlacements;
                    return (0, H.YW)(o).with({
                        multipleOfferDisplay: y.jl.Combined
                    }, function() {
                        return (0, m.jsx)(te, {
                            offers: n,
                            showDescription: r,
                            allowedPlacements: i
                        })
                    }).with({
                        multipleOfferDisplay: y.jl.Separate
                    }, function() {
                        return (0, m.jsx)(ee, {
                            short: t,
                            offers: n,
                            showDescription: r,
                            offerOptions: o
                        })
                    }).otherwise(function() {
                        return null
                    })
                },
                ee = function(e) {
                    var t = e.short,
                        n = e.offers,
                        r = e.showDescription,
                        o = e.offerOptions;
                    return (0, m.jsx)(I, {
                        children: n.map(function(e) {
                            return (0, m.jsx)($, {
                                short: t,
                                offer: e,
                                showDescription: r,
                                offerOptions: o
                            }, e.type)
                        })
                    })
                },
                te = function(e) {
                    var t = e.offers,
                        n = e.showDescription,
                        r = e.allowedPlacements,
                        s = X((0, o.useState)(!1), 2),
                        u = s[0],
                        p = s[1],
                        y = (0, i.we)({
                            middleware: [(0, a.cY)(4), (0, a.BN)(), (0, a.RK)({
                                allowedPlacements: null != r ? r : ["bottom", "top"]
                            })]
                        }),
                        f = y.x,
                        v = y.y,
                        x = y.refs,
                        b = y.strategy,
                        B = (0, l.useHover)(function(e) {
                            var t = e.hovering;
                            p(Boolean(t))
                        }, {});
                    return (0, c.Ls)([x.floating], function() {
                        d.$0 && p(!1)
                    }), (0, m.jsxs)(o.Fragment, {
                        children: [(0, m.jsx)(k, G(G({}, B()), {}, {
                            iconName: "Gift",
                            ref: x.setReference,
                            onClick: function(e) {
                                e.stopPropagation(), d.$0 && p(function(e) {
                                    return !e
                                })
                            }
                        })), u ? (0, m.jsx)(C, {
                            ref: x.setFloating,
                            style: {
                                position: b,
                                top: null != v ? v : "",
                                left: null != f ? f : ""
                            },
                            onClick: function(e) {
                                return e.stopPropagation()
                            },
                            children: t.map(function(e) {
                                return (0, m.jsxs)("div", {
                                    children: [(0, m.jsx)(g, {
                                        offer: e,
                                        short: !1
                                    }), n ? (0, m.jsx)(h, {
                                        offer: e,
                                        useDelimiter: !0
                                    }) : null]
                                }, e.type)
                            })
                        }) : null]
                    })
                },
                ne = function(e) {
                    var t = e.offers,
                        n = e.short,
                        o = e.showDescription,
                        i = void 0 === o || o,
                        a = e.skipHidingOffers,
                        l = e.allowedPlacements,
                        d = r.V.options.useOptions("offerOptions"),
                        s = a ? t : t.filter(function(e) {
                            return !(null != d && d.hideOffers.includes(e.type))
                        });
                    if (0 === s.length) return null;
                    if (1 === s.length) {
                        var c = s[0];
                        return (0, m.jsx)($, {
                            offer: c,
                            short: n,
                            showDescription: i,
                            offerOptions: d,
                            allowedPlacements: l
                        })
                    }
                    return (0, m.jsx)(Q, {
                        short: n,
                        offerOptions: d,
                        offers: s,
                        showDescription: i,
                        allowedPlacements: l
                    })
                };

            function re(e) {
                return re = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, re(e)
            }

            function oe(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ie(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? oe(Object(n), !0).forEach(function(t) {
                        ae(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : oe(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ae(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != re(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != re(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == re(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var le = function(e, t) {
                return {
                    Offer: ie({
                        borderWidth: 1,
                        borderColor: e.palette.grey[400],
                        borderRadius: e.shape.borderRadius,
                        color: e.palette.text.primary,
                        background: "transparent",
                        paddingVertical: e.spacing(0),
                        paddingHorizontal: e.spacing(.5),
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"]
                    }, t.Offer),
                    BetBuilderOffer: ie({
                        borderWidth: 0,
                        borderColor: e.palette.text.primary,
                        borderRadius: e.shape.borderRadius,
                        color: e.palette.common.white,
                        background: e.palette.text.primary,
                        paddingVertical: 2,
                        paddingHorizontal: 4,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "13px"]
                    }, t.BetBuilderOffer)
                }
            }
        },
        31453: (e, t, n) => {
            n.d(t, {
                sv: () => U,
                o6: () => ye,
                fd: () => he,
                jF: () => je
            });
            var r = n(14041),
                o = n(94135),
                i = n(41591),
                a = n(5240),
                l = n(8145),
                d = n(24662),
                s = n(59349),
                c = n(58999),
                u = n(131),
                p = n(52554),
                y = function(e) {
                    var t = e === c.TF.Default || e === c.TF.OddValueOnly || !e;
                    return (0, d.AH)(["", ""], t ? (0, d.AH)(["display:flex;justify-content:center;align-items:center;gap:8px;"]) : (0, d.AH)(["display:grid;text-align:center;align-items:center;grid-template-columns:1fr;"]))
                },
                f = d.Ay.div.withConfig({
                    displayName: "SpecialOddBoxstyled__SpecialOddBoxContainerMain",
                    componentId: "sc-ezq2fi-0"
                })(["cursor:pointer;user-select:none;", ""], function(e) {
                    var t = e.theme,
                        n = e.oddBoxVariant,
                        r = t.preset.SpecialOddBox;
                    return (0, d.AH)(["", " color:", ";background:", ";", " ", ";"], y(n), null == r ? void 0 : r.color, null == r ? void 0 : r.background, s.se.getPaddingStyles(r), s.se.getBorderStyles(r))
                }),
                m = (0, d.Ay)(u.eB.Header).withConfig({
                    displayName: "SpecialOddBoxstyled__SpecialOddBoxContainer",
                    componentId: "sc-ezq2fi-1"
                })(["cursor:pointer;user-select:none;", ""], function(e) {
                    var t = e.theme,
                        n = e.oddBoxVariant,
                        r = t.preset.SpecialOddBox;
                    return (0, d.AH)(["", " color:", ";background:", ";", " ", ";"], y(n), null == r ? void 0 : r.color, null == r ? void 0 : r.background, s.se.getPaddingStyles(r), s.se.getBorderStyles(r))
                }),
                g = d.Ay.div.withConfig({
                    displayName: "SpecialOddBoxstyled__SpecialOddBoxValue",
                    componentId: "sc-ezq2fi-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.SpecialOddBoxValue;
                    return (0, d.AH)(["", ""], s.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                v = (0, d.Ay)(u.eB.Options).withConfig({
                    displayName: "SpecialOddBoxstyled__SpecialOddBoxOptions",
                    componentId: "sc-ezq2fi-3"
                })(["display:grid;z-index:12;overflow:auto;", ";"], function(e) {
                    var t = e.theme.preset.SpecialOddBoxOptions;
                    return (0, d.AH)(["background:", ";gap:", ";", ";", ";box-shadow:", ";"], null == t ? void 0 : t.background, (0, s.o$)(null == t ? void 0 : t.spacing), s.se.getPaddingStyles(t), s.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                h = (0, d.Ay)(u.eB.Option).withConfig({
                    displayName: "SpecialOddBoxstyled__SpecialOddBoxOption",
                    componentId: "sc-ezq2fi-4"
                })(["", ";"], function(e) {
                    var t = e.theme.preset,
                        n = t.SpecialOddBoxOption,
                        r = t.SpecialOddBoxOptionHovered;
                    return (0, d.AH)(["color:", ";background:", ";", ";", ";", ";box-shadow:", ";text-shadow:", ";", ""], null == n ? void 0 : n.color, null == n ? void 0 : n.background, s.se.getPaddingStyles(n), s.se.getBorderStyles(n), s.se.getFontStyles(null == n ? void 0 : n.font), null == n ? void 0 : n.boxShadow, null == n ? void 0 : n.textShadow, !a.CN && (0, d.AH)(["@media (hover:hover) and (pointer:fine){:hover{box-shadow:", ";text-shadow:", ";color:", ";background:", ";}}"], null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.textShadow, null == r ? void 0 : r.color, null == r ? void 0 : r.background))
                }),
                x = d.Ay.div.withConfig({
                    displayName: "SpecialOddBoxstyled__SpecialOddBoxFilterWrapper",
                    componentId: "sc-ezq2fi-5"
                })(["position:relative;"]),
                b = (0, d.Ay)(p.Jg).withConfig({
                    displayName: "SpecialOddBoxstyled__SearchIcon",
                    componentId: "sc-ezq2fi-6"
                })(["position:absolute;", ""], function(e) {
                    var t = e.theme.preset.SpecialOddBoxFilterInput,
                        n = (0, s._h)(t).normalized;
                    return (0, d.AH)(["inset-block-start:", ";inset-inline-end:", ";color:", ";"], n.top, n.right, null == t ? void 0 : t.iconColor)
                }),
                B = function(e) {
                    var t = e.SpecialOddBoxFilterInputFocused;
                    return (0, d.AH)(["box-shadow:", ";color:", ";background:", ";border-color:", ";& + ", "{color:", ";}"], null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.color, null == t ? void 0 : t.background, null == t ? void 0 : t.borderColor, b, null == t ? void 0 : t.iconColor)
                },
                w = d.Ay.input.withConfig({
                    displayName: "SpecialOddBoxstyled__SpecialOddBoxFilterInput",
                    componentId: "sc-ezq2fi-7"
                })(["width:100%;outline:none;box-sizing:border-box;-webkit-appearance:none;", ""], function(e) {
                    var t, n = e.theme,
                        r = n.preset,
                        o = r.SpecialOddBoxFilterInput,
                        i = r.SpecialOddBoxFilterInputFocused;
                    return (0, d.AH)(["", " ", " box-shadow:", ";background:", ";color:", ";", " ", "::placeholder{color:", ";}:focus{", ";}", ""], s.se.getSizeStyles(o), s.se.getPaddingStyles(o), null == o ? void 0 : o.boxShadow, null == o ? void 0 : o.background, null == o ? void 0 : o.color, s.se.getBorderStyles(o), s.se.getFontStyles(null === (t = n.preset.BetReservationInput) || void 0 === t ? void 0 : t.font), null == o ? void 0 : o.color, B({
                        SpecialOddBoxFilterInputFocused: i
                    }), !a.CN && (0, d.AH)(["@media (hover:hover) and (pointer:fine){:hover{", ";}}"], B({
                        SpecialOddBoxFilterInputFocused: i
                    })))
                }),
                j = d.Ay.div.withConfig({
                    displayName: "SpecialOddBoxstyled__SpecialOddBoxFilterHelper",
                    componentId: "sc-ezq2fi-8"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.SpecialOddBoxOption,
                        r = t.SpecialOddBoxFilterHelper;
                    return (0, d.AH)(["color:", ";text-align:", ";text-transform:", ";text-shadow:", ";", ";", ";"], null == r ? void 0 : r.color, null == r ? void 0 : r.textAlign, null == r ? void 0 : r.textTransform, null == r ? void 0 : r.textShadow, s.se.getPaddingStyles(n), s.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                S = n(31085),
                O = function(e) {
                    var t = e.value,
                        n = (0, r.useContext)(l.gI).variants;
                    return (0, S.jsx)(f, {
                        oddBoxVariant: null == n ? void 0 : n.OddBox,
                        onClick: function(e) {
                            e.stopPropagation(), e.preventDefault()
                        },
                        children: (0, S.jsx)(g, {
                            children: t
                        })
                    })
                },
                C = d.Ay.div.withConfig({
                    displayName: "MarketBoxVariant0styled__MarketContainer",
                    componentId: "sc-1ed5k0t-0"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:repeat(auto-fit,minmax(0,1fr));", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, d.AH)(["grid-gap:", ";"], (0, s.o$)(null == t ? void 0 : t.spacing))
                }),
                k = n(3105),
                E = function(e) {
                    var t, n = e.market,
                        r = e.odds,
                        o = e.onOddSelect,
                        l = (0, k.kk)().showSpecialOddValue,
                        d = null !== (t = n.sn || n.sv) && void 0 !== t ? t : "",
                        s = Boolean(d && l);
                    return (0, S.jsxs)(C, {
                        children: [s ? (0, S.jsx)(O, {
                            value: d
                        }) : null, (0, a.Hc)(r, n.oddIds).map(function(e) {
                            return (0, S.jsx)(i.Z9, {
                                odd: e,
                                onOddSelect: function(e, t) {
                                    return o({
                                        odd: e,
                                        market: n
                                    }, t)
                                }
                            }, e.id)
                        })]
                    })
                },
                A = d.Ay.div.withConfig({
                    displayName: "MarketBoxVariant4styled__MarketContainer",
                    componentId: "sc-16m3paf-0"
                })(["display:grid;align-items:center;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, d.AH)(["grid-gap:", ";"], (0, s.o$)(null == t ? void 0 : t.spacing))
                }),
                _ = function(e) {
                    var t = e.market,
                        n = e.odds,
                        r = e.onOddSelect,
                        o = (0, a.Hc)(n, t.oddIds);
                    return (0, S.jsx)(A, {
                        children: o.map(function(e) {
                            return (0, S.jsx)(i.Z9, {
                                odd: e,
                                onOddSelect: function(e, n) {
                                    return r({
                                        odd: e,
                                        market: t
                                    }, n)
                                }
                            }, e.id)
                        })
                    })
                },
                I = n(53e3),
                H = n(17209);

            function P(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return N(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? N(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var M = function(e) {
                    var t = e.lines,
                        n = e.line,
                        o = e.setSpecialValue,
                        i = e.specialValue,
                        d = e.showSpecialOddValue,
                        s = void 0 === d || d,
                        c = e.specialName,
                        p = (0, H.WD)().translate,
                        y = (0, r.useContext)(l.gI).variants,
                        f = (0, k.kk)().showSpecialOddFilter,
                        B = P((0, r.useState)(""), 2),
                        O = B[0],
                        C = B[1];
                    if (0 === t.length || !s) return null;
                    var E = null != n ? n : {
                            id: 0,
                            sv: i,
                            sn: null == c ? void 0 : c.replace((0, a.fw)(c), i)
                        },
                        A = t.filter(function(e) {
                            var t;
                            return e.id !== E.id && (null === (t = e.sn) || void 0 === t ? void 0 : t.toLocaleLowerCase().includes(O.toLocaleLowerCase()))
                        }),
                        _ = t.length > 5 && f;
                    return (0, S.jsxs)(u.eB, {
                        showOptions: 0 !== A.length || "" !== O,
                        maxHeight: 400,
                        children: [(0, S.jsx)(m, {
                            oddBoxVariant: null == y ? void 0 : y.OddBox,
                            onClick: function(e) {
                                return e.stopPropagation()
                            },
                            children: (0, S.jsx)(g, {
                                children: E.sn
                            })
                        }), (0, S.jsxs)(v, {
                            style: {
                                width: "max-content"
                            },
                            children: [_ ? (0, S.jsxs)(x, {
                                onClick: function(e) {
                                    return e.stopPropagation()
                                },
                                children: [(0, S.jsx)(w, {
                                    value: O,
                                    placeholder: p("filterSpovPlaceholder"),
                                    onChange: function(e) {
                                        e.stopPropagation(), C(e.target.value)
                                    }
                                }), (0, S.jsx)(b, {
                                    iconName: "Search"
                                })]
                            }) : null, 0 === A.length ? (0, S.jsx)(j, {
                                children: p("filterSpovHelper")
                            }) : null, A.map(function(e) {
                                return (0, S.jsx)(h, {
                                    onClick: function(t) {
                                        var n;
                                        t.stopPropagation(), C(""), o(null !== (n = e.sv) && void 0 !== n ? n : "")
                                    },
                                    children: e.sn
                                }, e.id)
                            })]
                        })]
                    })
                },
                V = function(e) {
                    var t = e.line,
                        n = e.oddCount,
                        o = e.odds,
                        l = e.onOddSelect,
                        d = (0, a.Hc)(o, null == t ? void 0 : t.oddIds),
                        s = (0, r.useMemo)(function() {
                            return Array.from({
                                length: n
                            })
                        }, [n]);
                    return t ? d.map(function(e) {
                        return (0, S.jsx)(i.Z9, {
                            odd: e,
                            onOddSelect: function(e, n) {
                                return l({
                                    odd: e,
                                    market: t
                                }, n)
                            }
                        }, e.id)
                    }) : s.map(function(e, t) {
                        return (0, S.jsx)("div", {}, t)
                    })
                },
                T = d.Ay.div.withConfig({
                    displayName: "MarketBoxVariant5styled__MarketContainer",
                    componentId: "sc-yut708-0"
                })(["display:grid;align-items:center;", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, d.AH)(["grid-gap:", ";"], (0, s.o$)(null == t ? void 0 : t.spacing))
                }),
                D = d.Ay.div.withConfig({
                    displayName: "MarketBoxVariant5styled__OddsContainer",
                    componentId: "sc-yut708-1"
                })(["display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, d.AH)(["grid-gap:", ";"], (0, s.o$)(null == t ? void 0 : t.spacing))
                });

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return W(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? W(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function W(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var F = function(e) {
                    var t = e.market,
                        n = e.odds,
                        r = e.onOddSelect,
                        o = e.lines,
                        i = L((0, I.F2)({
                            market: t
                        }), 2),
                        l = i[0],
                        d = i[1],
                        s = o.find(function(e) {
                            return e.sv === l
                        });
                    return (0, S.jsxs)(T, {
                        style: {
                            gridTemplateColumns: a.Xb ? "1fr" : "max-content 3fr"
                        },
                        children: [(0, S.jsx)(M, {
                            lines: o,
                            line: s,
                            specialName: t.sn,
                            specialValue: l,
                            setSpecialValue: function(e) {
                                d(e)
                            }
                        }), (0, S.jsx)(D, {
                            children: (0, S.jsx)(V, {
                                oddCount: t.oddIds.length,
                                odds: n,
                                onOddSelect: r,
                                line: s
                            })
                        })]
                    })
                },
                z = d.Ay.div.withConfig({
                    displayName: "MarketBoxstyled__MarketBoxWithOddSelectorContainer",
                    componentId: "sc-ypxqza-0"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:1fr 50px;", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, d.AH)(["grid-gap:", ";"], (0, s.o$)(null == t ? void 0 : t.spacing))
                }),
                R = (0, d.Ay)(m).withConfig({
                    displayName: "MarketBoxstyled__OddBoxListHeader",
                    componentId: "sc-ypxqza-1"
                })([""]),
                $ = (0, d.Ay)(v).withConfig({
                    displayName: "MarketBoxstyled__OddBoxList",
                    componentId: "sc-ypxqza-2"
                })(["min-width:200px;overflow:auto;"]),
                q = d.Ay.div.withConfig({
                    displayName: "MarketBoxstyled__MarketBoxContainer",
                    componentId: "sc-ypxqza-3"
                })(["display:grid;align-items:end;", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, d.AH)(["row-gap:", ";"], (0, s.o$)(null == t ? void 0 : t.spacing))
                }),
                U = d.Ay.div.withConfig({
                    displayName: "MarketBoxstyled__AlternativeMarket",
                    componentId: "sc-ypxqza-4"
                })(["", ";"], function(e) {
                    var t, n, o, a, c = e.theme,
                        u = (0, r.useContext)(l.gI).variants,
                        p = c.preset.AlternativeMarket,
                        y = (0, i.te)(c, null == u ? void 0 : u.OddBox).OddBox;
                    return (0, d.AH)(["text-align:", ";text-transform:", ";background:", ";color:", ";", ";", ";", ";"], null !== (t = null == p ? void 0 : p.textAlign) && void 0 !== t ? t : "center", null == p ? void 0 : p.textTransform, null === (n = null != p ? p : y) || void 0 === n ? void 0 : n.background, null !== (o = null == p ? void 0 : p.color) && void 0 !== o ? o : null == y ? void 0 : y.color, s.se.getFontStyles(null !== (a = null == p ? void 0 : p.font) && void 0 !== a ? a : null == y ? void 0 : y.font), s.se.getPaddingStyles(null != p ? p : y), s.se.getBorderStyles(null != p ? p : y))
                }),
                Z = function(e) {
                    var t = e.market,
                        n = e.odds,
                        o = e.onOddSelect,
                        d = (0, r.useContext)(l.gI).variants,
                        s = n.get(t.oddIds[0]),
                        c = (0, a.Hc)(n, t.oddIds).filter(function(e) {
                            return e.id !== (null == s ? void 0 : s.id)
                        });
                    return s ? (0, S.jsxs)(z, {
                        children: [(0, S.jsx)(i.Z9, {
                            odd: s,
                            onOddSelect: function(e, n) {
                                return o({
                                    odd: e,
                                    market: t
                                }, n)
                            }
                        }, s.id), (0, S.jsxs)(u.eB, {
                            showOptions: c.length > 1,
                            maxHeight: 400,
                            children: [(0, S.jsx)(R, {
                                oddBoxVariant: null == d ? void 0 : d.OddBox,
                                onClick: function(e) {
                                    return e.stopPropagation()
                                }
                            }), (0, S.jsx)($, {
                                children: c.map(function(e) {
                                    return (0, S.jsx)(i.Z9, {
                                        odd: e,
                                        onOddSelect: function(e, n) {
                                            return o({
                                                odd: e,
                                                market: t
                                            }, n)
                                        }
                                    }, e.id)
                                })
                            })]
                        })]
                    }) : null
                };

            function K(e) {
                return K = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, K(e)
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

            function Y(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != K(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != K(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == K(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var X = function(e) {
                    return (0, S.jsx)(Z, function(e) {
                        for (var t = 1; t < arguments.length; t++) {
                            var n = null != arguments[t] ? arguments[t] : {};
                            t % 2 ? G(Object(n), !0).forEach(function(t) {
                                Y(e, t, n[t])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : G(Object(n)).forEach(function(t) {
                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                            })
                        }
                        return e
                    }({}, e))
                },
                J = d.Ay.div.withConfig({
                    displayName: "MarketBoxVariant1styled__MarketContainer",
                    componentId: "sc-f3i91q-0"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:repeat(auto-fit,minmax(0,1fr));", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, d.AH)(["grid-gap:", ";"], (0, s.o$)(null == t ? void 0 : t.spacing))
                });

            function Q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ee(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ee(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var te = function(e) {
                    var t = e.market,
                        n = e.odds,
                        r = e.onOddSelect,
                        o = e.lines,
                        i = (0, k.kk)().showSpecialOddValue,
                        a = Q((0, I.F2)({
                            market: t
                        }), 2),
                        l = a[0],
                        d = a[1],
                        s = o.find(function(e) {
                            return e.sv === l
                        });
                    return (0, S.jsxs)(J, {
                        children: [(0, S.jsx)(M, {
                            lines: o,
                            line: s,
                            specialName: t.sn,
                            specialValue: l,
                            showSpecialOddValue: i,
                            setSpecialValue: function(e) {
                                d(e)
                            }
                        }), (0, S.jsx)(V, {
                            oddCount: t.oddIds.length,
                            odds: n,
                            onOddSelect: r,
                            line: s
                        })]
                    })
                },
                ne = d.Ay.div.withConfig({
                    displayName: "MarketBoxVariant3styled__MarketContainer",
                    componentId: "sc-jai4ti-0"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:2fr 3fr;", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, d.AH)(["grid-gap:", ";"], (0, s.o$)(null == t ? void 0 : t.spacing))
                });

            function re(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return oe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ie = function(e) {
                var t = e.market,
                    n = e.odds,
                    r = e.onOddSelect,
                    o = e.lines,
                    i = re((0, I.F2)({
                        market: t
                    }), 2),
                    a = i[0],
                    l = i[1],
                    d = o.find(function(e) {
                        return e.sv === a
                    });
                return (0, S.jsxs)(ne, {
                    children: [(0, S.jsx)(M, {
                        lines: o,
                        line: d,
                        specialName: t.sn,
                        specialValue: a,
                        setSpecialValue: function(e) {
                            l(e)
                        }
                    }), d ? (0, S.jsx)(Z, {
                        market: d,
                        onOddSelect: r,
                        odds: n
                    }) : null]
                })
            };

            function ae(e) {
                return ae = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ae(e)
            }
            var le = ["variant", "market", "marketName"];

            function de(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function se(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? de(Object(n), !0).forEach(function(t) {
                        ce(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : de(Object(n)).forEach(function(t) {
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

            function ue(e) {
                return function(e) {
                    if (Array.isArray(e)) return pe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return pe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? pe(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ye = function(e) {
                var t, n = e.variant,
                    i = e.market,
                    a = e.marketName,
                    l = function(e, t) {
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
                    }(e, le),
                    d = (0, r.useMemo)(function() {
                        switch (n) {
                            case o.T39.ExtraLines:
                                return te;
                            case o.T39.Compact:
                                return X;
                            case o.T39.CompactExtraLines:
                                return ie;
                            case o.T39.AutoGrid:
                                return _;
                            case o.T39.AutoGridExtraLines:
                                return F;
                            case o.T39.Default:
                            default:
                                return E
                        }
                    }, [n]),
                    s = [i].concat(ue(null !== (t = i.lines) && void 0 !== t ? t : []));
                return (0, S.jsxs)(q, {
                    children: [a, (0, S.jsx)(d, se({
                        market: i,
                        lines: s
                    }, l))]
                })
            };

            function fe(e) {
                return fe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, fe(e)
            }

            function me(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ge(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? me(Object(n), !0).forEach(function(t) {
                        ve(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : me(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ve(e, t, n) {
                return (t = function(e) {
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
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var he = function(e, t) {
                return {
                    MarketBox: ge({
                        spacing: e.spacing()
                    }, t.MarketBox),
                    MarketBoxWrapper: ge({
                        spacing: e.spacing()
                    }, t.MarketBoxWrapper),
                    TotoScore: ge({
                        borderColor: e.palette.primary.light,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        background: e.palette.primary.light,
                        color: e.palette.primary.contrastText,
                        font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "17px"],
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing()
                    }, t.TotoScore),
                    AlternativeMarket: ge({
                        borderColor: e.palette.grey.A100,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        background: e.palette.grey.A100,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        paddingVertical: e.spacing(.5),
                        paddingHorizontal: e.spacing(.5)
                    }, t.AlternativeMarket),
                    LiveAlternativeMarket: ge({
                        borderColor: e.palette.grey.A100,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        background: e.palette.grey.A100,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        paddingVertical: e.spacing(.5),
                        paddingHorizontal: e.spacing(.5)
                    }, t.AlternativeMarket),
                    LiveStreamingAlternativeMarket: ge({
                        borderColor: e.palette.grey.A100,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        background: e.palette.grey.A100,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        paddingVertical: e.spacing(.5),
                        paddingHorizontal: e.spacing(.5)
                    }, t.AlternativeMarket)
                }
            };

            function xe(e) {
                return xe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, xe(e)
            }

            function be(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Be(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? be(Object(n), !0).forEach(function(t) {
                        we(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : be(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function we(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != xe(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != xe(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == xe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var je = function(e, t) {
                return {
                    SpecialOddBox: Be({
                        textShadow: void 0,
                        boxShadow: void 0,
                        borderWidth: 1,
                        borderRadius: e.shape.borderRadius,
                        borderColor: e.palette.grey.A100,
                        background: e.palette.background.paper,
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(0),
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.SpecialOddBox),
                    SpecialOddBoxValue: Be({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.SpecialOddBoxValue),
                    SpecialOddBoxOption: Be({
                        borderWidth: 0,
                        borderRadius: e.shape.borderRadius,
                        borderColor: "unset",
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(),
                        color: e.palette.text.primary,
                        background: e.palette.background.default,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.SpecialOddBoxOption),
                    SpecialOddBoxOptionHovered: Be({
                        color: e.palette.primary.contrastText,
                        background: e.palette.primary.main
                    }, t.SpecialOddBoxOptionHovered),
                    SpecialOddBoxOptions: Be({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: e.shape.borderRadius,
                        background: e.palette.background.default,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: e.spacing(.5),
                        spacing: 1,
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)"
                    }, t.SpecialOddBoxOptions),
                    SpecialOddBoxFilterInput: Be(Be({}, s.cH), {}, {
                        background: "#eaeaeb",
                        borderColor: "#F3F3F4",
                        borderRadius: 2 * e.shape.borderRadius,
                        borderWidth: 1,
                        color: e.palette.common.black,
                        errorColor: e.palette.error.main,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing()
                    }, t.SpecialOddBoxFilterInput),
                    SpecialOddBoxFilterInputFocused: Be({
                        background: "white",
                        borderColor: e.palette.primary.main,
                        color: "currentColor"
                    }, t.SpecialOddBoxFilterInputFocused),
                    SpecialOddBoxFilterHelper: Be({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        textShadow: "unset",
                        textAlign: "center",
                        textTransform: "capitalize",
                        color: "currentColor"
                    }, t.SpecialOddBoxFilterHelper)
                }
            }
        },
        31626: (e, t, n) => {
            n.d(t, {
                wp: () => y,
                L0: () => h
            });
            var r = n(64968),
                o = n(59349),
                i = n(24662),
                a = i.Ay.div.withConfig({
                    displayName: "BookedLiveIndicatorstyled__BookedLiveIndicatorContainer",
                    componentId: "sc-dm8eaz-0"
                })(["white-space:nowrap;", ""], function(e) {
                    var t = e.theme.preset.BookedLiveIndicator;
                    return (0, i.AH)(["", " background:", ";color:", ";text-transform:", ";", " ", ""], o.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, o.se.getBorderStyles(t), o.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                l = i.Ay.img.attrs({
                    draggable: !1
                }).withConfig({
                    displayName: "BookedLiveIndicatorstyled__BookedLiveIndicatorImage",
                    componentId: "sc-dm8eaz-1"
                })(["", ""], o.se.getSizeStyles({
                    width: 16,
                    height: 16
                })),
                d = n(19100),
                s = n(14041),
                c = n(31085);

            function u(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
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
            var y = function() {
                var e = d.V.options.useOptions("iconOverrideOptions"),
                    t = u((0, s.useState)(!1), 2),
                    n = t[0],
                    o = t[1];
                return !n && null != e && e.iconName.bookedLive ? (0, c.jsx)(l, {
                    src: e.iconName.bookedLive,
                    loading: "lazy",
                    alt: "booked live",
                    onError: function() {
                        return o(!0)
                    }
                }) : (0, c.jsx)(a, {
                    children: (0, c.jsx)(r.K, {
                        messageKey: "Live"
                    })
                })
            };

            function f(e) {
                return f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, f(e)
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

            function g(e) {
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
                        if ("object" != f(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != f(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == f(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var h = function(e, t) {
                return {
                    BookedLiveIndicator: g({
                        font: [e.typography.fontFamily, 10, e.typography.fontStyleNormal, e.typography.fontWeightBold, "12px"],
                        color: e.palette.text.primary,
                        borderRadius: e.shape.borderRadius,
                        borderColor: e.palette.text.primary,
                        borderWidth: 1,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: e.spacing(0),
                        textTransform: "uppercase",
                        background: "transparent"
                    }, t.BookedLiveIndicator)
                }
            }
        },
        35475: (e, t, n) => {
            n.d(t, {
                d5: () => h
            });
            var r = n(14041),
                o = n(3105),
                i = n(24662),
                a = n(59349),
                l = i.Ay.div.withConfig({
                    displayName: "EventBoxLiveTimestyles__LiveTimeContainer",
                    componentId: "sc-6lo6zl-0"
                })(["display:flex;gap:4px;", ""], function(e) {
                    var t = e.theme.preset.EventBoxLiveTime;
                    return (0, i.AH)(["", ";", ";"], a.se.getTextStyles(t), a.se.getClippedTextStyles())
                }),
                d = i.Ay.div.withConfig({
                    displayName: "EventBoxLiveTimestyles__LiveTimePeriodContainer",
                    componentId: "sc-6lo6zl-1"
                })([""]),
                s = n(51357),
                c = n(31085);

            function u(e) {
                return u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, u(e)
            }
            var p = ["ls", "lst", "rt", "rtp", "liveTime"];

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return f(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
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

            function g(e) {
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
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var h = function(e) {
                    var t = e.ls,
                        n = e.lst,
                        r = e.rt,
                        i = e.rtp,
                        a = e.liveTime,
                        s = function(e, t) {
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
                        }(e, p),
                        u = i || r;
                    return (0, o.kk)().showEventTimer ? u ? (0, c.jsxs)(l, g(g({}, s), {}, {
                        children: [i ? (0, c.jsx)(d, {
                            children: null != t ? t : a
                        }) : null, (0, c.jsx)(x, {
                            endDate: u
                        })]
                    })) : (0, c.jsx)(l, g(g({}, s), {}, {
                        children: n ? (0, c.jsx)(b, {
                            lst: n
                        }) : a
                    })) : (0, c.jsx)(l, g(g({}, s), {}, {
                        children: a
                    }))
                },
                x = function(e) {
                    var t = e.endDate,
                        n = y((0, r.useState)(new Date(t).getTime() - Date.now()), 2),
                        o = n[0],
                        i = n[1];
                    return (0, r.useEffect)(function() {
                        var e;
                        return t && (e = setInterval(function() {
                                i(function(e) {
                                    return Math.max(0, e - 1e3)
                                })
                            }, 1e3)),
                            function() {
                                return clearInterval(e)
                            }
                    }, [t]), (0, s.jq)(new Date(Date.now() - o))
                },
                b = function(e) {
                    var t = e.lst,
                        n = (0, o.kk)().showEventTimer,
                        i = (0, r.useRef)(null),
                        a = y((0, r.useState)((0, s.jq)(t)), 2),
                        l = a[0],
                        d = a[1];
                    return (0, r.useEffect)(function() {
                        return t && n && (i.current = window.setInterval(function() {
                                d((0, s.jq)(t))
                            }, 1e3)),
                            function() {
                                i.current && (d((0, s.jq)(t)), window.clearInterval(i.current))
                            }
                    }, [t, n]), (0, c.jsx)(c.Fragment, {
                        children: l
                    })
                }
        },
        37498: (e, t, n) => {
            n.d(t, {
                w: () => i,
                m: () => a
            });
            var r = n(14041),
                o = (0, r.createContext)(void 0),
                i = o.Provider,
                a = function() {
                    return (0, r.useContext)(o)
                }
        },
        52045: (e, t, n) => {
            n.d(t, {
                r: () => u
            });
            var r = n(19100),
                o = n(131),
                i = n(33673),
                a = n(24662),
                l = n(52554),
                d = a.Ay.img.withConfig({
                    displayName: "EnhancedMarketLabelstyled__EnhancedMarketLabelImage",
                    componentId: "sc-oiegw5-0"
                })([""]),
                s = (0, a.Ay)(l.Jg).withConfig({
                    displayName: "EnhancedMarketLabelstyled__EnhancedOddsIcon",
                    componentId: "sc-oiegw5-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxCompetitor;
                    return (0, a.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                c = n(31085),
                u = function(e) {
                    var t = e.tooltipStrategy,
                        n = e.tooltipPlacement,
                        a = (0, i.Bp)().imageBucket,
                        l = r.V.icons.useSnap().enhancedOdds;
                    return (0, c.jsx)(o.wV, {
                        title: "enhancedMarketMessage",
                        width: 300,
                        strategy: t,
                        placement: n,
                        children: l ? (0, c.jsx)(d, {
                            src: "".concat(a).concat(l),
                            loading: "lazy"
                        }) : (0, c.jsx)(s, {
                            iconName: "EnhancedOdds"
                        })
                    })
                }
        },
        53e3: (e, t, n) => {
            n.d(t, {
                LD: () => Xe,
                Ee: () => rt,
                Az: () => L,
                VC: () => T,
                vh: () => M,
                F2: () => V,
                JS: () => H,
                i8: () => I,
                x6: () => N
            });
            var r = n(14041),
                o = n(58999),
                i = n(8145),
                a = n(5240),
                l = n(38089),
                d = n(74617),
                s = n(17712),
                c = n(96858);

            function u(e) {
                return u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, u(e)
            }

            function p(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!n) {
                    if (Array.isArray(e) || (n = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return y(e, t);
                                var n = {}.toString.call(e).slice(8, -1);
                                return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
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
                    l = !1;
                return {
                    s: function() {
                        n = n.call(e)
                    },
                    n: function() {
                        var e = n.next();
                        return a = e.done, e
                    },
                    e: function(e) {
                        l = !0, i = e
                    },
                    f: function() {
                        try {
                            a || null == n.return || n.return()
                        } finally {
                            if (l) throw i
                        }
                    }
                }
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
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

            function m(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? f(Object(n), !0).forEach(function(t) {
                        g(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function g(e, t, n) {
                return (t = function(e) {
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
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var v = {
                    1: [1, 10, 18, 29]
                },
                h = function(e, t) {
                    var n = new Map(e.map(function(e) {
                        return [e.typeId, e]
                    }));
                    return t.reduce(function(e, t) {
                        var r = n.get(t);
                        return r && e.push(r), e
                    }, [])
                },
                x = function(e, t) {
                    return e.slice(0, t).map(function(e) {
                        return e.typeId
                    })
                },
                b = n(37498),
                B = n(31085);

            function w(e) {
                return w = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, w(e)
            }

            function j(e, t, n) {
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

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || C(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e) {
                return function(e) {
                    if (Array.isArray(e)) return k(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || C(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                if (e) {
                    if ("string" == typeof e) return k(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(e, t) : void 0
                }
            }

            function k(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var E = (0, r.createContext)(null),
                A = function(e) {
                    var t = e.children,
                        n = e.headers,
                        o = e.showHeaderMarkets,
                        i = e.isAmerican,
                        d = (0, r.useRef)(function(e) {
                            var t = e.isAmerican,
                                n = e.showHeaderMarkets,
                                r = e.headers;
                            return (0, l.vt)(function(e, o) {
                                return {
                                    headers: r,
                                    headerCount: 3,
                                    headerIds: x(r, 3),
                                    specialValues: {},
                                    specialValuesByMarkets: {},
                                    showHeaderMarkets: n,
                                    isAmerican: t,
                                    enabledExtraHeaderMarkets: !1,
                                    computed: {
                                        get selectedHeaders() {
                                            var e = o(),
                                                t = e.isAmerican,
                                                n = e.headers,
                                                r = e.showHeaderMarkets,
                                                i = e.headerIds;
                                            return t ? n.slice(0, 3) : r ? h(n, i) : 0 !== n.length ? [n[0]] : []
                                        },
                                        get otherHeaders() {
                                            return o().headers.filter(function(e) {
                                                return !o().headerIds.includes(e.typeId)
                                            })
                                        }
                                    },
                                    actions: {
                                        getUpdatedSpecialValues: function(e) {
                                            var t, n = m({}, o().specialValues),
                                                r = p(o().computed.selectedHeaders);
                                            try {
                                                var i = function() {
                                                    var r, o = t.value;
                                                    if (!o.specialOdd) return 1;
                                                    var i = e.find(function(e) {
                                                            return e.typeId === o.typeId
                                                        }),
                                                        a = n[o.typeId];
                                                    !i || !a || null !== (r = i.specialOdd) && void 0 !== r && null !== (r = r.av) && void 0 !== r && r.includes(a) || delete n[o.typeId]
                                                };
                                                for (r.s(); !(t = r.n()).done;) i()
                                            } catch (a) {
                                                r.e(a)
                                            } finally {
                                                r.f()
                                            }
                                            return n
                                        },
                                        setHeaders: function(t) {
                                            var n = t.map(function(e) {
                                                    return e.typeId
                                                }),
                                                r = x(t, o().headerCount),
                                                i = !o().headerIds.every(function(e) {
                                                    return n.includes(e)
                                                }) || o().headerIds.length !== r.length;
                                            e(m({
                                                headers: t,
                                                specialValues: o().actions.getUpdatedSpecialValues(t)
                                            }, i && {
                                                headerIds: r
                                            }))
                                        },
                                        setShowHeaderMarkets: function(t) {
                                            e({
                                                showHeaderMarkets: t
                                            })
                                        },
                                        setEnabledExtraHeaderMarkets: function(t) {
                                            e({
                                                enabledExtraHeaderMarkets: t
                                            })
                                        },
                                        setHeaderCount: function(t) {
                                            o().headerCount !== t && e({
                                                headerCount: t,
                                                headerIds: x(o().headers, t)
                                            })
                                        },
                                        setHeader: function(t, n) {
                                            var r = o().headerIds.slice();
                                            r.splice(n, 1, t), e({
                                                headerIds: r
                                            })
                                        },
                                        setSpecialValue: function(t, n) {
                                            for (var r = m({}, o().specialValuesByMarkets), i = 0, a = Object.keys(r); i < a.length; i++) {
                                                var l = a[i];
                                                l.includes(n.toString()) && delete r[l]
                                            }
                                            e(function(e) {
                                                return {
                                                    specialValues: m(m({}, e.specialValues), {}, g({}, n.toString(), t)),
                                                    specialValuesByMarkets: r
                                                }
                                            })
                                        },
                                        setSpecialValueByMarket: function(t, n) {
                                            e(function(e) {
                                                return {
                                                    specialValuesByMarkets: m(m({}, e.specialValuesByMarkets), {}, g({}, n, t))
                                                }
                                            })
                                        },
                                        getMarketsByHeaders: function(e) {
                                            var t = e.markets,
                                                n = e.marketIds,
                                                r = e.selectedHeaders,
                                                i = o(),
                                                l = i.showHeaderMarkets,
                                                d = i.isAmerican,
                                                s = (0, a.Hc)(t, n);
                                            if (!l && !d) {
                                                var c, u = p(r);
                                                try {
                                                    var y, f = function() {
                                                        var e = c.value,
                                                            t = s.find(function(t) {
                                                                return t.typeId === e.typeId
                                                            });
                                                        if (t) return {
                                                            v: [m(m({}, t), !e.specialOdd && !t.variant && {
                                                                sv: void 0,
                                                                sn: void 0
                                                            })]
                                                        }
                                                    };
                                                    for (u.s(); !(c = u.n()).done;)
                                                        if (y = f()) return y.v
                                                } catch (b) {
                                                    u.e(b)
                                                } finally {
                                                    u.f()
                                                }
                                                return []
                                            }
                                            var g, v = [],
                                                h = p(r);
                                            try {
                                                var x = function() {
                                                    var e = g.value,
                                                        t = s.find(function(t) {
                                                            return t.typeId === e.typeId
                                                        });
                                                    t ? v.push(m(m({}, t), !e.specialOdd && !t.variant && {
                                                        sv: void 0,
                                                        sn: void 0
                                                    })) : v.push({
                                                        typeId: 0,
                                                        id: 0,
                                                        sportMarketId: 0,
                                                        isMB: !1,
                                                        name: "",
                                                        oddIds: []
                                                    })
                                                };
                                                for (h.s(); !(g = h.n()).done;) x()
                                            } catch (b) {
                                                h.e(b)
                                            } finally {
                                                h.f()
                                            }
                                            return v
                                        }
                                    }
                                }
                            })
                        }({
                            isAmerican: i,
                            showHeaderMarkets: o,
                            headers: n
                        }));
                    return (0, r.useEffect)(function() {
                        d.current.setState({
                            isAmerican: i
                        })
                    }, [i]), (0, r.useEffect)(function() {
                        (0, a.bD)(d.current.getState().headers, n) || d.current.getState().actions.setHeaders(n)
                    }, [n]), (0, B.jsx)(E.Provider, {
                        value: d.current,
                        children: t
                    })
                },
                _ = function() {
                    var e = (0, r.useContext)(E);
                    if (!e) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    return (0, l.Pj)(e, function(e) {
                        return e.actions
                    })
                },
                I = function() {
                    var e = (0, r.useContext)(E);
                    if (!e) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    return (0, l.Pj)(e, function(e) {
                        return 0 !== e.computed.selectedHeaders.length ? e.computed.selectedHeaders.length : 1
                    })
                },
                H = function() {
                    var e = (0, r.useContext)(E);
                    if (!e) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    return (0, l.Pj)(e, function(e) {
                        return e.computed.selectedHeaders
                    })
                },
                P = function() {
                    var e = (0, r.useContext)(E);
                    if (!e) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    return (0, l.Pj)(e, function(e) {
                        return e.computed.otherHeaders
                    })
                },
                N = function() {
                    var e = (0, r.useContext)(E),
                        t = (0, b.m)();
                    if (!e) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    return t && Object.keys(v).map(Number).includes(t.typeId) ? (0, l.Pj)(e, function(e) {
                        return [e.computed.selectedHeaders[0]].concat(O(e.headers.filter(function(n) {
                            return v[t.typeId].includes(n.typeId) && n.typeId !== e.computed.selectedHeaders[0].typeId
                        })))
                    }) : (0, l.Pj)(e, function(e) {
                        return e.computed.selectedHeaders
                    })
                },
                M = function() {
                    var e = (0, r.useContext)(E);
                    if (!e) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    return (0, l.Pj)(e, function(e) {
                        return e.actions.getMarketsByHeaders
                    })
                },
                V = function(e) {
                    var t = e.market,
                        n = (0, r.useContext)(E);
                    if (!n) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    var o = "".concat(t.id, "_").concat(t.typeId);
                    return (0, c.n)(n, function(e) {
                        var n, r;
                        return [null !== (n = null !== (r = e.specialValuesByMarkets[o]) && void 0 !== r ? r : e.specialValues[t.typeId]) && void 0 !== n ? n : t.sv, function(t) {
                            e.actions.setSpecialValueByMarket(t, o)
                        }]
                    }, d.x)
                },
                T = function() {
                    var e = (0, r.useContext)(E);
                    if (!e) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    return (0, l.Pj)(e, function(e) {
                        return [e.enabledExtraHeaderMarkets, e.actions.setEnabledExtraHeaderMarkets]
                    })
                },
                D = function() {
                    if (!(0, r.useContext)(E)) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    var e = (0, s.sg)(),
                        t = e.type,
                        n = e.ref,
                        a = _().setHeaderCount,
                        l = S(T(), 2),
                        d = (l[0], l[1]),
                        c = (0, r.useContext)(i._D),
                        u = c.headerCountTablet,
                        p = c.headerCountDesktop;
                    return (0, r.useEffect)(function() {
                        var e = j(j(j({}, o.Hw.Mobile, 1), o.Hw.Tablet, u), o.Hw.Desktop, p);
                        a(e[t]), t !== o.Hw.Mobile && d(!1)
                    }, [p, u, a, d, t]), {
                        ref: n,
                        type: t
                    }
                },
                L = function() {
                    if (!(0, r.useContext)(E)) throw new Error("Missing HeaderMarketContext.Provider in the tree");
                    var e = H(),
                        t = N();
                    return S(T(), 1)[0] ? t : e
                },
                W = n(3105),
                F = n(19100),
                z = n(131),
                R = n(24662),
                $ = n(59349);

            function q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return U(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? U(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Z = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsstyled__AdjustableHeaderMarketsContainer",
                    componentId: "sc-hj6lgj-0"
                })(["", ""], function(e) {
                    var t, n = e.theme,
                        r = e.$offset,
                        o = n.preset,
                        i = o.ChampionshipList,
                        a = o.HeaderMarkets,
                        l = o.Overlay,
                        d = (0, $._h)(i).normalized,
                        s = q(r, 1)[0];
                    return (0, R.AH)(["background:", ";box-shadow:", ";", ";&[data-sticky='true']{position:sticky;top:", ";z-index:2;isolation:isolate;}&[data-adjust-width='true']{padding:0 calc(calc(", " * 2) + ", ");}"], null == a ? void 0 : a.background, null == a ? void 0 : a.boxShadow, $.se.getBorderStyles(a), (0, $.o$)(null !== (t = null != s ? s : null == l ? void 0 : l.insetTop) && void 0 !== t ? t : 0), (0, $.o$)(null == i ? void 0 : i.borderWidth), d.left)
                }),
                K = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsstyled__HeaderMarketContainer",
                    componentId: "sc-hj6lgj-2"
                })(["display:grid;grid-gap:4px;"]),
                G = (0, R.Ay)(z.eB.Header).withConfig({
                    displayName: "HeaderMarketsstyled__HeaderMarketSelectMenuHeader",
                    componentId: "sc-hj6lgj-3"
                })(["width:100%;display:grid;grid-template-columns:1fr 20px;place-items:center;user-select:none;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.ActiveHeaderMarket,
                        r = t.ActiveHeaderMarketHovered,
                        o = t.ActiveHeaderMarketDisabled,
                        i = t.HeaderMarket;
                    return (0, R.AH)(["", ";", ";"], $.se.getButtonStyles({
                        common: n,
                        hovered: r,
                        disabled: o
                    }), $.se.getPaddingStyles(i))
                }),
                Y = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsstyled__HeaderMarketSelectedName",
                    componentId: "sc-hj6lgj-4"
                })(["width:100%;", ""], function(e) {
                    var t = e.theme.preset.ActiveHeaderMarket;
                    return (0, R.AH)(["text-align:", ";"], null == t ? void 0 : t.textAlign)
                }),
                X = (0, R.Ay)(z.eB.Options).withConfig({
                    displayName: "HeaderMarketsstyled__HeaderMarketSelectMenuOptions",
                    componentId: "sc-hj6lgj-5"
                })(["display:grid;z-index:2;", ""], function(e) {
                    var t = e.theme.preset.AvailableHeaderMarkets;
                    return (0, R.AH)(["gap:", ";background:", ";", ";", ";box-shadow:", ";"], (0, $.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, $.se.getPaddingStyles(t), $.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                J = (0, R.Ay)(z.eB.Option).withConfig({
                    displayName: "HeaderMarketsstyled__HeaderMarketSelectMenuOption",
                    componentId: "sc-hj6lgj-6"
                })(["cursor:pointer;text-align:start;", ";"], function(e) {
                    var t = e.theme.preset,
                        n = t.HeaderMarketHovered,
                        r = t.HeaderMarket;
                    return (0, R.AH)(["", ";"], $.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                Q = function(e) {
                    var t = e.header,
                        n = e.otherHeaders,
                        r = e.onHeaderSelect,
                        o = e.optionsStyles,
                        i = e.disabled;
                    return (0, B.jsxs)(z.eB, {
                        showOptions: 0 !== n.length,
                        disabled: Boolean(i),
                        children: [(0, B.jsx)(G, {
                            children: (0, B.jsx)(Y, {
                                children: t.name
                            })
                        }), (0, B.jsx)(X, {
                            style: o,
                            children: n.slice().map(function(e) {
                                return (0, B.jsx)(J, {
                                    onClick: function() {
                                        return r(e)
                                    },
                                    children: e.name
                                }, e.typeId)
                            })
                        })]
                    })
                },
                ee = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant0styled__HeaderMarketsSelectorContainer",
                    componentId: "sc-kgl46t-0"
                })(["display:grid;gap:16px;grid-template-columns:2fr ", "fr;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) ", "fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);}", ""], function(e) {
                    return e.headerCount
                }, o.Hw.Tablet, function(e) {
                    return e.headerCount
                }, o.Hw.Mobile, function(e) {
                    var t = e.theme.preset,
                        n = t.EventBox,
                        r = t.HeaderMarkets;
                    return (0, R.AH)(["", ""], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal,
                        paddingVertical: null == r ? void 0 : r.paddingVertical
                    }))
                }),
                te = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant0styled__HeaderMarketsSelectorWrapper",
                    componentId: "sc-kgl46t-1"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme,
                        n = e.headerCount,
                        r = e.showEventDetails,
                        o = t.preset,
                        i = o.EventList,
                        a = o.EventBoxDetailsButton;
                    return (0, R.AH)(["grid-column-gap:", ";&[data-is-mobile='true']{grid-template-columns:1fr;}grid-template-columns:", ";"], (0, $.o$)(null == i ? void 0 : i.columnSpacing), "repeat(".concat(n, ", 1fr)").concat(r ? " ".concat((0, $.o$)(null == a ? void 0 : a.width)) : ""))
                }),
                ne = function() {
                    var e = H(),
                        t = P(),
                        n = _().setHeader;
                    return (0, B.jsx)(r.Fragment, {
                        children: e.map(function(e, r) {
                            return (0, B.jsx)(Q, {
                                header: e,
                                onHeaderSelect: function(e) {
                                    return n(e.typeId, r)
                                },
                                otherHeaders: t
                            }, e.typeId)
                        })
                    })
                },
                re = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant1styled__HeaderMarketsSelectorContainer",
                    componentId: "sc-14yjsxb-0"
                })(["display:grid;gap:16px;grid-template-columns:2fr ", "fr;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) ", "fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);}", ""], function(e) {
                    return e.headerCount
                }, o.Hw.Tablet, function(e) {
                    return e.headerCount
                }, o.Hw.Mobile, function(e) {
                    var t = e.theme.preset,
                        n = t.EventBox,
                        r = t.HeaderMarkets;
                    return (0, R.AH)(["", ""], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal,
                        paddingVertical: null == r ? void 0 : r.paddingVertical
                    }))
                }),
                oe = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant1styled__HeaderMarketsSelectorWrapper",
                    componentId: "sc-14yjsxb-1"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme,
                        n = e.headerCount,
                        r = e.isMobile,
                        o = e.showEventDetails,
                        i = t.preset,
                        a = i.EventList,
                        l = i.EventBoxDetailsButton;
                    return (0, R.AH)(["grid-column-gap:", ";grid-template-columns:", ";"], (0, $.o$)(null == a ? void 0 : a.columnSpacing), r ? "1fr" : "repeat(".concat(n, ", 1fr)").concat(o ? " ".concat((0, $.o$)(null == l ? void 0 : l.width)) : ""))
                }),
                ie = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant1styled__HeaderMarketNames",
                    componentId: "sc-14yjsxb-2"
                })(["display:grid;", ""], function(e) {
                    var t, n = e.theme,
                        r = e.oddCount,
                        o = n.preset,
                        i = o.MarketBox,
                        a = o.HeaderMarket;
                    return (0, R.AH)(["grid-template-columns:repeat(", ",1fr);gap:", ";min-height:", ";"], r, (0, $.o$)(null == i ? void 0 : i.spacing), (0, $.Bc)(null == a || null === (t = a.font) || void 0 === t ? void 0 : t[4]))
                }),
                ae = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant1styled__HeaderMarketName",
                    componentId: "sc-14yjsxb-3"
                })(["display:flex;align-items:center;justify-content:center;text-align:center;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.HeaderMarket,
                        r = t.HeaderMarketsOddNames;
                    return (0, R.AH)(["", ";color:", ";", ";"], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal
                    }), null == r ? void 0 : r.color, $.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                le = (0, R.Ay)(z.eB.Header).withConfig({
                    displayName: "HeaderMarketsVariant1styled__HeaderMarketSpecial",
                    componentId: "sc-14yjsxb-4"
                })(["display:grid;gap:4px;align-items:center;grid-template-columns:max-content auto;justify-content:center;cursor:pointer;text-align:center;border:none;background:transparent;&[data-show-indicator='true']{grid-template-columns:max-content auto;}", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.HeaderMarket,
                        r = t.HeaderMarketsOddNames;
                    return (0, R.AH)(["", ";color:", ";", ";"], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal
                    }), null == r ? void 0 : r.color, $.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                de = (0, R.Ay)(z.eB.Options).withConfig({
                    displayName: "HeaderMarketsVariant1styled__AvailableOddValues",
                    componentId: "sc-14yjsxb-5"
                })(["min-width:unset;overflow-y:auto;overflow-x:hidden;display:grid;z-index:2;box-sizing:border-box;", ""], function(e) {
                    var t = e.theme.preset.AvailableHeaderMarkets;
                    return (0, R.AH)(["gap:", ";background:", ";", ";", ";box-shadow:", ";"], (0, $.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, $.se.getPaddingStyles(t), $.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                se = (0, R.Ay)(z.eB.Option).withConfig({
                    displayName: "HeaderMarketsVariant1styled__AvailableOddValue",
                    componentId: "sc-14yjsxb-6"
                })(["cursor:pointer;text-align:start;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.HeaderMarketHovered,
                        r = t.HeaderMarket;
                    return (0, R.AH)(["", ";"], $.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                ce = function(e) {
                    var t, n = e.header,
                        r = (0, W.kk)().showSpecialOddValue,
                        o = _().setSpecialValue,
                        i = null === (t = n.specialOdd) || void 0 === t || null === (t = t.av) || void 0 === t ? void 0 : t.slice().sort(function(e, t) {
                            return Number(e) - Number(t)
                        });
                    return (0, B.jsxs)(ie, {
                        oddCount: n.odds.length + (n.specialOdd && r ? 1 : 0),
                        children: [n.specialOdd && r ? (0, B.jsxs)(z.eB, {
                            showOptions: Boolean(i && 0 !== i.length),
                            maxHeight: 300,
                            children: [(0, B.jsx)(le, {
                                showOpenIndicator: Boolean(i && i.length > 1),
                                children: n.specialOdd.name
                            }), (0, B.jsx)(de, {
                                style: {
                                    width: "max-content"
                                },
                                children: null == i ? void 0 : i.slice().map(function(e) {
                                    return (0, B.jsx)(se, {
                                        onClick: function() {
                                            return o(e, n.typeId)
                                        },
                                        children: e
                                    }, e)
                                })
                            })]
                        }) : null, n.odds.map(function(e) {
                            return (0, B.jsx)(ae, {
                                children: e.name
                            }, e.id)
                        })]
                    })
                },
                ue = function() {
                    var e = H(),
                        t = P(),
                        n = _().setHeader;
                    return (0, B.jsx)(r.Fragment, {
                        children: e.map(function(e, r) {
                            return (0, B.jsxs)(K, {
                                children: [(0, B.jsx)(Q, {
                                    header: e,
                                    onHeaderSelect: function(e) {
                                        return n(e.typeId, r)
                                    },
                                    otherHeaders: t
                                }), (0, B.jsx)(ce, {
                                    header: e
                                })]
                            }, e.typeId)
                        })
                    })
                },
                pe = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant2styled__HeaderMarketsSelectorContainer",
                    componentId: "sc-aj6mxq-0"
                })(["display:grid;gap:4px;grid-template-columns:minmax(200px,4fr) 8px repeat(3,1fr);&[data-show-details='true']{grid-template-columns:minmax(200px,4fr) 8px repeat(3,1fr) ", ";}&[data-is-mobile='true']{grid-template-columns:2fr 4px repeat(3,1fr);}", ""], function(e) {
                    var t, n = e.theme;
                    return (0, $.o$)(null === (t = n.preset.EventBoxDetailsButton) || void 0 === t ? void 0 : t.width)
                }, function(e) {
                    var t = e.theme.preset,
                        n = t.EventBox,
                        r = t.HeaderMarkets;
                    return (0, R.AH)(["", ""], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal,
                        paddingVertical: null == r ? void 0 : r.paddingVertical
                    }))
                }),
                ye = R.Ay.button.withConfig({
                    displayName: "HeaderMarketsVariant2styled__SelectedHeaderMarket",
                    componentId: "sc-aj6mxq-1"
                })(["width:100%;place-items:center;user-select:none;", ""], function(e) {
                    var t = e.theme,
                        n = e.showPointer,
                        r = t.preset,
                        o = r.ActiveHeaderMarket,
                        i = r.HeaderMarket;
                    return (0, R.AH)(["", ";", ";", ""], $.se.getButtonStyles({
                        common: o
                    }), $.se.getPaddingStyles(i), n && (0, R.AH)(["cursor:pointer;"]))
                }),
                fe = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant3styled__HeaderMarketsSelectorContainer",
                    componentId: "sc-1smnz44-0"
                })(["display:grid;gap:16px;grid-template-columns:2fr ", "fr;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) ", "fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);}", ""], function(e) {
                    return e.headerCount
                }, o.Hw.Tablet, function(e) {
                    return e.headerCount
                }, o.Hw.Mobile, function(e) {
                    var t = e.theme.preset,
                        n = t.EventBox,
                        r = t.HeaderMarkets;
                    return (0, R.AH)(["", ""], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal,
                        paddingVertical: null == r ? void 0 : r.paddingVertical
                    }))
                }),
                me = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant3styled__HeaderMarketsSelectorWrapper",
                    componentId: "sc-1smnz44-1"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme,
                        n = e.headerCount,
                        r = e.isMobile,
                        o = e.showEventDetails,
                        i = t.preset.EventBoxDetailsButton;
                    return (0, R.AH)(["column-gap:16px;grid-template-columns:", ";"], r ? "1fr" : "repeat(".concat(n, ", 1fr)").concat(o ? " ".concat((0, $.o$)(null == i ? void 0 : i.width)) : ""))
                }),
                ge = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant3styled__HeaderMarketsWrapper",
                    componentId: "sc-1smnz44-2"
                })(["display:grid;align-items:center;column-gap:16px;", ""], function(e) {
                    var t = e.theme,
                        n = e.showEventDetails,
                        r = t.preset.EventBoxDetailsButton;
                    return (0, R.AH)(["grid-template-columns:1fr ", ";"], n ? " ".concat((0, $.o$)(null == r ? void 0 : r.width)) : "")
                }),
                ve = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant3styled__HeaderMarketNames",
                    componentId: "sc-1smnz44-3"
                })(["display:grid;&[data-resolution='", "']{grid-template-columns:1fr 1fr;}gap:8px;", ""], o.Hw.Mobile, function(e) {
                    var t, n = e.theme.preset,
                        r = n.HeaderMarket,
                        o = n.HeaderMarketsOddNames;
                    return (0, R.AH)(["background:", ";", ";box-shadow:", ";min-height:", ";"], null == o ? void 0 : o.background, $.se.getBorderStyles(o), null == o ? void 0 : o.boxShadow, (0, $.Bc)(null == r || null === (t = r.font) || void 0 === t ? void 0 : t[4]))
                }),
                he = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant3styled__HeaderMarketNamesContainer",
                    componentId: "sc-1smnz44-4"
                })(["display:grid;align-items:center;", ""], function(e) {
                    var t = e.theme,
                        n = e.oddCount,
                        r = t.preset.MarketBox;
                    return (0, R.AH)(["grid-template-columns:repeat(", ",1fr);gap:", ";"], n, (0, $.o$)(null == r ? void 0 : r.spacing))
                }),
                xe = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant3styled__HeaderMarketName",
                    componentId: "sc-1smnz44-5"
                })(["text-align:center;", ""], function(e) {
                    var t = e.theme.preset.HeaderMarketsOddNames;
                    return (0, R.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, $.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                be = (0, R.Ay)(z.eB.Header).withConfig({
                    displayName: "HeaderMarketsVariant3styled__HeaderMarketSpecial",
                    componentId: "sc-1smnz44-6"
                })(["display:grid;gap:4px;align-items:center;grid-template-columns:max-content auto;justify-content:center;cursor:pointer;text-align:center;border:none;background:transparent;&[data-show-indicator='true']{grid-template-columns:max-content auto;}", ""], function(e) {
                    var t = e.theme.preset.HeaderMarketsOddNames;
                    return (0, R.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, $.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Be = (0, R.Ay)(z.eB.Options).withConfig({
                    displayName: "HeaderMarketsVariant3styled__AvailableOddValues",
                    componentId: "sc-1smnz44-7"
                })(["min-width:unset;overflow-y:auto;overflow-x:hidden;display:grid;z-index:2;box-sizing:border-box;", ""], function(e) {
                    var t = e.theme.preset.AvailableHeaderMarkets;
                    return (0, R.AH)(["gap:", ";background:", ";", ";", ";box-shadow:", ";"], (0, $.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, $.se.getPaddingStyles(t), $.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                we = (0, R.Ay)(z.eB.Option).withConfig({
                    displayName: "HeaderMarketsVariant3styled__AvailableOddValue",
                    componentId: "sc-1smnz44-8"
                })(["cursor:pointer;text-align:start;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.HeaderMarketHovered,
                        r = t.HeaderMarket;
                    return (0, R.AH)(["", ";"], $.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                je = function(e) {
                    var t, n = e.header,
                        r = e.type,
                        i = e.showEventDetails,
                        a = (0, W.kk)().showSpecialOddValue,
                        l = _().setSpecialValue,
                        d = null === (t = n.specialOdd) || void 0 === t || null === (t = t.av) || void 0 === t ? void 0 : t.slice().sort(function(e, t) {
                            return Number(e) - Number(t)
                        }),
                        s = r === o.Hw.Mobile;
                    return (0, B.jsxs)(ve, {
                        "data-resolution": r,
                        children: [r === o.Hw.Mobile ? (0, B.jsx)("div", {}) : null, (0, B.jsxs)(ge, {
                            showEventDetails: s && i,
                            children: [(0, B.jsxs)(he, {
                                oddCount: n.odds.length + (n.specialOdd && a ? 1 : 0),
                                children: [n.specialOdd && a ? (0, B.jsxs)(z.eB, {
                                    showOptions: Boolean(d && 0 !== d.length),
                                    maxHeight: 300,
                                    children: [(0, B.jsx)(be, {
                                        showOpenIndicator: Boolean(d && d.length > 1),
                                        children: n.specialOdd.name
                                    }), (0, B.jsx)(Be, {
                                        style: {
                                            width: "max-content"
                                        },
                                        children: null == d ? void 0 : d.slice().map(function(e) {
                                            return (0, B.jsx)(we, {
                                                onClick: function() {
                                                    return l(e, n.typeId)
                                                },
                                                children: e
                                            }, e)
                                        })
                                    })]
                                }) : null, n.odds.map(function(e) {
                                    return (0, B.jsx)(xe, {
                                        children: e.name
                                    }, e.id)
                                })]
                            }), (0, B.jsx)("div", {})]
                        })]
                    })
                },
                Se = function(e) {
                    var t = e.type,
                        n = e.showEventDetails,
                        o = H(),
                        i = P(),
                        a = _().setHeader;
                    return (0, B.jsx)(r.Fragment, {
                        children: o.map(function(e, r) {
                            return (0, B.jsxs)(K, {
                                children: [(0, B.jsx)(Q, {
                                    header: e,
                                    onHeaderSelect: function(e) {
                                        return a(e.typeId, r)
                                    },
                                    otherHeaders: i
                                }), (0, B.jsx)(je, {
                                    showEventDetails: n,
                                    type: t,
                                    header: e
                                })]
                            }, e.typeId)
                        })
                    })
                },
                Oe = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant4styled__HeaderMarketsSelectorContainer",
                    componentId: "sc-uuew07-0"
                })(["display:grid;gap:16px;grid-template-columns:2fr ", "fr;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) ", "fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);}", ""], function(e) {
                    return e.headerCount
                }, o.Hw.Tablet, function(e) {
                    return e.headerCount
                }, o.Hw.Mobile, function(e) {
                    var t = e.theme.preset,
                        n = t.EventBox,
                        r = t.HeaderMarkets;
                    return (0, R.AH)(["", ""], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal,
                        paddingVertical: null == r ? void 0 : r.paddingVertical
                    }))
                }),
                Ce = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant4styled__HeaderMarketsSelectorWrapper",
                    componentId: "sc-uuew07-1"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme,
                        n = e.headerCount,
                        r = e.isMobile,
                        o = e.showEventDetails,
                        i = t.preset,
                        a = i.EventList,
                        l = i.EventBoxDetailsButton;
                    return (0, R.AH)(["grid-column-gap:", ";grid-template-columns:", ";"], (0, $.o$)(null == a ? void 0 : a.columnSpacing), r ? "1fr" : "repeat(".concat(n, ", 1fr)").concat(o ? " ".concat((0, $.o$)(null == l ? void 0 : l.width)) : ""))
                }),
                ke = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant4styled__HeaderMarketNames",
                    componentId: "sc-uuew07-2"
                })(["display:grid;", ""], function(e) {
                    var t, n = e.theme,
                        r = e.oddCount,
                        o = n.preset,
                        i = o.MarketBox,
                        a = o.HeaderMarket;
                    return (0, R.AH)(["grid-template-columns:repeat(", ",1fr);gap:", ";min-height:", ";"], r, (0, $.o$)(null == i ? void 0 : i.spacing), (0, $.Bc)(null == a || null === (t = a.font) || void 0 === t ? void 0 : t[4]))
                }),
                Ee = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant4styled__HeaderMarketName",
                    componentId: "sc-uuew07-3"
                })(["display:flex;align-items:center;justify-content:center;text-align:center;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.HeaderMarket,
                        r = t.HeaderMarketsOddNames;
                    return (0, R.AH)(["", ";color:", ";", ";"], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal
                    }), null == r ? void 0 : r.color, $.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                Ae = (0, R.Ay)(z.eB.Header).withConfig({
                    displayName: "HeaderMarketsVariant4styled__HeaderMarketSpecial",
                    componentId: "sc-uuew07-4"
                })(["display:grid;gap:4px;align-items:center;grid-template-columns:max-content auto;justify-content:center;cursor:pointer;text-align:center;border:none;background:transparent;&[data-show-indicator='true']{grid-template-columns:max-content auto;}", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.HeaderMarket,
                        r = t.HeaderMarketsOddNames;
                    return (0, R.AH)(["", ";color:", ";", ";"], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal
                    }), null == r ? void 0 : r.color, $.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                _e = (0, R.Ay)(z.eB.Options).withConfig({
                    displayName: "HeaderMarketsVariant4styled__AvailableOddValues",
                    componentId: "sc-uuew07-5"
                })(["min-width:unset;overflow-y:auto;overflow-x:hidden;display:grid;z-index:2;box-sizing:border-box;", ""], function(e) {
                    var t = e.theme.preset.AvailableHeaderMarkets;
                    return (0, R.AH)(["gap:", ";background:", ";", ";", ";box-shadow:", ";"], (0, $.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, $.se.getPaddingStyles(t), $.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                Ie = (0, R.Ay)(z.eB.Option).withConfig({
                    displayName: "HeaderMarketsVariant4styled__AvailableOddValue",
                    componentId: "sc-uuew07-6"
                })(["cursor:pointer;text-align:start;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.HeaderMarketHovered,
                        r = t.HeaderMarket;
                    return (0, R.AH)(["", ";"], $.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                He = function(e) {
                    var t, n = e.header,
                        r = (0, W.kk)().showSpecialOddValue,
                        o = _().setSpecialValue,
                        i = null === (t = n.specialOdd) || void 0 === t || null === (t = t.av) || void 0 === t ? void 0 : t.slice().sort(function(e, t) {
                            return Number(e) - Number(t)
                        });
                    return (0, B.jsxs)(ke, {
                        oddCount: n.odds.length + (n.specialOdd && r ? 1 : 0),
                        children: [n.specialOdd && r ? (0, B.jsxs)(z.eB, {
                            showOptions: Boolean(i && 0 !== i.length),
                            maxHeight: 300,
                            children: [(0, B.jsx)(Ae, {
                                showOpenIndicator: Boolean(i && i.length > 1),
                                children: n.specialOdd.name
                            }), (0, B.jsx)(_e, {
                                style: {
                                    width: "max-content"
                                },
                                children: null == i ? void 0 : i.slice().map(function(e) {
                                    return (0, B.jsx)(Ie, {
                                        onClick: function() {
                                            return o(e, n.typeId)
                                        },
                                        children: e
                                    }, e)
                                })
                            })]
                        }) : null, n.odds.map(function(e) {
                            return (0, B.jsx)(Ee, {
                                children: e.name
                            }, e.id)
                        })]
                    })
                },
                Pe = function() {
                    var e = H();
                    return (0, B.jsx)(r.Fragment, {
                        children: e.map(function(e) {
                            return (0, B.jsx)(K, {
                                children: (0, B.jsx)(He, {
                                    header: e
                                })
                            }, e.typeId)
                        })
                    })
                },
                Ne = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant5styled__HeaderMarketsSelectorContainer",
                    componentId: "sc-1g7hlk5-0"
                })(["display:grid;gap:16px;grid-template-columns:1fr;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.EventBox,
                        r = t.HeaderMarkets;
                    return (0, R.AH)(["", ""], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal,
                        paddingVertical: null == r ? void 0 : r.paddingVertical
                    }))
                }),
                Me = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant5styled__HeaderMarketsSelectorWrapper",
                    componentId: "sc-1g7hlk5-1"
                })(["display:grid;grid-auto-flow:column;", ""], function(e) {
                    var t, n = e.theme.preset,
                        r = n.EventList,
                        o = n.HeaderMarkets;
                    return (0, R.AH)(["grid-column-gap:", ";justify-content:", ";"], (0, $.o$)(null == r ? void 0 : r.columnSpacing), null !== (t = null == o ? void 0 : o.justifyContent) && void 0 !== t ? t : "center")
                }),
                Ve = function() {
                    var e = H(),
                        t = P(),
                        n = _().setHeader;
                    return (0, B.jsx)(r.Fragment, {
                        children: e.map(function(e, r) {
                            return (0, B.jsx)(Q, {
                                header: e,
                                onHeaderSelect: function(e) {
                                    return n(e.typeId, r)
                                },
                                otherHeaders: t,
                                optionsStyles: {
                                    minWidth: "max-content"
                                }
                            }, e.typeId)
                        })
                    })
                },
                Te = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant6styled__HeaderMarketsSelectorContainer",
                    componentId: "sc-jyw2ka-0"
                })(["display:grid;gap:16px;grid-template-columns:2fr ", "fr;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) ", "fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);}", ""], function(e) {
                    return e.headerCount
                }, o.Hw.Tablet, function(e) {
                    return e.headerCount
                }, o.Hw.Mobile, function(e) {
                    var t = e.theme.preset,
                        n = t.EventBox,
                        r = t.HeaderMarkets;
                    return (0, R.AH)(["", ""], $.se.getPaddingStyles({
                        paddingHorizontal: null == n ? void 0 : n.paddingHorizontal,
                        paddingVertical: null == r ? void 0 : r.paddingVertical
                    }))
                }),
                De = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant6styled__HeaderMarketsSelectorWrapper",
                    componentId: "sc-jyw2ka-1"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme,
                        n = e.headerCount,
                        r = e.showEventDetails,
                        o = t.preset,
                        i = o.EventList,
                        a = o.EventBoxDetailsButton;
                    return (0, R.AH)(["grid-column-gap:", ";&[data-is-mobile='true']{grid-template-columns:1fr;&[data-extra-switch='true']{grid-template-columns:1fr max-content;}}grid-template-columns:", ";"], (0, $.o$)(null == i ? void 0 : i.columnSpacing), "repeat(".concat(n, ", 1fr)").concat(r ? " ".concat((0, $.o$)(null == a ? void 0 : a.width)) : ""))
                }),
                Le = (0, R.Ay)(z.dO).withConfig({
                    displayName: "HeaderMarketsVariant6styled__HeaderMarketsSwitch",
                    componentId: "sc-jyw2ka-2"
                })([""]),
                We = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant6styled__HeaderMarketsSwitcherContainer",
                    componentId: "sc-jyw2ka-3"
                })(["display:grid;grid-auto-flow:column;gap:4px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.ActiveHeaderMarket,
                        r = t.HeaderMarket;
                    return (0, R.AH)(["", " background:", ";", ";"], $.se.getBorderStyles(n), null == n ? void 0 : n.background, $.se.getPaddingStyles(r))
                }),
                Fe = R.Ay.div.withConfig({
                    displayName: "HeaderMarketsVariant6styled__HeaderMarketsSwitcherCount",
                    componentId: "sc-jyw2ka-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ActiveHeaderMarket;
                    return (0, R.AH)(["", ""], $.se.getTextStyles(t))
                });

            function ze(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Re(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Re(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Re(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var $e = function() {
                var e = ze(T(), 2),
                    t = e[0],
                    n = e[1],
                    r = N();
                return (0, B.jsxs)(We, {
                    children: [(0, B.jsxs)(Fe, {
                        children: ["+", r.length - 1]
                    }), (0, B.jsx)(Le, {
                        checked: t,
                        onChange: function() {
                            return n(!t)
                        }
                    })]
                })
            };

            function qe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ue(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ue(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ue(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Ze = function() {
                var e = H(),
                    t = P(),
                    n = _().setHeader,
                    o = qe(T(), 1)[0];
                return (0, B.jsx)(r.Fragment, {
                    children: e.map(function(e, r) {
                        return (0, B.jsx)(Q, {
                            header: e,
                            onHeaderSelect: function(e) {
                                return n(e.typeId, r)
                            },
                            otherHeaders: t,
                            disabled: o
                        }, e.typeId)
                    })
                })
            };

            function Ke(e) {
                return Ke = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ke(e)
            }

            function Ge(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ke(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Ke(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ke(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Ye = Ge(Ge(Ge(Ge(Ge(Ge(Ge({}, o.oY.Default, function(e) {
                    var t = e.children,
                        n = e.adjustWidth,
                        i = F.V.overlay.useSnap().overlayOffset,
                        a = D(),
                        l = a.type,
                        d = a.ref,
                        s = (0, W.kk)(),
                        c = s.showEventDetails,
                        u = s.useSplitDetails,
                        p = s.stickyHeaderMarkets,
                        y = H();
                    return (0, B.jsxs)(r.Fragment, {
                        children: [(0, B.jsx)(Z, {
                            $offset: i,
                            "data-adjust-width": Boolean(n),
                            "data-sticky": Boolean(p),
                            children: (0, B.jsxs)(ee, {
                                ref: d,
                                "data-resolution": l,
                                headerCount: y.length,
                                children: [l !== o.Hw.Mobile && (0, B.jsx)("div", {}), (0, B.jsx)(te, {
                                    "data-is-mobile": l === o.Hw.Mobile,
                                    headerCount: y.length,
                                    showEventDetails: Boolean(c || u),
                                    children: (0, B.jsx)(ne, {})
                                })]
                            })
                        }), t]
                    })
                }), o.oY.WithOddName, function(e) {
                    var t = e.children,
                        n = e.adjustWidth,
                        i = F.V.overlay.useSnap().overlayOffset,
                        a = D(),
                        l = a.type,
                        d = a.ref,
                        s = (0, W.kk)(),
                        c = s.showEventDetails,
                        u = s.useSplitDetails,
                        p = s.stickyHeaderMarkets,
                        y = H();
                    return (0, B.jsxs)(r.Fragment, {
                        children: [(0, B.jsx)(Z, {
                            $offset: i,
                            "data-adjust-width": Boolean(n),
                            "data-sticky": Boolean(p),
                            children: (0, B.jsxs)(re, {
                                ref: d,
                                "data-resolution": l,
                                headerCount: y.length,
                                children: [l !== o.Hw.Mobile && (0, B.jsx)("div", {}), (0, B.jsx)(oe, {
                                    isMobile: l === o.Hw.Mobile,
                                    headerCount: y.length,
                                    showEventDetails: Boolean(c || u),
                                    children: (0, B.jsx)(ue, {})
                                })]
                            })
                        }), t]
                    })
                }), o.oY.American, function(e) {
                    var t = e.children,
                        n = e.adjustWidth,
                        i = F.V.overlay.useSnap().overlayOffset,
                        a = D(),
                        l = a.type,
                        d = a.ref,
                        s = (0, W.kk)(),
                        c = s.showEventDetails,
                        u = s.useSplitDetails,
                        p = s.stickyHeaderMarkets,
                        y = H();
                    return (0, B.jsxs)(r.Fragment, {
                        children: [(0, B.jsx)(Z, {
                            $offset: i,
                            "data-adjust-width": Boolean(n),
                            "data-sticky": Boolean(p),
                            children: (0, B.jsxs)(pe, {
                                ref: d,
                                "data-is-mobile": l === o.Hw.Mobile,
                                "data-show-details": Boolean(c || u),
                                children: [(0, B.jsx)("div", {}), (0, B.jsx)("div", {}), y.map(function(e) {
                                    return (0, B.jsx)(ye, {
                                        showPointer: !1,
                                        children: e.name
                                    }, e.typeId)
                                })]
                            })
                        }), t]
                    })
                }), o.oY.WithOddNameCompact, function(e) {
                    var t = e.children,
                        n = e.adjustWidth,
                        i = F.V.overlay.useSnap().overlayOffset,
                        a = D(),
                        l = a.type,
                        d = a.ref,
                        s = (0, W.kk)(),
                        c = s.showEventDetails,
                        u = s.useSplitDetails,
                        p = s.stickyHeaderMarkets,
                        y = H(),
                        f = Boolean(c || u);
                    return (0, B.jsxs)(r.Fragment, {
                        children: [(0, B.jsx)(Z, {
                            $offset: i,
                            "data-adjust-width": Boolean(n),
                            "data-sticky": Boolean(p),
                            children: (0, B.jsxs)(fe, {
                                ref: d,
                                "data-resolution": l,
                                headerCount: y.length,
                                children: [l !== o.Hw.Mobile && (0, B.jsx)("div", {}), (0, B.jsx)(me, {
                                    isMobile: l === o.Hw.Mobile,
                                    headerCount: y.length,
                                    showEventDetails: f,
                                    children: (0, B.jsx)(Se, {
                                        showEventDetails: f,
                                        type: l
                                    })
                                })]
                            })
                        }), t]
                    })
                }), o.oY.WithOnlyOddName, function(e) {
                    var t = e.children,
                        n = e.adjustWidth,
                        i = F.V.overlay.useSnap().overlayOffset,
                        a = D(),
                        l = a.type,
                        d = a.ref,
                        s = (0, W.kk)(),
                        c = s.showEventDetails,
                        u = s.useSplitDetails,
                        p = s.stickyHeaderMarkets,
                        y = H();
                    return (0, B.jsxs)(r.Fragment, {
                        children: [(0, B.jsx)(Z, {
                            $offset: i,
                            "data-adjust-width": Boolean(n),
                            "data-sticky": Boolean(p),
                            children: (0, B.jsxs)(Oe, {
                                ref: d,
                                "data-resolution": l,
                                headerCount: y.length,
                                children: [l !== o.Hw.Mobile && (0, B.jsx)("div", {}), (0, B.jsx)(Ce, {
                                    isMobile: l === o.Hw.Mobile,
                                    headerCount: y.length,
                                    showEventDetails: Boolean(c || u),
                                    children: (0, B.jsx)(Pe, {})
                                })]
                            })
                        }), t]
                    })
                }), o.oY.Compact, function(e) {
                    var t = e.children,
                        n = e.adjustWidth,
                        o = F.V.overlay.useSnap().overlayOffset,
                        i = D().ref,
                        a = (0, W.kk)().stickyHeaderMarkets;
                    return (0, B.jsxs)(r.Fragment, {
                        children: [(0, B.jsx)(Z, {
                            $offset: o,
                            "data-adjust-width": Boolean(n),
                            "data-sticky": Boolean(a),
                            children: (0, B.jsx)(Ne, {
                                ref: i,
                                children: (0, B.jsx)(Me, {
                                    children: (0, B.jsx)(Ve, {})
                                })
                            })
                        }), t]
                    })
                }), o.oY.MobileExtraSwitch, function(e) {
                    var t = e.children,
                        n = e.adjustWidth,
                        i = F.V.overlay.useSnap().overlayOffset,
                        a = D(),
                        l = a.type,
                        d = a.ref,
                        s = (0, W.kk)(),
                        c = s.showEventDetails,
                        u = s.useSplitDetails,
                        p = s.stickyHeaderMarkets,
                        y = H(),
                        f = N(),
                        m = l === o.Hw.Mobile,
                        g = f.length > 1;
                    return (0, B.jsxs)(r.Fragment, {
                        children: [(0, B.jsx)(Z, {
                            $offset: i,
                            "data-adjust-width": Boolean(n),
                            "data-sticky": Boolean(p),
                            children: (0, B.jsxs)(Te, {
                                ref: d,
                                "data-resolution": l,
                                headerCount: y.length,
                                children: [m ? null : (0, B.jsx)("div", {}), (0, B.jsxs)(De, {
                                    "data-is-mobile": m,
                                    "data-extra-switch": g,
                                    headerCount: y.length,
                                    showEventDetails: Boolean(c || u),
                                    children: [(0, B.jsx)(Ze, {}), m && g ? (0, B.jsx)($e, {}) : null]
                                })]
                            })
                        }), t]
                    })
                }),
                Xe = function(e) {
                    var t = e.children,
                        n = e.headers,
                        r = e.adjustWidth,
                        i = e.variant,
                        a = (0, W.kk)(),
                        l = a.showHeaderMarkets,
                        d = a.ignoreAmericanLayout,
                        s = i === o.oY.American && !d;
                    return (0, B.jsx)(A, {
                        headers: n,
                        isAmerican: s,
                        showHeaderMarkets: Boolean(l),
                        children: (0, B.jsx)(Je, {
                            showHeaders: Boolean(l && 0 !== n.length),
                            variant: s ? i : void 0,
                            adjustWidth: r,
                            children: t
                        })
                    })
                },
                Je = function(e) {
                    var t = e.adjustWidth,
                        n = e.children,
                        a = e.showHeaders,
                        l = e.variant,
                        d = (0, r.useContext)(i.gI).variants,
                        s = (0, r.useMemo)(function() {
                            var e;
                            return Ye[null !== (e = null != l ? l : null == d ? void 0 : d.HeaderMarkets) && void 0 !== e ? e : o.oY.Default]
                        }, [l, null == d ? void 0 : d.HeaderMarkets]);
                    return a ? (0, B.jsx)(s, {
                        adjustWidth: t,
                        children: n
                    }) : n
                };

            function Qe(e) {
                return Qe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Qe(e)
            }

            function et(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function tt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? et(Object(n), !0).forEach(function(t) {
                        nt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : et(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function nt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Qe(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Qe(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Qe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var rt = function(e, t) {
                return {
                    ActiveHeaderMarket: tt({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        background: e.palette.background.paper,
                        color: e.palette.text.primary,
                        iconColor: e.palette.common.black,
                        borderWidth: 1,
                        borderColor: e.palette.background.paper,
                        borderRadius: e.shape.borderRadius,
                        textAlign: "center"
                    }, t.ActiveHeaderMarket),
                    ActiveHeaderMarketHovered: tt({
                        background: e.palette.primary.main,
                        color: e.palette.primary.contrastText,
                        borderColor: void 0
                    }, t.ActiveHeaderMarketHovered),
                    ActiveHeaderMarketDisabled: tt({
                        color: e.palette.action.disabled,
                        background: e.palette.action.disabledBackground,
                        borderColor: void 0
                    }, t.ActiveHeaderMarketDisabled),
                    AvailableHeaderMarkets: tt({
                        borderWidth: 1,
                        borderColor: e.palette.background.paper,
                        borderRadius: e.shape.borderRadius,
                        spacing: e.spacing(.5),
                        background: e.palette.common.white,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: e.spacing(.5),
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)"
                    }, t.AvailableHeaderMarkets),
                    HeaderMarket: tt({
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: e.shape.borderRadius,
                        color: e.palette.text.primary,
                        background: e.palette.common.white,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing()
                    }, t.HeaderMarket),
                    HeaderMarketHovered: tt({
                        background: e.palette.primary.main,
                        color: e.palette.primary.contrastText,
                        borderColor: void 0
                    }, t.HeaderMarketHovered),
                    HeaderMarkets: tt({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: 0,
                        paddingVertical: e.spacing(.5),
                        background: e.palette.common.white
                    }, t.HeaderMarkets),
                    HeaderMarketsOddNames: tt({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: e.shape.borderRadius,
                        paddingVertical: e.spacing(.5),
                        background: e.palette.background.paper,
                        color: "unset",
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.HeaderMarkets)
                }
            }
        },
        62925: (e, t, n) => {
            n.d(t, {
                f: () => y,
                w: () => h
            });
            var r = n(64968),
                o = n(24662),
                i = n(59349),
                a = o.Ay.div.withConfig({
                    displayName: "PromoIndicatorstyled__PromoIndicatorContainer",
                    componentId: "sc-4mnuav-0"
                })(["", ""], function(e) {
                    var t = e.theme.preset.PromoIndicator;
                    return (0, o.AH)(["", " background:", ";color:", ";text-transform:", ";", " ", ""], i.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, i.se.getBorderStyles(t), i.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                l = o.Ay.img.attrs({
                    draggable: !1
                }).withConfig({
                    displayName: "PromoIndicatorstyled__PromoIndicatorImage",
                    componentId: "sc-4mnuav-1"
                })(["", ""], i.se.getSizeStyles({
                    width: 16,
                    height: 16
                })),
                d = n(14041),
                s = n(19100),
                c = n(31085);

            function u(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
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
            var y = function() {
                var e = s.V.options.useOptions("iconOverrideOptions"),
                    t = u((0, d.useState)(!1), 2),
                    n = t[0],
                    o = t[1];
                return !n && null != e && e.iconName.promo ? (0, c.jsx)(l, {
                    src: e.iconName.promo,
                    loading: "lazy",
                    alt: "promo",
                    onError: function() {
                        return o(!0)
                    }
                }) : (0, c.jsx)(a, {
                    children: (0, c.jsx)(r.K, {
                        messageKey: "Promo"
                    })
                })
            };

            function f(e) {
                return f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, f(e)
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

            function g(e) {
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
                        if ("object" != f(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != f(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == f(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var h = function(e, t) {
                return {
                    PromoIndicator: g({
                        font: [e.typography.fontFamily, 10, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        color: e.palette.text.primary,
                        borderRadius: e.shape.borderRadius,
                        borderColor: e.palette.text.primary,
                        borderWidth: 1,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: e.spacing(.25),
                        textTransform: "uppercase",
                        background: "transparent"
                    }, t.PromoIndicator)
                }
            }
        },
        64191: (e, t, n) => {
            n.d(t, {
                Sx: () => f.Sx,
                uN: () => ko,
                hv: () => Eo,
                M9: () => N,
                JK: () => I,
                Lm: () => _,
                Tt: () => f.Tt,
                E_: () => me,
                Fg: () => No,
                FF: () => L
            });
            var r = n(14041),
                o = n(8145),
                i = n(51357),
                a = n(58999),
                l = n(5240),
                d = n(31453),
                s = n(13087),
                c = n(94135),
                u = n(19100),
                p = n(21913),
                y = n(52045),
                f = n(98293),
                m = n(27322),
                g = n(31085),
                v = function(e) {
                    var t = e.offers,
                        n = e.tooltipPlacement,
                        o = u.V.options.useOptions("offerOptions"),
                        i = Boolean(null == t ? void 0 : t.find(function(e) {
                            return e.type === c.p4R.EnhancedOdds
                        })) && !(null != o && o.hideOffers.includes(c.p4R.EnhancedOdds)),
                        a = Boolean(null == t ? void 0 : t.find(function(e) {
                            return e.type === c.p4R.ZeroMargin
                        })) && !(null != o && o.hideOffers.includes(c.p4R.ZeroMargin)),
                        l = null == t ? void 0 : t.find(function(e) {
                            return e.type === c.p4R.BetBuilder
                        }),
                        d = null == o ? void 0 : o.hideOffers.includes(c.p4R.BetBuilder);
                    return (0, g.jsxs)(r.Fragment, {
                        children: [a ? (0, g.jsx)(f.im, {
                            children: (0, g.jsx)(p.h4, {
                                children: function(e) {
                                    return (0, g.jsx)(f.Tt, {
                                        children: e
                                    })
                                }
                            })
                        }) : null, i ? (0, g.jsx)(f.im, {
                            children: (0, g.jsx)(y.r, {
                                tooltipStrategy: "fixed",
                                tooltipPlacement: n
                            })
                        }) : null, l && !d ? (0, g.jsx)(m.Hp, {
                            offer: l,
                            showDescription: !0,
                            offerOptions: o
                        }) : null]
                    })
                },
                h = n(24662),
                x = n(59349),
                b = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsstyled__CompetitorNameBase",
                    componentId: "sc-6m8vik-0"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = (0, x.q1)(t, n).BannerEventBoxCompetitor;
                    return (0, h.AH)(["color:", ";text-transform:", ";", ""], null == r ? void 0 : r.color, null == r ? void 0 : r.textTransform, x.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                B = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsstyled__ServerBase",
                    componentId: "sc-6m8vik-1"
                })(["width:8px;height:8px;border-radius:50%;", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = (0, x.q1)(t, n).BannerEventBoxServerIndicator;
                    return (0, h.AH)(["background-color:", ";"], null == r ? void 0 : r.color)
                }),
                w = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsstyled__PointScoreBase",
                    componentId: "sc-6m8vik-2"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = (0, x.q1)(t, n).BannerEventBoxPointScore;
                    return (0, h.AH)(["color:", ";", ""], null == r ? void 0 : r.color, x.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                j = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsstyled__ScoreBase",
                    componentId: "sc-6m8vik-3"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = (0, x.q1)(t, n).BannerEventBoxScore;
                    return (0, h.AH)(["color:", ";", ""], null == r ? void 0 : r.color, x.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                S = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsstyled__CurrentSetScoreBase",
                    componentId: "sc-6m8vik-4"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = (0, x.q1)(t, n).BannerEventBoxCurrentSetScore;
                    return (0, h.AH)(["color:", ";", ""], null == r ? void 0 : r.color, x.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                O = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsstyled__CompetitorsWrapper",
                    componentId: "sc-6m8vik-5"
                })(["display:flex;gap:12px;align-items:center;width:100%;"]),
                C = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsstyled__CompetitorLogos",
                    componentId: "sc-6m8vik-6"
                })(["display:grid;grid-template-columns:max-content;grid-auto-flow:column;& > div:first-child{margin-right:", ";}"], function(e) {
                    var t, n = e.theme;
                    return (0, x.o$)(null === (t = n.preset.CompetitorLogo) || void 0 === t ? void 0 : t.offset)
                }),
                k = n(67527),
                E = n(52554),
                A = h.Ay.div.withConfig({
                    displayName: "CompetitorLogostyled__Logo",
                    componentId: "sc-yd2gsd-0"
                })(["height:100%;width:100%;background-repeat:no-repeat;background-position:center;background-size:contain;background-image:", ";"], function(e) {
                    var t = e.url;
                    return "url(".concat(t, ")")
                }),
                _ = (0, h.Ay)(E.Jg).withConfig({
                    displayName: "CompetitorLogostyled__LogoPlaceholder",
                    componentId: "sc-yd2gsd-1"
                })(["height:100%;width:100%;", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = (0, x.x2)(t, n).CompetitorLogoPlaceholder;
                    return (0, h.AH)(["color:", ";"], null == r ? void 0 : r.color)
                }),
                I = h.Ay.div.withConfig({
                    displayName: "CompetitorLogostyled__LogoContainer",
                    componentId: "sc-yd2gsd-2"
                })(["display:flex;justify-content:center;align-items:center;", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = (0, x.x2)(t, n).CompetitorLogo;
                    return (0, h.AH)(["background:", ";", " ", " ", ",", "{margin:12px;}&[data-compact='true']{width:100%;height:100%;aspect-ratio:1;box-sizing:border-box;", ",", "{margin:8px;}}"], null == r ? void 0 : r.background, x.se.getBorderStyles(r), x.se.getSizeStyles(r), A, _, A, _)
                }),
                H = h.Ay.div.withConfig({
                    displayName: "CompetitorLogostyled__BannerEventBoxCompetitorImage",
                    componentId: "sc-yd2gsd-3"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = (0, x.x2)(t, n).CompetitorLogo;
                    return (0, h.AH)(["", "{background:", ";", " ", "}&[data-compact='true']{", "{", " aspect-ratio:1;box-sizing:border-box;}}", "{margin:12px;}&[data-compact='true']{", "{margin:4px;}}"], k.BV, null == r ? void 0 : r.background, x.se.getBorderStyles(r), x.se.getSizeStyles(r), k.BV, x.se.getSizeStyles(r), k.hr, k.hr)
                }),
                P = (0, h.Ay)(k.BV).withConfig({
                    displayName: "CompetitorLogostyled__BannerEventBoxCompetitorImageContainer",
                    componentId: "sc-yd2gsd-4"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = e.skipSizeStyles,
                        o = (0, x.x2)(t, n).CompetitorLogo;
                    return (0, h.AH)(["overflow:hidden;background:", ";", " ", ""], null == o ? void 0 : o.background, x.se.getBorderStyles(o), !r && x.se.getSizeStyles(o))
                }),
                N = function(e) {
                    var t = e.competitor,
                        n = e.isCompact,
                        i = e.champId,
                        l = e.children,
                        d = e.showPlaceholder,
                        s = void 0 === d || d,
                        c = e.sportId,
                        u = (0, r.useContext)(o.gI).variants,
                        p = (0, r.useContext)(o.VG),
                        y = p.competitorLogoURL,
                        f = p.imageType,
                        m = (0, r.useContext)(o.xu).onCompetitorLogoClick,
                        v = null == y ? void 0 : y.replace(/\{0}/, t.id.toString());
                    return v || f === a.HU.None ? (0, g.jsxs)(I, {
                        onClick: function(e) {
                            e.stopPropagation(), null == m || m(t.id)
                        },
                        "data-compact": n,
                        variantBannerEventBox: null == u ? void 0 : u.BannerEventBox,
                        children: [v ? (0, g.jsx)(A, {
                            url: v
                        }) : null, !v && s ? (0, g.jsx)(_, {
                            iconName: "LogoPlaceholder"
                        }) : null]
                    }) : l ? (0, g.jsx)(H, {
                        "data-compact": n,
                        variantBannerEventBox: null == u ? void 0 : u.BannerEventBox,
                        children: l
                    }) : (0, g.jsx)(H, {
                        "data-compact": n,
                        children: (0, g.jsx)(k.wp, {
                            competitor: t,
                            champId: i,
                            imageType: f,
                            sportId: c
                        })
                    })
                };

            function M(e) {
                return M = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, M(e)
            }

            function V(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function T(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? V(Object(n), !0).forEach(function(t) {
                        D(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : V(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function D(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != M(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != M(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == M(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var L = function(e, t) {
                    return {
                        CompetitorLogo: T({
                            height: 64,
                            width: 64,
                            background: e.palette.common.white,
                            borderRadius: "50%",
                            borderColor: e.palette.primary.main,
                            borderWidth: 2,
                            offset: -e.spacing()
                        }, t.CompetitorLogo),
                        CompetitorLogoPlaceholder: T({
                            color: "rgba(77, 77, 77, 0.2)"
                        }, t)
                    }
                },
                W = (0, h.Ay)(w).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant0styled__PointScore",
                    componentId: "sc-1h0552b-0"
                })(["grid-column-start:3;text-align:right;"]),
                F = (0, h.Ay)(S).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant0styled__CurrentSetScore",
                    componentId: "sc-1h0552b-1"
                })(["grid-column-start:6;text-align:right;"]),
                z = (0, h.Ay)(B).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant0styled__Server",
                    componentId: "sc-1h0552b-2"
                })(["grid-column-start:2;"]),
                R = (0, h.Ay)(j).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant0styled__Score",
                    componentId: "sc-1h0552b-3"
                })(["", ""], function(e) {
                    var t = e.textAlign,
                        n = void 0 === t ? "left" : t,
                        r = e.column,
                        o = void 0 === r ? 5 : r;
                    return (0, h.AH)(["grid-column-start:", ";text-align:", ";"], o, n)
                }),
                $ = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant0styled__CompetitorContainer",
                    componentId: "sc-1h0552b-4"
                })(["grid-column-start:1;display:flex;min-width:0;align-items:center;gap:6px;", "{width:16px;height:16px;}"], k.BV),
                q = (0, h.Ay)(b).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant0styled__CompetitorName",
                    componentId: "sc-1h0552b-5"
                })(["", ""], x.se.getClippedTextStyles()),
                U = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant0styled__CompetitorsContainer",
                    componentId: "sc-1h0552b-6"
                })(["display:grid;grid-template-columns:1fr;align-items:center;width:100%;", ""], function(e) {
                    var t, n = e.theme,
                        r = e.variantBannerEventBox,
                        o = (0, x.q1)(n, r).BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == o ? void 0 : o.spacing) && void 0 !== t ? t : 4))
                }),
                Z = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant0styled__Divider",
                    componentId: "sc-1h0552b-7"
                })(["grid-area:1/4/3/5;width:1px;height:85%;", ""], function(e) {
                    var t = e.theme,
                        n = e.variantBannerEventBox,
                        r = (0, x.q1)(t, n).BannerEventBoxDivider;
                    return (0, h.AH)(["background-color:", ";"], null == r ? void 0 : r.background)
                }),
                K = n(3105),
                G = n(64968),
                Y = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant1styled__CompetitorsContainer",
                    componentId: "sc-1inr4df-0"
                })(["display:grid;column-gap:8px;width:fit-content;align-items:end;grid-template-columns:minmax(1fr,45%) auto minmax(1fr,45%);grid-template-areas:'cp0 \u0441ss cp1' 'cm0 mss cm1';"]),
                X = (0, h.Ay)(b).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant1styled__CompetitorName",
                    componentId: "sc-1inr4df-1"
                })(["", ""], x.se.getClippedTextStyles()),
                J = (0, h.Ay)(j).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant1styled__Score",
                    componentId: "sc-1inr4df-2"
                })(["text-align:center;white-space:nowrap;"]),
                Q = (0, h.Ay)(B).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant1styled__Server",
                    componentId: "sc-1inr4df-3"
                })([""]),
                ee = (0, h.Ay)(S).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant1styled__CurrentSetScore",
                    componentId: "sc-1inr4df-4"
                })(["text-align:center;white-space:nowrap;"]),
                te = (0, h.Ay)(w).withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant1styled__PointScore",
                    componentId: "sc-1inr4df-5"
                })([""]),
                ne = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant1styled__PointScoreWrapper",
                    componentId: "sc-1inr4df-6"
                })(["display:flex;gap:4px;align-items:center;"]),
                re = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxCompetitorsVariant1styled__CompetitorContainer",
                    componentId: "sc-1inr4df-7"
                })(["display:flex;align-items:center;min-width:0;gap:6px;&[data-image-start=false]{", "{order:1;}}", "{width:16px;height:16px;}"], k.BV, k.BV);

            function oe(e) {
                return oe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, oe(e)
            }

            function ie(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != oe(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != oe(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == oe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ae = ie(ie({}, a.RF.Default, function(e) {
                var t = e.competitors,
                    n = e.showCompetitorsLogo,
                    i = e.showInlineCompetitorsLogo,
                    a = e.data,
                    l = e.sport,
                    d = (0, r.useContext)(o.gI).variants,
                    s = (0, r.useContext)(o.VG).imageType,
                    c = (0, K.kk)().showScorePreview,
                    u = a.server,
                    p = a.currentSetScore,
                    y = a.score,
                    f = a.pointScore,
                    m = a.liveTime,
                    v = a.championship,
                    h = f && c;
                return (0, g.jsxs)(O, {
                    children: [n ? (0, g.jsx)(C, {
                        children: t.map(function(e) {
                            return (0, g.jsx)(N, {
                                competitor: e,
                                champId: null == v ? void 0 : v.id,
                                isCompact: !0,
                                sportId: null == l ? void 0 : l.id
                            }, e.id)
                        })
                    }) : null, (0, g.jsx)(U, {
                        children: t.map(function(e, t) {
                            return (0, g.jsxs)(r.Fragment, {
                                children: [(0, g.jsxs)($, {
                                    children: [i ? (0, g.jsx)(P, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                        children: (0, g.jsx)(k.wp, {
                                            imageType: s,
                                            competitor: e,
                                            champId: null == v ? void 0 : v.id,
                                            sportId: null == l ? void 0 : l.id
                                        })
                                    }) : null, (0, g.jsx)(q, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                        children: e.name
                                    })]
                                }), h ? (0, g.jsxs)(r.Fragment, {
                                    children: [u === t + 1 ? (0, g.jsx)(z, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox
                                    }) : null, (0, g.jsx)(W, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                        children: f ? f[t] : null
                                    }), 0 === t ? (0, g.jsx)(Z, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox
                                    }) : null, m && y ? (0, g.jsx)(R, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                        children: y ? y[t] : null
                                    }) : null, p ? (0, g.jsx)(F, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                        children: p[t]
                                    }) : null]
                                }) : null, !h && m && y ? (0, g.jsx)(R, {
                                    textAlign: "right",
                                    column: 2,
                                    variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                    children: 0 !== y.length ? y[t] : null
                                }) : null]
                            }, e.id)
                        })
                    })]
                })
            }), a.RF.Inline, function(e) {
                var t = e.competitors,
                    n = e.showCompetitorsLogo,
                    i = e.data,
                    a = e.showInlineCompetitorsLogo,
                    l = e.sport,
                    d = (0, r.useContext)(o.gI).variants,
                    s = (0, K.kk)().showScorePreview,
                    c = i.pointScore,
                    u = i.server,
                    p = i.currentSetScore,
                    y = i.liveTime,
                    f = i.score,
                    m = i.rc,
                    v = i.championship,
                    h = m ? "@" : (0, g.jsx)(G.K, {
                        messageKey: "vs"
                    }),
                    x = (0, r.useContext)(o.VG).imageType;
                return (0, g.jsxs)(O, {
                    style: {
                        alignItems: "end"
                    },
                    children: [n ? (0, g.jsx)(C, {
                        children: t.map(function(e) {
                            return (0, g.jsx)(N, {
                                competitor: e,
                                champId: null == v ? void 0 : v.id,
                                sportId: null == l ? void 0 : l.id,
                                isCompact: !0
                            }, e.id)
                        })
                    }) : null, (0, g.jsxs)(Y, {
                        children: [t.slice(0, 2).map(function(e, t) {
                            return (0, g.jsxs)(r.Fragment, {
                                children: [c && s ? (0, g.jsxs)(ne, {
                                    style: {
                                        justifyContent: 0 === t ? "end" : "start",
                                        gridArea: "cp".concat(t)
                                    },
                                    children: [u === t + 1 ? (0, g.jsx)(Q, {
                                        style: {
                                            order: t
                                        },
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox
                                    }) : null, (0, g.jsx)(te, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                        children: c ? c[t] : null
                                    })]
                                }) : null, (0, g.jsxs)(re, {
                                    "data-image-start": 0 === t,
                                    style: {
                                        gridArea: "cm".concat(t)
                                    },
                                    children: [a ? (0, g.jsx)(P, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                        children: (0, g.jsx)(k.wp, {
                                            imageType: x,
                                            competitor: e,
                                            champId: null == v ? void 0 : v.id,
                                            sportId: null == l ? void 0 : l.id
                                        })
                                    }) : null, (0, g.jsx)(X, {
                                        variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                        children: e.name
                                    })]
                                })]
                            }, e.id)
                        }), p && s || y ? (0, g.jsxs)(r.Fragment, {
                            children: [p && s ? (0, g.jsx)(ee, {
                                style: {
                                    gridArea: "\u0441ss"
                                },
                                variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                children: null == p ? void 0 : p.join(" - ")
                            }) : null, (0, g.jsx)(J, {
                                style: {
                                    gridArea: "mss"
                                },
                                variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                                children: null == f ? void 0 : f.join(" - ")
                            })]
                        }) : (0, g.jsx)(J, {
                            style: {
                                gridArea: "mss"
                            },
                            variantBannerEventBox: null == d ? void 0 : d.BannerEventBox,
                            children: h
                        })]
                    })]
                })
            });

            function le(e) {
                return le = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, le(e)
            }

            function de(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function se(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != le(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != le(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == le(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ce = function(e) {
                var t = (0, r.useContext)(o.gI).variants,
                    n = (0, r.useMemo)(function() {
                        var e;
                        return ae[null !== (e = null == t ? void 0 : t.BannerEventBoxCompetitors) && void 0 !== e ? e : a.RF.Default]
                    }, [null == t ? void 0 : t.BannerEventBoxCompetitors]);
                return (0, g.jsx)(n, function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? de(Object(n), !0).forEach(function(t) {
                            se(e, t, n[t])
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : de(Object(n)).forEach(function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                        })
                    }
                    return e
                }({}, e))
            };

            function ue(e) {
                return ue = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ue(e)
            }

            function pe(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ye(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? pe(Object(n), !0).forEach(function(t) {
                        fe(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : pe(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function fe(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ue(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != ue(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ue(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var me = function(e, t) {
                    return {
                        BannerEventBoxCompetitors: ye({
                            spacing: e.spacing()
                        }, t.BannerEventBoxCompetitors)
                    }
                },
                ge = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant0styled__BannerEventBoxContainer",
                    componentId: "sc-1vfsbd8-0"
                })(["display:grid;grid-template-columns:2fr auto;height:100%;box-sizing:border-box;grid-template-rows:auto auto auto 1fr max-content;", ""], function(e) {
                    var t = e.theme,
                        n = e.isLiveEvent,
                        r = t.preset,
                        o = r.BannerEventBox,
                        i = r.BannerEventBoxDefault,
                        a = null != i ? i : o;
                    return (0, h.AH)(["", " ", " ", ""], x.se.getPaddingStyles(a), x.se.getBorderStyles(a), n ? (0, h.AH)(["grid-template-areas:'lt cl' 'lt cl' 'ch cl' 'c c' 'm m';"]) : (0, h.AH)(["grid-template-areas:'t cl' 'd cl' 'ch cl' 'c c' 'm m';"]))
                }),
                ve = (0, h.Ay)(f.ZG).withConfig({
                    displayName: "BannerEventBoxVariant0styled__Time",
                    componentId: "sc-1vfsbd8-1"
                })(["grid-area:t;"]),
                he = (0, h.Ay)(f.l2).withConfig({
                    displayName: "BannerEventBoxVariant0styled__Date",
                    componentId: "sc-1vfsbd8-2"
                })(["grid-area:d;padding-bottom:6px;"]),
                xe = (0, h.Ay)(f.Tv).withConfig({
                    displayName: "BannerEventBoxVariant0styled__Championship",
                    componentId: "sc-1vfsbd8-3"
                })(["grid-area:ch;padding-bottom:8px;", ""], x.se.getClippedTextStyles()),
                be = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant0styled__CompetitorLogos",
                    componentId: "sc-1vfsbd8-4"
                })(["grid-area:cl;display:flex;& > div:first-child{margin-right:", ";}"], function(e) {
                    var t, n, r = e.theme;
                    return (0, x.o$)(null === (t = null !== (n = r.preset.CompetitorLogoDefault) && void 0 !== n ? n : r.preset.CompetitorLogo) || void 0 === t ? void 0 : t.offset)
                }),
                Be = (0, h.Ay)(f.k0).withConfig({
                    displayName: "BannerEventBoxVariant0styled__MarketBoxWrapper",
                    componentId: "sc-1vfsbd8-5"
                })(["grid-area:m;width:100%;"]),
                we = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant0styled__LiveTimeWrapper",
                    componentId: "sc-1vfsbd8-6"
                })(["grid-area:lt;display:grid;grid-auto-flow:row;grid-gap:8px;padding-bottom:8px;justify-items:start;"]),
                je = (0, h.Ay)(f.RT).withConfig({
                    displayName: "BannerEventBoxVariant0styled__LiveTime",
                    componentId: "sc-1vfsbd8-7"
                })(["", ""], x.se.getClippedTextStyles()),
                Se = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant0styled__CompetitorsContainer",
                    componentId: "sc-1vfsbd8-8"
                })(["display:grid;grid-area:c;grid-auto-flow:column;grid-column-gap:12px;grid-template-columns:1fr auto;padding-bottom:10px;"]),
                Oe = n(131),
                Ce = n(65163),
                ke = function(e) {
                    var t = e.championship,
                        n = (0, r.useContext)(Eo).showChampShortName;
                    if (!t) return null;
                    var o = n && t.shortName;
                    return n && !t.shortName && t.name.length > Ce.N ? (0, g.jsx)(Oe.wV, {
                        title: (0, g.jsx)(r.Fragment, {
                            children: t.name
                        }),
                        enablePortal: !0,
                        placement: ["bottom"],
                        disabledTriggerByClick: !0,
                        children: (0, g.jsx)(f.B6, {
                            "data-limited-name": !0,
                            children: t.name.slice(0, Ce.N)
                        })
                    }) : (0, g.jsx)(f.B6, {
                        "data-limited-name": !1,
                        children: o ? t.shortName : t.name
                    })
                },
                Ee = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant1styled__BannerEventBoxContainer",
                    componentId: "sc-16sefr1-0"
                })(["display:grid;grid-template-columns:1fr 1fr;grid-row-gap:10px;grid-column-gap:8px;box-sizing:border-box;& > div:nth-child(even){text-align:end;justify-self:end;}", ""], function(e) {
                    var t = e.theme.preset.BannerEventBox;
                    return (0, h.AH)(["", ";", ";"], x.se.getPaddingStyles(t), x.se.getBorderStyles(t))
                }),
                Ae = (0, h.Ay)(f.l2).withConfig({
                    displayName: "BannerEventBoxVariant1styled__DateTime",
                    componentId: "sc-16sefr1-1"
                })([""]),
                _e = (0, h.Ay)(f.Tv).withConfig({
                    displayName: "BannerEventBoxVariant1styled__Championship",
                    componentId: "sc-16sefr1-2"
                })(["", ""], x.se.getClippedTextStyles()),
                Ie = (0, h.Ay)(b).withConfig({
                    displayName: "BannerEventBoxVariant1styled__Competitor",
                    componentId: "sc-16sefr1-3"
                })(["width:100%;", ""], x.se.getClippedTextStyles()),
                He = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant1styled__MarketBoxWrapper",
                    componentId: "sc-16sefr1-4"
                })(["width:100%;grid-column:1 / 3;"]),
                Pe = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant2styled__BannerEventBoxContainer",
                    componentId: "sc-fmn1pl-0"
                })(["display:grid;grid-template-columns:repeat(3,1fr);grid-template-areas:'cu ti ti' 'cl1 mes cl2' 'm m m';grid-row-gap:10px;grid-column-gap:8px;box-sizing:border-box;grid-template-rows:max-content 1fr max-content;height:100%;", ""], function(e) {
                    var t = e.theme,
                        n = e.isMobile,
                        r = t.preset.BannerEventBox;
                    return (0, h.AH)(["", " ", " ", ""], x.se.getPaddingStyles(r), x.se.getBorderStyles(r), n && (0, h.AH)(["grid-template-columns:1fr auto 1fr;grid-template-areas:'cu ti ti' 'mes mes mes' 'cl1 di cl2' 'm m m';"]))
                }),
                Ne = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant2styled__CustomLogo",
                    componentId: "sc-fmn1pl-1"
                })(["grid-area:cu;width:100%;height:100%;background-size:contain;background-repeat:no-repeat;background-position:left center;"]),
                Me = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant2styled__Message",
                    componentId: "sc-fmn1pl-2"
                })(["grid-area:mes;display:grid;grid-row-gap:8px;justify-content:center;align-items:center;"]),
                Ve = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant2styled__MessageHeader",
                    componentId: "sc-fmn1pl-3"
                })(["text-align:center;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBox;
                    return (0, h.AH)(["color:", ";", ""], null == t ? void 0 : t.messageHeaderColor, x.se.getFontStyles(null == t ? void 0 : t.messageHeaderFont))
                }),
                Te = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant2styled__MessageBody",
                    componentId: "sc-fmn1pl-4"
                })(["text-align:center;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBox;
                    return (0, h.AH)(["color:", ";", ""], null == t ? void 0 : t.messageBodyColor, x.se.getFontStyles(null == t ? void 0 : t.messageBodyFont))
                }),
                De = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant2styled__CompetitorWrapper",
                    componentId: "sc-fmn1pl-5"
                })(["display:grid;grid-row-gap:8px;justify-items:center;"]),
                Le = (0, h.Ay)(b).withConfig({
                    displayName: "BannerEventBoxVariant2styled__Competitor",
                    componentId: "sc-fmn1pl-6"
                })(["width:100%;text-align:center;"]),
                We = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant2styled__MarketBoxWrapper",
                    componentId: "sc-fmn1pl-7"
                })(["width:100%;grid-area:m;"]),
                Fe = (0, h.Ay)(f.l2).withConfig({
                    displayName: "BannerEventBoxVariant2styled__DateTime",
                    componentId: "sc-fmn1pl-8"
                })(["text-align:end;"]),
                ze = (0, h.Ay)(f.Tv).withConfig({
                    displayName: "BannerEventBoxVariant2styled__Championship",
                    componentId: "sc-fmn1pl-9"
                })(["text-align:end;"]),
                Re = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant2styled__ChampionshipDateWrapper",
                    componentId: "sc-fmn1pl-10"
                })(["grid-area:ti;justify-self:end;"]),
                $e = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant2styled__Divider",
                    componentId: "sc-fmn1pl-11"
                })(["grid-area:di;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxDivider;
                    return (0, h.AH)(["background:", ";", ""], null == t ? void 0 : t.background, x.se.getSizeStyles(t))
                }),
                qe = n(33220),
                Ue = n(10564),
                Ze = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant3styled__BannerEventBoxContainer",
                    componentId: "sc-16a1r60-0"
                })(["display:grid;height:100%;box-sizing:border-box;grid-template-columns:3fr 2fr;grid-template-rows:auto auto auto 1fr max-content;", ""], function(e) {
                    var t = e.theme,
                        n = e.isLiveEvent,
                        r = t.preset,
                        o = r.BannerEventBox,
                        i = r.BannerEventBoxCategoryAndCustomLogo,
                        a = null != i ? i : o;
                    return (0, h.AH)(["", " ", " ", ""], x.se.getPaddingStyles(a), x.se.getBorderStyles(a), n ? (0, h.AH)(["grid-template-areas:'lt cl' 'lt cl' 'ch cl' 'c c' 'm m';"]) : (0, h.AH)(["grid-template-areas:'t cl' 'd cl' 'ch cl' 'c c' 'm m';"]))
                }),
                Ke = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant3styled__Time",
                    componentId: "sc-16a1r60-1"
                })(["grid-area:t;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBoxTime,
                        r = t.BannerEventBoxCategoryAndCustomLogoTime,
                        o = null != r ? r : n;
                    return (0, h.AH)(["", ""], x.se.getTextStyles(o))
                }),
                Ge = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant3styled__Date",
                    componentId: "sc-16a1r60-2"
                })(["grid-area:d;padding-bottom:6px;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBoxDate,
                        r = t.BannerEventBoxCategoryAndCustomLogoDate,
                        o = null != r ? r : n;
                    return (0, h.AH)(["", ""], x.se.getTextStyles(o))
                }),
                Ye = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant3styled__Championship",
                    componentId: "sc-16a1r60-3"
                })(["grid-area:ch;padding-bottom:8px;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBoxChampionship,
                        r = t.BannerEventBoxCategoryAndCustomLogoChampionship,
                        o = null != r ? r : n;
                    return (0, h.AH)(["", " ", ""], x.se.getClippedTextStyles(), x.se.getTextStyles(o))
                }),
                Xe = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant3styled__CustomLogos",
                    componentId: "sc-16a1r60-4"
                })(["grid-area:cl;display:grid;grid-auto-flow:column;align-items:start;justify-content:right;", ""], function(e) {
                    var t, n = e.theme.preset.CompetitorLogoCategoryAndCustomLogo;
                    return (0, h.AH)(["grid-column-gap:", ";"], (0, x.o$)(null !== (t = null == n ? void 0 : n.offset) && void 0 !== t ? t : 6))
                }),
                Je = (0, h.Ay)(Ue.iF).withConfig({
                    displayName: "BannerEventBoxVariant3styled__CustomFlagIcon",
                    componentId: "sc-16a1r60-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.CompetitorLogo,
                        r = t.CompetitorLogoCategoryAndCustomLogo,
                        o = null != r ? r : n;
                    return (0, h.AH)(["", " ", ""], x.se.getSizeStyles(o), x.se.getBorderStyles(o))
                }),
                Qe = (0, h.Ay)(qe.Z$).withConfig({
                    displayName: "BannerEventBoxVariant3styled__SportIconWrapper",
                    componentId: "sc-16a1r60-6"
                })(["", ""], function(e) {
                    var t, n, r = e.theme.preset,
                        o = r.CompetitorLogo,
                        i = r.CompetitorLogoCategoryAndCustomLogo,
                        a = null != i ? i : o;
                    return (0, h.AH)(["width:calc( ", " + calc(", " * 2) );height:calc( ", " + calc(", " * 2) );svg{& path{fill:", ";}}"], (0, x.o$)(null == a ? void 0 : a.width), (0, x.o$)(null !== (t = null == a ? void 0 : a.borderWidth) && void 0 !== t ? t : 0), (0, x.o$)(null == a ? void 0 : a.height), (0, x.o$)(null !== (n = null == a ? void 0 : a.borderWidth) && void 0 !== n ? n : 0), null == a ? void 0 : a.iconColor)
                }),
                et = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant3styled__CustomLogo",
                    componentId: "sc-16a1r60-7"
                })(["width:100%;height:100%;background-size:contain;background-repeat:no-repeat;background-position:left center;background-image:", ";"], function(e) {
                    var t = e.url;
                    return t && "url(".concat(t, ")")
                }),
                tt = (0, h.Ay)(f.k0).withConfig({
                    displayName: "BannerEventBoxVariant3styled__MarketBoxWrapper",
                    componentId: "sc-16a1r60-8"
                })(["grid-area:m;width:100%;"]),
                nt = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant3styled__LiveTimeWrapper",
                    componentId: "sc-16a1r60-16"
                })(["grid-area:lt;display:grid;grid-auto-flow:row;grid-gap:8px;padding-bottom:8px;justify-items:start;"]),
                rt = (0, h.Ay)(f.RT).withConfig({
                    displayName: "BannerEventBoxVariant3styled__LiveTime",
                    componentId: "sc-16a1r60-17"
                })(["", ""], x.se.getClippedTextStyles()),
                ot = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant3styled__CompetitorsContainer",
                    componentId: "sc-16a1r60-18"
                })(["display:grid;grid-area:c;grid-auto-flow:column;grid-column-gap:8px;padding-bottom:10px;"]),
                it = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant3styled__LabelsContainer",
                    componentId: "sc-16a1r60-19"
                })(["display:flex;gap:8px;place-self:center end;"]),
                at = n(62925),
                lt = n(31626),
                dt = n(37556),
                st = n(20475),
                ct = function(e) {
                    var t = e.time,
                        n = e.date,
                        o = e.sport,
                        i = e.category,
                        a = e.offers,
                        l = e.hasStream,
                        d = e.isBooked,
                        p = e.eventId,
                        y = e.showStats,
                        h = e.liveTime,
                        x = e.championship,
                        b = e.variant,
                        B = e.lst,
                        w = u.V.options.useOptions("offerOptions"),
                        j = (0, K.kk)(),
                        S = j.showBookedLiveIndicator,
                        O = void 0 === S || S,
                        C = j.showLiveIndicator,
                        k = void 0 === C || C,
                        E = d && !h,
                        A = null == a ? void 0 : a.find(function(e) {
                            return e.type === c.p4R.BetBuilder
                        }),
                        _ = null == w ? void 0 : w.hideOffers.includes(c.p4R.BetBuilder);
                    return (0, g.jsxs)(f.B3, {
                        children: [(0, g.jsxs)(f.Sy, {
                            style: {
                                flexGrow: 1,
                                justifyContent: "start",
                                minWidth: 0
                            },
                            children: [(0, g.jsx)(st.rS, {
                                children: (0, g.jsx)(qe.kT, {
                                    iconName: null == o ? void 0 : o.iconName,
                                    sportId: null == o ? void 0 : o.id
                                }, null == o ? void 0 : o.id)
                            }), A && !_ ? (0, g.jsx)(m.Hp, {
                                offer: A,
                                showDescription: !0,
                                offerOptions: w
                            }) : null, (0, g.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    gap: 4,
                                    alignItems: "center"
                                },
                                children: [(0, g.jsx)(f.m, {
                                    variant: b,
                                    children: n
                                }), (0, g.jsx)(f.cL, {
                                    variant: b,
                                    children: "\u2022"
                                }), (0, g.jsx)(f.lG, {
                                    variant: b,
                                    children: t
                                })]
                            }), (0, g.jsx)(f.cG, {}), (0, g.jsx)(f.Vy, {
                                category: i,
                                championship: x
                            }), (0, g.jsx)(f.Hz, {
                                variant: b,
                                children: (0, g.jsx)(ke, {
                                    championship: x
                                })
                            })]
                        }), (0, g.jsxs)(f.Sy, {
                            style: {
                                justifyContent: "end",
                                maxWidth: "30%"
                            },
                            children: [h ? (0, g.jsxs)(r.Fragment, {
                                children: [k && (0, g.jsx)(s.mK, {}), (0, g.jsx)(st.g2, {
                                    variant: b,
                                    lst: B,
                                    liveTime: h
                                })]
                            }) : null, null == a || !a.find(function(e) {
                                return e.type === c.p4R.Promo
                            }) || null != w && w.hideOffers.includes(c.p4R.Promo) ? null : (0, g.jsx)(at.f, {}), l ? (0, g.jsx)(st.tv, {}) : null, (0, g.jsx)(v, {
                                offers: null == a ? void 0 : a.filter(function(e) {
                                    return e.type !== c.p4R.BetBuilder
                                }),
                                tooltipPlacement: ["left", "right"]
                            }), E && O && (0, g.jsx)(lt.wp, {}), y && (0, g.jsx)(st.t, {
                                children: (0, g.jsx)(dt.U, {
                                    eventId: p
                                })
                            })]
                        })]
                    })
                };

            function ut(e) {
                return ut = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ut(e)
            }

            function pt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function yt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? pt(Object(n), !0).forEach(function(t) {
                        ft(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : pt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ft(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ut(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != ut(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ut(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var mt = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant5styled__BannerEventBoxContainer",
                    componentId: "sc-1ebrwc4-0"
                })(["display:grid;grid-template-columns:1fr auto 1fr;grid-template-rows:max-content max-content 1fr;grid-row-gap:10px;grid-column-gap:8px;box-sizing:border-box;align-items:center;height:100%;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxWithSidewaysLogos;
                    return (0, h.AH)(["", ";", ";"], x.se.getPaddingStyles(t), x.se.getBorderStyles(t))
                }),
                gt = (0, h.Ay)(b).withConfig({
                    displayName: "BannerEventBoxVariant5styled__CompetitorName",
                    componentId: "sc-1ebrwc4-1"
                })(["width:100%;", ""], x.se.getClippedTextStyles()),
                vt = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant5styled__MarketBoxWrapper",
                    componentId: "sc-1ebrwc4-2"
                })(["display:grid;width:100%;height:100%;grid-column:1 / 4;"]),
                ht = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant5styled__CompetitorContainer",
                    componentId: "sc-1ebrwc4-3"
                })(["display:grid;gap:4px;justify-items:center;text-align:center;"]),
                xt = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(j, yt(yt({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant5styled__Score",
                    componentId: "sc-1ebrwc4-4"
                })(["grid-column:2;grid-row:2;"]),
                bt = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant5styled__ScoreWrapper",
                    componentId: "sc-1ebrwc4-5"
                })(["display:grid;align-items:center;grid-template-columns:1fr max-content 1fr;grid-column:2;grid-row:2;", ""], function(e) {
                    var t, n = e.theme.preset.BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                Bt = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant5styled__ScoreSideBox",
                    componentId: "sc-1ebrwc4-6"
                })(["display:flex;align-items:center;&:nth-child(1),&:nth-child(4){justify-content:right;}&:nth-child(3),&:nth-child(6){justify-content:left;}", ""], function(e) {
                    var t, n = e.theme.preset.BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                wt = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant5styled__Divider",
                    componentId: "sc-1ebrwc4-7"
                })(["width:1px;height:85%;justify-self:center;", ""], function(e) {
                    var t = e.theme.preset.EventBoxDivider;
                    return (0, h.AH)(["background-color:", ";"], null == t ? void 0 : t.background)
                }),
                jt = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(S, yt(yt({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant5styled__CurrentSetScore",
                    componentId: "sc-1ebrwc4-8"
                })([""]),
                St = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(w, yt(yt({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant5styled__PointScore",
                    componentId: "sc-1ebrwc4-9"
                })([""]),
                Ot = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(w, yt(yt({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant5styled__ScoreMain",
                    componentId: "sc-1ebrwc4-10"
                })(["grid-column:2;grid-row:2;"]),
                Ct = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(B, yt(yt({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant5styled__Server",
                    componentId: "sc-1ebrwc4-11"
                })([""]);

            function kt(e) {
                return kt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, kt(e)
            }

            function Et(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function At(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Et(Object(n), !0).forEach(function(t) {
                        _t(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Et(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function _t(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != kt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != kt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == kt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var It = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        i = e.showLogo,
                        a = e.sportId,
                        l = (0, r.useContext)(o.gI).variants,
                        d = (0, r.useContext)(o.VG).imageType,
                        s = (0, k.Ke)({
                            competitor: t,
                            imageType: d,
                            champId: n,
                            sportId: a
                        });
                    return s ? (0, g.jsx)(k.BV, {
                        children: i ? (0, g.jsx)(k.hr, {
                            url: s
                        }) : null
                    }) : (0, g.jsx)(I, {
                        variantBannerEventBox: null == l ? void 0 : l.BannerEventBox
                    })
                },
                Ht = n(2912),
                Pt = n(41591),
                Nt = n(17209),
                Mt = n(90550);

            function Vt(e) {
                return Vt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Vt(e)
            }

            function Tt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Dt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Tt(Object(n), !0).forEach(function(t) {
                        Lt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Tt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Lt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Vt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Vt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Vt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Wt = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant6styled__BannerEventBoxContainer",
                    componentId: "sc-yi0dj2-0"
                })(["display:grid;box-sizing:border-box;align-items:center;overflow:hidden;height:100%;grid-template-rows:max-content 1fr;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxWithSidewaysLogos;
                    return (0, h.AH)(["", ";", ";"], x.se.getPaddingStyles(t), x.se.getBorderStyles(t))
                }),
                Ft = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant6styled__BannerEventBoxContent",
                    componentId: "sc-yi0dj2-1"
                })(['display:grid;cursor:pointer;row-gap:10px;column-gap:4px;-webkit-tap-highlight-color:transparent;grid-template-columns:2fr 4px repeat(3,1fr);grid-template-areas:"es sp mn0 mn1 mn2" "c0 sp m00 m10 m20" "c1 sp m01 m11 m21";']),
                zt = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(b, Dt(Dt({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant6styled__CompetitorName",
                    componentId: "sc-yi0dj2-2"
                })(["flex-grow:1;", ""], x.se.getFadedTextStyles("rtl" === Mt.i.direction)),
                Rt = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant6styled__CompetitorContainer",
                    componentId: "sc-yi0dj2-3"
                })(["display:flex;gap:8px;align-items:center;flex-grow:1;min-width:0;"]),
                $t = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant6styled__CompetitorWrapper",
                    componentId: "sc-yi0dj2-4"
                })(["display:flex;gap:8px;align-items:center;min-width:0;"]),
                qt = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant6styled__AdditionalMarketsWrapper",
                    componentId: "sc-yi0dj2-5"
                })(["display:flex;place-items:stretch;"]),
                Ut = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant6styled__CompetitorPitcher",
                    componentId: "sc-yi0dj2-6"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxWithSidewaysLogosPitcher;
                    return (0, h.AH)(["", ""], x.se.getTextStyles(t))
                }),
                Zt = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(j, Dt(Dt({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant6styled__Score",
                    componentId: "sc-yi0dj2-7"
                })(["grid-column:2;grid-row:2;"]),
                Kt = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant6styled__OddWrapper",
                    componentId: "sc-yi0dj2-12"
                })(["display:grid;align-self:stretch;"]),
                Gt = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant6styled__MarketName",
                    componentId: "sc-yi0dj2-13"
                })(["", ";"], function(e) {
                    var t, n = e.theme.preset.AlternativeMarket;
                    return (0, h.AH)(["text-align:", ";text-transform:", ";background:", ";color:", ";", ";", ";", ";"], null !== (t = null == n ? void 0 : n.textAlign) && void 0 !== t ? t : "center", null == n ? void 0 : n.textTransform, null == n ? void 0 : n.background, null == n ? void 0 : n.color, x.se.getFontStyles(null == n ? void 0 : n.font), x.se.getPaddingStyles(n), x.se.getBorderStyles(n))
                });

            function Yt(e) {
                return Yt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Yt(e)
            }

            function Xt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Jt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Xt(Object(n), !0).forEach(function(t) {
                        Qt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Xt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Qt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Yt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Yt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Yt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var en = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant7styled__BannerEventBoxContainer",
                    componentId: "sc-1jnw7h3-0"
                })(["display:grid;grid-template-columns:2fr auto;height:100%;box-sizing:border-box;grid-template-rows:auto auto auto 1fr max-content;grid-template-areas:'lt cl' 'lt cl' 'ch cl' 'c c' 'm m';", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBox,
                        r = t.BannerEventBoxESports,
                        o = null != r ? r : n;
                    return (0, h.AH)(["", " ", ""], x.se.getPaddingStyles(o), x.se.getBorderStyles(o))
                }),
                tn = (0, h.Ay)(f.Tv).withConfig({
                    displayName: "BannerEventBoxVariant7styled__Championship",
                    componentId: "sc-1jnw7h3-1"
                })(["grid-area:ch;padding-bottom:8px;", ""], x.se.getClippedTextStyles()),
                nn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant7styled__CompetitorLogos",
                    componentId: "sc-1jnw7h3-2"
                })(["grid-area:cl;display:flex;& > div:first-child{margin-right:", ";}"], function(e) {
                    var t, n, r = e.theme;
                    return (0, x.o$)(null === (t = null !== (n = r.preset.CompetitorLogoDefault) && void 0 !== n ? n : r.preset.CompetitorLogo) || void 0 === t ? void 0 : t.offset)
                }),
                rn = (0, h.Ay)(f.k0).withConfig({
                    displayName: "BannerEventBoxVariant7styled__MarketBoxWrapper",
                    componentId: "sc-1jnw7h3-3"
                })(["grid-area:m;width:100%;"]),
                on = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant7styled__InfoContainer",
                    componentId: "sc-1jnw7h3-4"
                })(["display:grid;grid-template-areas:'t cat';align-items:center;grid-gap:8px;"]),
                an = (0, h.Ay)(on).withConfig({
                    displayName: "BannerEventBoxVariant7styled__LiveInfoContainer",
                    componentId: "sc-1jnw7h3-5"
                })(["&[data-show-indicator='true']{grid-template-areas:'li cat' 't t';}"]),
                ln = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant7styled__Category",
                    componentId: "sc-1jnw7h3-6"
                })(["grid-area:cat;", " ", ""], x.se.getClippedTextStyles(), function(e) {
                    var t = e.theme.preset.BannerEventBoxESportsCategory;
                    return (0, h.AH)(["", ";", ";background:", ";color:", ";text-transform:", ";", ";"], x.se.getPaddingStyles(t), x.se.getBorderStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, x.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                dn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant7styled__TimeWrapper",
                    componentId: "sc-1jnw7h3-7"
                })(["grid-area:lt;display:grid;grid-auto-flow:row;grid-gap:8px;padding-bottom:8px;justify-items:start;"]),
                sn = (0, h.Ay)(f.ZG).withConfig({
                    displayName: "BannerEventBoxVariant7styled__Time",
                    componentId: "sc-1jnw7h3-8"
                })(["grid-area:t;"]),
                cn = (0, h.Ay)(f.l2).withConfig({
                    displayName: "BannerEventBoxVariant7styled__Date",
                    componentId: "sc-1jnw7h3-9"
                })(["padding-bottom:6px;"]),
                un = (0, h.Ay)(f.RT).withConfig({
                    displayName: "BannerEventBoxVariant7styled__LiveTime",
                    componentId: "sc-1jnw7h3-10"
                })(["grid-area:t;", ""], x.se.getClippedTextStyles()),
                pn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant7styled__CompetitorsContainer",
                    componentId: "sc-1jnw7h3-11"
                })(["display:grid;grid-area:c;grid-auto-flow:column;grid-column-gap:12px;grid-template-columns:1fr auto;padding-bottom:10px;"]);

            function yn(e) {
                return yn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, yn(e)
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

            function mn(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? fn(Object(n), !0).forEach(function(t) {
                        gn(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : fn(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function gn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != yn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != yn(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == yn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var vn = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant8styled__BannerEventBoxContainer",
                    componentId: "sc-d7va2b-0"
                })(["display:grid;grid-template-columns:1fr auto 1fr;grid-template-rows:max-content max-content 1fr;grid-row-gap:10px;grid-column-gap:8px;box-sizing:border-box;align-items:center;height:100%;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxWithSidewaysLogos;
                    return (0, h.AH)(["", ";", ";"], x.se.getPaddingStyles(t), x.se.getBorderStyles(t))
                }),
                hn = (0, h.Ay)(b).withConfig({
                    displayName: "BannerEventBoxVariant8styled__CompetitorName",
                    componentId: "sc-d7va2b-1"
                })(["width:100%;", ""], x.se.getClippedTextStyles()),
                xn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant8styled__MarketBoxWrapper",
                    componentId: "sc-d7va2b-2"
                })(["display:grid;width:100%;height:100%;grid-column:1 / 4;"]),
                bn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant8styled__CompetitorContainer",
                    componentId: "sc-d7va2b-3"
                })(["display:grid;gap:4px;justify-items:center;text-align:center;"]),
                Bn = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(j, mn(mn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant8styled__Score",
                    componentId: "sc-d7va2b-4"
                })(["grid-column:2;grid-row:2;"]),
                wn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant8styled__ScoreWrapper",
                    componentId: "sc-d7va2b-5"
                })(["display:grid;align-items:center;grid-template-columns:1fr max-content 1fr;grid-column:2;grid-row:2;", ""], function(e) {
                    var t, n = e.theme.preset.BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                jn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant8styled__ScoreSideBox",
                    componentId: "sc-d7va2b-6"
                })(["display:flex;align-items:center;&:nth-child(1),&:nth-child(4){justify-content:right;}&:nth-child(3),&:nth-child(6){justify-content:left;}", ""], function(e) {
                    var t, n = e.theme.preset.BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                Sn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant8styled__Divider",
                    componentId: "sc-d7va2b-7"
                })(["width:1px;height:85%;justify-self:center;", ""], function(e) {
                    var t = e.theme.preset.EventBoxDivider;
                    return (0, h.AH)(["background-color:", ";"], null == t ? void 0 : t.background)
                }),
                On = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(S, mn(mn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant8styled__CurrentSetScore",
                    componentId: "sc-d7va2b-8"
                })([""]),
                Cn = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(w, mn(mn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant8styled__PointScore",
                    componentId: "sc-d7va2b-9"
                })([""]),
                kn = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(w, mn(mn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant8styled__ScoreMain",
                    componentId: "sc-d7va2b-10"
                })(["grid-column:2;grid-row:2;"]),
                En = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(B, mn(mn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant8styled__Server",
                    componentId: "sc-d7va2b-11"
                })([""]);

            function An(e) {
                return An = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, An(e)
            }

            function _n(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function In(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? _n(Object(n), !0).forEach(function(t) {
                        Hn(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _n(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Hn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != An(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != An(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == An(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Pn = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        i = e.showLogo,
                        a = e.sportId,
                        l = (0, r.useContext)(o.gI).variants,
                        d = (0, r.useContext)(o.VG).imageType,
                        s = (0, k.Ke)({
                            competitor: t,
                            imageType: d,
                            champId: n,
                            sportId: a
                        });
                    return s ? (0, g.jsx)(k.BV, {
                        children: i ? (0, g.jsx)(k.hr, {
                            url: s
                        }) : null
                    }) : (0, g.jsx)(I, {
                        variantBannerEventBox: null == l ? void 0 : l.BannerEventBox
                    })
                },
                Nn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant9styled__BannerEventBoxContainer",
                    componentId: "sc-1yyfikm-0"
                })(["height:100%;display:grid;grid-template-rows:max-content;box-sizing:border-box;overflow:hidden;", ""], function(e) {
                    var t = e.theme,
                        n = e.width,
                        r = t.preset.BannerEventBoxWithHeader;
                    return (0, h.AH)(["background:", ";box-shadow:", ";", " ", ""], null == r ? void 0 : r.background, null == r ? void 0 : r.boxShadow, x.se.getBorderStyles(r), x.se.getSizeStyles({
                        width: null != n ? n : null == r ? void 0 : r.width
                    }))
                }),
                Mn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant9styled__BannerEventBoxContent",
                    componentId: "sc-1yyfikm-1"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxWithHeader;
                    return (0, h.AH)(["gap:", ";", ""], (0, x.o$)(null == t ? void 0 : t.spacing), x.se.getPaddingStyles(t))
                }),
                Vn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant9styled__BannerEventBoxHeader",
                    componentId: "sc-1yyfikm-2"
                })(["display:grid;grid-template-columns:max-content 1fr;align-items:center;", ""], function(e) {
                    var t = e.theme,
                        n = e.backgroundUrl,
                        r = t.preset.BannerEventBoxWithHeaderHeader,
                        o = n ? "center / cover no-repeat url(".concat(n, ")") : null == r ? void 0 : r.background;
                    return (0, h.AH)(["", " background:", ";gap:", ";", ""], x.se.getPaddingStyles(r), o, (0, x.o$)(null == r ? void 0 : r.spacing), x.se.getBorderStyles(r))
                }),
                Tn = (0, h.Ay)(f.ZG).withConfig({
                    displayName: "BannerEventBoxVariant9styled__Time",
                    componentId: "sc-1yyfikm-3"
                })([""]),
                Dn = (0, h.Ay)(f.l2).withConfig({
                    displayName: "BannerEventBoxVariant9styled__Date",
                    componentId: "sc-1yyfikm-4"
                })([""]),
                Ln = (0, h.Ay)(f.Tv).withConfig({
                    displayName: "BannerEventBoxVariant9styled__Championship",
                    componentId: "sc-1yyfikm-5"
                })(["", ""], x.se.getClippedTextStyles()),
                Wn = (0, h.Ay)(f.k0).withConfig({
                    displayName: "BannerEventBoxVariant9styled__MarketBoxWrapper",
                    componentId: "sc-1yyfikm-6"
                })(["width:100%;"]),
                Fn = (0, h.Ay)(f.RT).withConfig({
                    displayName: "BannerEventBoxVariant9styled__LiveTime",
                    componentId: "sc-1yyfikm-7"
                })(["", ""], x.se.getClippedTextStyles()),
                zn = (0, h.Ay)(Ue.iF).withConfig({
                    displayName: "BannerEventBoxVariant9styled__BannerEventBoxHeaderFlagIcon",
                    componentId: "sc-1yyfikm-8"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxWithHeaderFlagIcon;
                    return (0, h.AH)(["", " ", ""], x.se.getBorderStyles(t), x.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }))
                }),
                Rn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant9styled__BannerEventBoxHeaderData",
                    componentId: "sc-1yyfikm-9"
                })(["overflow:hidden;display:grid;gap:4px;"]),
                $n = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant9styled__BannerEventBoxHeaderDateTime",
                    componentId: "sc-1yyfikm-10"
                })(["display:flex;gap:4px;"]),
                qn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant9styled__BannerEventBoxHeaderDataRow",
                    componentId: "sc-1yyfikm-11"
                })(["display:grid;align-items:center;grid-template-columns:1fr auto;"]),
                Un = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant9styled__BannerEventBoxHeaderIconsWrapper",
                    componentId: "sc-1yyfikm-12"
                })(["display:flex;gap:8px;justify-content:end;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxWithHeaderStreamingIcon;
                    return (0, h.AH)(["svg{color:", ";}"], null == t ? void 0 : t.iconColor)
                }),
                Zn = (0, h.Ay)(qe.Z$).withConfig({
                    displayName: "BannerEventBoxVariant9styled__SportIconWrapper",
                    componentId: "sc-1yyfikm-13"
                })(["width:16px;height:16px;flex-shrink:0;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBox,
                        r = t.BannerEventBoxWithHeader,
                        o = null != r ? r : n;
                    return (0, h.AH)(["", ""], (0, qe.RX)(o))
                }),
                Kn = (0, h.Ay)(k.eF).withConfig({
                    displayName: "BannerEventBoxVariant9styled__BannerEventBoxStreamingIcon",
                    componentId: "sc-1yyfikm-14"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxWithHeaderStreamingIcon;
                    return (0, h.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                Gn = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant9styled__StatIconWrapper",
                    componentId: "sc-1yyfikm-15"
                })(["", "}"], function(e) {
                    var t = e.theme.preset.BannerEventBoxWithHeaderStats;
                    return (0, h.AH)(["svg{color:", ";}"], null == t ? void 0 : t.iconColor)
                });

            function Yn(e) {
                return Yn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Yn(e)
            }

            function Xn(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Jn(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Xn(Object(n), !0).forEach(function(t) {
                        Qn(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Xn(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Qn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Yn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Yn(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Yn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var er = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxContainer",
                    componentId: "sc-g3l8qy-0"
                })(["height:100%;display:grid;grid-template-rows:max-content;box-sizing:border-box;overflow:hidden;", ""], function(e) {
                    var t = e.theme,
                        n = e.width,
                        r = (0, x.q1)(t, a._g.SidewaysWithHeader).BannerEventBox;
                    return (0, h.AH)(["background:", ";box-shadow:", ";", " ", ""], null == r ? void 0 : r.background, null == r ? void 0 : r.boxShadow, x.se.getBorderStyles(r), x.se.getSizeStyles({
                        width: null != n ? n : null == r ? void 0 : r.width
                    }))
                }),
                tr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxHeader",
                    componentId: "sc-g3l8qy-1"
                })(["display:grid;grid-template-columns:max-content 1fr;align-items:center;", ""], function(e) {
                    var t = e.theme,
                        n = e.backgroundUrl,
                        r = t.preset.BannerEventBoxSidewaysWithHeaderHeader,
                        o = n ? "center / cover no-repeat url(".concat(n, ")") : null == r ? void 0 : r.background;
                    return (0, h.AH)(["", " background:", ";gap:", ";", ""], x.se.getPaddingStyles(r), o, (0, x.o$)(null == r ? void 0 : r.spacing), x.se.getBorderStyles(r))
                }),
                nr = (0, h.Ay)(Ue.iF).withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxHeaderFlagIcon",
                    componentId: "sc-g3l8qy-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxSidewaysWithHeaderFlagIcon;
                    return (0, h.AH)(["", " ", ""], x.se.getBorderStyles(t), x.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }))
                }),
                rr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxHeaderData",
                    componentId: "sc-g3l8qy-3"
                })(["overflow:hidden;display:flex;justify-content:space-between;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxSidewaysWithHeaderHeader;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null == t ? void 0 : t.spacing))
                }),
                or = (0, h.Ay)(f.Tv).withConfig({
                    displayName: "BannerEventBoxVariant10styled__Championship",
                    componentId: "sc-g3l8qy-4"
                })(["flex-grow:1;", ""], x.se.getFadedTextStyles()),
                ir = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxHeaderIconsWrapper",
                    componentId: "sc-g3l8qy-5"
                })(["display:flex;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxSidewaysWithHeaderStreamingIcon;
                    return (0, h.AH)(["svg{color:", ";}"], null == t ? void 0 : t.iconColor)
                }),
                ar = (0, h.Ay)(k.eF).withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxStreamingIcon",
                    componentId: "sc-g3l8qy-6"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxSidewaysWithHeaderStreamingIcon;
                    return (0, h.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                lr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__StatIconWrapper",
                    componentId: "sc-g3l8qy-7"
                })(["", "}"], function(e) {
                    var t = e.theme.preset.BannerEventBoxSidewaysWithHeaderStats;
                    return (0, h.AH)(["svg{color:", ";}"], null == t ? void 0 : t.iconColor)
                }),
                dr = (0, h.Ay)(qe.Z$).withConfig({
                    displayName: "BannerEventBoxVariant10styled__SportIconWrapper",
                    componentId: "sc-g3l8qy-8"
                })(["width:16px;height:16px;flex-shrink:0;", ""], function(e) {
                    var t = e.theme,
                        n = (0, x.q1)(t, a._g.SidewaysWithHeader).BannerEventBox;
                    return (0, h.AH)(["", ""], (0, qe.RX)(n))
                }),
                sr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxContent",
                    componentId: "sc-g3l8qy-9"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme,
                        n = (0, x.q1)(t, a._g.SidewaysWithHeader).BannerEventBox;
                    return (0, h.AH)(["gap:", ";", ""], (0, x.o$)(null == n ? void 0 : n.spacing), x.se.getPaddingStyles(n))
                }),
                cr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxCompetitors",
                    componentId: "sc-g3l8qy-10"
                })(["display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;", ""], function(e) {
                    var t, n = e.theme,
                        r = (0, x.q1)(n, a._g.SidewaysWithHeader).BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 4))
                }),
                ur = (0, h.Ay)(b).withConfig({
                    displayName: "BannerEventBoxVariant10styled__CompetitorName",
                    componentId: "sc-g3l8qy-12"
                })(["width:100%;", ""], x.se.getClippedTextStyles()),
                pr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxScoreWrapper",
                    componentId: "sc-g3l8qy-13"
                })(["display:grid;align-items:center;grid-template-columns:1fr;", ""], function(e) {
                    var t, n = e.theme,
                        r = (0, x.q1)(n, a._g.SidewaysWithHeader).BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 4))
                }),
                yr = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(j, Jn(Jn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant10styled__Score",
                    componentId: "sc-g3l8qy-14"
                })([""]),
                fr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__ScoreWrapper",
                    componentId: "sc-g3l8qy-15"
                })(["display:grid;align-items:center;grid-template-columns:1fr max-content 1fr;", ""], function(e) {
                    var t, n = e.theme,
                        r = (0, x.q1)(n, a._g.SidewaysWithHeader).BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 4))
                }),
                mr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__ScoreSideBox",
                    componentId: "sc-g3l8qy-16"
                })(["display:flex;align-items:center;&:nth-child(1),&:nth-child(4){justify-content:right;}&:nth-child(3),&:nth-child(6){justify-content:left;}", ""], function(e) {
                    var t, n = e.theme,
                        r = (0, x.q1)(n, a._g.SidewaysWithHeader).BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 4))
                }),
                gr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__Divider",
                    componentId: "sc-g3l8qy-17"
                })(["width:1px;height:85%;justify-self:center;", ""], function(e) {
                    var t = e.theme,
                        n = (0, x.q1)(t, a._g.SidewaysWithHeader).BannerEventBoxDivider;
                    return (0, h.AH)(["background-color:", ";"], null == n ? void 0 : n.background)
                }),
                vr = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(S, Jn(Jn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant10styled__CurrentSetScore",
                    componentId: "sc-g3l8qy-18"
                })([""]),
                hr = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(w, Jn(Jn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant10styled__PointScore",
                    componentId: "sc-g3l8qy-19"
                })([""]),
                xr = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(w, Jn(Jn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant10styled__ScoreMain",
                    componentId: "sc-g3l8qy-20"
                })(["display:flex;justify-content:center;"]),
                br = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(B, Jn(Jn({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogos
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant10styled__Server",
                    componentId: "sc-g3l8qy-21"
                })([""]),
                Br = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerAlternativeMarketContainer",
                    componentId: "sc-g3l8qy-22"
                })(["display:flex;gap:8px;align-items:center;&[data-multiple='true']{justify-content:space-between;}"]),
                wr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxDateContainer",
                    componentId: "sc-g3l8qy-23"
                })(["display:flex;justify-content:center;"]),
                jr = (0, h.Ay)(f.RT).withConfig({
                    displayName: "BannerEventBoxVariant10styled__LiveTime",
                    componentId: "sc-g3l8qy-24"
                })(["display:block;max-width:50px;", ""], x.se.getClippedTextStyles()),
                Sr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant10styled__BannerEventBoxDateTime",
                    componentId: "sc-g3l8qy-25"
                })(["display:flex;gap:4px;"]),
                Or = (0, h.Ay)(f.ZG).withConfig({
                    displayName: "BannerEventBoxVariant10styled__Time",
                    componentId: "sc-g3l8qy-26"
                })([""]),
                Cr = (0, h.Ay)(f.l2).withConfig({
                    displayName: "BannerEventBoxVariant10styled__Date",
                    componentId: "sc-g3l8qy-27"
                })([""]),
                kr = (0, h.Ay)(f.k0).withConfig({
                    displayName: "BannerEventBoxVariant10styled__MarketBoxWrapper",
                    componentId: "sc-g3l8qy-28"
                })(["width:100%;"]),
                Er = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        r = e.showLogo,
                        o = e.sportId;
                    return (0, g.jsxs)(ht, {
                        children: [(0, g.jsx)(N, {
                            competitor: t,
                            champId: n,
                            sportId: o,
                            children: (0, g.jsx)(Ar, {
                                showLogo: r,
                                competitor: t,
                                champId: n,
                                sportId: o
                            })
                        }), (0, g.jsx)(ur, {
                            variantBannerEventBox: a._g.SidewaysWithLogos,
                            children: t.name
                        })]
                    })
                },
                Ar = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        i = e.showLogo,
                        a = e.sportId,
                        l = (0, r.useContext)(o.gI).variants,
                        d = (0, r.useContext)(o.VG),
                        s = d.imageType,
                        c = d.showLogoPlaceholder,
                        u = (0, k.Ke)({
                            competitor: t,
                            imageType: s,
                            champId: n,
                            sportId: a
                        });
                    return u ? (0, g.jsx)(k.BV, {
                        children: i ? (0, g.jsx)(k.hr, {
                            url: u
                        }) : null
                    }) : (0, g.jsx)(I, {
                        variantBannerEventBox: null == l ? void 0 : l.BannerEventBox,
                        children: c ? (0, g.jsx)(_, {
                            iconName: "LogoPlaceholder"
                        }) : null
                    })
                },
                _r = n(35475),
                Ir = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant11styled__BannerEventBoxContainer",
                    componentId: "sc-9rhty0-0"
                })(["display:grid;grid-template-columns:1fr;grid-template-rows:auto 1fr;height:100%;box-sizing:border-box;", ""], function(e) {
                    var t = e.theme,
                        n = e.width,
                        r = t.preset,
                        o = r.BannerEventBox,
                        i = r.BannerEventBoxCompactWithoutOdds,
                        a = null != i ? i : o;
                    return (0, h.AH)(["gap:", ";", " ", " ", ""], (0, x.o$)(null == a ? void 0 : a.spacing), x.se.getPaddingStyles(a), x.se.getBorderStyles(a), x.se.getSizeStyles({
                        width: null != n ? n : null == a ? void 0 : a.width
                    }))
                }),
                Hr = (0, h.Ay)(f.ZG).withConfig({
                    displayName: "BannerEventBoxVariant11styled__Time",
                    componentId: "sc-9rhty0-1"
                })([""]),
                Pr = (0, h.Ay)(f.l2).withConfig({
                    displayName: "BannerEventBoxVariant11styled__Date",
                    componentId: "sc-9rhty0-2"
                })([""]),
                Nr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant11styled__Dot",
                    componentId: "sc-9rhty0-3"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBoxCurrentSetScore,
                        r = t.BannerEventBoxCompactWithoutOddsCurrentSetScore,
                        o = null != r ? r : n;
                    return (0, h.AH)(["color:", ";"], null == o ? void 0 : o.color)
                }),
                Mr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant11styled__TimeWrapper",
                    componentId: "sc-9rhty0-4"
                })(["display:flex;align-items:center;gap:4px;flex:1 0 0;"]),
                Vr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant11styled__BannerEventBoxWrapper",
                    componentId: "sc-9rhty0-5"
                })(["display:flex;justify-content:space-between;align-items:center;align-self:stretch;"]),
                Tr = (0, h.Ay)(_r.d5).withConfig({
                    displayName: "BannerEventBoxVariant11styled__LiveTime",
                    componentId: "sc-9rhty0-7"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variant,
                        r = (0, x.q1)(t, n).BannerEventBoxLiveTime;
                    return (0, h.AH)(["", ""], x.se.getTextStyles(r))
                });

            function Dr(e) {
                return Dr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Dr(e)
            }

            function Lr(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Wr(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Lr(Object(n), !0).forEach(function(t) {
                        Fr(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Lr(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Fr(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Dr(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Dr(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Dr(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var zr, Rr = (0, h.Ay)(f.En).withConfig({
                    displayName: "BannerEventBoxVariant12styled__BannerEventBoxContainer",
                    componentId: "sc-ds7skb-0"
                })(["display:grid;grid-template-columns:1fr;grid-template-rows:auto 1fr auto;height:100%;box-sizing:border-box;", ""], function(e) {
                    var t = e.theme,
                        n = e.width,
                        r = (0, x.q1)(t, a._g.SidewaysWithLogosCompact).BannerEventBox;
                    return (0, h.AH)(["gap:", ";", " ", " ", ""], (0, x.o$)(null == r ? void 0 : r.spacing), x.se.getPaddingStyles(r), x.se.getBorderStyles(r), x.se.getSizeStyles({
                        width: null != n ? n : null == r ? void 0 : r.width
                    }))
                }),
                $r = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__BannerEventBoxHeader",
                    componentId: "sc-ds7skb-1"
                })(["display:grid;gap:8px;grid-template-columns:1fr minmax(0,max-content) 1fr;align-items:center;"]),
                qr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__OffersWrapper",
                    componentId: "sc-ds7skb-2"
                })(["justify-self:end;"]),
                Ur = (0, h.Ay)(f.Tv).withConfig({
                    displayName: "BannerEventBoxVariant12styled__Championship",
                    componentId: "sc-ds7skb-3"
                })(["width:100%;min-width:0;text-align:center;", ""], x.se.getClippedTextStyles()),
                Zr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__BannerEventBoxCompetitors",
                    componentId: "sc-ds7skb-4"
                })(["display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;", ""], function(e) {
                    var t, n = e.theme,
                        r = (0, x.q1)(n, a._g.SidewaysWithLogosCompact).BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 4))
                }),
                Kr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__BannerEventBoxScoreWrapper",
                    componentId: "sc-ds7skb-5"
                })(["display:grid;align-items:center;grid-template-columns:1fr;", ""], function(e) {
                    var t, n = e.theme,
                        r = (0, x.q1)(n, a._g.SidewaysWithLogosCompact).BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 4))
                }),
                Gr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__ScoreWrapper",
                    componentId: "sc-ds7skb-6"
                })(["display:grid;align-items:center;grid-template-columns:1fr max-content 1fr;", ""], function(e) {
                    var t, n = e.theme,
                        r = (0, x.q1)(n, a._g.SidewaysWithLogosCompact).BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 4))
                }),
                Yr = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__ScoreSideBox",
                    componentId: "sc-ds7skb-8"
                })(["display:flex;align-items:center;&:nth-child(1),&:nth-child(4){justify-content:right;}&:nth-child(3),&:nth-child(6){justify-content:left;}", ""], function(e) {
                    var t, n = e.theme,
                        r = (0, x.q1)(n, a._g.SidewaysWithLogosCompact).BannerEventBoxCompetitors;
                    return (0, h.AH)(["gap:", ";"], (0, x.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 4))
                }),
                Xr = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(w, Wr(Wr({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogosCompact
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant12styled__PointScore",
                    componentId: "sc-ds7skb-9"
                })([""]),
                Jr = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(B, Wr(Wr({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogosCompact
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant12styled__Server",
                    componentId: "sc-ds7skb-10"
                })([""]),
                Qr = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(S, Wr(Wr({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogosCompact
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant12styled__CurrentSetScore",
                    componentId: "sc-ds7skb-11"
                })([""]),
                eo = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__Divider",
                    componentId: "sc-ds7skb-12"
                })(["width:1px;height:85%;justify-self:center;", ""], function(e) {
                    var t = e.theme,
                        n = (0, x.q1)(t, a._g.SidewaysWithLogosCompact).BannerEventBoxDivider;
                    return (0, h.AH)(["background-color:", ";"], null == n ? void 0 : n.background)
                }),
                to = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(w, Wr(Wr({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogosCompact
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant12styled__ScoreMain",
                    componentId: "sc-ds7skb-13"
                })(["display:flex;justify-content:center;"]),
                no = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__BannerEventBoxDateContainer",
                    componentId: "sc-ds7skb-14"
                })(["display:flex;justify-content:center;"]),
                ro = (0, h.Ay)(_r.d5).withConfig({
                    displayName: "BannerEventBoxVariant12styled__LiveTime",
                    componentId: "sc-ds7skb-15"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variant,
                        r = (0, x.q1)(t, n).BannerEventBoxLiveTime;
                    return (0, h.AH)(["", ""], x.se.getTextStyles(r))
                }),
                oo = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__BannerEventBoxDateTime",
                    componentId: "sc-ds7skb-16"
                })(["display:flex;gap:4px;align-items:center;"]),
                io = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__BannerEventBoxLiveTimeContainer",
                    componentId: "sc-ds7skb-17"
                })(["display:flex;gap:4px;align-items:center;"]),
                ao = (0, h.Ay)(f.ZG).withConfig({
                    displayName: "BannerEventBoxVariant12styled__Time",
                    componentId: "sc-ds7skb-18"
                })([""]),
                lo = (0, h.Ay)(f.l2).withConfig({
                    displayName: "BannerEventBoxVariant12styled__Date",
                    componentId: "sc-ds7skb-19"
                })([""]),
                so = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__Dot",
                    componentId: "sc-ds7skb-20"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BannerEventBoxChampionship,
                        r = t.BannerEventBoxSidewaysWithLogosCompactChampionship,
                        o = null != r ? r : n;
                    return (0, h.AH)(["color:", ";"], null == o ? void 0 : o.color)
                }),
                co = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__CompetitorContainer",
                    componentId: "sc-ds7skb-21"
                })(["display:grid;gap:4px;justify-items:center;text-align:center;"]),
                uo = (0, h.Ay)(b).withConfig({
                    displayName: "BannerEventBoxVariant12styled__CompetitorName",
                    componentId: "sc-ds7skb-22"
                })(["width:100%;", ""], x.se.getClippedTextStyles()),
                po = (0, h.Ay)(function(e) {
                    return (0, g.jsx)(j, Wr(Wr({}, e), {}, {
                        variantBannerEventBox: a._g.SidewaysWithLogosCompact
                    }))
                }).withConfig({
                    displayName: "BannerEventBoxVariant12styled__Score",
                    componentId: "sc-ds7skb-23"
                })([""]),
                yo = (0, h.Ay)(f.k0).withConfig({
                    displayName: "BannerEventBoxVariant12styled__MarketBoxWrapper",
                    componentId: "sc-ds7skb-24"
                })(["width:100%;"]),
                fo = h.Ay.div.withConfig({
                    displayName: "BannerEventBoxVariant12styled__BannerAlternativeMarketContainer",
                    componentId: "sc-ds7skb-25"
                })(["display:flex;gap:8px;align-items:center;justify-content:center;"]),
                mo = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        r = e.showLogo,
                        o = e.sportId;
                    return (0, g.jsxs)(co, {
                        children: [(0, g.jsx)(N, {
                            competitor: t,
                            champId: n,
                            children: (0, g.jsx)(go, {
                                showLogo: r,
                                competitor: t,
                                champId: n,
                                sportId: o
                            })
                        }), (0, g.jsx)(uo, {
                            variantBannerEventBox: a._g.SidewaysWithLogos,
                            children: t.name
                        })]
                    })
                },
                go = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        i = e.showLogo,
                        a = e.sportId,
                        l = (0, r.useContext)(o.gI).variants,
                        d = (0, r.useContext)(o.VG),
                        s = d.imageType,
                        c = d.showLogoPlaceholder,
                        u = (0, k.Ke)({
                            competitor: t,
                            imageType: s,
                            champId: n,
                            sportId: a
                        });
                    return u ? (0, g.jsx)(k.BV, {
                        children: i ? (0, g.jsx)(k.hr, {
                            url: null != u ? u : ""
                        }) : null
                    }) : (0, g.jsx)(I, {
                        variantBannerEventBox: null == l ? void 0 : l.BannerEventBox,
                        children: c ? (0, g.jsx)(_, {
                            iconName: "LogoPlaceholder"
                        }) : null
                    })
                };

            function vo(e) {
                return vo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, vo(e)
            }

            function ho(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != vo(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != vo(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == vo(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var xo = (ho(ho(ho(ho(ho(ho(ho(ho(ho(ho(zr = {}, a._g.Default, function(e) {
                    var t = e.time,
                        n = e.date,
                        i = e.competitors,
                        l = e.championship,
                        u = e.onOddSelect,
                        p = e.odds,
                        y = e.onEventClick,
                        m = e.markets,
                        h = e.liveTime,
                        x = e.pointScore,
                        b = e.server,
                        B = e.currentSetScore,
                        w = e.score,
                        j = e.offers,
                        S = e.rc,
                        O = e.backgroundUrl,
                        C = e.width,
                        k = e.withAltMarket,
                        E = e.lst,
                        A = e.showLogos,
                        _ = e.sport,
                        I = (0, r.useContext)(o.gI).variants,
                        H = (0, K.kk)().showLiveIndicator,
                        P = void 0 === H || H,
                        M = (0, r.useContext)(o.VG).imageType === a.HU.None;
                    return (0, g.jsxs)(ge, {
                        backgroundUrl: O,
                        onClick: function() {
                            return y()
                        },
                        isLiveEvent: Boolean(h),
                        variant: a._g.Default,
                        width: C,
                        children: [h ? (0, g.jsxs)(we, {
                            children: [P && (0, g.jsx)(s.mK, {}), (0, g.jsx)(je, {
                                variant: a._g.Default,
                                liveTime: h,
                                lst: E
                            })]
                        }) : (0, g.jsxs)(r.Fragment, {
                            children: [(0, g.jsx)(ve, {
                                variant: a._g.Default,
                                children: t
                            }), (0, g.jsx)(he, {
                                variant: a._g.Default,
                                children: n
                            })]
                        }), (0, g.jsx)(xe, {
                            variant: a._g.Default,
                            children: (0, g.jsx)(ke, {
                                championship: l
                            })
                        }), A || M ? (0, g.jsx)(be, {
                            children: i.map(function(e) {
                                return (0, g.jsx)(N, {
                                    competitor: e,
                                    champId: null == l ? void 0 : l.id,
                                    sportId: null == _ ? void 0 : _.id
                                }, e.id)
                            })
                        }) : null, (0, g.jsxs)(Se, {
                            children: [(0, g.jsx)(ce, {
                                data: {
                                    liveTime: h,
                                    pointScore: x,
                                    server: b,
                                    currentSetScore: B,
                                    score: w,
                                    rc: S,
                                    championship: l
                                },
                                competitors: i,
                                sport: _
                            }), (0, g.jsx)(v, {
                                offers: j
                            })]
                        }), (0, g.jsx)(Be, {
                            withAltMarket: k,
                            oddBoxVariant: null == I ? void 0 : I.OddBox,
                            children: m.map(function(e) {
                                return (0, g.jsx)(d.o6, {
                                    market: e,
                                    variant: c.T39.Default,
                                    onOddSelect: function(t, n) {
                                        var r = t.odd;
                                        return u({
                                            odd: r,
                                            market: e
                                        }, n)
                                    },
                                    odds: p,
                                    marketName: e.isAlt ? (0, g.jsx)(f.Sx, {
                                        children: e.name
                                    }) : null
                                }, e.id)
                            })
                        })]
                    })
                }), a._g.WithCompetitorsSideways, function(e) {
                    var t = e.time,
                        n = e.date,
                        i = e.championship,
                        l = e.competitors,
                        s = e.onOddSelect,
                        p = e.odds,
                        y = e.showLogos,
                        v = e.onEventClick,
                        h = e.markets,
                        x = e.backgroundUrl,
                        b = e.width,
                        B = e.offers,
                        w = e.sport,
                        j = u.V.options.useOptions("offerOptions"),
                        S = null == B ? void 0 : B.find(function(e) {
                            return e.type === c.p4R.BetBuilder
                        }),
                        O = null == j ? void 0 : j.hideOffers.includes(c.p4R.BetBuilder),
                        C = (0, r.useContext)(o.VG).imageType === a.HU.None;
                    return (0, g.jsxs)(Ee, {
                        onClick: function() {
                            return v()
                        },
                        backgroundUrl: x,
                        width: b,
                        variant: a._g.WithCompetitorsSideways,
                        children: [(0, g.jsx)(_e, {
                            children: (0, g.jsx)(ke, {
                                championship: i
                            })
                        }), (0, g.jsxs)("div", {
                            style: {
                                display: "flex",
                                gap: 8,
                                alignItems: "center"
                            },
                            children: [S && !O ? (0, g.jsx)(m.Hp, {
                                offer: S,
                                showDescription: !0,
                                offerOptions: j
                            }) : null, (0, g.jsx)(Ae, {
                                children: "".concat(n, " / ").concat(t)
                            })]
                        }), y || C ? l.map(function(e) {
                            return (0, g.jsx)(N, {
                                competitor: e,
                                champId: null == i ? void 0 : i.id,
                                sportId: null == w ? void 0 : w.id
                            }, e.id)
                        }) : null, l.map(function(e) {
                            return (0, g.jsx)(Ie, {
                                children: e.name
                            }, e.id)
                        }), (0, g.jsx)(He, {
                            children: h.map(function(e) {
                                return (0, g.jsx)(d.o6, {
                                    market: e,
                                    variant: c.T39.Default,
                                    onOddSelect: function(t, n) {
                                        var r = t.odd;
                                        return s({
                                            odd: r,
                                            market: e
                                        }, n)
                                    },
                                    odds: p,
                                    marketName: e.isAlt ? (0, g.jsx)(f.Sx, {
                                        children: e.name
                                    }) : null
                                }, e.id)
                            })
                        })]
                    })
                }), a._g.WithMessageAndCustomLogo, function(e) {
                    var t = e.time,
                        n = e.date,
                        i = e.championship,
                        s = e.competitors,
                        u = e.onOddSelect,
                        p = e.odds,
                        y = e.onEventClick,
                        m = e.markets,
                        v = e.message,
                        h = e.backgroundUrl,
                        x = e.showLogos,
                        b = e.width,
                        B = e.sport,
                        w = (0, r.useContext)(o.VG).customLogoURL,
                        j = (0, r.useContext)(o.VG).imageType === a.HU.None;
                    return (0, g.jsxs)(Pe, {
                        isMobile: l.Xb,
                        onClick: function() {
                            return y()
                        },
                        backgroundUrl: h,
                        width: b,
                        variant: a._g.WithMessageAndCustomLogo,
                        children: [(0, g.jsx)(Ne, {
                            style: {
                                backgroundImage: w && "url(".concat(w, ")")
                            }
                        }), (0, g.jsxs)(Re, {
                            children: [(0, g.jsx)(ze, {
                                children: (0, g.jsx)(ke, {
                                    championship: i
                                })
                            }), (0, g.jsx)(Fe, {
                                children: "".concat(n, " / ").concat(t)
                            })]
                        }), (0, g.jsxs)(Me, {
                            children: [(null == v ? void 0 : v.header) && (0, g.jsx)(Ve, {
                                children: v.header
                            }), (null == v ? void 0 : v.body) && (0, g.jsx)(Te, {
                                children: v.body
                            })]
                        }), s.map(function(e, t) {
                            return (0, g.jsxs)(De, {
                                style: {
                                    gridArea: 0 === t ? "cl1" : "cl2"
                                },
                                children: [x || j ? (0, g.jsx)(N, {
                                    competitor: e,
                                    champId: null == i ? void 0 : i.id,
                                    sportId: null == B ? void 0 : B.id
                                }) : null, (0, g.jsx)(Le, {
                                    children: e.name
                                })]
                            }, e.id)
                        }), l.Xb && (0, g.jsx)($e, {}), (0, g.jsx)(We, {
                            children: m.map(function(e) {
                                return (0, g.jsx)(d.o6, {
                                    market: e,
                                    variant: c.T39.Default,
                                    onOddSelect: function(t, n) {
                                        var r = t.odd;
                                        return u({
                                            odd: r,
                                            market: e
                                        }, n)
                                    },
                                    odds: p,
                                    marketName: e.isAlt ? (0, g.jsx)(f.Sx, {
                                        children: e.name
                                    }) : null
                                }, e.id)
                            })
                        })]
                    })
                }), a._g.WithCategoryLogoAndCustomLogo, function(e) {
                    var t = e.time,
                        n = e.date,
                        i = e.championship,
                        l = e.competitors,
                        u = e.onOddSelect,
                        p = e.odds,
                        y = e.onEventClick,
                        m = e.markets,
                        h = e.category,
                        x = e.sport,
                        b = e.liveTime,
                        B = e.lst,
                        w = e.pointScore,
                        j = e.server,
                        S = e.currentSetScore,
                        O = e.score,
                        C = e.offers,
                        k = e.rc,
                        E = e.backgroundUrl,
                        A = e.width,
                        _ = e.withAltMarket,
                        I = e.showLogos,
                        H = (0, r.useContext)(o.VG).customLogoURL,
                        P = (0, r.useContext)(o.gI).variants,
                        N = (0, K.kk)().showLiveIndicator,
                        M = void 0 === N || N,
                        V = function() {
                            return Array.isArray(H) ? (0, g.jsx)(Xe, {
                                children: null == H ? void 0 : H.map(function(e) {
                                    return (0, g.jsx)(et, {
                                        url: e
                                    }, e)
                                })
                            }) : (0, g.jsxs)(Xe, {
                                children: [(0, g.jsx)(Je, {
                                    category: h
                                }), H ? (0, g.jsx)(et, {
                                    url: H
                                }) : (0, g.jsx)(Qe, {
                                    children: (0, g.jsx)(qe.kT, {
                                        iconName: null == x ? void 0 : x.iconName,
                                        sportId: null == x ? void 0 : x.id
                                    })
                                })]
                            })
                        };
                    return (0, g.jsxs)(Ze, {
                        onClick: function() {
                            return y()
                        },
                        isLiveEvent: Boolean(b),
                        backgroundUrl: E,
                        variant: a._g.WithCategoryLogoAndCustomLogo,
                        width: A,
                        children: [b ? (0, g.jsxs)(nt, {
                            children: [M && (0, g.jsx)(s.mK, {}), (0, g.jsx)(rt, {
                                variant: a._g.WithCategoryLogoAndCustomLogo,
                                liveTime: b,
                                lst: B
                            })]
                        }) : (0, g.jsxs)(r.Fragment, {
                            children: [(0, g.jsx)(Ke, {
                                children: t
                            }), (0, g.jsx)(Ge, {
                                children: n
                            })]
                        }), (0, g.jsx)(Ye, {
                            children: (0, g.jsx)(ke, {
                                championship: i
                            })
                        }), (0, g.jsx)(V, {}), (0, g.jsxs)(ot, {
                            children: [(0, g.jsx)(ce, {
                                data: {
                                    liveTime: b,
                                    pointScore: w,
                                    server: j,
                                    currentSetScore: S,
                                    score: O,
                                    championship: i,
                                    rc: k
                                },
                                competitors: l,
                                showCompetitorsLogo: I,
                                sport: x
                            }), (0, g.jsx)(it, {
                                children: (0, g.jsx)(v, {
                                    offers: C
                                })
                            })]
                        }), (0, g.jsx)(tt, {
                            oddBoxVariant: null == P ? void 0 : P.OddBox,
                            withAltMarket: _,
                            children: m.map(function(e) {
                                return (0, g.jsx)(d.o6, {
                                    market: e,
                                    variant: c.T39.Default,
                                    onOddSelect: function(t, n) {
                                        var r = t.odd;
                                        return u({
                                            odd: r,
                                            market: e
                                        }, n)
                                    },
                                    odds: p,
                                    marketName: e.isAlt ? (0, g.jsx)(f.Sx, {
                                        children: e.name
                                    }) : null
                                }, e.id)
                            })
                        })]
                    })
                }), a._g.Compact, function(e) {
                    var t = e.time,
                        n = e.date,
                        i = e.competitors,
                        l = e.championship,
                        p = e.onOddSelect,
                        y = e.odds,
                        h = e.onEventClick,
                        x = e.markets,
                        b = e.liveTime,
                        B = e.lst,
                        w = e.score,
                        j = e.offers,
                        S = e.pointScore,
                        O = e.currentSetScore,
                        C = e.server,
                        k = e.rc,
                        E = e.sport,
                        A = e.category,
                        _ = e.isBooked,
                        I = e.eventId,
                        H = e.hasStream,
                        P = e.showStats,
                        N = e.backgroundUrl,
                        M = e.width,
                        V = e.withAltMarket,
                        T = e.showLogos,
                        D = (0, r.useContext)(o.gI).variants,
                        L = (0, K.kk)(),
                        W = L.showBookedLiveIndicator,
                        F = void 0 === W || W,
                        z = L.showLiveIndicator,
                        R = void 0 === z || z,
                        $ = u.V.options.useOptions("offerOptions"),
                        q = _ && !b,
                        U = null == j ? void 0 : j.find(function(e) {
                            return e.type === c.p4R.BetBuilder
                        }),
                        Z = null == $ ? void 0 : $.hideOffers.includes(c.p4R.BetBuilder);
                    return (0, g.jsxs)(st.XN, {
                        onClick: function() {
                            return h()
                        },
                        backgroundUrl: N,
                        variant: a._g.Compact,
                        width: M,
                        children: [(0, g.jsxs)(st.vB, {
                            children: [(0, g.jsx)(st.rS, {
                                children: (0, g.jsx)(qe.kT, {
                                    iconName: null == E ? void 0 : E.iconName,
                                    sportId: null == E ? void 0 : E.id
                                })
                            }), U && !Z ? (0, g.jsx)(m.Hp, {
                                offer: U,
                                showDescription: !0,
                                offerOptions: $
                            }) : null, b ? (0, g.jsxs)(r.Fragment, {
                                children: [R && (0, g.jsx)(s.mK, {}), (0, g.jsx)(st.g2, {
                                    variant: a._g.Compact,
                                    liveTime: b,
                                    lst: B
                                })]
                            }) : (0, g.jsxs)(r.Fragment, {
                                children: [(0, g.jsx)(st.gX, {
                                    variant: a._g.Compact,
                                    children: t
                                }), (0, g.jsx)(st.n9, {
                                    variant: a._g.Compact,
                                    children: n
                                })]
                            }), (0, g.jsx)(st.cL, {
                                children: "\u2022"
                            }), (0, g.jsx)(Ue.iF, {
                                category: A,
                                championship: l
                            }), (0, g.jsx)(st.W_, {
                                variant: a._g.Compact,
                                children: (0, g.jsx)(ke, {
                                    championship: l
                                })
                            }), null == j || !j.find(function(e) {
                                return e.type === c.p4R.Promo
                            }) || null != $ && $.hideOffers.includes(c.p4R.Promo) ? null : (0, g.jsx)(at.f, {}), H ? (0, g.jsx)(st.tv, {}) : null]
                        }), (0, g.jsxs)(st.ew, {
                            children: [(0, g.jsx)(ce, {
                                data: {
                                    liveTime: b,
                                    pointScore: S,
                                    server: C,
                                    currentSetScore: O,
                                    score: w,
                                    rc: k,
                                    championship: l
                                },
                                competitors: i,
                                showCompetitorsLogo: T,
                                sport: E
                            }), (0, g.jsxs)(st.vM, {
                                children: [(0, g.jsx)(v, {
                                    offers: null == j ? void 0 : j.filter(function(e) {
                                        return e.type !== c.p4R.BetBuilder
                                    }),
                                    tooltipPlacement: ["left", "right"]
                                }), q && F && (0, g.jsx)(lt.wp, {}), P && (0, g.jsx)(st.t, {
                                    children: (0, g.jsx)(dt.U, {
                                        eventId: I
                                    })
                                })]
                            })]
                        }), (0, g.jsx)(st.pI, {
                            withAltMarket: V,
                            oddBoxVariant: null == D ? void 0 : D.OddBox,
                            children: x.map(function(e) {
                                return (0, g.jsx)(d.o6, {
                                    market: e,
                                    variant: c.T39.Default,
                                    onOddSelect: function(t, n) {
                                        var r = t.odd;
                                        return p({
                                            odd: r,
                                            market: e
                                        }, n)
                                    },
                                    odds: y,
                                    marketName: e.isAlt ? (0, g.jsx)(f.Sx, {
                                        children: e.name
                                    }) : null
                                }, e.id)
                            })
                        })]
                    })
                }), a._g.SidewaysWithLogos, function(e) {
                    var t = e.championship,
                        n = e.competitors,
                        r = e.onOddSelect,
                        o = e.odds,
                        i = e.onEventClick,
                        l = e.markets,
                        s = e.backgroundUrl,
                        u = e.width,
                        p = e.score,
                        y = e.liveTime,
                        m = e.pointScore,
                        v = e.server,
                        h = e.currentSetScore,
                        x = e.showLogos,
                        b = e.rc,
                        B = e.sport,
                        w = (0, K.kk)().showScorePreview,
                        j = b ? "@" : (0, g.jsx)(G.K, {
                            messageKey: "vs"
                        });
                    return (0, g.jsxs)(mt, {
                        onClick: function() {
                            return i()
                        },
                        backgroundUrl: s,
                        width: u,
                        variant: a._g.SidewaysWithLogos,
                        children: [(0, g.jsx)("div", {
                            style: {
                                gridColumn: "span 3"
                            },
                            children: (0, g.jsx)(ct, At(At({}, e), {}, {
                                variant: a._g.SidewaysWithLogos
                            }))
                        }), w && m ? (0, g.jsxs)(bt, {
                            children: [(0, g.jsxs)(Bt, {
                                children: [1 === v ? (0, g.jsx)(Ct, {}) : null, (0, g.jsx)(St, {
                                    children: m[0]
                                })]
                            }), (0, g.jsx)(St, {
                                children: " - "
                            }), (0, g.jsxs)(Bt, {
                                children: [(0, g.jsx)(St, {
                                    children: m[1]
                                }), 2 === v ? (0, g.jsx)(Ct, {}) : null]
                            }), (0, g.jsxs)(Bt, {
                                children: [(0, g.jsx)(jt, {
                                    children: null == h ? void 0 : h[0]
                                }), y ? (0, g.jsx)(xt, {
                                    children: null == p ? void 0 : p[0]
                                }) : null]
                            }), (0, g.jsx)(wt, {}), (0, g.jsxs)(Bt, {
                                children: [y ? (0, g.jsx)(xt, {
                                    children: null == p ? void 0 : p[1]
                                }) : null, (0, g.jsx)(jt, {
                                    children: null == h ? void 0 : h[1]
                                })]
                            })]
                        }) : (0, g.jsx)(Ot, {
                            children: y && p ? p.join(" - ") : j
                        }), n.map(function(e) {
                            return (0, g.jsxs)(ht, {
                                children: [(0, g.jsx)(gt, {
                                    variantBannerEventBox: a._g.SidewaysWithLogos,
                                    children: e.name
                                }), (0, g.jsx)(N, {
                                    competitor: e,
                                    champId: null == t ? void 0 : t.id,
                                    showPlaceholder: !1,
                                    sportId: null == B ? void 0 : B.id,
                                    children: (0, g.jsx)(It, {
                                        showLogo: x,
                                        competitor: e,
                                        champId: null == t ? void 0 : t.id,
                                        sportId: null == B ? void 0 : B.id
                                    })
                                })]
                            }, e.id)
                        }), (0, g.jsx)(vt, {
                            children: l.map(function(e) {
                                return (0, g.jsx)(d.o6, {
                                    market: e,
                                    variant: c.T39.Default,
                                    onOddSelect: function(t, n) {
                                        var o = t.odd;
                                        return r({
                                            odd: o,
                                            market: e
                                        }, n)
                                    },
                                    odds: o,
                                    marketName: (0, g.jsx)(f.Sx, {
                                        variant: a._g.SidewaysWithLogos,
                                        children: e.headerName
                                    })
                                }, e.id)
                            })
                        })]
                    })
                }), a._g.American, function(e) {
                    var t = e.championship,
                        n = e.competitors,
                        i = e.onOddSelect,
                        d = e.odds,
                        s = e.onEventClick,
                        c = e.markets,
                        u = e.backgroundUrl,
                        p = e.width,
                        y = e.score,
                        f = e.eventId,
                        m = e.pitchers,
                        v = e.liveTime,
                        h = e.showLogos,
                        x = e.sport,
                        b = (0, Nt.WD)().translate,
                        B = (0, K.kk)().showMoreMarketsButton,
                        w = (0, r.useContext)(o.VG).imageType,
                        j = function(e) {
                            var t = e.odd,
                                n = e.market;
                            return 0 !== e.oddIndex && ![a.ol.FirstCompetitorWin, a.ol.SecondCompetitorWin].includes(t.typeId) && B && 0 !== n.oddIds.length
                        },
                        S = function(e, t) {
                            return (0, g.jsx)(Pt.Z9, {
                                odd: e,
                                variant: a.TF.American,
                                onOddSelect: function(e, n) {
                                    return i({
                                        odd: e,
                                        market: t
                                    }, n)
                                }
                            })
                        };
                    return (0, g.jsxs)(Wt, {
                        onClick: function() {
                            return s()
                        },
                        backgroundUrl: u,
                        width: p,
                        variant: a._g.SidewaysWithLogos,
                        children: [(0, g.jsx)(ct, Jt(Jt({}, e), {}, {
                            variant: a._g.SidewaysWithLogos
                        })), (0, g.jsxs)(Ft, {
                            children: [n.map(function(e, n) {
                                return (0, g.jsxs)($t, {
                                    style: {
                                        gridArea: "c".concat(n)
                                    },
                                    children: [(0, g.jsxs)(Rt, {
                                        children: [h ? (0, g.jsx)(P, {
                                            variantBannerEventBox: a._g.SidewaysWithLogos,
                                            skipSizeStyles: !0,
                                            children: (0, g.jsx)(k.wp, {
                                                imageType: w,
                                                competitor: e,
                                                champId: null == t ? void 0 : t.id,
                                                sportId: null == x ? void 0 : x.id
                                            })
                                        }) : null, (0, g.jsxs)(zt, {
                                            children: [e.name, (o = e.id, i = null == m ? void 0 : m.find(function(e) {
                                                return e.competitorId === o
                                            }), i ? (0, g.jsxs)(Ut, {
                                                children: [i.name, " (".concat(b("L" === i.hand ? "Hand left" : "Hand right"), ")")]
                                            }) : null)]
                                        })]
                                    }), y ? (0, g.jsx)(Zt, {
                                        countDigits: (r = y, r.reduce(function(e, t) {
                                            return Math.max(e, t.toString().length)
                                        }, 0)),
                                        children: y.slice()[n]
                                    }) : null]
                                }, e.id);
                                var r, o, i
                            }), c.map(function(e, t) {
                                return (0, g.jsxs)(r.Fragment, {
                                    children: [0 !== (0, l.Hc)(d, e.oddIds).length ? (0, g.jsx)(Gt, {
                                        style: {
                                            gridArea: "mn".concat(t)
                                        },
                                        children: e.headerName
                                    }) : null, (0, l.Hc)(d, e.oddIds).map(function(n, o) {
                                        return (0, g.jsxs)(r.Fragment, {
                                            children: [(0, g.jsx)(Kt, {
                                                style: {
                                                    gridArea: "m".concat(t).concat(o)
                                                },
                                                children: S(n, e)
                                            }), j({
                                                odd: n,
                                                market: e,
                                                oddIndex: o
                                            }) ? (0, g.jsx)(qt, {
                                                style: {
                                                    gridRow: 4,
                                                    gridColumn: 3 + t
                                                },
                                                children: (0, g.jsx)(Ht.$B, {
                                                    eventId: f,
                                                    typeId: e.typeId,
                                                    onOddSelect: function(e, t) {
                                                        return i(e, t)
                                                    },
                                                    isLive: Boolean(v)
                                                })
                                            }) : null]
                                        }, n.id)
                                    })]
                                }, t)
                            })]
                        })]
                    })
                }), a._g.ESports, function(e) {
                    var t = e.time,
                        n = e.date,
                        i = e.competitors,
                        l = e.championship,
                        u = e.onOddSelect,
                        p = e.odds,
                        y = e.onEventClick,
                        m = e.markets,
                        h = e.liveTime,
                        x = e.pointScore,
                        b = e.server,
                        B = e.currentSetScore,
                        w = e.score,
                        j = e.offers,
                        S = e.rc,
                        O = e.backgroundUrl,
                        C = e.width,
                        k = e.withAltMarket,
                        E = e.category,
                        A = e.lst,
                        _ = e.showLogos,
                        I = e.sport,
                        H = (0, r.useContext)(o.gI).variants,
                        P = (0, K.kk)().showLiveIndicator,
                        M = void 0 === P || P,
                        V = (0, r.useContext)(o.VG).imageType === a.HU.None;
                    return (0, g.jsxs)(en, {
                        backgroundUrl: O,
                        onClick: function() {
                            return y()
                        },
                        variant: a._g.ESports,
                        width: C,
                        children: [h ? (0, g.jsx)(dn, {
                            children: (0, g.jsxs)(an, {
                                "data-show-indicator": M,
                                children: [M && (0, g.jsx)(s.mK, {}), (0, g.jsx)(ln, {
                                    children: null == E ? void 0 : E.name
                                }), (0, g.jsx)(un, {
                                    variant: a._g.ESports,
                                    liveTime: h,
                                    lst: A
                                })]
                            })
                        }) : (0, g.jsx)(dn, {
                            children: (0, g.jsxs)(on, {
                                children: [(0, g.jsx)(sn, {
                                    variant: a._g.ESports,
                                    children: t
                                }), (0, g.jsx)(ln, {
                                    children: null == E ? void 0 : E.name
                                }), (0, g.jsx)(cn, {
                                    variant: a._g.ESports,
                                    children: n
                                })]
                            })
                        }), (0, g.jsx)(tn, {
                            variant: a._g.ESports,
                            children: (0, g.jsx)(ke, {
                                championship: l
                            })
                        }), _ || V ? (0, g.jsx)(nn, {
                            children: i.map(function(e) {
                                return (0, g.jsx)(N, {
                                    competitor: e,
                                    champId: null == l ? void 0 : l.id,
                                    sportId: null == I ? void 0 : I.id
                                }, e.id)
                            })
                        }) : null, (0, g.jsxs)(pn, {
                            children: [(0, g.jsx)(ce, {
                                data: {
                                    liveTime: h,
                                    pointScore: x,
                                    server: b,
                                    currentSetScore: B,
                                    score: w,
                                    rc: S,
                                    championship: l
                                },
                                competitors: i,
                                sport: I
                            }), (0, g.jsx)(v, {
                                offers: j
                            })]
                        }), (0, g.jsx)(rn, {
                            withAltMarket: k,
                            oddBoxVariant: null == H ? void 0 : H.OddBox,
                            children: m.map(function(e) {
                                return (0, g.jsx)(d.o6, {
                                    market: e,
                                    variant: c.T39.Default,
                                    onOddSelect: function(t, n) {
                                        var r = t.odd;
                                        return u({
                                            odd: r,
                                            market: e
                                        }, n)
                                    },
                                    odds: p,
                                    marketName: e.isAlt ? (0, g.jsx)(f.Sx, {
                                        children: e.name
                                    }) : null
                                }, e.id)
                            })
                        })]
                    })
                }), a._g.SidewaysWithLogosUnified, function(e) {
                    var t = e.championship,
                        n = e.competitors,
                        r = e.onOddSelect,
                        o = e.odds,
                        i = e.onEventClick,
                        l = e.markets,
                        s = e.backgroundUrl,
                        u = e.width,
                        p = e.score,
                        y = e.liveTime,
                        m = e.pointScore,
                        v = e.server,
                        h = e.currentSetScore,
                        x = e.rc,
                        b = e.showLogos,
                        B = e.sport,
                        w = (0, K.kk)().showScorePreview,
                        j = x ? "@" : (0, g.jsx)(G.K, {
                            messageKey: "vs"
                        });
                    return (0, g.jsxs)(vn, {
                        onClick: function() {
                            return i()
                        },
                        backgroundUrl: s,
                        width: u,
                        variant: a._g.SidewaysWithLogosUnified,
                        children: [(0, g.jsx)("div", {
                            style: {
                                gridColumn: "span 3"
                            },
                            children: (0, g.jsx)(ct, In(In({}, e), {}, {
                                variant: a._g.SidewaysWithLogosUnified
                            }))
                        }), w && m ? (0, g.jsxs)(wn, {
                            children: [(0, g.jsxs)(jn, {
                                children: [1 === v ? (0, g.jsx)(En, {}) : null, (0, g.jsx)(Cn, {
                                    children: m[0]
                                })]
                            }), (0, g.jsx)(Cn, {
                                children: " - "
                            }), (0, g.jsxs)(jn, {
                                children: [(0, g.jsx)(Cn, {
                                    children: m[1]
                                }), 2 === v ? (0, g.jsx)(En, {}) : null]
                            }), (0, g.jsxs)(jn, {
                                children: [(0, g.jsx)(On, {
                                    children: null == h ? void 0 : h[0]
                                }), y ? (0, g.jsx)(Bn, {
                                    children: null == p ? void 0 : p[0]
                                }) : null]
                            }), (0, g.jsx)(Sn, {}), (0, g.jsxs)(jn, {
                                children: [y ? (0, g.jsx)(Bn, {
                                    children: null == p ? void 0 : p[1]
                                }) : null, (0, g.jsx)(On, {
                                    children: null == h ? void 0 : h[1]
                                })]
                            })]
                        }) : (0, g.jsx)(kn, {
                            children: y && p ? p.join(" - ") : j
                        }), n.map(function(e) {
                            return (0, g.jsxs)(bn, {
                                children: [(0, g.jsx)(hn, {
                                    variantBannerEventBox: a._g.SidewaysWithLogosUnified,
                                    children: e.name
                                }), (0, g.jsx)(N, {
                                    competitor: e,
                                    champId: null == t ? void 0 : t.id,
                                    sportId: null == B ? void 0 : B.id,
                                    showPlaceholder: !1,
                                    children: (0, g.jsx)(Pn, {
                                        showLogo: b,
                                        competitor: e,
                                        champId: null == t ? void 0 : t.id,
                                        sportId: null == B ? void 0 : B.id
                                    })
                                })]
                            }, e.id)
                        }), (0, g.jsx)(xn, {
                            children: l.map(function(e) {
                                return (0, g.jsx)(d.o6, {
                                    market: e,
                                    variant: c.T39.Default,
                                    onOddSelect: function(t, n) {
                                        var o = t.odd;
                                        return r({
                                            odd: o,
                                            market: e
                                        }, n)
                                    },
                                    odds: o,
                                    marketName: (0, g.jsx)(f.Sx, {
                                        children: e.headerName
                                    })
                                }, e.id)
                            })
                        })]
                    })
                }), a._g.WithHeader, function(e) {
                    var t = e.time,
                        n = e.date,
                        i = e.competitors,
                        l = e.championship,
                        u = e.onOddSelect,
                        p = e.hasStream,
                        y = e.odds,
                        v = e.onEventClick,
                        h = e.markets,
                        x = e.liveTime,
                        b = e.pointScore,
                        B = e.server,
                        w = e.currentSetScore,
                        j = e.score,
                        S = e.offers,
                        O = e.rc,
                        C = e.backgroundUrl,
                        k = e.width,
                        E = e.category,
                        A = e.withAltMarket,
                        _ = e.lst,
                        I = e.isBooked,
                        H = e.showLogos,
                        P = e.eventId,
                        N = e.sport,
                        M = e.showStats,
                        V = (0, r.useContext)(o.gI).variants,
                        T = (0, K.kk)(),
                        D = T.showLiveIndicator,
                        L = void 0 === D || D,
                        W = T.showBookedLiveIndicator,
                        F = I && !x;
                    return (0, g.jsxs)(Nn, {
                        onClick: function() {
                            return v()
                        },
                        width: k,
                        children: [(0, g.jsxs)(Vn, {
                            backgroundUrl: C,
                            children: [(0, g.jsx)(zn, {
                                category: E,
                                championship: l
                            }), (0, g.jsxs)(Rn, {
                                children: [(0, g.jsxs)(qn, {
                                    children: [(0, g.jsx)(Ln, {
                                        variant: a._g.WithHeader,
                                        children: (0, g.jsx)(ke, {
                                            championship: l
                                        })
                                    }), (0, g.jsxs)(Un, {
                                        children: [L && x ? (0, g.jsx)(s.mK, {}) : null, F && W && (0, g.jsx)(lt.wp, {}), p ? (0, g.jsx)(Kn, {}) : null, M && (0, g.jsx)(Gn, {
                                            children: (0, g.jsx)(dt.U, {
                                                eventId: P
                                            })
                                        }), (0, g.jsx)(Zn, {
                                            children: (0, g.jsx)(qe.kT, {
                                                iconName: null == N ? void 0 : N.iconName,
                                                sportId: null == N ? void 0 : N.id
                                            }, null == N ? void 0 : N.id)
                                        })]
                                    })]
                                }), (0, g.jsxs)(qn, {
                                    children: [x ? (0, g.jsx)(Fn, {
                                        variant: a._g.WithHeader,
                                        liveTime: x,
                                        lst: _
                                    }) : (0, g.jsxs)($n, {
                                        children: [(0, g.jsx)(Tn, {
                                            variant: a._g.WithHeader,
                                            children: t
                                        }), (0, g.jsx)(Dn, {
                                            variant: a._g.WithHeader,
                                            children: n
                                        })]
                                    }), S ? (0, g.jsx)(Un, {
                                        children: (0, g.jsx)(m.mZ, {
                                            offers: S
                                        })
                                    }) : null]
                                })]
                            })]
                        }), (0, g.jsxs)(Mn, {
                            children: [(0, g.jsx)(ce, {
                                showInlineCompetitorsLogo: H,
                                data: {
                                    liveTime: x,
                                    pointScore: b,
                                    server: B,
                                    currentSetScore: w,
                                    score: j,
                                    rc: O,
                                    championship: l
                                },
                                competitors: i,
                                sport: N
                            }), (0, g.jsx)(Wn, {
                                withAltMarket: A,
                                oddBoxVariant: null == V ? void 0 : V.OddBox,
                                children: h.map(function(e) {
                                    return (0, g.jsx)(d.o6, {
                                        market: e,
                                        variant: c.T39.Default,
                                        onOddSelect: function(t, n) {
                                            var r = t.odd;
                                            return u({
                                                odd: r,
                                                market: e
                                            }, n)
                                        },
                                        odds: y,
                                        marketName: (0, g.jsx)(f.Sx, {
                                            variant: a._g.WithHeader,
                                            children: e.name
                                        })
                                    }, e.id)
                                })
                            })]
                        })]
                    })
                }), ho(ho(ho(zr, a._g.SidewaysWithHeader, function(e) {
                    var t = e.time,
                        n = e.date,
                        i = e.competitors,
                        l = e.championship,
                        p = e.onOddSelect,
                        y = e.hasStream,
                        v = e.odds,
                        h = e.onEventClick,
                        x = e.markets,
                        b = e.liveTime,
                        B = e.pointScore,
                        w = e.server,
                        j = e.currentSetScore,
                        S = e.score,
                        O = e.offers,
                        C = e.rc,
                        k = e.backgroundUrl,
                        E = e.width,
                        A = e.category,
                        _ = e.withAltMarket,
                        I = e.lst,
                        H = e.isBooked,
                        P = e.showLogos,
                        N = e.eventId,
                        M = e.sport,
                        V = e.showStats,
                        T = (0, r.useContext)(o.gI).variants,
                        D = u.V.options.useOptions("offerOptions"),
                        L = (0, K.kk)(),
                        W = L.showLiveIndicator,
                        F = void 0 === W || W,
                        z = L.showBookedLiveIndicator,
                        R = (0, K.kk)().showScorePreview,
                        $ = H && !b,
                        q = C ? "@" : (0, g.jsx)(G.K, {
                            messageKey: "vs"
                        }),
                        U = null == O ? void 0 : O.filter(function(e) {
                            return !(null != D && D.hideOffers.includes(e.type))
                        });
                    return (0, g.jsxs)(er, {
                        onClick: function() {
                            return h()
                        },
                        width: E,
                        children: [(0, g.jsxs)(tr, {
                            backgroundUrl: k,
                            children: [(0, g.jsx)(nr, {
                                category: A,
                                championship: l
                            }), (0, g.jsxs)(rr, {
                                children: [(0, g.jsx)(or, {
                                    variant: a._g.SidewaysWithHeader,
                                    children: (0, g.jsx)(ke, {
                                        championship: l
                                    })
                                }), (0, g.jsxs)(ir, {
                                    children: [F && b ? (0, g.jsx)(s.mK, {}) : null, $ && z && (0, g.jsx)(lt.wp, {}), y ? (0, g.jsx)(ar, {}) : null, V && (0, g.jsx)(lr, {
                                        children: (0, g.jsx)(dt.U, {
                                            eventId: N
                                        })
                                    }), (0, g.jsx)(dr, {
                                        children: (0, g.jsx)(qe.kT, {
                                            iconName: null == M ? void 0 : M.iconName,
                                            sportId: null == M ? void 0 : M.id
                                        }, null == M ? void 0 : M.id)
                                    })]
                                })]
                            })]
                        }), (0, g.jsxs)(sr, {
                            children: [(0, g.jsxs)(cr, {
                                children: [(0, g.jsx)(Er, {
                                    competitor: i[0],
                                    champId: null == l ? void 0 : l.id,
                                    showLogo: P,
                                    sportId: null == M ? void 0 : M.id
                                }), (0, g.jsxs)(pr, {
                                    children: [R && B ? (0, g.jsxs)(fr, {
                                        children: [(0, g.jsxs)(mr, {
                                            children: [1 === w ? (0, g.jsx)(br, {}) : null, (0, g.jsx)(hr, {
                                                children: B[0]
                                            })]
                                        }), (0, g.jsx)(hr, {
                                            children: " - "
                                        }), (0, g.jsxs)(mr, {
                                            children: [(0, g.jsx)(hr, {
                                                children: B[1]
                                            }), 2 === w ? (0, g.jsx)(br, {}) : null]
                                        }), (0, g.jsxs)(mr, {
                                            children: [(0, g.jsx)(vr, {
                                                children: null == j ? void 0 : j[0]
                                            }), b ? (0, g.jsx)(yr, {
                                                children: null == S ? void 0 : S[0]
                                            }) : null]
                                        }), (0, g.jsx)(gr, {}), (0, g.jsxs)(mr, {
                                            children: [b ? (0, g.jsx)(yr, {
                                                children: null == S ? void 0 : S[1]
                                            }) : null, (0, g.jsx)(vr, {
                                                children: null == j ? void 0 : j[1]
                                            })]
                                        })]
                                    }) : (0, g.jsx)(xr, {
                                        children: b && S ? S.join(" - ") : q
                                    }), (0, g.jsx)(wr, {
                                        children: b ? (0, g.jsx)(jr, {
                                            variant: a._g.SidewaysWithHeader,
                                            liveTime: b,
                                            lst: I
                                        }) : (0, g.jsxs)(Sr, {
                                            children: [(0, g.jsx)(Cr, {
                                                variant: a._g.SidewaysWithHeader,
                                                children: n
                                            }), (0, g.jsx)(Or, {
                                                variant: a._g.SidewaysWithHeader,
                                                children: t
                                            })]
                                        })
                                    })]
                                }), i[1] ? (0, g.jsx)(Er, {
                                    competitor: i[1],
                                    champId: null == l ? void 0 : l.id,
                                    showLogo: P,
                                    sportId: null == M ? void 0 : M.id
                                }) : null]
                            }), (0, g.jsx)(kr, {
                                withAltMarket: _,
                                oddBoxVariant: null == T ? void 0 : T.OddBox,
                                children: x.map(function(e) {
                                    return (0, g.jsx)(d.o6, {
                                        market: e,
                                        variant: c.T39.Default,
                                        onOddSelect: function(t, n) {
                                            var r = t.odd;
                                            return p({
                                                odd: r,
                                                market: e
                                            }, n)
                                        },
                                        odds: v,
                                        marketName: (0, g.jsxs)(Br, {
                                            "data-multiple": Boolean(null == U ? void 0 : U.length),
                                            children: [(0, g.jsx)(f.Sx, {
                                                variant: a._g.SidewaysWithHeader,
                                                children: e.name
                                            }), null != U && U.length ? (0, g.jsx)(m.mZ, {
                                                offers: U
                                            }) : null]
                                        })
                                    }, e.id)
                                })
                            })]
                        })]
                    })
                }), a._g.CompactWithoutOdds, function(e) {
                    var t = e.time,
                        n = e.date,
                        r = e.competitors,
                        o = e.championship,
                        i = e.onEventClick,
                        l = e.liveTime,
                        d = e.lst,
                        p = e.score,
                        y = e.offers,
                        f = e.pointScore,
                        v = e.currentSetScore,
                        h = e.server,
                        x = e.rc,
                        b = e.backgroundUrl,
                        B = e.width,
                        w = e.showLogos,
                        j = e.sport,
                        S = (0, K.kk)().showLiveIndicator,
                        O = void 0 === S || S,
                        C = u.V.options.useOptions("offerOptions"),
                        k = null == y ? void 0 : y.find(function(e) {
                            return e.type === c.p4R.BetBuilder
                        }),
                        E = null == C ? void 0 : C.hideOffers.includes(c.p4R.BetBuilder);
                    return (0, g.jsxs)(Ir, {
                        onClick: function() {
                            return i()
                        },
                        backgroundUrl: b,
                        variant: a._g.CompactWithoutOdds,
                        width: B,
                        children: [(0, g.jsx)(ce, {
                            data: {
                                liveTime: l,
                                pointScore: f,
                                server: h,
                                currentSetScore: v,
                                score: p,
                                rc: x,
                                championship: o
                            },
                            competitors: r,
                            showInlineCompetitorsLogo: w,
                            sport: j
                        }), (0, g.jsxs)(Vr, {
                            children: [l ? (0, g.jsxs)(Mr, {
                                children: [O && (0, g.jsx)(s.mK, {}), (0, g.jsx)(Tr, {
                                    variant: a._g.CompactWithoutOdds,
                                    liveTime: l,
                                    lst: d
                                })]
                            }) : (0, g.jsx)(Vr, {
                                children: (0, g.jsxs)(Mr, {
                                    children: [(0, g.jsx)(Hr, {
                                        variant: a._g.CompactWithoutOdds,
                                        children: t
                                    }), (0, g.jsx)(Nr, {
                                        children: "\u2022"
                                    }), (0, g.jsx)(Pr, {
                                        variant: a._g.CompactWithoutOdds,
                                        children: n
                                    })]
                                })
                            }), k && !E ? (0, g.jsx)(m.Hp, {
                                offer: k,
                                showDescription: !0,
                                offerOptions: C
                            }) : null]
                        })]
                    })
                }), a._g.SidewaysWithLogosCompact, function(e) {
                    var t = e.time,
                        n = e.date,
                        r = e.competitors,
                        o = e.championship,
                        i = e.onEventClick,
                        l = e.onOddSelect,
                        u = e.liveTime,
                        p = e.lst,
                        y = e.score,
                        v = e.offers,
                        h = e.pointScore,
                        x = e.currentSetScore,
                        b = e.server,
                        B = e.rc,
                        w = e.backgroundUrl,
                        j = e.withAltMarket,
                        S = e.width,
                        O = e.showLogos,
                        C = e.markets,
                        k = e.odds,
                        E = e.sport,
                        A = (0, K.kk)().showLiveIndicator,
                        _ = void 0 === A || A,
                        I = B ? "@" : (0, g.jsx)(G.K, {
                            messageKey: "vs"
                        });
                    return (0, g.jsxs)(Rr, {
                        onClick: function() {
                            return i()
                        },
                        backgroundUrl: w,
                        variant: a._g.SidewaysWithLogosCompact,
                        width: S,
                        children: [(0, g.jsxs)($r, {
                            children: [(0, g.jsx)("div", {}), (0, g.jsx)(Ur, {
                                children: (0, g.jsx)(ke, {
                                    championship: o
                                })
                            }), v ? (0, g.jsx)(qr, {
                                children: (0, g.jsx)(m.mZ, {
                                    offers: v
                                })
                            }) : null]
                        }), (0, g.jsxs)(Zr, {
                            children: [(0, g.jsx)(mo, {
                                competitor: r[0],
                                champId: null == o ? void 0 : o.id,
                                sportId: null == E ? void 0 : E.id,
                                showLogo: O
                            }), (0, g.jsxs)(Kr, {
                                children: [h ? (0, g.jsxs)(Gr, {
                                    children: [(0, g.jsxs)(Yr, {
                                        children: [1 === b ? (0, g.jsx)(Jr, {}) : null, (0, g.jsx)(Xr, {
                                            children: h[0]
                                        })]
                                    }), (0, g.jsx)(Xr, {
                                        children: " : "
                                    }), (0, g.jsxs)(Yr, {
                                        children: [(0, g.jsx)(Xr, {
                                            children: h[1]
                                        }), 2 === b ? (0, g.jsx)(Jr, {}) : null]
                                    }), (0, g.jsxs)(Yr, {
                                        children: [(0, g.jsx)(Qr, {
                                            children: null == x ? void 0 : x[0]
                                        }), u ? (0, g.jsx)(po, {
                                            children: null == y ? void 0 : y[0]
                                        }) : null]
                                    }), (0, g.jsx)(eo, {}), (0, g.jsxs)(Yr, {
                                        children: [u ? (0, g.jsx)(po, {
                                            children: null == y ? void 0 : y[1]
                                        }) : null, (0, g.jsx)(Qr, {
                                            children: null == x ? void 0 : x[1]
                                        })]
                                    })]
                                }) : (0, g.jsx)(to, {
                                    children: u && y ? y.join(" : ") : I
                                }), (0, g.jsx)(no, {
                                    children: u ? (0, g.jsxs)(io, {
                                        children: [_ && (0, g.jsx)(s.mK, {}), (0, g.jsx)(ro, {
                                            variant: a._g.SidewaysWithLogosCompact,
                                            liveTime: u,
                                            lst: p
                                        })]
                                    }) : (0, g.jsxs)(oo, {
                                        children: [(0, g.jsx)(lo, {
                                            variant: a._g.SidewaysWithLogosCompact,
                                            children: n
                                        }), (0, g.jsx)(so, {
                                            children: "\u2022"
                                        }), (0, g.jsx)(ao, {
                                            variant: a._g.SidewaysWithLogosCompact,
                                            children: t
                                        })]
                                    })
                                })]
                            }), r[1] ? (0, g.jsx)(mo, {
                                competitor: r[1],
                                champId: null == o ? void 0 : o.id,
                                showLogo: O,
                                sportId: null == E ? void 0 : E.id
                            }) : null]
                        }), (0, g.jsx)(yo, {
                            withAltMarket: j,
                            children: C.map(function(e) {
                                return (0, g.jsx)(d.o6, {
                                    market: e,
                                    variant: c.T39.Default,
                                    onOddSelect: function(t, n) {
                                        var r = t.odd;
                                        return l({
                                            odd: r,
                                            market: e
                                        }, n)
                                    },
                                    odds: k,
                                    marketName: (0, g.jsx)(fo, {
                                        children: (0, g.jsx)(f.Sx, {
                                            variant: a._g.SidewaysWithLogosCompact,
                                            children: e.name
                                        })
                                    })
                                }, e.id)
                            })
                        })]
                    })
                })),
                bo = n(13983),
                Bo = n(37498),
                wo = n(83633);

            function jo(e) {
                return jo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, jo(e)
            }

            function So(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Oo(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? So(Object(n), !0).forEach(function(t) {
                        Co(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : So(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Co(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != jo(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != jo(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == jo(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ko = function(e) {
                    var t, n = e.event,
                        d = e.data,
                        s = e.message,
                        c = e.width,
                        u = e.showChampShortName,
                        p = e.variant,
                        y = (0, r.useContext)(o.xu),
                        f = y.onEventSelect,
                        m = y.onOddSelect,
                        v = (0, r.useContext)(o.gI).variants,
                        h = (0, r.useContext)(o.VG).imageType,
                        x = (0, r.useContext)(o.C0),
                        b = (0, bo.Ci)(),
                        B = p === a.YO.American && (null == v ? void 0 : v.BannerEventBox) === a._g.SidewaysWithLogos,
                        w = (0, r.useMemo)(function() {
                            var e;
                            return B ? xo[a._g.American] : xo[null !== (e = null == v ? void 0 : v.BannerEventBox) && void 0 !== e ? e : a._g.Default]
                        }, [B, null == v ? void 0 : v.BannerEventBox]),
                        j = (0, l.Hc)(d.championships, n.champId),
                        S = (0, l.Hc)(d.competitors, n.competitorIds),
                        O = (0, k.VI)({
                            competitors: S,
                            imageType: h,
                            champId: null == j ? void 0 : j.id,
                            sportId: null == j || null === (t = j.sport) || void 0 === t ? void 0 : t.id
                        }),
                        C = x.event[n.id] || x.championship[n.champId] || x.category[n.catId] || x.sport[n.sportId],
                        E = Array.from(d.markets.values()).some(function(e) {
                            return e.isAlt
                        });
                    return (0, g.jsx)(Bo.w, {
                        value: null == j ? void 0 : j.sport,
                        children: (0, g.jsx)(Ao, {
                            value: {
                                showChampShortName: Boolean(u)
                            },
                            children: (0, g.jsx)(w, Oo({
                                showLogos: O,
                                withAltMarket: E,
                                odds: d.odds,
                                markets: (0, l.Hc)(d.markets, B ? n.marketIds : n.marketIds.slice(0, 1)),
                                competitors: S,
                                championship: j,
                                category: null == j ? void 0 : j.category,
                                sport: null == j ? void 0 : j.sport,
                                message: s,
                                onOddSelect: function(e, t) {
                                    var r = e.odd,
                                        o = e.market,
                                        i = {
                                            odd: r,
                                            event: n,
                                            sport: null == j ? void 0 : j.sport,
                                            category: null == j ? void 0 : j.category,
                                            competitors: S,
                                            championship: j,
                                            market: o,
                                            widgetInfo: b
                                        };
                                    wo.Bt.emit("onOddSelected", {
                                        selection: i,
                                        options: t
                                    }), null == m || m(Oo(Oo({}, r), {}, {
                                        eventId: n.id,
                                        champId: null == j ? void 0 : j.id
                                    }))
                                },
                                onEventClick: function() {
                                    null == f || f(Oo(Oo({}, n), {}, {
                                        event: n,
                                        championships: j && [j],
                                        categories: (null == j ? void 0 : j.category) && [j.category],
                                        sport: null == j ? void 0 : j.sport
                                    }))
                                },
                                date: (0, i.po)(n.startDate, a.nY.DayMonth),
                                time: (0, i.po)(n.startDate, a.nY.Time),
                                offers: n.offers,
                                rc: n.rc,
                                isBooked: n.isBooked,
                                eventId: n.id,
                                hasStream: n.hasStream,
                                showStats: n.hasStats,
                                width: c,
                                backgroundUrl: C,
                                pitchers: n.pitchers
                            }, "liveTime" in n && {
                                liveTime: n.liveTime,
                                score: n.score,
                                pointScore: n.pointScore,
                                currentSetScore: n.currentSetScore,
                                server: n.server,
                                lst: n.lst
                            }))
                        })
                    })
                },
                Eo = (0, r.createContext)({
                    showChampShortName: !1
                }),
                Ao = Eo.Provider;

            function _o(e) {
                return _o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, _o(e)
            }

            function Io(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Ho(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Io(Object(n), !0).forEach(function(t) {
                        Po(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Io(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Po(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != _o(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != _o(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == _o(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var No = function(e, t) {
                return {
                    BannerEventBox: Ho({
                        iconBackground: e.palette.primary.main,
                        iconColor: e.palette.text.primary,
                        width: 320,
                        spacing: 20,
                        mobileWidth: 250,
                        borderWidth: 1,
                        borderColor: e.palette.grey[300],
                        borderRadius: 4 * e.shape.borderRadius,
                        background: e.palette.common.white,
                        paddingVertical: e.spacing(2.5),
                        paddingHorizontal: e.spacing(2.5),
                        messageBodyFont: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "24px"],
                        messageHeaderFont: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "24px"],
                        messageHeaderColor: e.palette.secondary.main,
                        messageBodyColor: e.palette.text.primary
                    }, t.BannerEventBox),
                    BannerEventBoxStreamingIcon: Ho({
                        iconColor: e.palette.text.primary
                    }, t.BannerEventBox),
                    BannerEventBoxTime: Ho({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 24, e.typography.fontStyleNormal, e.typography.fontWeightBold, "30px"]
                    }, t.BannerEventBoxTime),
                    BannerEventBoxServerIndicator: Ho({
                        color: e.palette.primary.main
                    }, t.BannerEventBoxServerIndicator),
                    BannerEventBoxLiveTime: Ho({
                        color: e.palette.error.dark,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "21px"]
                    }, t.BannerEventBoxLiveTime),
                    BannerEventBoxCompetitor: Ho({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "17px"],
                        textTransform: "unset"
                    }, t.BannerEventBoxCompetitor),
                    BannerEventBoxScore: Ho({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "15px"]
                    }, t.BannerEventBoxScore),
                    BannerEventBoxPointScore: Ho({
                        color: e.palette.error.dark,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "15px"]
                    }, t.BannerEventBoxPointScore),
                    BannerEventBoxCurrentSetScore: Ho({
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, t.BannerEventBoxCurrentSetScore),
                    BannerEventBoxDivider: Ho({
                        background: e.palette.divider,
                        width: 1,
                        height: "85%"
                    }, t.BannerEventBoxDivider),
                    BannerEventBoxDate: Ho({
                        font: [e.typography.fontFamily, 20, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "26px"],
                        color: e.palette.text.secondary
                    }, t.BannerEventBoxDate),
                    BannerEventBoxStats: Ho({
                        iconColor: e.palette.text.primary
                    }, t.BannerEventBoxStats),
                    BannerEventBoxChampionship: Ho({
                        font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "20px"],
                        color: e.palette.text.secondary
                    }, t.BannerEventBoxChampionship),
                    BannerEventBoxZeroMargin: Ho({
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        font: [e.typography.fontFamily, 18, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"]
                    }, t.BannerEventBoxZeroMargin),
                    BannerEventBoxLabelIcon: Ho({
                        iconHeight: 29
                    }, t.BannerEventBoxLabelIcon),
                    BannerAlternativeMarket: Ho({
                        borderColor: "unset",
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 0,
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "14px"],
                        paddingVertical: e.spacing(.5),
                        paddingHorizontal: e.spacing(.5)
                    }, t.BannerAlternativeMarket),
                    BannerEventBoxESportsCategory: Ho({
                        borderColor: "unset",
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 0,
                        background: e.palette.grey[500],
                        color: e.palette.common.white,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "14px"],
                        paddingVertical: e.spacing(.5),
                        paddingHorizontal: e.spacing(.5)
                    }, t.BannerEventBoxESportsCategory),
                    BannerEventBoxWithHeaderHeader: Ho({
                        background: "#29B271",
                        spacing: e.spacing(),
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(1.5)
                    }, t.BannerEventBoxWithHeaderHeader),
                    BannerEventBoxSidewaysWithHeaderHeader: Ho({
                        background: e.palette.primary.main,
                        spacing: e.spacing(),
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(1.5)
                    }, t.BannerEventBoxSidewaysWithHeaderHeader),
                    BannerEventBoxSidewaysWithHeader: Ho({
                        background: e.palette.background.paper,
                        borderRadius: e.shape.borderRadius,
                        spacing: e.spacing(),
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(1.5)
                    }, t.BannerEventBoxSidewaysWithHeader),
                    BannerEventBoxSidewaysWithHeaderChampionship: Ho({
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "20px"],
                        color: e.palette.text.primary
                    }, t.BannerEventBoxSidewaysWithHeaderChampionship),
                    BannerEventBoxSidewaysWithHeaderAlternativeMarket: Ho({
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "14px"]
                    }, t.BannerEventBoxSidewaysWithHeaderAlternativeMarket),
                    BannerEventBoxSidewaysWithLogosCompactAlternativeMarket: Ho({
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "14px"]
                    }, t.BannerEventBoxSidewaysWithLogosCompactAlternativeMarket),
                    BannerEventBoxSidewaysWithHeaderTime: Ho({
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "14px"]
                    }, t.BannerEventBoxSidewaysWithHeaderTime),
                    BannerEventBoxSidewaysWithHeaderDate: Ho({
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "14px"]
                    }, t.BannerEventBoxSidewaysWithHeaderDate)
                }
            }
        },
        65163: (e, t, n) => {
            n.d(t, {
                N: () => r
            });
            var r = 8
        },
        98293: (e, t, n) => {
            n.d(t, {
                B3: () => O,
                B6: () => _,
                En: () => x,
                Hz: () => S,
                RT: () => f,
                Sx: () => A,
                Sy: () => C,
                Tt: () => b,
                Tv: () => m,
                Vy: () => I,
                ZG: () => v,
                cG: () => k,
                cL: () => E,
                im: () => B,
                k0: () => h,
                l2: () => g,
                lG: () => j,
                m: () => w
            });
            var r = n(24662),
                o = n(41591),
                i = n(21913),
                a = n(59349),
                l = n(58999),
                d = n(8145),
                s = n(14041),
                c = n(35475),
                u = n(65163),
                p = n(90550),
                y = n(10564),
                f = (0, r.Ay)(c.d5).withConfig({
                    displayName: "BannerEventBoxstyled__LiveTimeBase",
                    componentId: "sc-odspal-1"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variant,
                        o = (0, a.q1)(t, n).BannerEventBoxLiveTime;
                    return (0, r.AH)(["", ""], a.se.getTextStyles(o))
                }),
                m = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__ChampionshipBase",
                    componentId: "sc-odspal-2"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variant,
                        o = (0, a.q1)(t, n).BannerEventBoxChampionship;
                    return (0, r.AH)(["", ""], a.se.getTextStyles(o))
                }),
                g = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__DateBase",
                    componentId: "sc-odspal-3"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variant,
                        o = (0, a.q1)(t, n).BannerEventBoxDate;
                    return (0, r.AH)(["", ""], a.se.getTextStyles(o))
                }),
                v = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__TimeBase",
                    componentId: "sc-odspal-4"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variant,
                        o = (0, a.q1)(t, n).BannerEventBoxTime;
                    return (0, r.AH)(["", ""], a.se.getTextStyles(o))
                }),
                h = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__MarketsBaseContainer",
                    componentId: "sc-odspal-5"
                })(["display:grid;align-items:end;", ""], function(e) {
                    var t, n, i, d, s, c, u, p, y, f, m, g, v = e.theme,
                        h = e.oddBoxVariant,
                        x = e.withAltMarket,
                        b = v.preset,
                        B = b.BannerAlternativeMarket,
                        w = b.MarketBox,
                        j = (0, o.te)(v, h),
                        S = j.OddBox,
                        O = j.OddBoxLabel,
                        C = (0, a.Bc)(null == O || null === (t = O.font) || void 0 === t ? void 0 : t[4], null == O || null === (n = O.font) || void 0 === n ? void 0 : n[1]),
                        k = (0, a.Bc)(null == S || null === (i = S.font) || void 0 === i ? void 0 : i[4], null == O || null === (d = O.font) || void 0 === d ? void 0 : d[1]),
                        E = (0, a._h)(null != B ? B : S).normalized,
                        A = x ? (0, a._u)((0, a.Bc)(null === (s = null !== (c = null == B ? void 0 : B.font) && void 0 !== c ? c : null == S ? void 0 : S.font) || void 0 === s ? void 0 : s[4], null === (u = null !== (p = null == B ? void 0 : B.font) && void 0 !== p ? p : null == O ? void 0 : O.font) || void 0 === u ? void 0 : u[1]), E.top, E.bottom, (0, a.o$)(null == w ? void 0 : w.spacing)) : 0,
                        _ = (0, a.o$)(null !== (y = x ? null === (f = null != B ? B : S) || void 0 === f ? void 0 : f.borderWidth : 0) && void 0 !== y ? y : 0),
                        I = (0, a._u)(_, (0, a.o$)(null !== (m = null == S ? void 0 : S.borderWidth) && void 0 !== m ? m : 0)),
                        H = (0, a.o$)(null !== (g = null == S ? void 0 : S.spacing) && void 0 !== g ? g : 0),
                        P = (0, a._h)(S),
                        N = (0, a.o$)(P.top + P.bottom);
                    switch (h) {
                        case l.TF.OddNameOnTop:
                        case l.TF.OddValueOnTop:
                            return (0, r.AH)(["height:calc( ", " + ", " + ", " + ", " + ", " + ", " * 2 );"], A, C, k, H, N, I);
                        case l.TF.OddValueOnly:
                            return (0, r.AH)(["height:calc( ", " + ", " + ", " + ", " * 2 );"], A, k, N, I);
                        case l.TF.American:
                            return (0, r.AH)(["min-height:45px;height:calc( ", " + ", " + ", " + 8px + ", " * 2 );"], A, C, k, I);
                        default:
                            return (0, r.AH)(["height:calc( ", " + max(", ",", ") + ", " + ", " * 2 );"], A, C, k, N, I)
                    }
                }),
                x = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__BannerEventBoxContainerBase",
                    componentId: "sc-odspal-6"
                })(["", ""], function(e) {
                    var t = e.backgroundUrl,
                        n = e.theme,
                        o = e.variant,
                        i = e.width,
                        l = (0, a.q1)(n, o).BannerEventBox;
                    return t ? (0, r.AH)(["", " background:center / cover no-repeat ", ";box-shadow:", ";background-color:", ";"], a.se.getSizeStyles({
                        width: null != i ? i : null == l ? void 0 : l.width
                    }), "url(".concat(t, ")"), null == l ? void 0 : l.boxShadow, null == l ? void 0 : l.background) : (0, r.AH)(["box-shadow:", ";", " ", ""], null == l ? void 0 : l.boxShadow, a.se.getSizeStyles({
                        width: null != i ? i : null == l ? void 0 : l.width
                    }), a.se.getBackgroundImageStyles(null == l ? void 0 : l.backgroundImage, null == l ? void 0 : l.background))
                }),
                b = (0, r.Ay)(i.Tt).withConfig({
                    displayName: "BannerEventBoxstyled__ZeroMargin",
                    componentId: "sc-odspal-7"
                })(["place-self:center end;", ""], function(e) {
                    var t = e.theme.preset.BannerEventBoxZeroMargin;
                    return (0, r.AH)(["", " ", ""], a.se.getPaddingStyles(t), a.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                B = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__LabelContainer",
                    componentId: "sc-odspal-8"
                })(["display:flex;place-self:center end;", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.BannerEventBoxLabelIcon,
                        i = n.BannerEventBoxZeroMargin,
                        l = (0, a._h)(i).normalized;
                    return null != o && o.iconHeight ? (0, r.AH)(["img{", "}"], a.se.getSizeStyles({
                        height: null == o ? void 0 : o.iconHeight
                    })) : (0, r.AH)(["", " img{height:calc( ", " + calc(", " + ", ") );}"], a.se.getFontStyles(null == i ? void 0 : i.font), (0, a.a0)(null == i || null === (t = i.font) || void 0 === t ? void 0 : t[4]), l.top, l.bottom)
                }),
                w = (0, r.Ay)(g).withConfig({
                    displayName: "BannerEventBoxstyled__HeaderDate",
                    componentId: "sc-odspal-9"
                })(["white-space:nowrap;"]),
                j = (0, r.Ay)(v).withConfig({
                    displayName: "BannerEventBoxstyled__HeaderTime",
                    componentId: "sc-odspal-10"
                })([""]),
                S = (0, r.Ay)(m).withConfig({
                    displayName: "BannerEventBoxstyled__HeaderChampionship",
                    componentId: "sc-odspal-11"
                })(["", ""], a.se.getClippedTextStyles()),
                O = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__HeaderContainer",
                    componentId: "sc-odspal-12"
                })(["display:flex;min-width:0;gap:8px;"]),
                C = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__HeaderRow",
                    componentId: "sc-odspal-13"
                })(["display:flex;gap:6px;align-items:center;flex-basis:auto;flex-shrink:1,"]),
                k = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__Divider",
                    componentId: "sc-odspal-14"
                })(["height:100%;width:1px;", ""], function(e) {
                    var t = e.theme,
                        n = e.variant,
                        o = (0, a.q1)(t, n).BannerEventBoxDivider;
                    return (0, r.AH)(["background:", ";"], null == o ? void 0 : o.background)
                }),
                E = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__Dot",
                    componentId: "sc-odspal-15"
                })(["", ""], function(e) {
                    var t = e.theme,
                        n = e.variant,
                        o = (0, a.q1)(t, n).BannerEventBoxChampionship;
                    return (0, r.AH)(["color:", ";"], null == o ? void 0 : o.color)
                }),
                A = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__BannerAlternativeMarket",
                    componentId: "sc-odspal-16"
                })(["", ";"], function(e) {
                    var t, n, i, l, c = e.theme,
                        u = e.variant,
                        p = (0, s.useContext)(d.gI).variants,
                        y = (0, o.te)(c, null == p ? void 0 : p.OddBox).OddBox,
                        f = (0, a.q1)(c, u).BannerAlternativeMarket;
                    return (0, r.AH)(["text-align:", ";text-transform:", ";background:", ";color:", ";", ";", ";", ";"], null !== (t = null == f ? void 0 : f.textAlign) && void 0 !== t ? t : "center", null == f ? void 0 : f.textTransform, null === (n = null != f ? f : y) || void 0 === n ? void 0 : n.background, null !== (i = null == f ? void 0 : f.color) && void 0 !== i ? i : null == y ? void 0 : y.color, a.se.getFontStyles(null !== (l = null == f ? void 0 : f.font) && void 0 !== l ? l : null == y ? void 0 : y.font), a.se.getPaddingStyles(null != f ? f : y), a.se.getBorderStyles(null != f ? f : y))
                }),
                _ = r.Ay.div.withConfig({
                    displayName: "BannerEventBoxstyled__BannerEventBoxChamp",
                    componentId: "sc-odspal-17"
                })(["&[data-limited-name='true']{max-width:", "ch;", "}&[data-limited-name='false']{", ";}"], u.N, a.se.getFadedTextStyles("rtl" === p.i.direction), a.se.getClippedTextStyles()),
                I = (0, r.Ay)(y.iF).withConfig({
                    displayName: "BannerEventBoxstyled__BannerEventBoxFlagIcon",
                    componentId: "sc-odspal-18"
                })(["min-width:16px;"])
        }
    }
]);