"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [3063], {
        13087: (e, t, r) => {
            r.d(t, {
                mK: () => j,
                _l: () => O,
                Bv: () => x
            });
            var o = r(14041),
                n = r(58999),
                i = r(8145),
                a = r(64968),
                u = r(59349),
                c = r(24662),
                s = c.Ay.div.withConfig({
                    displayName: "LiveIndicatorVariant0styled__LiveIndicatorContainer",
                    componentId: "sc-1mrhjx9-0"
                })(["white-space:nowrap;", ""], function(e) {
                    var t = e.theme.preset.LiveIndicator;
                    return (0, c.AH)(["", " background:", ";color:", ";text-transform:", ";", " ", ""], u.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, u.se.getBorderStyles(t), u.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                l = r(31085),
                p = r(52554);

            function f(e) {
                return f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, f(e)
            }

            function y(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, o)
                }
                return r
            }

            function d(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? y(Object(r), !0).forEach(function(t) {
                        b(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : y(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function b(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != f(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var o = r.call(e, t || "default");
                            if ("object" != f(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == f(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var g = (0, c.Ay)(function(e) {
                    return (0, l.jsx)(p.Jg, d(d({}, e), {}, {
                        iconName: "LiveIndicator"
                    }))
                }).withConfig({
                    displayName: "LiveIndicatorstyled__LiveIndicatorIcon",
                    componentId: "sc-jpsxut-0"
                })(["width:100%;height:100%;", ""], function(e) {
                    var t = e.theme.preset.LiveIndicator;
                    return (0, c.AH)(["color:", ";"], null == t ? void 0 : t.background)
                }),
                m = (0, c.Ay)(g).withConfig({
                    displayName: "LiveIndicatorstyled__HorseRacingLiveIndicatorIcon",
                    componentId: "sc-jpsxut-1"
                })(["width:13px;height:10px;"]),
                v = c.Ay.div.withConfig({
                    displayName: "LiveIndicatorVariant1styled__LiveIndicatorContainer",
                    componentId: "sc-kqlhn7-0"
                })(["align-self:center;", ""], function(e) {
                    var t, r, o = e.theme.preset.LiveIndicator;
                    return (0, c.AH)(["", ""], u.se.getSizeStyles({
                        width: null !== (t = null == o ? void 0 : o.iconWidth) && void 0 !== t ? t : 20,
                        height: null !== (r = null == o ? void 0 : o.iconHeight) && void 0 !== r ? r : 16
                    }))
                });

            function h(e) {
                return h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, h(e)
            }

            function w(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != h(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var o = r.call(e, t || "default");
                            if ("object" != h(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == h(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var S = w(w({}, n.sA.Default, function() {
                    return (0, l.jsx)(s, {
                        children: (0, l.jsx)(a.K, {
                            messageKey: "Live"
                        })
                    })
                }), n.sA.WithIcon, function() {
                    return (0, l.jsx)(v, {
                        children: (0, l.jsx)(g, {})
                    })
                }),
                j = function() {
                    var e = (0, o.useContext)(i.gI).variants,
                        t = (0, o.useMemo)(function() {
                            var t;
                            return S[null !== (t = null == e ? void 0 : e.LiveIndicator) && void 0 !== t ? t : n.sA.Default]
                        }, [null == e ? void 0 : e.LiveIndicator]);
                    return (0, l.jsx)(t, {})
                },
                O = function() {
                    return (0, l.jsx)(m, {})
                };

            function T(e) {
                return T = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, T(e)
            }

            function L(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, o)
                }
                return r
            }

            function P(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? L(Object(r), !0).forEach(function(t) {
                        k(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : L(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function k(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != T(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var o = r.call(e, t || "default");
                            if ("object" != T(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == T(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var x = function(e, t) {
                return {
                    LiveIndicator: P({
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
        41614: (e, t, r) => {
            r.d(t, {
                U: () => v,
                L: () => O
            });
            var o = r(64968),
                n = r(24662),
                i = r(131),
                a = r(59349),
                u = n.Ay.button.withConfig({
                    displayName: "TopLeaguesTabsstyled__TopLeaguesTab",
                    componentId: "sc-3c5snt-0"
                })(["display:grid;grid-auto-flow:column;align-items:center;touch-action:manipulation;height:100%;cursor:pointer;pointer-events:auto;", ""], function(e) {
                    var t = e.theme,
                        r = e.selected,
                        o = t.preset,
                        u = o.TopLeaguesTab,
                        c = o.TopLeaguesTabSelected;
                    return (0, n.AH)(["gap:", ";", ";"], (0, a.o$)(null == u ? void 0 : u.spacing), (0, i.k5)({
                        common: u,
                        selected: c,
                        isSelected: r
                    }))
                }),
                c = n.Ay.div.withConfig({
                    displayName: "TopLeaguesTabsstyled__TopLeaguesTabsContainer",
                    componentId: "sc-3c5snt-1"
                })(["display:flex;align-items:center;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.TopLeaguesTabs,
                        o = t.TopLeaguesTab;
                    return (0, n.AH)(["gap:", ";", ""], (0, a.o$)(null == r ? void 0 : r.spacing), (0, i.qE)({
                        tabsContainer: r,
                        tab: o
                    }))
                }),
                s = n.Ay.div.withConfig({
                    displayName: "TopLeaguesTabsstyled__TopLeaguesTabLabel",
                    componentId: "sc-3c5snt-2"
                })(["", ""], a.se.getClippedTextStyles()),
                l = n.Ay.div.withConfig({
                    displayName: "TopLeaguesTabsstyled__TopLeaguesTabCount",
                    componentId: "sc-3c5snt-3"
                })(["display:flex;align-items:center;justify-content:center;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.TopLeaguesTabCount,
                        o = t.TopLeaguesTabSelectedCount;
                    return (0, n.AH)(["", " ", " background:", ";color:", ";", " ", " box-shadow:", ";text-shadow:", ";&[data-selected='true']{background:", ";color:", ";box-shadow:", ";text-shadow:", ";", " ", "}"], a.se.getPaddingStyles(r), a.se.getSizeStyles({
                        width: null == r ? void 0 : r.width,
                        height: null == r ? void 0 : r.height
                    }), null == r ? void 0 : r.background, null == r ? void 0 : r.color, a.se.getBorderStyles(r), a.se.getFontStyles(null == r ? void 0 : r.font), null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.textShadow, null == o ? void 0 : o.background, null == o ? void 0 : o.color, null == o ? void 0 : o.boxShadow, null == o ? void 0 : o.textShadow, a.se.getBorderStyles(o), a.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                p = r(86356),
                f = r(58999),
                y = r(73784),
                d = r(31085);

            function b(e) {
                return b = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, b(e)
            }

            function g(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != b(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var o = r.call(e, t || "default");
                            if ("object" != b(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == b(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var m = g(g({}, f.JQ.TopLeagues, "Top leagues"), f.JQ.MyLeagues, "myLeaguesTitle"),
                v = function() {
                    var e = p.u.useSnap(),
                        t = e.tabOrder,
                        r = e.activeTabType,
                        n = y.favourites.hooks.useChampionships();
                    return 1 === t.length ? (0, d.jsx)(o.K, {
                        messageKey: m[r]
                    }) : (0, d.jsx)(c, {
                        children: t.map(function(e) {
                            return (0, d.jsxs)(u, {
                                selected: e === r,
                                onClick: function(t) {
                                    t.stopPropagation(), p.u.setActiveTabType(e)
                                },
                                children: [(0, d.jsx)(s, {
                                    children: (0, d.jsx)(o.K, {
                                        messageKey: m[e]
                                    })
                                }), e === f.JQ.MyLeagues ? (0, d.jsx)(l, {
                                    "data-selected": e === r,
                                    children: n.length
                                }) : null]
                            }, e)
                        })
                    })
                };

            function h(e) {
                return h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, h(e)
            }

            function w(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, o)
                }
                return r
            }

            function S(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? w(Object(r), !0).forEach(function(t) {
                        j(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : w(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function j(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != h(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var o = r.call(e, t || "default");
                            if ("object" != h(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == h(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var O = function(e, t) {
                return {
                    TopLeaguesTabs: S({
                        borderRadius: 0,
                        borderWidth: 0,
                        borderColor: "unset",
                        spacing: e.spacing(2),
                        paddingHorizontal: e.spacing(0),
                        paddingVertical: e.spacing(0),
                        background: e.palette.primary.main
                    }, t.TopLeaguesTabs),
                    TopLeaguesTab: S(S({}, a.TV), {}, {
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: 0,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        background: "transparent",
                        color: e.palette.text.secondary,
                        textTransform: "capitalize",
                        paddingHorizontal: e.spacing(0),
                        paddingVertical: e.spacing(0),
                        spacing: e.spacing(.5)
                    }, t.TopLeaguesTab),
                    TopLeaguesTabSelected: S(S({}, a.ki), {}, {
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        borderWidth: 0,
                        borderColor: "unset",
                        color: e.palette.text.primary
                    }, t.TopLeaguesTabSelected),
                    TopLeaguesTabCount: S({
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: "50%",
                        color: e.palette.primary.main,
                        background: e.palette.text.secondary,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: e.spacing(.5),
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"],
                        width: 16,
                        height: 16
                    }, t.TopLeaguesTabCount),
                    TopLeaguesTabSelectedCount: S({
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: "50%",
                        color: e.palette.text.primary,
                        background: e.palette.common.white,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"]
                    }, t.TopLeaguesTabSelectedCount)
                }
            }
        },
        73185: (e, t, r) => {
            r.d(t, {
                N: () => s,
                g: () => c
            });
            var o = r(19694),
                n = r(46195),
                i = r(58999),
                a = r(3105),
                u = r(73784),
                c = n.z.object({
                    filterBySport: n.z.boolean().default(!1),
                    showSportIcon: n.z.boolean().default(!1),
                    showShortName: n.z.boolean().default(!1),
                    showHeader: n.z.boolean().default(!0),
                    page: n.z.nativeEnum(i.DR).optional(),
                    variants: o.$f.pick({
                        TopLeagues: !0,
                        LiveIndicator: !0
                    }).optional(),
                    leaguesTabOrder: n.z.array(n.z.nativeEnum(i.JQ)).default([i.JQ.TopLeagues]).refine(function(e) {
                        return new Set(e).size === e.length
                    }, {
                        message: "Must be an array of unique strings"
                    })
                }).merge(o.ze).merge(o.qF).merge(o.lN.omit({
                    resetStrategy: !0
                })).merge(o.Xn.pick({
                    onTopLeagueClick: !0
                })).merge(o.bT.pick({
                    sportId: !0
                }).partial()).merge(a.w3.pick({
                    showLiveIndicator: !0
                })).merge(o.kz.pick({
                    scrollerControls: !0,
                    slideWidth: !0
                })).merge(u.FavouritesFeatureFlagsSchema.pick({
                    showFavouriteChampsIndicator: !0
                })),
                s = n.z.object({
                    showSportIcon: n.z.boolean().default(!1),
                    page: n.z.nativeEnum(i.DR).optional(),
                    variants: o.$f.pick({
                        LiveIndicator: !0
                    }).optional()
                }).merge(o.ze).merge(o.Xn.pick({
                    onTopLeagueClick: !0,
                    onChampionshipSelect: !0
                })).merge(o.bT.pick({
                    sportId: !0
                }).partial()).merge(a.w3.pick({
                    showLiveIndicator: !0
                })).merge(o.kz.pick({
                    scrollerControls: !0
                }))
        },
        86356: (e, t, r) => {
            r.d(t, {
                u: () => S
            });
            var o = r(32217),
                n = r(58999),
                i = r(73784),
                a = r(89168),
                u = r(94204),
                c = r(33673),
                s = r(64349);

            function l(e) {
                return l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, l(e)
            }

            function p(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, o)
                }
                return r
            }

            function f(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? p(Object(r), !0).forEach(function(t) {
                        y(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : p(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function y(e, t, r) {
                return (t = b(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function d(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var o = t[r];
                    o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, b(o.key), o)
                }
            }

            function b(e) {
                var t = function(e, t) {
                    if ("object" != l(e) || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var o = r.call(e, t || "default");
                        if ("object" != l(o)) return o;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == l(t) ? t : t + ""
            }

            function g(e, t, r) {
                (function(e, t) {
                    if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
                })(e, t), t.set(e, r)
            }

            function m(e, t) {
                return e.get(function(e, t, r) {
                    if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : r;
                    throw new TypeError("Private element is not present on this object")
                }(e, t))
            }
            var v = function() {
                    return "".concat((0, c.GN)().web, "widget/GetFavouritesChamps")
                },
                h = new WeakMap,
                w = new WeakMap,
                S = new(function() {
                    return e = function e() {
                        var t = this;
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), g(this, h, (0, a.BX)({
                            data: o.o.create(),
                            sportId: void 0,
                            filterBySport: !1,
                            tabOrder: [n.JQ.TopLeagues],
                            activeTabType: n.JQ.TopLeagues
                        })), g(this, w, new s.hd({
                            useValidation: !0,
                            path: v,
                            pollingDelay: 6e4,
                            onResponse: function(e) {
                                m(h, t).data = o.o.map(e, {
                                    sportId: m(h, t).sportId,
                                    filterBySport: m(h, t).filterBySport
                                })
                            }
                        }))
                    }, (t = [{
                        key: "setSportId",
                        value: function(e) {
                            m(h, this).sportId = e
                        }
                    }, {
                        key: "setFilterBySport",
                        value: function(e) {
                            m(h, this).filterBySport = e
                        }
                    }, {
                        key: "setActiveTabType",
                        value: function(e) {
                            m(h, this).activeTabType = e, e !== n.JQ.TopLeagues ? e !== n.JQ.MyLeagues || i.favourites.methods.fetchChamps() : this.fetch()
                        }
                    }, {
                        key: "setTabOrder",
                        value: function(e) {
                            m(h, this).tabOrder = e, e[0] !== m(h, this).activeTabType && this.setActiveTabType(e[0])
                        }
                    }, {
                        key: "fetch",
                        value: function() {
                            m(w, this).fetch()
                        }
                    }, {
                        key: "stop",
                        value: function() {
                            m(w, this).stop(), i.favourites.methods.stopChamps()
                        }
                    }, {
                        key: "useSnap",
                        value: function() {
                            return (0, u.s)(m(h, this))
                        }
                    }, {
                        key: "useDataByPage",
                        value: function(e) {
                            var t = this.useSnap(),
                                r = t.data,
                                o = t.activeTabType,
                                a = i.favourites.hooks.useChampsData();
                            return o === n.JQ.MyLeagues ? a : e === n.DR.Racing || e === n.DR.RacingDetails ? f(f({}, r), {}, {
                                topLeagues: r.topLeagues.filter(function(e) {
                                    var t, r;
                                    return [n.de.Greyhounds, n.de.HorseRacing].includes(null !== (t = null === (r = e.sport) || void 0 === r ? void 0 : r.typeId) && void 0 !== t ? t : 0)
                                })
                            }) : r
                        }
                    }, {
                        key: "useIsLoading",
                        value: function(e) {
                            var t = this.useSnap(),
                                r = i.favourites.hooks.useChampsData(),
                                o = this.useDataByPage(e);
                            return t.tabOrder.length > 1 ? t.data.isLoading && r.isLoading : o.isLoading
                        }
                    }]) && d(e.prototype, t), r && d(e, r), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, t, r
                }())
        },
        89777: (e, t, r) => {
            r.r(t), r.d(t, {
                WTopLeagues: () => j,
                default: () => O
            });
            var o = r(14041),
                n = r(8145),
                i = r(5240),
                a = r(32808),
                u = r(31794),
                c = r(86356),
                s = r(73185),
                l = r(60838),
                p = r(3105),
                f = r(73784),
                y = r(41614),
                d = r(58999),
                b = r(69647),
                g = r(31085);

            function m(e) {
                return m = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, m(e)
            }

            function v(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, o)
                }
                return r
            }

            function h(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? v(Object(r), !0).forEach(function(t) {
                        w(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : v(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function w(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != m(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var o = r.call(e, t || "default");
                            if ("object" != m(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == m(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var S = function(e) {
                    var t = e.enableExpansion,
                        r = e.expand,
                        n = e.showSportIcon,
                        i = e.sportId,
                        s = e.filterBySport,
                        p = e.showHeader,
                        b = e.showShortName,
                        m = e.sameWidth,
                        v = e.page,
                        h = e.leaguesTabOrder,
                        w = e.showFavouriteChampsIndicator,
                        S = c.u.useDataByPage(v),
                        j = c.u.useIsLoading(v),
                        O = c.u.useSnap().activeTabType;
                    return (0, o.useEffect)(function() {
                        return c.u.setSportId(i), c.u.fetch(),
                            function() {
                                c.u.stop()
                            }
                    }, [i]), (0, o.useEffect)(function() {
                        c.u.setFilterBySport(s), c.u.setTabOrder(h), (0, a.KV)(a.qz.TopLeagues, {
                            enableExpansion: t,
                            expand: r
                        })
                    }, [h, s, t, r]), j ? (0, g.jsx)(u.vd, {}) : (0, g.jsx)(f.FavouritesFeatureFlagsProvider, {
                        value: {
                            showFavouriteChampsIndicator: O === d.JQ.MyLeagues && w
                        },
                        children: (0, g.jsx)(l.Ec, {
                            data: S,
                            showSportIcon: n,
                            showHeader: p,
                            showShortName: b,
                            sameWidth: m,
                            children: (0, g.jsx)(y.U, {})
                        }, "".concat(i, "_").concat(O))
                    })
                },
                j = function(e) {
                    var t = s.g.safeParse(e);
                    if (!t.success) return (0, i.gT)(t.error.errors, "WTopLeagues"), null;
                    var r = t.data,
                        o = r.onTopLeagueClick,
                        a = r.iconOverride,
                        u = r.showLiveIndicator,
                        c = r.variants,
                        l = r.scrollerControls,
                        f = r.slideWidth,
                        y = [{
                            type: n.cp.SportContentCallbacks,
                            value: {
                                onTopLeagueClick: o
                            }
                        }, {
                            type: n.cp.Variants,
                            value: {
                                variants: c
                            }
                        }, {
                            type: n.cp.ScrollerOptions,
                            value: {
                                scrollerControls: l,
                                slideWidth: f
                            }
                        }, (0, n.Qd)(p.Gx, {
                            value: {
                                showLiveIndicator: u
                            }
                        }), (0, n.Qd)(b.P, {
                            iconOverride: a
                        })];
                    return (0, g.jsx)(n.Lo, {
                        providers: y,
                        children: (0, g.jsx)(S, h({}, t.data))
                    })
                };
            const O = j
        }
    }
]);