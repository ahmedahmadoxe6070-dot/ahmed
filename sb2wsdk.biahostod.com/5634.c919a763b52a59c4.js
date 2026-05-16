"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [5634, 7223], {
        5634: (e, t, r) => {
            r.d(t, {
                cD: () => n.EventDetailsMarkets,
                ab: () => d,
                o_: () => Ie.o_,
                ZE: () => st,
                VZ: () => f.VirtualEventDetailsMarkets,
                Hl: () => v,
                sb: () => f.VirtualEventMarketsBase,
                Ao: () => M,
                Rk: () => q,
                Eh: () => x.Eh,
                z8: () => z,
                fm: () => X,
                b6: () => N,
                qy: () => le,
                Rs: () => pe,
                pi: () => ne,
                sT: () => ve,
                et: () => Se,
                _U: () => x._U,
                vQ: () => x.vQ,
                g0: () => x.g0,
                RS: () => x.RS,
                jW: () => x.jW,
                Sw: () => x.Sw,
                Ge: () => x.Ge,
                IT: () => x.IT,
                Zl: () => x.Zl,
                UH: () => x.UH,
                bn: () => x.bn,
                yg: () => Ce,
                tE: () => qe,
                mJ: () => Ie.mJ,
                p_: () => Ie.p_,
                eM: () => Ie.eM,
                Ui: () => Ie.Ui,
                xg: () => Ie.xg,
                zL: () => Ie.zL
            });
            var n = r(49237),
                o = r(14041),
                i = r(31085);

            function a(e) {
                return a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, a(e)
            }

            function s(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function l(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(r), !0).forEach(function(t) {
                        c(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : s(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function c(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != a(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != a(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == a(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var u = (0, o.lazy)(function() {
                    return Promise.resolve().then(r.bind(r, 49237))
                }),
                d = function(e) {
                    return (0, i.jsx)(o.Suspense, {
                        fallback: (0, i.jsx)("div", {}),
                        children: (0, i.jsx)(u, l({}, e))
                    })
                },
                f = r(23356);

            function p(e) {
                return p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, p(e)
            }

            function h(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function y(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? h(Object(r), !0).forEach(function(t) {
                        m(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : h(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function m(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != p(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != p(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == p(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var g = (0, o.lazy)(function() {
                    return Promise.resolve().then(r.bind(r, 23356))
                }),
                v = function(e) {
                    return (0, i.jsx)(o.Suspense, {
                        fallback: (0, i.jsx)("div", {}),
                        children: (0, i.jsx)(g, y({}, e))
                    })
                },
                b = r(30585),
                w = r(21920),
                k = r(41591),
                _ = r(58999),
                S = r(5240),
                O = r(90702),
                x = r(17105),
                j = r(73784);

            function E(e) {
                return E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, E(e)
            }

            function C(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function I(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? C(Object(r), !0).forEach(function(t) {
                        P(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : C(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function P(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != E(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != E(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == E(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var M = function(e) {
                var t = e.data,
                    r = e.onOddSelect,
                    n = e.marketGroupId,
                    a = j.favourites.hooks.useMarkets(),
                    s = t.competitors,
                    l = t.id,
                    c = t.markets,
                    u = t.odds,
                    d = t.marketGroups.find(function(e) {
                        return e.id === n
                    }),
                    f = (0, S.AK)(u),
                    p = (0, x.q7)(c.map(function(e) {
                        return I(I({}, e), {}, {
                            variant: void 0,
                            desktopOddIds: [e.oddIds],
                            mobileOddIds: [e.oddIds],
                            shortName: e.name,
                            isBB: !1,
                            so: 0
                        })
                    })),
                    h = (0, o.useCallback)(function() {
                        return d ? (0, x.Zl)({
                            marketIds: d.marketIds,
                            marketsMap: p,
                            isBB: !1,
                            favMarkets: a
                        }) : []
                    }, [p, d, a]);
                return (0, i.jsx)(O.tR, {
                    children: h().map(function(e) {
                        return (0, i.jsx)(b.O, {
                            champId: t.champ.id,
                            sportId: t.sport.id,
                            competitors: s,
                            childMarkets: [],
                            offers: [],
                            eventId: l,
                            desktopOdds: (0, w.h)({
                                ids: e.desktopOddIds,
                                odds: f,
                                isBB: !1
                            }),
                            mobileOdds: (0, w.h)({
                                ids: e.mobileOddIds,
                                odds: f,
                                isBB: !1
                            }),
                            odds: f,
                            shouldBeOpen: !0,
                            market: e,
                            liveTime: void 0,
                            children: function(e) {
                                var t = e.market,
                                    n = e.odd;
                                return (0, i.jsx)(k.Z9, {
                                    eventId: l,
                                    variant: _.TF.Default,
                                    odd: n,
                                    onOddSelect: function(e, n) {
                                        return r({
                                            odd: e,
                                            market: t
                                        }, n)
                                    }
                                }, n.id)
                            }
                        }, e.id)
                    })
                })
            };

            function D(e) {
                return D = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, D(e)
            }

            function B(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function A(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? B(Object(r), !0).forEach(function(t) {
                        T(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : B(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function T(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != D(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != D(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == D(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var N = function(e, t) {
                    return {
                        EventDetailsTabsContainer: A({
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            borderColor: "rgba(0,0,0,.25)",
                            paddingHorizontal: e.spacing(.5),
                            paddingVertical: e.spacing(.5),
                            spacing: e.spacing(),
                            background: e.palette.background.paper
                        }, t.EventDetailsTabsContainer),
                        EventDetailsMarkets: A({
                            borderRadius: 0,
                            borderWidth: 0,
                            borderColor: "unset",
                            paddingHorizontal: 0,
                            paddingVertical: 0,
                            spacing: e.spacing()
                        }, t.EventDetailsMarkets),
                        EventDetailsMarketsEmpty: A({
                            background: e.palette.background.paper,
                            borderColor: "unset",
                            borderWidth: 0,
                            borderRadius: e.shape.borderRadius,
                            color: e.palette.text.primary,
                            iconColor: e.palette.text.primary,
                            font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                        }, t.EventDetailsMarketsEmpty)
                    }
                },
                H = r(59349);

            function R(e) {
                return R = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, R(e)
            }

            function L(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function F(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? L(Object(r), !0).forEach(function(t) {
                        V(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : L(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function V(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != R(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != R(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == R(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var z = function(e, t) {
                return {
                    EventDetailsMarketBox: F({
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        background: e.palette.common.white,
                        spacing: e.spacing(),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.grey[300]
                    }, t.EventDetailsMarketBox),
                    EventDetailsMarketBoxOddList: F({
                        columnSpacing: e.spacing(),
                        rowSpacing: e.spacing()
                    }, t.EventDetailsMarketBoxOddList),
                    EventDetailsMarketBoxHeader: F({
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "capitalize"
                    }, t.EventDetailsMarketBoxHeader),
                    EventDetailsMarketBoxHeaderMarketInfoIcon: F({
                        iconWidth: 16,
                        iconHeight: 16,
                        iconColor: e.palette.text.primary
                    }, t.EventDetailsMarketBoxHeaderMarketInfoIcon),
                    EventDetailsMarketBoxHeaderOpenIndicator: F({
                        color: e.palette.text.primary
                    }, t.EventDetailsMarketBoxHeaderOpenIndicator),
                    EventDetailsMarketHeaderTabs: F({
                        background: "transparent",
                        paddingVertical: 2,
                        paddingHorizontal: 2,
                        borderRadius: e.shape.borderRadius,
                        spacing: e.spacing(.5)
                    }, t.EventDetailsMarketHeaderTabs),
                    EventDetailsMarketHeaderTab: F(F({}, H.TV), {}, {
                        borderRadius: e.shape.borderRadius,
                        background: "transparent",
                        color: e.palette.text.secondary,
                        iconWidth: 16,
                        iconHeight: 16,
                        paddingVertical: 2,
                        paddingHorizontal: 2
                    }, t.EventDetailsMarketHeaderTab),
                    EventDetailsMarketHeaderTabSelected: F({
                        color: e.palette.primary.main,
                        background: e.palette.background.paper
                    }, t.EventDetailsMarketHeaderTabSelected),
                    EventDetailsMarketCompetitor: F({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        color: e.palette.text.primary
                    }, t.EventDetailsMarketCompetitor),
                    EventDetailsMarketOption: F({
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing()
                    }, t.EventDetailsMarketOption),
                    EventDetailsMarketOptionHovered: F({
                        background: e.palette.action.hover
                    }, t.EventDetailsMarketOptionHovered),
                    EventDetailsMarketBoxHint: F({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "13px"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        borderWidth: 1,
                        borderColor: e.palette.background.paper,
                        borderRadius: e.shape.borderRadius,
                        spacing: e.spacing(1),
                        iconWidth: 16,
                        iconHeight: 16,
                        iconColor: e.palette.grey[500]
                    }, t.EventDetailsMarketBoxHint),
                    EventDetailsChildMarketBox: F({
                        color: e.palette.text.primary,
                        borderRadius: e.shape.borderRadius,
                        paddingHorizontal: 8,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "16px"]
                    }, t.EventDetailsChildMarketBox),
                    EventDetailsChildMarketBoxCompetitor: F({
                        font: [e.typography.fontFamily, "10px", e.typography.fontStyleNormal, e.typography.fontWeightRegular, "12px"],
                        color: e.palette.text.secondary
                    }, t.EventDetailsChildMarketBoxCompetitor),
                    EventDetailsChildMarketBoxHovered: F({
                        color: e.palette.text.primary,
                        background: e.palette.background.paper
                    }, t.EventDetailsChildMarketBoxHovered),
                    EventDetailsChildMarketBoxCompetitorHovered: F({
                        color: e.palette.text.secondary
                    }, t.EventDetailsChildMarketBoxCompetitorHovered),
                    EventDetailsChildMarketHeader: F({
                        color: e.palette.text.primary,
                        background: e.palette.background.paper,
                        paddingVertical: 8,
                        borderRadius: e.shape.borderRadius,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "16px"]
                    }, t.EventDetailsChildMarketHeader),
                    EventDetailsChildMarketBoxStatistic: F({
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightMedium, "16px"]
                    }, t.EventDetailsChildMarketBoxStatistic),
                    EventDetailsChildMarketBoxStatisticHovered: F({
                        color: e.palette.text.secondary
                    }, t.EventDetailsChildMarketBoxStatisticHovered),
                    EventDetailsChildMarketBoxStatisticNumber: F({
                        color: e.palette.primary.main
                    }, t.EventDetailsChildMarketBoxStatisticNumber),
                    EventDetailsChildMarketBoxStatisticNumberHovered: F({
                        color: e.palette.primary.main
                    }, t.EventDetailsChildMarketBoxStatisticNumberHovered),
                    ChildMarketBoxCompetitorLogo: F({
                        borderRadius: 100,
                        borderColor: e.palette.grey.A200,
                        borderWidth: 2,
                        iconWidth: 16,
                        iconHeight: 16
                    }, t.ChildMarketBoxCompetitorLogo),
                    ChildMarketBoxCompetitorLogoPlaceholder: F({
                        iconWidth: 8,
                        iconHeight: 9,
                        iconColor: e.palette.grey.A200
                    }, t.ChildMarketBoxCompetitorLogoPlaceholder),
                    QuickPickShuffleButton: F(F({}, H.Wv), {}, {
                        spacing: e.spacing(),
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing(1.5),
                        background: "rgba(255, 217, 100, 1)",
                        color: "rgba(167, 131, 24, 1)",
                        borderRadius: [e.shape.borderRadius, 0, 0, e.shape.borderRadius],
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"]
                    }, t.QuickPickShuffleButton),
                    QuickPickShuffleButtonHovered: F({
                        background: "rgba(243, 204, 82, 1)",
                        color: "rgba(167, 131, 24, 1)",
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(2)
                    }, t.QuickPickShuffleButtonHovered),
                    QuickPickShuffleCountButton: F(F({}, H.Wv), {}, {
                        borderRadius: [0, e.shape.borderRadius, e.shape.borderRadius, 0],
                        background: "rgba(243, 204, 82, 1)",
                        color: "rgba(167, 131, 24, 1)",
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(2),
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"]
                    }, t.QuickPickShuffleCountButton),
                    QuickPickShuffleCountButtonHovered: F({
                        background: "rgba(243, 204, 82, 1)",
                        color: "rgba(167, 131, 24, 1)",
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(2)
                    }, t.QuickPickShuffleCountButtonHovered),
                    QuickPickOptions: F({
                        borderRadius: e.shape.borderRadius,
                        background: e.palette.common.white,
                        spacing: e.spacing(.25),
                        boxShadow: "0px 1px 1.5px 0px rgba(69, 69, 69, 0.04), 0px 9px 12px 0px rgba(69, 69, 69, 0.08)"
                    }, t.QuickPickOptions),
                    QuickPickOption: F({
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(1.5),
                        borderRadius: e.shape.borderRadius,
                        background: e.palette.common.white,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        color: e.palette.text.primary,
                        oddFont: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                        oddColor: "rgba(37, 28, 0, 1)"
                    }, t.QuickPickOption),
                    QuickPickOptionSelected: F({
                        background: "rgba(255, 217, 100, 1)",
                        color: "rgba(167, 132, 24, 1)",
                        oddColor: "rgba(111, 86, 10, 1)"
                    }, t.QuickPickOptionSelected),
                    LotteryResetButton: F(F({}, H.Wv), {}, {
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.grey[300],
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(2)
                    }, t.LotteryResetButton),
                    LotteryResetButtonHovered: F({
                        borderColor: e.palette.grey[300],
                        background: e.palette.background.paper,
                        color: e.palette.text.primary
                    }, t.LotteryResetButtonHovered),
                    LotteryAddButton: F(F({}, H.Wv), {}, {
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.grey[300],
                        background: e.palette.primary.light,
                        color: e.palette.text.primary,
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(2)
                    }, t.LotteryAddButton),
                    LotteryAddButtonHovered: F({
                        borderColor: e.palette.primary.main,
                        background: e.palette.primary.main,
                        color: e.palette.text.primary
                    }, t.LotteryAddButtonHovered),
                    LotteryAddButtonDisabled: F({
                        borderColor: "rgba(224,224,224,0.45)",
                        background: e.palette.common.white,
                        color: e.palette.grey[300]
                    }, t.LotteryAddButtonDisabled),
                    LotteryInfoButton: F(F({}, H.Wv), {}, {
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.grey[300],
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        spacing: e.spacing(),
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(2)
                    }, t.LotteryInfoButton),
                    LotteryInfoButtonHovered: F({
                        borderColor: e.palette.grey[300],
                        background: e.palette.action.hover,
                        color: e.palette.text.primary
                    }, t.LotteryInfoButtonHovered),
                    LotteryResultsButton: F(F({}, H.Wv), {}, {
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        color: e.palette.text.primary,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.grey[300],
                        background: e.palette.common.white,
                        spacing: e.spacing(),
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(2)
                    }, t.LotteryResultsButton),
                    LotteryResultsButtonHovered: F({
                        borderColor: e.palette.primary.main,
                        background: e.palette.primary.main,
                        color: e.palette.text.primary
                    }, t.LotteryResultsButtonHovered),
                    EventDetailsLotteryHeader: F({
                        background: e.palette.primary.main,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "capitalize"
                    }, t.EventDetailsLotteryHeader),
                    EventDetailsLotteryBody: F({
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(1.5),
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                        dividerColor: e.palette.divider
                    }, t.EventDetailsLotteryBody),
                    EventDetailsLotteryBodyDivider: F({
                        background: e.palette.divider
                    }, t.EventDetailsLotteryBodyDivider),
                    PickN: F({
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.primary.main,
                        background: e.palette.primary.main,
                        spacing: 1,
                        paddingHorizontal: 1,
                        paddingVertical: 1
                    }, t.PickN),
                    PickNRow: F({
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"]
                    }, t.PickNRow),
                    PickNHeader: F({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"]
                    }, t.PickNHeader),
                    EventDetailsMarketBoxBet: F({
                        background: e.palette.background.paper,
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        borderWidth: 1,
                        borderColor: e.palette.background.paper,
                        borderRadius: e.shape.borderRadius,
                        spacing: e.spacing(1)
                    }, t.EventDetailsMarketBoxBet),
                    EventDetailsMarketBoxBetTitle: F({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, t.EventDetailsMarketBoxBetTitle),
                    EventDetailsMarketBoxBetStake: F({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.EventDetailsMarketBoxBetStake),
                    EventDetailsMarketBoxBetWin: F({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.EventDetailsMarketBoxBetWin)
                }
            };

            function $(e) {
                return $ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, $(e)
            }

            function W(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function G(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? W(Object(r), !0).forEach(function(t) {
                        U(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : W(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function U(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != $(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != $(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == $(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var q = function(e, t) {
                return {
                    CountPicker: G({
                        paddingVertical: e.spacing(1),
                        paddingHorizontal: e.spacing(1),
                        borderRadius: e.shape.borderRadius,
                        borderColor: "transparent",
                        borderWidth: 1,
                        spacing: e.spacing(1.3),
                        background: e.palette.background.paper
                    }, t.CountPicker),
                    CountPickerValue: G({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.CountPickerValue),
                    CountPickerButton: G(G({}, H.Wv), {}, {
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 0,
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(1.5),
                        font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        color: e.palette.text.primary,
                        background: e.palette.primary.light
                    }, t.CountPickerButton),
                    CountPickerButtonDisabled: G({
                        color: e.palette.action.disabled,
                        background: e.palette.action.disabledBackground
                    }, t.CountPickerButtonDisabled),
                    CountPickerButtonHovered: G({
                        color: e.palette.text.primary,
                        background: e.palette.primary.main
                    }, t.CountPickerButtonDisabled)
                }
            };

            function K(e) {
                return K = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, K(e)
            }

            function Z(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Q(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Z(Object(r), !0).forEach(function(t) {
                        J(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Z(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function J(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != K(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != K(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == K(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var X = function(e, t) {
                return {
                    EventDetailsMarketBoxTabs: Q({
                        borderRadius: 0,
                        borderWidth: 0,
                        borderColor: "unset",
                        spacing: e.spacing(1),
                        paddingHorizontal: 0,
                        paddingVertical: 0,
                        background: "unset"
                    }, t.EventDetailsMarketBoxTabs),
                    EventDetailsMarketBoxTab: Q(Q({}, H.TV), {}, {
                        borderRadius: 4,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"],
                        color: e.palette.text.secondary,
                        textTransform: "uppercase",
                        paddingHorizontal: e.spacing(.75),
                        paddingVertical: e.spacing(.75),
                        spacing: e.spacing(.5),
                        background: "transparent"
                    }, t.EventDetailsMarketBoxTab),
                    EventDetailsMarketBoxTabSelected: Q(Q({}, H.ki), {}, {
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"],
                        color: e.palette.text.primary,
                        background: e.palette.primary.main
                    }, t.EventDetailsMarketBoxTabSelected)
                }
            };

            function Y(e) {
                return Y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Y(e)
            }

            function ee(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function te(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ee(Object(r), !0).forEach(function(t) {
                        re(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ee(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function re(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Y(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Y(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Y(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var ne = function(e, t) {
                return {
                    EventDetailsSubgroupTabs: te({
                        borderRadius: 6,
                        borderWidth: 0,
                        borderColor: "unset",
                        spacing: e.spacing(.5),
                        background: e.palette.background.paper,
                        paddingHorizontal: 4,
                        paddingVertical: 4
                    }, t.EventDetailsSubgroupTabs),
                    EventDetailsSubgroupTab: te(te({}, H.TV), {}, {
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: 4,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "110%"],
                        background: "transparent",
                        color: e.palette.text.secondary,
                        textTransform: "capitalize",
                        paddingHorizontal: 8,
                        paddingVertical: 6,
                        spacing: e.spacing()
                    }, t.EventDetailsSubgroupTab),
                    EventDetailsSubgroupTabSelected: te({
                        background: e.palette.primary.main,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "110%"],
                        borderColor: "unset",
                        borderWidth: 0,
                        color: e.palette.text.primary
                    }, t.EventDetailsSubgroupTabSelected)
                }
            };

            function oe(e) {
                return oe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, oe(e)
            }

            function ie(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ae(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ie(Object(r), !0).forEach(function(t) {
                        se(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ie(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function se(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != oe(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != oe(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == oe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var le = function(e, t) {
                return {
                    EventDetailsNote: ae({
                        borderRadius: 1.5 * e.shape.borderRadius
                    }, t.EventDetailsNote),
                    EventDetailsNoteHeader: ae({
                        color: e.palette.primary.contrastText,
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(1.5),
                        background: e.palette.primary.main,
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"]
                    }, t.EventDetailsNoteHeader),
                    EventDetailsNoteBody: ae({
                        background: e.palette.background.paper,
                        color: e.palette.text.primary,
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(1.5),
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.EventDetailsNoteBody)
                }
            };

            function ce(e) {
                return ce = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ce(e)
            }

            function ue(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function de(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ue(Object(r), !0).forEach(function(t) {
                        fe(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ue(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function fe(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ce(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != ce(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ce(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var pe = function(e, t) {
                return {
                    EventDetailsSlider: de({
                        paddingHorizontal: 16,
                        paddingVertical: 8
                    }, t.EventDetailsSlider),
                    EventDetailsSliderSelected: de({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.EventDetailsSliderSelected),
                    EventDetailsSliderTrack: de({
                        background: e.palette.background.paper,
                        borderRadius: e.shape.borderRadius,
                        borderColor: "unset",
                        borderWidth: 0,
                        height: 5
                    }, t.EventDetailsSliderTrack),
                    EventDetailsSliderTrackProgress: de({
                        background: e.palette.primary.main,
                        borderColor: "unset"
                    }, t.EventDetailsSliderTrackProgress),
                    EventDetailsSliderThumb: de({
                        background: e.palette.primary.main,
                        borderRadius: "50%",
                        borderColor: "unset",
                        borderWidth: 0,
                        width: 22,
                        height: 22
                    }, t.EventDetailsSliderThumb),
                    EventDetailsSliderMarkBalanced: de({
                        background: e.palette.success.main,
                        borderColor: "unset",
                        borderWidth: 0,
                        height: 9,
                        width: 9
                    }, t.EventDetailsSliderMarkBalanced),
                    EventDetailsSliderMarkBalancedSelected: de({
                        background: e.palette.common.white,
                        borderColor: "unset",
                        borderWidth: 0,
                        height: 3,
                        width: 3
                    }, t.EventDetailsSliderMarkBalancedSelected)
                }
            };

            function he(e) {
                return he = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, he(e)
            }

            function ye(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function me(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ye(Object(r), !0).forEach(function(t) {
                        ge(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ye(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ge(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != he(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != he(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == he(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var ve = function(e, t) {
                return {
                    EventDetailsTabs: me({
                        borderRadius: 0,
                        borderWidth: 0,
                        borderColor: "unset",
                        spacing: e.spacing(2)
                    }, t.EventDetailsTabs),
                    EventDetailsTab: me(me({}, H.TV), {}, {
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: 0,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        background: "transparent",
                        color: e.palette.text.secondary,
                        textTransform: "capitalize",
                        paddingHorizontal: e.spacing(0),
                        paddingVertical: e.spacing(.75),
                        spacing: 6
                    }, t.EventDetailsTab),
                    EventDetailsTabSelected: me({
                        background: "transparent",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        borderColor: e.palette.primary.main,
                        borderWidth: "0 0 2px 0",
                        color: e.palette.text.primary
                    }, t.EventDetailsTabSelected),
                    EventDetailsTabZeroMargin: me({
                        paddingHorizontal: 4,
                        paddingVertical: 2,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"]
                    }, t.EventDetailsTabZeroMargin),
                    EventDetailsTabLabelIcon: me({
                        iconHeight: 16
                    }, t.EventDetailsTabLabelIcon),
                    EventDetailsMinuteTab: me(me({}, H.TV), {}, {
                        color: "#FF3D00"
                    }, t.EventDetailsMinuteTab),
                    EventDetailsMinuteTabSelected: me({
                        color: "#FF3D00",
                        borderColor: "#FF3D00",
                        background: "transparent"
                    }, t.EventDetailsMinuteTabSelected)
                }
            };

            function be(e) {
                return be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, be(e)
            }

            function we(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ke(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? we(Object(r), !0).forEach(function(t) {
                        _e(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : we(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function _e(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != be(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != be(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == be(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var Se = function(e, t) {
                return {
                    EventMarketSearchInput: ke({
                        color: e.palette.common.black,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.EventMarketSearchInput),
                    EventMarketSearchInputPlaceholder: ke({
                        color: "rgba(0, 0, 0, 0.54)"
                    }, t.EventMarketSearchInputPlaceholder),
                    EventMarketSearchInputFocused: ke({
                        color: "currentColor"
                    }, t.EventMarketSearchInputFocused),
                    EventDetailsSearchButton: ke(ke({}, H.Wv), {}, {
                        background: e.palette.primary.main,
                        paddingHorizontal: e.spacing(.75),
                        paddingVertical: e.spacing(.75),
                        borderRadius: e.shape.borderRadius
                    }, t.EventDetailsSearchButton),
                    EventDetailsSearchButtonHovered: ke(ke({}, H.HR), {}, {
                        background: e.palette.primary.main,
                        iconColor: e.palette.text.primary
                    }, t.EventDetailsSearchButtonHovered)
                }
            };

            function Oe(e) {
                return Oe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Oe(e)
            }

            function xe(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function je(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? xe(Object(r), !0).forEach(function(t) {
                        Ee(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : xe(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Ee(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Oe(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Oe(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Oe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var Ce = function(e, t) {
                    return {
                        OptaBanner: je({
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            borderColor: "rgba(255, 255, 255, 0.00)",
                            paddingHorizontal: e.spacing(1),
                            paddingVertical: e.spacing(1),
                            spacing: e.spacing(),
                            background: "#EEF0F6",
                            iconWidth: 16,
                            iconHeight: 16
                        }, t.OptaBanner),
                        OptaBannerTitle: je({
                            color: "rgba(0, 0, 0, 0.87)",
                            font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "17px"]
                        }, t.OptaBannerTitle),
                        OptaBannerDescription: je({
                            color: "rgba(0, 0, 0, 0.54))",
                            font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontStyleNormal, "13px"]
                        }, t.OptaBannerDescription),
                        OptaBannerLabel: je({
                            color: "#2744A3",
                            font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "13px"]
                        }, t.OptaBannerLabel),
                        OptaBannerPopup: je({
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            borderColor: "rgba(255, 255, 255, 0.00)",
                            paddingHorizontal: e.spacing(3),
                            paddingVertical: e.spacing(3),
                            spacing: e.spacing(2),
                            background: "#EEF0F6",
                            iconWidth: 16,
                            iconHeight: 16,
                            iconColor: "red"
                        }, t.OptaBannerPopup),
                        OptaBannerPopupTitle: je({
                            color: "#000;",
                            font: [e.typography.fontFamily, 24, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "25px"]
                        }, t.OptaBannerPopupTitle),
                        OptaBannerPopupDescription: je({
                            color: "#000;",
                            font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "17px"]
                        }, t.OptaBannerPopupDescription),
                        OptaBannerPopupMarkets: je({
                            color: "#000;",
                            font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "17px"],
                            spacing: e.spacing()
                        }, t.OptaBannerPopupMarkets)
                    }
                },
                Ie = r(28316),
                Pe = r(56493),
                Me = r(38089),
                De = r(64349),
                Be = r(33673),
                Ae = r(83813);

            function Te(e) {
                return Te = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Te(e)
            }

            function Ne() {
                var e, t, r = "function" == typeof Symbol ? Symbol : {},
                    n = r.iterator || "@@iterator",
                    o = r.toStringTag || "@@toStringTag";

                function i(r, n, o, i) {
                    var l = n && n.prototype instanceof s ? n : s,
                        c = Object.create(l.prototype);
                    return He(c, "_invoke", function(r, n, o) {
                        var i, s, l, c = 0,
                            u = o || [],
                            d = !1,
                            f = {
                                p: 0,
                                n: 0,
                                v: e,
                                a: p,
                                f: p.bind(e, 4),
                                d: function(t, r) {
                                    return i = t, s = 0, l = e, f.n = r, a
                                }
                            };

                        function p(r, n) {
                            for (s = r, l = n, t = 0; !d && c && !o && t < u.length; t++) {
                                var o, i = u[t],
                                    p = f.p,
                                    h = i[2];
                                r > 3 ? (o = h === n) && (l = i[(s = i[4]) ? 5 : (s = 3, 3)], i[4] = i[5] = e) : i[0] <= p && ((o = r < 2 && p < i[1]) ? (s = 0, f.v = n, f.n = i[1]) : p < h && (o = r < 3 || i[0] > n || n > h) && (i[4] = r, i[5] = n, f.n = h, s = 0))
                            }
                            if (o || r > 1) return a;
                            throw d = !0, n
                        }
                        return function(o, u, h) {
                            if (c > 1) throw TypeError("Generator is already running");
                            for (d && 1 === u && p(u, h), s = u, l = h;
                                (t = s < 2 ? e : l) || !d;) {
                                i || (s ? s < 3 ? (s > 1 && (f.n = -1), p(s, l)) : f.n = l : f.v = l);
                                try {
                                    if (c = 2, i) {
                                        if (s || (o = "next"), t = i[o]) {
                                            if (!(t = t.call(i, l))) throw TypeError("iterator result is not an object");
                                            if (!t.done) return t;
                                            l = t.value, s < 2 && (s = 0)
                                        } else 1 === s && (t = i.return) && t.call(i), s < 2 && (l = TypeError("The iterator does not provide a '" + o + "' method"), s = 1);
                                        i = e
                                    } else if ((t = (d = f.n < 0) ? l : r.call(n, f)) !== a) break
                                } catch (t) {
                                    i = e, s = 1, l = t
                                } finally {
                                    c = 1
                                }
                            }
                            return {
                                value: t,
                                done: d
                            }
                        }
                    }(r, o, i), !0), c
                }
                var a = {};

                function s() {}

                function l() {}

                function c() {}
                t = Object.getPrototypeOf;
                var u = [][n] ? t(t([][n]())) : (He(t = {}, n, function() {
                        return this
                    }), t),
                    d = c.prototype = s.prototype = Object.create(u);

                function f(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, c) : (e.__proto__ = c, He(e, o, "GeneratorFunction")), e.prototype = Object.create(d), e
                }
                return l.prototype = c, He(d, "constructor", c), He(c, "constructor", l), l.displayName = "GeneratorFunction", He(c, o, "GeneratorFunction"), He(d), He(d, o, "Generator"), He(d, n, function() {
                    return this
                }), He(d, "toString", function() {
                    return "[object Generator]"
                }), (Ne = function() {
                    return {
                        w: i,
                        m: f
                    }
                })()
            }

            function He(e, t, r, n) {
                var o = Object.defineProperty;
                try {
                    o({}, "", {})
                } catch (e) {
                    o = 0
                }
                He = function(e, t, r, n) {
                    if (t) o ? o(e, t, {
                        value: r,
                        enumerable: !n,
                        configurable: !n,
                        writable: !n
                    }) : e[t] = r;
                    else {
                        var i = function(t, r) {
                            He(e, t, function(e) {
                                return this._invoke(t, r, e)
                            })
                        };
                        i("next", 0), i("throw", 1), i("return", 2)
                    }
                }, He(e, t, r, n)
            }

            function Re(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Le(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Re(Object(r), !0).forEach(function(t) {
                        Fe(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Re(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Fe(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Te(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Te(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Te(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Ve(e) {
                return function(e) {
                    if (Array.isArray(e)) return ze(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ze(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ze(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ze(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function $e(e, t, r, n, o, i, a) {
                try {
                    var s = e[i](a),
                        l = s.value
                } catch (e) {
                    return void r(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(n, o)
            }
            var We = function() {
                    return "".concat((0, Be.GN)().results, "widgetResults/GetMarketResults")
                },
                Ge = function() {
                    return "".concat((0, Be.GN)().web, "widget/GetMarketDisplaySettings")
                },
                Ue = (0, Me.vt)(function(e, t) {
                    return {
                        data: null,
                        sportTypeId: 0,
                        marketDisplaySettings: null,
                        marketGroupId: _.j3.Unset,
                        childMarketGroupId: _.j3.Unset,
                        service: new De.i9({
                            path: We
                        }),
                        marketSettingsService: new De.i9({
                            useValidation: !0,
                            path: Ge
                        }),
                        setMarketGroupId: function(t) {
                            e({
                                marketGroupId: t
                            })
                        },
                        setChildMarketGroupId: function(t) {
                            e({
                                childMarketGroupId: t
                            })
                        },
                        fetch: function(r) {
                            return (n = Ne().m(function n() {
                                var o, i, a, s, l, c, u, d;
                                return Ne().w(function(n) {
                                    for (;;) switch (n.n) {
                                        case 0:
                                            return e({
                                                marketGroupId: _.j3.Unset,
                                                childMarketGroupId: _.j3.Unset
                                            }), n.n = 1, t().service.fetch(r);
                                        case 1:
                                            if (o = n.v, i = o.data) {
                                                n.n = 2;
                                                break
                                            }
                                            return n.a(2);
                                        case 2:
                                            if (a = j.favourites.methods.getFavourites(), s = a.markets, l = (0, Ae.jM)(i, function(e) {
                                                    e.marketGroups = [].concat(Ve((0, x.MM)()), Ve((0, x.Eh)()), Ve((0, x.ld)({
                                                        markets: i.markets,
                                                        marketGroups: i.marketGroups,
                                                        childMarketGroups: i.childMarketGroups
                                                    })), Ve((0, x.bI)(i, s, [])), Ve(i.marketGroups))
                                                }), (c = i.sport.typeId) === t().sportTypeId) {
                                                n.n = 5;
                                                break
                                            }
                                            return e({
                                                sportTypeId: c,
                                                marketDisplaySettings: null
                                            }), n.n = 3, t().marketSettingsService.fetch({
                                                sportTypeId: c
                                            });
                                        case 3:
                                            if ((u = n.v).data) {
                                                n.n = 4;
                                                break
                                            }
                                            return n.a(2);
                                        case 4:
                                            e({
                                                marketDisplaySettings: (0, x.CI)(u.data.settings)
                                            });
                                        case 5:
                                            d = (0, x.vQ)(l.marketGroups, t().marketGroupId), e(function(e) {
                                                return Le({
                                                    data: l
                                                }, e.marketGroupId !== d && {
                                                    marketGroupId: d
                                                })
                                            });
                                        case 6:
                                            return n.a(2)
                                    }
                                }, n)
                            }), function() {
                                var e = this,
                                    t = arguments;
                                return new Promise(function(r, o) {
                                    var i = n.apply(e, t);

                                    function a(e) {
                                        $e(i, r, o, a, s, "next", e)
                                    }

                                    function s(e) {
                                        $e(i, r, o, a, s, "throw", e)
                                    }
                                    a(void 0)
                                })
                            })();
                            var n
                        },
                        stop: function() {
                            t().service.stop(), t().marketSettingsService.stop(), e({
                                data: null,
                                marketGroupId: _.j3.Unset,
                                childMarketGroupId: _.j3.Unset
                            })
                        }
                    }
                }),
                qe = (0, Pe.y6)(Ue, {
                    hooks: ["data", "marketGroupId", "marketDisplaySettings"],
                    methods: ["fetch", "stop", "setMarketGroupId", "setChildMarketGroupId"],
                    customHooks: {
                        useChildMarketGroupId: function(e) {
                            var t = Ue(function(e) {
                                return e.childMarketGroupId
                            });
                            return t === _.j3.Unset && 0 !== e.length ? e[0].id : t
                        }
                    }
                }),
                Ke = r(17266),
                Ze = r(94135),
                Qe = r(31624),
                Je = r(63916),
                Xe = r(74331),
                Ye = r(67350),
                et = r(9384),
                tt = r(53228),
                rt = r(37498);

            function nt(e) {
                return nt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, nt(e)
            }

            function ot(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function it(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ot(Object(r), !0).forEach(function(t) {
                        at(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ot(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function at(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != nt(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != nt(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == nt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var st = function(e) {
                var t = e.data,
                    r = e.showWarning,
                    n = e.openMarketsCount,
                    a = void 0 === n ? 5 : n,
                    s = qe.hooks.useMarketGroupId(),
                    l = (0, Ye.FN)(t, s),
                    c = l.marketFilterMode,
                    u = l.oddMap,
                    d = l.isSearchActive,
                    f = l.filteredChildMarketGroups,
                    p = l.selectedMarketGroup,
                    h = l.isBB,
                    y = l.switchMarketFilterMode,
                    m = l.marketsMap,
                    g = qe.hooks.useMarketDisplaySettings(),
                    v = qe.customHooks.useChildMarketGroupId(f),
                    S = j.favourites.hooks.useMarkets(),
                    E = v !== _.j3.Unset ? f.find(function(e) {
                        return e.id === v
                    }) : p,
                    C = Ke.k.systemParameters.useData(),
                    I = C.liveParlayMatrix,
                    P = C.parlayMatrix,
                    M = (0, o.useMemo)(function() {
                        return E ? (0, x.Zl)({
                            marketIds: E.marketIds,
                            marketsMap: m,
                            isBB: h,
                            favMarkets: S
                        }) : []
                    }, [S, h, t.markets, E, m]),
                    D = (0, Ye.y9)(d, M),
                    B = D.filteredItems,
                    A = D.searchName,
                    T = D.setSearchName,
                    N = D.clearSearch,
                    H = (0, Ye.lX)(it(it({}, t), {}, {
                        showAll: !0
                    })),
                    R = (0, Ye.Lb)(H),
                    L = !d && f.length > 0;
                (0, Ye.$F)({
                    id: t.id,
                    filterMode: c,
                    marketGroupId: s
                });
                return (0, i.jsx)(O.tR, {
                    children: (0, i.jsxs)(rt.w, {
                        value: t.sport,
                        children: [(0, Je.N)(R) ? (0, i.jsxs)(o.Fragment, {
                            children: [(0, i.jsx)(Qe.z, {
                                marketGroups: R,
                                marketGroupId: s,
                                showChatIcon: !1,
                                searchName: A,
                                eventId: t.id,
                                eventName: t.name,
                                isSearchActive: d,
                                onMarketGroupChange: function(e) {
                                    qe.methods.setMarketGroupId(e), qe.methods.setChildMarketGroupId(_.j3.Unset)
                                },
                                handleSearchIconClick: function() {
                                    y(), N()
                                },
                                switchMarketFilterMode: y,
                                setSearchName: T
                            }), L ? (0, i.jsx)(et.E, {
                                marketGroups: f,
                                onMarketGroupChange: qe.methods.setChildMarketGroupId,
                                marketGroupId: v
                            }) : null]
                        }) : null, (0, i.jsx)(O.Nx, {
                            children: (0, i.jsx)(tt.L, {
                                eventId: t.id,
                                eventName: t.name,
                                groupId: s,
                                filterMode: c,
                                children: (0, i.jsx)(o.Fragment, {
                                    children: B.map(function(e, r) {
                                        var n, o, s;
                                        return (0, i.jsx)(b.O, {
                                            childMarkets: (0, Je.s)({
                                                childMarkets: t.childMarkets,
                                                childMarketIds: e.childMarketIds,
                                                isBB: h
                                            }),
                                            champId: t.champ.id,
                                            sportId: t.sport.id,
                                            offers: (0, x.Sw)({
                                                market: e,
                                                odds: (0, w.h)({
                                                    ids: e.desktopOddIds,
                                                    odds: u,
                                                    isBB: e.isBB
                                                }),
                                                event: {
                                                    sport: t.sport,
                                                    isParlay: t.isParlay,
                                                    liveTime: t.liveTime
                                                },
                                                liveParlayMatrix: I,
                                                parlayMatrix: P
                                            }),
                                            eventId: t.id,
                                            desktopOdds: (0, x.jW)((0, w.h)({
                                                ids: e.desktopOddIds,
                                                odds: u,
                                                isBB: e.isBB
                                            }), E, e.hintSpov),
                                            mobileOdds: (0, x.jW)((0, w.h)({
                                                ids: e.mobileOddIds,
                                                odds: u,
                                                isBB: e.isBB
                                            }), E, e.hintSpov),
                                            odds: u,
                                            shouldBeOpen: r < a,
                                            market: e,
                                            competitors: t.competitors,
                                            numberOfMainBalls: t.numberOfMainBalls,
                                            showHint: (null == E ? void 0 : E.type) === Ze.hoV.Insights,
                                            showHeader: (null == E ? void 0 : E.type) !== Ze.hoV.Boost,
                                            selectionColumns: e.selectionColumns,
                                            mobileSelectionColumns: e.mobileSelectionColumns,
                                            variants: null == g || null === (s = g.get(e.typeId)) || void 0 === s ? void 0 : s.variants,
                                            liveTime: t.liveTime,
                                            children: function(e) {
                                                var t = e.odd,
                                                    r = e.variant;
                                                return (0, i.jsx)(k.Z9, {
                                                    variant: _.TF.Result,
                                                    showLabel: r !== _.TF.OddValueOnly,
                                                    odd: t,
                                                    onOddSelect: function() {}
                                                }, t.id)
                                            }
                                        }, "".concat(e.id, "-").concat(null !== (n = null == p ? void 0 : p.id) && void 0 !== n ? n : 0, "-").concat(null !== (o = e.sv) && void 0 !== o ? o : "sv"))
                                    })
                                })
                            })
                        }), r ? (0, i.jsx)(O.Cx, {
                            id: (0, Xe.Ak)(),
                            type: _.vT.Warning,
                            message: {
                                key: "resultEventWarning"
                            },
                            autoRemove: !1,
                            actions: []
                        }) : null]
                    })
                })
            }
        },
        9384: (e, t, r) => {
            r.d(t, {
                E: () => c
            });
            var n = r(82498),
                o = r(24662),
                i = r(131),
                a = o.Ay.button.withConfig({
                    displayName: "EventDetailsSubgroupTabsstyled__EventDetailsSubgroupTab",
                    componentId: "sc-xedzpc-0"
                })(["display:grid;grid-auto-flow:column;align-items:center;grid-column-gap:6px;cursor:pointer;touch-action:manipulation;position:relative;", ""], function(e) {
                    var t = e.theme,
                        r = e.selected,
                        n = t.preset,
                        a = n.EventDetailsSubgroupTab,
                        s = n.EventDetailsTab,
                        l = n.EventDetailsSubgroupTabSelected,
                        c = n.EventDetailsTabSelected;
                    return (0, o.AH)(["&[data-focus-visible='false']{&:focus{outline:none;}}", ";"], (0, i.k5)({
                        common: null != a ? a : s,
                        selected: null != l ? l : c,
                        isSelected: r
                    }))
                }),
                s = (0, o.Ay)(i.tU).withConfig({
                    displayName: "EventDetailsSubgroupTabsstyled__EventDetailsSubgroupTabsContainer",
                    componentId: "sc-xedzpc-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsSubgroupTabs,
                        n = t.EventDetailsTabs,
                        a = t.EventDetailsSubgroupTab,
                        s = t.EventDetailsTab;
                    return (0, o.AH)(["", ""], (0, i.qE)({
                        tabsContainer: null != r ? r : n,
                        tab: null != a ? a : s
                    }))
                }),
                l = r(31085),
                c = function(e) {
                    var t = e.marketGroups,
                        r = e.marketGroupId,
                        o = e.onMarketGroupChange,
                        i = (0, n.Y0)().isFocusVisible;
                    return (0, l.jsx)(s, {
                        selectedTab: null == t ? void 0 : t.findIndex(function(e) {
                            return e.id === r
                        }),
                        children: null == t ? void 0 : t.map(function(e) {
                            return (0, l.jsx)(a, {
                                onClick: function() {
                                    return o(e.id)
                                },
                                selected: e.id === r,
                                "data-focus-visible": i,
                                children: e.name
                            }, e.id)
                        })
                    })
                }
        },
        16814: (e, t, r) => {
            r.d(t, {
                BA: () => k,
                BP: () => p,
                GF: () => b,
                HN: () => w,
                I$: () => T,
                JT: () => M,
                KU: () => D,
                Mn: () => P,
                Nu: () => x,
                Nx: () => d,
                RE: () => y,
                U9: () => _,
                Uy: () => S,
                WR: () => m,
                WY: () => E,
                We: () => L,
                X1: () => F,
                Zo: () => v,
                bk: () => g,
                bq: () => O,
                hB: () => B,
                hY: () => I,
                lg: () => f,
                lj: () => R,
                mo: () => u,
                qU: () => h,
                rf: () => N,
                uZ: () => C,
                yX: () => A
            });
            var n = r(24662),
                o = r(59349),
                i = r(131),
                a = r(41591),
                s = r(5240),
                l = r(18118),
                c = r(52554),
                u = (0, n.Ay)(c.Jg).withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__InfoIcon",
                    componentId: "sc-1u82d72-0"
                })(["", ""], o.se.getSizeStyles({
                    width: 16,
                    height: 16
                })),
                d = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__EventDetailsMarketBoxContainer",
                    componentId: "sc-1u82d72-1"
                })(["display:flex;flex-direction:column;overflow:auto;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, n.AH)(["box-shadow:", ";background:", ";", ""], null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, o.se.getBorderStyles(t))
                }),
                f = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__EventDetailsLotteryInfoHeader",
                    componentId: "sc-1u82d72-2"
                })(["display:flex;justify-content:space-between;align-items:center;cursor:pointer;user-select:none;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsLotteryHeader;
                    return (0, n.AH)(["text-transform:", ";", ";background:", ";box-shadow:", ";text-shadow:", ";color:", ";", ";"], null == t ? void 0 : t.textTransform, o.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.textShadow, null == t ? void 0 : t.color, o.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                p = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__EventDetailsMarketBody",
                    componentId: "sc-1u82d72-3"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, n.AH)(["background:", ";"], null == t ? void 0 : t.background)
                }),
                h = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__EventDetailsLotteryInfoBody",
                    componentId: "sc-1u82d72-4"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsLotteryBody;
                    return (0, n.AH)(["", ";", ";"], o.se.getFontStyles(null == t ? void 0 : t.font), o.se.getPaddingStyles(t))
                }),
                y = (0, n.Ay)(l.$0).withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__EventDetailsHintContainer",
                    componentId: "sc-1u82d72-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsLotteryBody;
                    return (0, n.AH)(["", ";"], o.se.getPaddingStyles(t))
                }),
                m = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__EventDetailsLotteryBalls",
                    componentId: "sc-1u82d72-6"
                })(["display:grid;grid-template-columns:repeat(auto-fill,50px);justify-content:space-between;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsMarketBox,
                        i = t.EventDetailsLotteryBody;
                    return (0, n.AH)(["", ";grid-gap:", ";"], o.se.getPaddingStyles(i), (0, o.o$)(null == r ? void 0 : r.spacing))
                }),
                g = n.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__LotteryBall",
                    componentId: "sc-1u82d72-7"
                })(["text-align:center;touch-action:manipulation;user-select:none;overflow:hidden;", ""], function(e) {
                    var t = e.theme,
                        r = e.selected,
                        i = t.preset,
                        l = i.OddBox,
                        c = i.OddBoxSelected;
                    return (0, n.AH)(["background:", ";color:", ";", ";", ";", ";", ";:not(:disabled){cursor:pointer;}:disabled{background:red;}", ""], null == l ? void 0 : l.background, null == l ? void 0 : l.color, function(e) {
                        var t, r = e.theme;
                        return o.se.getFontStyles(null === (t = r.preset.OddBox) || void 0 === t ? void 0 : t.font)
                    }, o.se.getBorderStyles(l), o.se.getPaddingStyles(l), r && (0, n.AH)(["", ""], (0, a.Oz)(c)), !s.CN && (0, n.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", "}}"], (0, a.Oz)(c)))
                }),
                v = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__QuickPickShuffleContainer",
                    componentId: "sc-1u82d72-8"
                })(["display:grid;grid-template-columns:1fr max-content;overflow:hidden;border:1px solid transparent;", ""], function(e) {
                    var t = e.theme.preset.QuickPickShuffleButton;
                    return (0, n.AH)(["", ";"], o.se.getBorderStyles(t))
                }),
                b = n.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__QuickPickShuffleButton",
                    componentId: "sc-1u82d72-9"
                })(["cursor:pointer;border:none;display:flex;justify-content:center;align-items:center;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.QuickPickShuffleButton,
                        i = t.QuickPickShuffleButtonHovered;
                    return (0, n.AH)(["", ""], o.se.getButtonStyles({
                        common: r,
                        hovered: i
                    }))
                }),
                w = (0, n.Ay)(i.eB.Header).withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__QuickPickShuffleCountButton",
                    componentId: "sc-1u82d72-10"
                })(["cursor:pointer;border:none;display:grid;grid-auto-flow:column;align-items:center;gap:6px;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.QuickPickShuffleCountButton,
                        i = t.QuickPickShuffleCountButtonHovered;
                    return (0, n.AH)(["", ""], o.se.getButtonStyles({
                        common: r,
                        hovered: i
                    }))
                }),
                k = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__FooterButtonsControls",
                    componentId: "sc-1u82d72-11"
                })(["display:grid;gap:8px;grid-auto-flow:column;"]),
                _ = n.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__ResetButton",
                    componentId: "sc-1u82d72-12"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.LotteryResetButton,
                        i = t.LotteryResetButtonHovered;
                    return (0, n.AH)(["", ""], o.se.getButtonStyles({
                        common: r,
                        hovered: i
                    }))
                }),
                S = n.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__AddToBetSlipButton",
                    componentId: "sc-1u82d72-13"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.LotteryAddButton,
                        i = t.LotteryAddButtonHovered,
                        a = t.LotteryAddButtonDisabled;
                    return (0, n.AH)(["", ""], o.se.getButtonStyles({
                        common: r,
                        hovered: i,
                        disabled: a
                    }))
                }),
                O = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__FooterButtons",
                    componentId: "sc-1u82d72-14"
                })(["display:grid;gap:8px;justify-content:stretch;&[data-is-mobile='false']{grid-auto-flow:column;", "{justify-self:start;}", "{justify-self:end;}}", ""], v, k, function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsLotteryBody,
                        i = t.EventDetailsLotteryBodyDivider;
                    return (0, n.AH)(["", ";border-top:1px solid ", ";"], o.se.getPaddingStyles(r), null == i ? void 0 : i.background)
                }),
                x = (0, n.Ay)(i.eB.Options).withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__QuickPickOptions",
                    componentId: "sc-1u82d72-15"
                })(["display:grid;overflow:hidden;z-index:1;", ""], function(e) {
                    var t = e.theme.preset.QuickPickOptions;
                    return (0, n.AH)(["background:", ";grid-gap:", ";box-shadow:", ";", ";"], null == t ? void 0 : t.background, (0, o.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.boxShadow, o.se.getBorderStyles(t))
                }),
                j = function(e) {
                    return (0, n.AH)(["border-color:", ";background:", ";color:", ";", "{color:", ";}"], null == e ? void 0 : e.borderColor, null == e ? void 0 : e.background, null == e ? void 0 : e.color, I, null == e ? void 0 : e.color)
                },
                E = (0, n.Ay)(i.eB.Option).withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__QuickPickOption",
                    componentId: "sc-1u82d72-16"
                })(["cursor:pointer;display:grid;grid-auto-flow:column;justify-content:space-between;min-width:200px;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.QuickPickOptionSelected,
                        i = t.QuickPickOption;
                    return (0, n.AH)(["", ";&[data-selected='true']{", "}", ""], o.se.getButtonStyles({
                        common: i,
                        hovered: r
                    }), j(r), !s.CN && (0, n.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", "}}"], j(r)))
                }),
                C = n.Ay.span.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__QuickPickOptionLabel",
                    componentId: "sc-1u82d72-17"
                })([""]),
                I = n.Ay.span.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__QuickPickOptionOdd",
                    componentId: "sc-1u82d72-18"
                })(["", ""], function(e) {
                    var t = e.theme.preset.QuickPickOption;
                    return (0, n.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, o.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                P = (0, n.Ay)(i.QE).withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__MarketBoxHeaderIndicator",
                    componentId: "sc-1u82d72-19"
                })(["justify-self:end;"]),
                M = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__LotteryExtraContainer",
                    componentId: "sc-1u82d72-20"
                })(["display:grid;grid-gap:8px;"]),
                D = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__HeaderButtonsContainer",
                    componentId: "sc-1u82d72-21"
                })(["display:grid;grid-auto-flow:column;justify-content:space-between;align-items:stretch;grid-template-columns:1fr;"]),
                B = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__HeaderInfoContainer",
                    componentId: "sc-1u82d72-22"
                })(["display:flex;gap:8px;"]),
                A = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__HeaderInfoLabel",
                    componentId: "sc-1u82d72-23"
                })(["display:flex;align-items:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset.LotteryInfoButton;
                    return (0, n.AH)(["", ";", ";", ";gap:", ";color:", ";background:", ";"], o.se.getBorderStyles(t), o.se.getFontStyles(null == t ? void 0 : t.font), o.se.getPaddingStyles(t), (0, o.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.color, null == t ? void 0 : t.background)
                }),
                T = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__HeaderButton",
                    componentId: "sc-1u82d72-24"
                })(["display:flex;align-items:center;justify-content:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.LotteryResultsButton,
                        i = t.LotteryResultsButtonHovered;
                    return (0, n.AH)(["", ""], o.se.getButtonStyles({
                        common: r,
                        hovered: i
                    }))
                }),
                N = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__PickNTableContainer",
                    componentId: "sc-1u82d72-25"
                })(["display:grid;grid-template-columns:1fr 1fr 1fr;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.PickN;
                    return (0, n.AH)(["background:", ";", ";grid-gap:", ";"], null == t ? void 0 : t.background, o.se.getBorderStyles(t), (0, o.o$)(null == t ? void 0 : t.spacing))
                }),
                H = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__PickNRowBase",
                    componentId: "sc-1u82d72-26"
                })(["", ""], function(e) {
                    var t = e.theme.preset.PickNRow;
                    return (0, n.AH)(["background:", ";color:", ";", ";"], null == t ? void 0 : t.background, null == t ? void 0 : t.color, o.se.getPaddingStyles(t))
                }),
                R = (0, n.Ay)(H).withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__PickNHeader",
                    componentId: "sc-1u82d72-27"
                })(["", ""], function(e) {
                    var t = e.theme.preset.PickNHeader;
                    return (0, n.AH)(["", ";"], o.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                L = (0, n.Ay)(H).withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__PickNCol",
                    componentId: "sc-1u82d72-28"
                })(["", ""], function(e) {
                    var t = e.theme.preset.PickNRow;
                    return (0, n.AH)(["", ";"], o.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                F = (0, n.Ay)(i.wV).withConfig({
                    displayName: "EventDetailsMarketBoxVariant6styled__LotteryInfoToolTip",
                    componentId: "sc-1u82d72-29"
                })(["padding:0;"])
        },
        17105: (e, t, r) => {
            r.d(t, {
                CI: () => S,
                Eh: () => y,
                Ge: () => D,
                IT: () => E,
                MM: () => m,
                No: () => b,
                PV: () => B,
                RS: () => j,
                Sw: () => C,
                UH: () => k,
                Zl: () => w,
                _U: () => P,
                bI: () => g,
                bn: () => _,
                em: () => h,
                g0: () => O,
                jW: () => x,
                ld: () => p,
                q7: () => M,
                vQ: () => v
            });
            var n = r(94135),
                o = r(58999),
                i = r(17209),
                a = r(5240),
                s = r(37842),
                l = r(62037);

            function c(e, t) {
                var r = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!r) {
                    if (Array.isArray(e) || (r = d(e)) || t && e && "number" == typeof e.length) {
                        r && (e = r);
                        var n = 0,
                            o = function() {};
                        return {
                            s: o,
                            n: function() {
                                return n >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[n++]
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
                        r = r.call(e)
                    },
                    n: function() {
                        var e = r.next();
                        return a = e.done, e
                    },
                    e: function(e) {
                        s = !0, i = e
                    },
                    f: function() {
                        try {
                            a || null == r.return || r.return()
                        } finally {
                            if (s) throw i
                        }
                    }
                }
            }

            function u(e) {
                return function(e) {
                    if (Array.isArray(e)) return f(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || d(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                if (e) {
                    if ("string" == typeof e) return f(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? f(e, t) : void 0
                }
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var p = function(e) {
                    var t = e.markets,
                        r = e.childMarketGroups,
                        a = e.marketGroups,
                        s = t.reduce(function(e, t) {
                            return o.dE.BoostedOdds !== t.typeId ? [].concat(u(e), [t.id]) : e
                        }, []),
                        l = [].concat(u(a), u(r || [])).flatMap(function(e) {
                            return null == e ? void 0 : e.marketIds
                        }).filter(function(e) {
                            return s.includes(e)
                        }),
                        c = null != a && a.length ? u(new Set(l)) : [];
                    return [{
                        id: o.j3.All,
                        childMarketGroupIds: [],
                        name: i.P9.translate("All"),
                        marketIds: c,
                        type: n.hoV.Common,
                        isBundle: !1,
                        sortOrder: 0
                    }]
                },
                h = function(e) {
                    var t, r = e.markets,
                        a = e.childMarketGroups,
                        s = e.marketGroups,
                        l = r.reduce(function(e, t) {
                            return o.dE.BoostedOdds !== t.typeId ? [].concat(u(e), [t.id]) : e
                        }, []),
                        c = null !== (t = null == a ? void 0 : a.map(function(e) {
                            return e.id
                        })) && void 0 !== t ? t : [],
                        d = s.flatMap(function(e) {
                            return null == e ? void 0 : e.marketIds
                        }).filter(function(e) {
                            return l.includes(e) || !c.includes(e)
                        }),
                        f = u(new Set(d));
                    return [{
                        id: o.j3.All,
                        childMarketGroupIds: c,
                        name: i.P9.translate("All"),
                        marketIds: f,
                        type: n.hoV.Common,
                        isBundle: !1,
                        sortOrder: 0
                    }]
                },
                y = function() {
                    return [{
                        id: o.j3.Bets,
                        name: i.P9.translate("bets"),
                        type: n.hoV.Common,
                        marketIds: [],
                        isBundle: !1,
                        sortOrder: 0
                    }]
                },
                m = function() {
                    return [{
                        id: o.j3.Chat,
                        name: i.P9.translate("chatMarketGroup"),
                        type: n.hoV.Common,
                        marketIds: [],
                        isBundle: !1,
                        sortOrder: 0
                    }]
                },
                g = function(e, t, r) {
                    var a, s = t.map(function(e) {
                            return e.typeId
                        }),
                        l = r.map(function(e) {
                            return e.typeId
                        }),
                        c = e.markets.reduce(function(e, t) {
                            return s.includes(t.typeId) && !e.includes(t.id) && e.push(t.id), e
                        }, []),
                        u = null === (a = e.childMarketGroups) || void 0 === a ? void 0 : a.reduce(function(e, t) {
                            return l.includes(t.id) && !c.includes(t.id) && e.push(t.id), e
                        }, []);
                    return 0 === c.length && 0 === (null == u ? void 0 : u.length) ? [] : [{
                        id: o.j3.FavouriteMarkets,
                        childMarketGroupIds: u,
                        name: i.P9.translate("My markets"),
                        marketIds: c,
                        type: n.hoV.Common,
                        isBundle: !1,
                        sortOrder: 0
                    }]
                },
                v = function(e, t) {
                    var r = e.map(function(e) {
                            return e.id
                        }),
                        n = r.find(function(e) {
                            return ![o.j3.All, o.j3.Bets, o.j3.Chat].includes(e)
                        }),
                        i = t === o.j3.Unset,
                        a = r.includes(t);
                    return !n || !i && a ? i ? o.j3.All : t : n
                },
                b = function(e) {
                    return e.findIndex(function(e) {
                        return e.id === o.j3.FavouriteMarkets
                    })
                },
                w = function(e) {
                    var t, r = e.favMarkets,
                        n = e.marketIds,
                        o = e.marketsMap,
                        i = e.isBB,
                        s = [],
                        l = c(n);
                    try {
                        for (l.s(); !(t = l.n()).done;) {
                            var u = t.value,
                                d = o.get((0, a.aQ)(u, i));
                            d && s.push(d)
                        }
                    } catch (p) {
                        l.e(p)
                    } finally {
                        l.f()
                    }
                    var f = r.map(function(e) {
                        return e.typeId
                    });
                    return s.sort(function(e, t) {
                        return Number(f.includes(t.typeId)) - Number(f.includes(e.typeId))
                    })
                },
                k = function(e) {
                    var t, r = e.favMarkets,
                        n = e.marketIds,
                        o = e.isBB,
                        i = e.favBundles,
                        d = e.bundles,
                        f = void 0 === d ? [] : d,
                        p = e.marketsMap,
                        h = [],
                        y = c(n);
                    try {
                        for (y.s(); !(t = y.n()).done;) {
                            var m = t.value,
                                g = p.get((0, a.aQ)(m, o));
                            g && h.push(g)
                        }
                    } catch (k) {
                        y.e(k)
                    } finally {
                        y.f()
                    }
                    var v = [].concat(u(f), h),
                        b = r.map(function(e) {
                            return e.typeId
                        }),
                        w = i.map(function(e) {
                            return e.typeId
                        });
                    return (0, s.F)(v, (0, l.U)(function(e) {
                        var t = _(e) ? w.includes(e.id) : b.includes(e.typeId);
                        return -1 * Number(t)
                    }, function(e) {
                        return _(e) ? e.sortOrder : e.so
                    }))
                },
                _ = function(e) {
                    return "isBundle" in e
                },
                S = function(e) {
                    return new Map(e.map(function(e) {
                        return [e.marketTypeId, e]
                    }))
                },
                O = function(e, t) {
                    var r, o;
                    return void 0 !== e.variant && e.variant !== n.Q3O.Default ? "".concat(e.id, "-").concat(e.typeId, "-").concat(e.name.replace(/\s/g, "_"), "-").concat(e.variant, "-").concat(e.sportMarketId, "-").concat(null !== (r = null == t ? void 0 : t.id) && void 0 !== r ? r : 0) : "".concat(e.id, "-").concat(e.sportMarketId, "-").concat(null !== (o = null == t ? void 0 : t.id) && void 0 !== o ? o : 0)
                },
                x = function(e, t, r) {
                    return r && (null == t ? void 0 : t.type) === n.hoV.Insights ? e.map(function(e) {
                        return e.filter(function(e) {
                            return e.sv === r
                        })
                    }) : e
                },
                j = function(e, t) {
                    return e ? o.TF.BetBuilder : t || o.TF.Default
                },
                E = function(e, t) {
                    return !(e && t === o.TF.OddValueOnly)
                },
                C = function(e) {
                    var t, r, n = e.market,
                        i = e.odds,
                        a = e.event,
                        s = e.parlayMatrix,
                        l = e.liveParlayMatrix,
                        c = a.sport,
                        d = a.liveTime,
                        f = a.isParlay,
                        p = u(null !== (t = n.offers) && void 0 !== t ? t : []);
                    if (i.some(function(e) {
                            return e.some(function(e) {
                                return e.teasers
                            })
                        }) && p.push({
                            type: o.AX.Teaser
                        }), !f) return p;
                    var h = null === (r = d ? l : s) || void 0 === r ? void 0 : r[c.typeId];
                    return null != h && h.some(function(e) {
                        return e.some(function(e) {
                            return I({
                                market: n,
                                odds: i,
                                parlayMarket: e
                            })
                        })
                    }) && p.push({
                        type: o.AX.Parlay
                    }), p
                },
                I = function(e) {
                    var t = e.market,
                        r = e.parlayMarket,
                        n = e.odds,
                        o = r.id === t.typeId;
                    return o && r.mb ? n.some(function(e) {
                        return e.some(function(e) {
                            return e.isMB
                        })
                    }) : o
                },
                P = function(e) {
                    var t, r = e.bundle,
                        n = e.markets,
                        o = e.isBB,
                        i = new Map(n.map(function(e) {
                            return ["".concat(e.id, "-").concat(e.isBB), e]
                        })),
                        s = [],
                        l = c(r.marketIds);
                    try {
                        for (l.s(); !(t = l.n()).done;) {
                            var u = t.value,
                                d = i.get((0, a.aQ)(u, o));
                            d && s.push(d)
                        }
                    } catch (f) {
                        l.e(f)
                    } finally {
                        l.f()
                    }
                    return s
                },
                M = function(e) {
                    return new Map(e.map(function(e) {
                        return ["".concat(e.id, "-").concat(e.isBB), e]
                    }))
                },
                D = function(e) {
                    var t, r, n = e.marketGroupId,
                        o = e.markets;
                    return (null !== (t = null === (r = e.marketGroups.find(function(e) {
                        return e.id === n
                    })) || void 0 === r ? void 0 : r.optaMarketIds) && void 0 !== t ? t : []).map(function(e) {
                        return o.find(function(t) {
                            return t.id === e
                        })
                    }).filter(function(e) {
                        return Boolean(e)
                    })
                },
                B = {
                    id: 0,
                    markets: [],
                    name: "",
                    boosts: [],
                    childMarkets: [],
                    sport: {
                        name: "",
                        hasLiveEvents: !1,
                        typeId: 0,
                        id: 0
                    },
                    childMarketGroups: [],
                    feedEventId: 0,
                    liveTime: "",
                    et: 0,
                    ls: "",
                    champ: {
                        name: "",
                        hasLiveEvents: !1,
                        id: 0
                    },
                    category: {
                        name: "",
                        hasLiveEvents: !1,
                        id: 0
                    },
                    competitors: [],
                    marketGroups: [],
                    odds: [],
                    nonBoosts: [],
                    tipsters: [],
                    isParlay: !1,
                    startDate: new Date
                }
        },
        18118: (e, t, r) => {
            r.d(t, {
                $0: () => u,
                AR: () => U,
                AY: () => d,
                Ag: () => R,
                Aq: () => C,
                Av: () => p,
                C$: () => y,
                DW: () => b,
                De: () => $,
                ET: () => H,
                J8: () => f,
                Ju: () => m,
                KI: () => g,
                Le: () => x,
                MZ: () => K,
                Nt: () => W,
                Nx: () => w,
                S: () => D,
                S3: () => j,
                T5: () => h,
                WI: () => q,
                Wm: () => P,
                X9: () => N,
                Xg: () => V,
                ZS: () => I,
                ZW: () => F,
                dr: () => k,
                fr: () => A,
                gr: () => L,
                h5: () => Z,
                hm: () => S,
                kI: () => v,
                kY: () => E,
                m1: () => _,
                nz: () => O,
                qF: () => G,
                r8: () => z,
                uZ: () => B,
                wF: () => M,
                zG: () => T
            });
            var n = r(24662),
                o = r(59349),
                i = r(131),
                a = r(5240),
                s = r(67527),
                l = r(90550),
                c = r(52554),
                u = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketWrapperBase",
                    componentId: "sc-p3o2rl-0"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, n.AH)(["", " grid-gap:", ";"], o.se.getPaddingStyles(t), (0, o.o$)(null == t ? void 0 : t.spacing))
                }),
                d = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketHeader",
                    componentId: "sc-p3o2rl-1"
                })(["display:grid;gap:8px;grid-auto-flow:column;grid-template-columns:max-content 1fr;align-items:center;cursor:pointer;user-select:none;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxHeader;
                    return (0, n.AH)(["background:", ";box-shadow:", ";text-shadow:", ";color:", ";text-transform:", ";", ";", ";"], null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.textShadow, null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, o.se.getPaddingStyles(t), o.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                f = (0, n.Ay)(i.QE).withConfig({
                    displayName: "EventDetailsMarketBoxstyled__HeaderOpenIndicator",
                    componentId: "sc-p3o2rl-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxHeaderOpenIndicator;
                    return (0, n.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                p = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketName",
                    componentId: "sc-p3o2rl-3"
                })([""]),
                h = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketHintContainer",
                    componentId: "sc-p3o2rl-4"
                })(["display:grid;grid-template-columns:auto 1fr;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxHint;
                    return (0, n.AH)(["", " ", " gap:", ";color:", ";background:", ";"], o.se.getBorderStyles(t), o.se.getPaddingStyles(t), (0, o.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.color, null == t ? void 0 : t.background)
                }),
                y = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketHint",
                    componentId: "sc-p3o2rl-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxHint;
                    return (0, n.AH)(["", ""], o.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                m = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketColumn",
                    componentId: "sc-p3o2rl-6"
                })(["display:grid;grid-gap:8px;width:100%;", ""], function(e) {
                    var t, r = e.theme.preset,
                        i = r.EventDetailsMarketBox,
                        a = r.EventDetailsMarketBoxOddList;
                    return (0, n.AH)(["grid-gap:", ";"], (0, o.o$)(null !== (t = null == a ? void 0 : a.rowSpacing) && void 0 !== t ? t : null == i ? void 0 : i.spacing))
                }),
                g = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__IconsWrapper",
                    componentId: "sc-p3o2rl-7"
                })(["display:grid;gap:8px;grid-auto-flow:column;align-items:center;"]),
                v = (0, n.Ay)(s.RW).withConfig({
                    displayName: "EventDetailsMarketBoxstyled__MarketBoxInsightsIcon",
                    componentId: "sc-p3o2rl-8"
                })(["", ""], function(e) {
                    var t, r = e.theme.preset.EventDetailsMarketBoxHint;
                    return (0, n.AH)(["", " color:", ";"], o.se.getSizeStyles({
                        width: null == r ? void 0 : r.iconWidth,
                        height: null == r ? void 0 : r.iconHeight
                    }), null !== (t = null == r ? void 0 : r.iconColor) && void 0 !== t ? t : null == r ? void 0 : r.color)
                }),
                b = (0, n.Ay)(c.Jg).withConfig({
                    displayName: "EventDetailsMarketBoxstyled__VariantTabsIcon",
                    componentId: "sc-p3o2rl-9"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketHeaderTab;
                    return (0, n.AH)(["", ";"], o.se.getSizeStyles({
                        height: null == t ? void 0 : t.iconHeight,
                        width: null == t ? void 0 : t.iconWidth
                    }))
                }),
                w = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxContainer",
                    componentId: "sc-p3o2rl-10"
                })(["display:flex;flex-direction:column;overflow:auto;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, n.AH)(["box-shadow:", ";background:", ";", ""], null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, o.se.getBorderStyles(t))
                }),
                k = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketColumnsBase",
                    componentId: "sc-p3o2rl-11"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:repeat(auto-fit,minmax(0,1fr));align-items:flex-start;", ""], function(e) {
                    var t, r, i = e.theme.preset,
                        a = i.EventDetailsMarketBox,
                        s = i.EventDetailsMarketBoxOddList;
                    return (0, n.AH)(["grid-column-gap:", ";grid-row-gap:", ";;"], (0, o.o$)(null !== (t = null == s ? void 0 : s.columnSpacing) && void 0 !== t ? t : null == a ? void 0 : a.spacing), (0, o.o$)(null !== (r = null == s ? void 0 : s.rowSpacing) && void 0 !== r ? r : null == a ? void 0 : a.spacing))
                }),
                _ = (0, n.Ay)(k).withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketColumns",
                    componentId: "sc-p3o2rl-12"
                })([""]),
                S = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketHeaderTabsContainer",
                    componentId: "sc-p3o2rl-13"
                })(["display:grid;grid-auto-flow:column;overflow:hidden;", ";"], function(e) {
                    var t = e.theme.preset.EventDetailsMarketHeaderTabs;
                    return (0, n.AH)(["background:", ";grid-gap:", ";", ";", ";"], null == t ? void 0 : t.background, (0, o.o$)(null == t ? void 0 : t.spacing), o.se.getPaddingStyles(t), o.se.getBorderStyles(t))
                }),
                O = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketHeaderTab",
                    componentId: "sc-p3o2rl-14"
                })(["display:grid;", ";"], function(e) {
                    var t = e.theme,
                        r = e.selected,
                        o = t.preset,
                        a = o.EventDetailsMarketHeaderTab,
                        s = o.EventDetailsMarketHeaderTabSelected;
                    return (0, n.AH)(["", ";"], (0, i.k5)({
                        common: a,
                        selected: s,
                        isSelected: r
                    }))
                }),
                x = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__ChildMarketNameBase",
                    componentId: "sc-p3o2rl-15"
                })(["display:flex;align-items:center;gap:4px;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsChildMarketBox;
                    return (0, n.AH)(["color:", ";background:", ";", ";", ";gap:", ";", ""], null == t ? void 0 : t.color, null == t ? void 0 : t.background, o.se.getFontStyles(null == t ? void 0 : t.font), o.se.getBorderStyles(t), (0, o.o$)(null == t ? void 0 : t.spacing), !a.CN && (0, n.AH)(["@media (hover:hover) and (pointer:fine){", "}"], o.se.getPaddingStyles({
                        paddingHorizontal: null == t ? void 0 : t.paddingHorizontal
                    })))
                }),
                j = n.Ay.span.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__ChildMarketPlayerNameBase",
                    componentId: "sc-p3o2rl-16"
                })(["flex:1;", ""], o.se.getFadedTextStyles("rtl" === l.i.direction)),
                E = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__ChildMarketCompetitorBase",
                    componentId: "sc-p3o2rl-17"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsChildMarketBoxCompetitor;
                    return (0, n.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, o.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                C = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__HeaderNameBase",
                    componentId: "sc-p3o2rl-18"
                })(["", ";"], o.se.getFadedTextStyles("rtl" === l.i.direction)),
                I = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__ChildMarketHeaderBase",
                    componentId: "sc-p3o2rl-19"
                })(["text-align:center;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsChildMarketHeader;
                    return (0, n.AH)(["color:", ";background:", ";box-shadow:", ";text-shadow:", ";", ";", " ", ""], null == t ? void 0 : t.color, null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.textShadow, o.se.getFontStyles(null == t ? void 0 : t.font), o.se.getPaddingStyles(t), o.se.getBorderStyles(t))
                }),
                P = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__ChildMarketBoxContainerBase",
                    componentId: "sc-p3o2rl-20"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsChildMarketBoxHovered,
                        o = t.EventDetailsChildMarketBoxCompetitorHovered;
                    return !a.CN && (0, n.AH)(["@media (hover:hover) and (pointer:fine){:hover{", "{color:", ";background:", ";}", "{color:", ";}}}"], x, null == r ? void 0 : r.color, null == r ? void 0 : r.background, E, null == o ? void 0 : o.color)
                }),
                M = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__ChildMarketWrapper",
                    componentId: "sc-p3o2rl-21"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, n.AH)(["grid-gap:", ";"], (0, o.o$)(null == t ? void 0 : t.spacing))
                }),
                D = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxRoot",
                    componentId: "sc-p3o2rl-22"
                })([""]),
                B = (0, n.Ay)(i.eB.Header).withConfig({
                    displayName: "EventDetailsMarketBoxstyled__MoreOddsButton",
                    componentId: "sc-p3o2rl-23"
                })(["display:flex;align-items:center;justify-content:center;cursor:pointer;width:40px;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.AdditionalMarketsButton,
                        i = t.AdditionalMarketsButtonHovered;
                    return (0, n.AH)(["", ""], o.se.getButtonStyles({
                        common: r,
                        hovered: i
                    }))
                }),
                A = (0, n.Ay)(i.eB.Options).withConfig({
                    displayName: "EventDetailsMarketBoxstyled__MoreOddsContainer",
                    componentId: "sc-p3o2rl-24"
                })(["min-width:250px;display:grid;z-index:3;overflow:auto;", ""], function(e) {
                    var t = e.theme.preset.AdditionalMarkets;
                    return (0, n.AH)(["row-gap:", ";background:", ";", ";", ";box-shadow:", ";"], (0, o.o$)(null == t ? void 0 : t.rowSpacing), null == t ? void 0 : t.background, o.se.getPaddingStyles(t), o.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                T = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketNameWrapper",
                    componentId: "sc-p3o2rl-25"
                })(["display:flex;gap:8px;"]),
                N = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__MarketInfoTitle",
                    componentId: "sc-p3o2rl-26"
                })(["max-width:300px;white-space:normal;"]),
                H = (0, n.Ay)(c.Jg).withConfig({
                    displayName: "EventDetailsMarketBoxstyled__MarketInfoIcon",
                    componentId: "sc-p3o2rl-27"
                })(["flex-shrink:0;", ""], function(e) {
                    var t, r, i = e.theme.preset.EventDetailsMarketBoxHeaderMarketInfoIcon;
                    return (0, n.AH)(["color:", ";", ""], null == i ? void 0 : i.iconColor, o.se.getSizeStyles({
                        height: null !== (t = null == i ? void 0 : i.iconHeight) && void 0 !== t ? t : 16,
                        width: null !== (r = null == i ? void 0 : i.iconWidth) && void 0 !== r ? r : 16
                    }))
                }),
                R = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__ChildMarketsList",
                    componentId: "sc-p3o2rl-28"
                })(["display:flex;flex-direction:column;", ""], function(e) {
                    var t, r = e.theme.preset,
                        i = r.EventDetailsMarketBox,
                        a = r.EventDetailsMarketBoxOddList;
                    return (0, n.AH)(["gap:", ";"], (0, o.o$)(null !== (t = null == a ? void 0 : a.rowSpacing) && void 0 !== t ? t : null == i ? void 0 : i.spacing))
                }),
                L = (0, n.Ay)(s.wp).withConfig({
                    displayName: "EventDetailsMarketBoxstyled__ChildMarketCompetitorImage",
                    componentId: "sc-p3o2rl-29"
                })(["", ""], function(e) {
                    var t, r, i = e.theme.preset.ChildMarketBoxCompetitorLogo;
                    return (0, n.AH)(["overflow:hidden;background:", ";", " ", ""], null == i ? void 0 : i.background, o.se.getBorderStyles(i), o.se.getSizeStyles({
                        width: null !== (t = null == i ? void 0 : i.iconWidth) && void 0 !== t ? t : 16,
                        height: null !== (r = null == i ? void 0 : i.iconHeight) && void 0 !== r ? r : 16
                    }))
                }),
                F = (0, n.Ay)(s.BE).withConfig({
                    displayName: "EventDetailsMarketBoxstyled__ChildMarketCompetitorImagePlaceholder",
                    componentId: "sc-p3o2rl-30"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.ChildMarketBoxCompetitorLogo,
                        n = t.ChildMarketBoxCompetitorLogoPlaceholder;
                    return (0, s.VM)(r, n)
                }),
                V = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxBetsContainer",
                    componentId: "sc-p3o2rl-31"
                })(["display:grid;gap:8px;"]),
                z = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxBet",
                    componentId: "sc-p3o2rl-32"
                })(["display:grid;grid-template-columns:repeat( auto-fit,minmax(260px,1fr) );gap:8px;", ""], function(e) {
                    var t, r = e.theme.preset.EventDetailsMarketBoxBet;
                    return (0, n.AH)(["background:", ";", ";", ";"], null !== (t = null == r ? void 0 : r.background) && void 0 !== t ? t : "white", o.se.getPaddingStyles(r), o.se.getBorderStyles(r))
                }),
                $ = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxBetInfo",
                    componentId: "sc-p3o2rl-33"
                })(["display:grid;gap:8px;align-content:start;"]),
                W = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxBetTitle",
                    componentId: "sc-p3o2rl-34"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxBetTitle;
                    return (0, n.AH)(["", ";"], o.se.getTextStyles(t))
                }),
                G = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxBetMeta",
                    componentId: "sc-p3o2rl-35"
                })(["display:flex;align-items:center;flex-wrap:wrap;gap:8px;"]),
                U = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxBetMarketName",
                    componentId: "sc-p3o2rl-36"
                })(["display:flex;gap:4px;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxBetStake;
                    return (0, n.AH)(["", ";"], o.se.getTextStyles(t))
                }),
                q = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxBetMetaStake",
                    componentId: "sc-p3o2rl-37"
                })(["display:flex;gap:4px;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxBetStake;
                    return (0, n.AH)(["", ";"], o.se.getTextStyles(t))
                }),
                K = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxBetMetaWin",
                    componentId: "sc-p3o2rl-38"
                })(["display:flex;gap:4px;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxBetWin;
                    return (0, n.AH)(["", ";"], o.se.getTextStyles(t))
                }),
                Z = n.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxstyled__EventDetailsMarketBoxBetCashOutWrapper",
                    componentId: "sc-p3o2rl-39"
                })(["display:grid;align-items:start;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BetBox;
                    return (0, n.AH)(["", ""], o.se.getTextStyles(t))
                })
        },
        21920: (e, t, r) => {
            r.d(t, {
                h: () => o
            });
            var n = r(5240),
                o = function(e) {
                    var t = e.ids,
                        r = e.odds,
                        o = e.isBB,
                        i = new Array(t.length).fill([]);
                    return t.forEach(function(e, t) {
                        var a = [];
                        e.forEach(function(e) {
                            var t = r.get((0, n.aQ)(e, o));
                            t && a.push(t)
                        }), i[t] = a
                    }), i
                }
        },
        23356: (e, t, r) => {
            r.r(t), r.d(t, {
                VirtualEventDetailsMarkets: () => E,
                VirtualEventMarketsBase: () => C,
                default: () => I
            });
            var n = r(14041),
                o = r(94135),
                i = r(8145),
                a = r(5240),
                s = r(58999),
                l = r(41591),
                c = r(73784),
                u = r(30585),
                d = r(31624),
                f = r(17105),
                p = r(21920),
                h = r(90702),
                y = r(13983),
                m = r(9384),
                g = r(66882),
                v = r(83633),
                b = r(37498),
                w = r(31085);

            function k(e) {
                return k = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, k(e)
            }

            function _(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function S(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? _(Object(r), !0).forEach(function(t) {
                        O(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : _(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function O(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != k(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != k(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == k(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function x(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return j(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? j(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var E = function(e) {
                    var t = e.data,
                        r = e.openMarketsCount,
                        n = e.vEventNumber,
                        o = x((0, (0, i.Yt)().useMarketGroupId)(), 2),
                        a = o[0],
                        s = o[1];
                    return (0, w.jsx)(C, {
                        data: t,
                        openMarketsCount: r,
                        vEventNumber: n,
                        marketGroupId: a,
                        setMarketGroupId: s
                    })
                },
                C = function(e) {
                    var t, r = e.data,
                        k = e.openMarketsCount,
                        _ = void 0 === k ? 5 : k,
                        O = e.vEventNumber,
                        x = e.setMarketGroupId,
                        j = e.marketGroupId,
                        E = r.markets,
                        C = r.childMarkets,
                        I = r.childMarketGroups,
                        P = r.isParlay,
                        M = r.marketGroups,
                        D = r.odds,
                        B = r.liveTime,
                        A = r.sport,
                        T = r.competitors,
                        N = r.name,
                        H = r.id,
                        R = r.dbId,
                        L = r.startDate,
                        F = r.champ,
                        V = c.favourites.hooks.useMarkets(),
                        z = M.find(function(e) {
                            return e.id === j
                        }),
                        $ = (0, n.useContext)(i.xu).onOddSelect,
                        W = M.findIndex(function(e) {
                            return e.id === (null == z ? void 0 : z.id)
                        }),
                        G = (0, y.Ci)({
                            tabIndex: W
                        }),
                        U = (0, a.AK)(D),
                        q = (null == z || null === (t = z.childMarketGroupIds) || void 0 === t ? void 0 : t.length) && (null == I ? void 0 : I.length),
                        K = (0, n.useCallback)(function() {
                            return z ? (0, f.Zl)({
                                marketIds: z.marketIds,
                                marketsMap: (0, f.q7)(E),
                                isBB: !1,
                                favMarkets: V
                            }) : []
                        }, [E, z, V]),
                        Z = I.filter(function(e) {
                            var t;
                            return null == z || null === (t = z.childMarketGroupIds) || void 0 === t ? void 0 : t.includes(e.id)
                        });
                    return (0, w.jsx)(h.tR, {
                        children: (0, w.jsxs)(b.w, {
                            value: r.sport,
                            children: [M.length > 1 ? (0, w.jsx)(d.z, {
                                marketGroups: M,
                                onMarketGroupChange: function(e) {
                                    x(e)
                                },
                                marketGroupId: j,
                                showChatIcon: !1,
                                eventId: r.id,
                                eventName: r.name,
                                isSearchActive: !1,
                                searchName: "",
                                handleSearchIconClick: g.Z,
                                setSearchName: g.Z,
                                switchMarketFilterMode: g.Z
                            }) : null, q ? (0, w.jsx)(m.E, {
                                marketGroups: Z,
                                onMarketGroupChange: function(e) {
                                    return x(e)
                                },
                                marketGroupId: j
                            }) : (0, w.jsx)(n.Fragment, {
                                children: K().map(function(e, t) {
                                    var n;
                                    return (0, w.jsx)(u.O, {
                                        champId: r.champ.id,
                                        sportId: r.sport.id,
                                        competitors: T,
                                        childMarkets: C.filter(function(t) {
                                            var r;
                                            return null === (r = e.childMarketIds) || void 0 === r ? void 0 : r.includes(t.id)
                                        }),
                                        offers: [],
                                        eventId: H,
                                        desktopOdds: (0, p.h)({
                                            ids: e.desktopOddIds,
                                            odds: U,
                                            isBB: e.isBB
                                        }),
                                        mobileOdds: (0, p.h)({
                                            ids: e.mobileOddIds,
                                            odds: U,
                                            isBB: e.isBB
                                        }),
                                        odds: U,
                                        shouldBeOpen: t < _,
                                        market: e,
                                        variants: [null !== (n = e.childMarketIds) && void 0 !== n && n.length && 0 !== C.length ? o.Q3O.WithChildMarkets : o.Q3O.Default],
                                        liveTime: r.liveTime,
                                        children: function(e) {
                                            var t = e.market,
                                                r = e.odd;
                                            return (0, w.jsx)(l.Z9, {
                                                eventId: H,
                                                variant: s.TF.Default,
                                                odd: r,
                                                onOddSelect: function(e, r) {
                                                    return function(e, t) {
                                                        var r = e.odd,
                                                            n = e.market,
                                                            o = {
                                                                odd: r,
                                                                event: S({
                                                                    id: H,
                                                                    name: [N, O].join(" "),
                                                                    isParlay: P,
                                                                    dbId: R,
                                                                    startDate: L
                                                                }, B && {
                                                                    liveTime: B
                                                                }),
                                                                sport: A,
                                                                competitors: T,
                                                                championship: F,
                                                                market: n,
                                                                widgetInfo: G
                                                            };
                                                        v.Bt.emit("onOddSelected", {
                                                            selection: o,
                                                            options: t
                                                        }), null == $ || $(S(S({}, r), {}, {
                                                            eventId: H,
                                                            champId: null == F ? void 0 : F.id
                                                        }))
                                                    }({
                                                        odd: e,
                                                        market: t
                                                    }, r)
                                                }
                                            }, r.id)
                                        }
                                    }, "".concat(e.id, "-").concat(null == z ? void 0 : z.id))
                                })
                            })]
                        })
                    })
                };
            const I = E
        },
        28316: (e, t, r) => {
            r.d(t, {
                o_: () => li,
                cv: () => yi,
                cj: () => pi,
                mJ: () => ci,
                p_: () => di,
                eM: () => ui,
                Ui: () => fi,
                xg: () => hi,
                zL: () => mi
            });
            var n = r(38089),
                o = r(74617),
                i = r(14041),
                a = r(83633),
                s = r(96858),
                l = r(5240),
                c = r(58999),
                u = r(43132),
                d = r(64349),
                f = r(73784),
                p = r(33673),
                h = r(17105),
                y = r(94135),
                m = r(83813),
                g = r(19100),
                v = r(83674);

            function b(e) {
                return b = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, b(e)
            }

            function w() {
                var e, t, r = "function" == typeof Symbol ? Symbol : {},
                    n = r.iterator || "@@iterator",
                    o = r.toStringTag || "@@toStringTag";

                function i(r, n, o, i) {
                    var l = n && n.prototype instanceof s ? n : s,
                        c = Object.create(l.prototype);
                    return k(c, "_invoke", function(r, n, o) {
                        var i, s, l, c = 0,
                            u = o || [],
                            d = !1,
                            f = {
                                p: 0,
                                n: 0,
                                v: e,
                                a: p,
                                f: p.bind(e, 4),
                                d: function(t, r) {
                                    return i = t, s = 0, l = e, f.n = r, a
                                }
                            };

                        function p(r, n) {
                            for (s = r, l = n, t = 0; !d && c && !o && t < u.length; t++) {
                                var o, i = u[t],
                                    p = f.p,
                                    h = i[2];
                                r > 3 ? (o = h === n) && (l = i[(s = i[4]) ? 5 : (s = 3, 3)], i[4] = i[5] = e) : i[0] <= p && ((o = r < 2 && p < i[1]) ? (s = 0, f.v = n, f.n = i[1]) : p < h && (o = r < 3 || i[0] > n || n > h) && (i[4] = r, i[5] = n, f.n = h, s = 0))
                            }
                            if (o || r > 1) return a;
                            throw d = !0, n
                        }
                        return function(o, u, h) {
                            if (c > 1) throw TypeError("Generator is already running");
                            for (d && 1 === u && p(u, h), s = u, l = h;
                                (t = s < 2 ? e : l) || !d;) {
                                i || (s ? s < 3 ? (s > 1 && (f.n = -1), p(s, l)) : f.n = l : f.v = l);
                                try {
                                    if (c = 2, i) {
                                        if (s || (o = "next"), t = i[o]) {
                                            if (!(t = t.call(i, l))) throw TypeError("iterator result is not an object");
                                            if (!t.done) return t;
                                            l = t.value, s < 2 && (s = 0)
                                        } else 1 === s && (t = i.return) && t.call(i), s < 2 && (l = TypeError("The iterator does not provide a '" + o + "' method"), s = 1);
                                        i = e
                                    } else if ((t = (d = f.n < 0) ? l : r.call(n, f)) !== a) break
                                } catch (t) {
                                    i = e, s = 1, l = t
                                } finally {
                                    c = 1
                                }
                            }
                            return {
                                value: t,
                                done: d
                            }
                        }
                    }(r, o, i), !0), c
                }
                var a = {};

                function s() {}

                function l() {}

                function c() {}
                t = Object.getPrototypeOf;
                var u = [][n] ? t(t([][n]())) : (k(t = {}, n, function() {
                        return this
                    }), t),
                    d = c.prototype = s.prototype = Object.create(u);

                function f(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, c) : (e.__proto__ = c, k(e, o, "GeneratorFunction")), e.prototype = Object.create(d), e
                }
                return l.prototype = c, k(d, "constructor", c), k(c, "constructor", l), l.displayName = "GeneratorFunction", k(c, o, "GeneratorFunction"), k(d), k(d, o, "Generator"), k(d, n, function() {
                    return this
                }), k(d, "toString", function() {
                    return "[object Generator]"
                }), (w = function() {
                    return {
                        w: i,
                        m: f
                    }
                })()
            }

            function k(e, t, r, n) {
                var o = Object.defineProperty;
                try {
                    o({}, "", {})
                } catch (e) {
                    o = 0
                }
                k = function(e, t, r, n) {
                    if (t) o ? o(e, t, {
                        value: r,
                        enumerable: !n,
                        configurable: !n,
                        writable: !n
                    }) : e[t] = r;
                    else {
                        var i = function(t, r) {
                            k(e, t, function(e) {
                                return this._invoke(t, r, e)
                            })
                        };
                        i("next", 0), i("throw", 1), i("return", 2)
                    }
                }, k(e, t, r, n)
            }

            function _(e) {
                return function(e) {
                    if (Array.isArray(e)) return S(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return S(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? S(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function O(e, t, r, n, o, i, a) {
                try {
                    var s = e[i](a),
                        l = s.value
                } catch (e) {
                    return void r(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(n, o)
            }

            function x(e) {
                return function() {
                    var t = this,
                        r = arguments;
                    return new Promise(function(n, o) {
                        var i = e.apply(t, r);

                        function a(e) {
                            O(i, n, o, a, s, "next", e)
                        }

                        function s(e) {
                            O(i, n, o, a, s, "throw", e)
                        }
                        a(void 0)
                    })
                }
            }

            function j(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function E(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? j(Object(r), !0).forEach(function(t) {
                        C(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : j(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function C(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != b(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != b(n)) return n;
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
            var I = function() {
                return (0, u.y)(function(e, t) {
                    return {
                        marketDisplaySettings: void 0,
                        showAllMarkets: !1,
                        betCards: [],
                        bundlesViewType: y.aUl.Disabled,
                        data: void 0,
                        eventId: 0,
                        sportTypeId: 0,
                        marketGroupId: c.j3.Unset,
                        childMarketGroupId: c.j3.Unset,
                        boostedBetsCounts: new v.Ht,
                        service: void 0,
                        serviceByGroup: void 0,
                        serviceMarketSettings: void 0,
                        actions: {
                            setMarketGroupId: function(r) {
                                var n;
                                if (null === (n = t().serviceByGroup) || void 0 === n || n.stop(), r === c.j3.FavouriteMarkets) {
                                    var o, i = f.favourites.methods.getFavourites().markets;
                                    null === (o = t().serviceByGroup) || void 0 === o || o.fetch({
                                        eventId: t().eventId,
                                        marketTypeIds: i.map(function(e) {
                                            return e.typeId
                                        })
                                    })
                                } else {
                                    var a;
                                    null === (a = t().serviceByGroup) || void 0 === a || a.fetch({
                                        eventId: t().eventId,
                                        groupId: r
                                    })
                                }
                                e({
                                    marketGroupId: r
                                })
                            },
                            setChildMarketGroupId: function(t) {
                                e({
                                    childMarketGroupId: t
                                })
                            },
                            fetch: function(r) {
                                var n, o = g.V.options.getOptions("boostedOddsOptions").showNonBoostsEventDetails;
                                e({
                                    marketGroupId: c.j3.Unset,
                                    childMarketGroupId: c.j3.Unset,
                                    eventId: r.eventId
                                }), e({
                                    serviceByGroup: new d.hd({
                                        useValidation: !0,
                                        path: p.T9.eventDetails.getDetails,
                                        onResponse: function(r) {
                                            var n = t().data;
                                            if (n) {
                                                var o = E({}, n);
                                                o.markets = r.markets, o.childMarketGroups = r.childMarketGroups, o.childMarkets = r.childMarkets, o.odds = r.odds, e({
                                                    data: o
                                                })
                                            }
                                        }
                                    }),
                                    service: new d.hd({
                                        useValidation: !0,
                                        path: p.T9.eventDetails.getDetails,
                                        onResponse: function(r) {
                                            return x(w().m(function n() {
                                                var i, a, s, l, u, d, p, g, v, b;
                                                return w().w(function(n) {
                                                    for (;;) switch (n.n) {
                                                        case 0:
                                                            return n.n = 1, t().fetchSettings(r);
                                                        case 1:
                                                            s = f.favourites.methods.getFavourites(), l = s.markets, u = s.marketBundles, d = t().showAllMarkets || t().bundlesViewType === y.aUl.Disabled, p = d ? h.ld : h.em, g = (0, m.jM)(r, function(e) {
                                                                0 === e.boosts.length && (e.markets = e.markets.filter(function(e) {
                                                                    return e.typeId !== c.dE.BoostedOdds
                                                                })), e.marketGroups = [].concat(_((0, h.MM)()), _((0, h.Eh)()), _(p({
                                                                    markets: e.markets,
                                                                    marketGroups: e.marketGroups,
                                                                    childMarketGroups: e.childMarketGroups
                                                                })), _((0, h.bI)(e, l, t().bundlesViewType === y.aUl.MarketView ? u : [])), _(e.marketGroups))
                                                            }), v = (0, h.vQ)(g.marketGroups, t().marketGroupId), e(function(e) {
                                                                return E({
                                                                    data: g
                                                                }, e.marketGroupId !== v && {
                                                                    marketGroupId: v
                                                                })
                                                            }), b = "liveTime" in r && r.id ? 5e3 : 6e4, null === (i = t().serviceByGroup) || void 0 === i || i.updatePollingDelay(b), null === (a = t().serviceByGroup) || void 0 === a || a.deferredFetch({
                                                                eventId: t().eventId,
                                                                groupId: t().marketGroupId,
                                                                showNonBoosts: o
                                                            }, {
                                                                delay: b
                                                            });
                                                        case 2:
                                                            return n.a(2)
                                                    }
                                                }, n)
                                            }))()
                                        }
                                    })
                                }), e({
                                    serviceMarketSettings: new d.i9({
                                        useValidation: !0,
                                        path: p.T9.eventDetails.getMarketDisplaySettings
                                    })
                                }), null === (n = t().service) || void 0 === n || n.fetch(E(E({}, r), {}, {
                                    showNonBoosts: o
                                }))
                            },
                            stop: function(r) {
                                var n, o, i = r.clear;
                                t().boostedBetsCounts.stop(), null === (n = t().service) || void 0 === n || n.stop(), null === (o = t().serviceByGroup) || void 0 === o || o.stop(), e({
                                    serviceByGroup: void 0,
                                    service: void 0
                                }), i && e({
                                    data: void 0,
                                    eventId: 0,
                                    marketGroupId: c.j3.Unset,
                                    childMarketGroupId: c.j3.Unset
                                })
                            }
                        },
                        fetchSettings: function(r) {
                            return x(w().m(function n() {
                                var o, i, a;
                                return w().w(function(n) {
                                    for (;;) switch (n.n) {
                                        case 0:
                                            if (0 !== r.id) {
                                                n.n = 1;
                                                break
                                            }
                                            return n.a(2);
                                        case 1:
                                            if ((o = r.sport.typeId) === t().sportTypeId) {
                                                n.n = 4;
                                                break
                                            }
                                            return e({
                                                sportTypeId: o,
                                                marketDisplaySettings: void 0
                                            }), n.n = 2, null === (i = t().serviceMarketSettings) || void 0 === i ? void 0 : i.fetch({
                                                sportTypeId: o
                                            });
                                        case 2:
                                            if (null != (a = n.v) && a.data) {
                                                n.n = 3;
                                                break
                                            }
                                            return n.a(2);
                                        case 3:
                                            e({
                                                marketDisplaySettings: (0, h.CI)(a.data.settings),
                                                bundlesViewType: a.data.bundlesViewType,
                                                showAllMarkets: a.data.showAllMarkets
                                            });
                                        case 4:
                                            return n.a(2)
                                    }
                                }, n)
                            }))()
                        }
                    }
                })
            };

            function P(e) {
                return P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, P(e)
            }

            function M() {
                var e, t, r = "function" == typeof Symbol ? Symbol : {},
                    n = r.iterator || "@@iterator",
                    o = r.toStringTag || "@@toStringTag";

                function i(r, n, o, i) {
                    var l = n && n.prototype instanceof s ? n : s,
                        c = Object.create(l.prototype);
                    return D(c, "_invoke", function(r, n, o) {
                        var i, s, l, c = 0,
                            u = o || [],
                            d = !1,
                            f = {
                                p: 0,
                                n: 0,
                                v: e,
                                a: p,
                                f: p.bind(e, 4),
                                d: function(t, r) {
                                    return i = t, s = 0, l = e, f.n = r, a
                                }
                            };

                        function p(r, n) {
                            for (s = r, l = n, t = 0; !d && c && !o && t < u.length; t++) {
                                var o, i = u[t],
                                    p = f.p,
                                    h = i[2];
                                r > 3 ? (o = h === n) && (l = i[(s = i[4]) ? 5 : (s = 3, 3)], i[4] = i[5] = e) : i[0] <= p && ((o = r < 2 && p < i[1]) ? (s = 0, f.v = n, f.n = i[1]) : p < h && (o = r < 3 || i[0] > n || n > h) && (i[4] = r, i[5] = n, f.n = h, s = 0))
                            }
                            if (o || r > 1) return a;
                            throw d = !0, n
                        }
                        return function(o, u, h) {
                            if (c > 1) throw TypeError("Generator is already running");
                            for (d && 1 === u && p(u, h), s = u, l = h;
                                (t = s < 2 ? e : l) || !d;) {
                                i || (s ? s < 3 ? (s > 1 && (f.n = -1), p(s, l)) : f.n = l : f.v = l);
                                try {
                                    if (c = 2, i) {
                                        if (s || (o = "next"), t = i[o]) {
                                            if (!(t = t.call(i, l))) throw TypeError("iterator result is not an object");
                                            if (!t.done) return t;
                                            l = t.value, s < 2 && (s = 0)
                                        } else 1 === s && (t = i.return) && t.call(i), s < 2 && (l = TypeError("The iterator does not provide a '" + o + "' method"), s = 1);
                                        i = e
                                    } else if ((t = (d = f.n < 0) ? l : r.call(n, f)) !== a) break
                                } catch (t) {
                                    i = e, s = 1, l = t
                                } finally {
                                    c = 1
                                }
                            }
                            return {
                                value: t,
                                done: d
                            }
                        }
                    }(r, o, i), !0), c
                }
                var a = {};

                function s() {}

                function l() {}

                function c() {}
                t = Object.getPrototypeOf;
                var u = [][n] ? t(t([][n]())) : (D(t = {}, n, function() {
                        return this
                    }), t),
                    d = c.prototype = s.prototype = Object.create(u);

                function f(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, c) : (e.__proto__ = c, D(e, o, "GeneratorFunction")), e.prototype = Object.create(d), e
                }
                return l.prototype = c, D(d, "constructor", c), D(c, "constructor", l), l.displayName = "GeneratorFunction", D(c, o, "GeneratorFunction"), D(d), D(d, o, "Generator"), D(d, n, function() {
                    return this
                }), D(d, "toString", function() {
                    return "[object Generator]"
                }), (M = function() {
                    return {
                        w: i,
                        m: f
                    }
                })()
            }

            function D(e, t, r, n) {
                var o = Object.defineProperty;
                try {
                    o({}, "", {})
                } catch (e) {
                    o = 0
                }
                D = function(e, t, r, n) {
                    if (t) o ? o(e, t, {
                        value: r,
                        enumerable: !n,
                        configurable: !n,
                        writable: !n
                    }) : e[t] = r;
                    else {
                        var i = function(t, r) {
                            D(e, t, function(e) {
                                return this._invoke(t, r, e)
                            })
                        };
                        i("next", 0), i("throw", 1), i("return", 2)
                    }
                }, D(e, t, r, n)
            }

            function B(e, t, r, n, o, i, a) {
                try {
                    var s = e[i](a),
                        l = s.value
                } catch (e) {
                    return void r(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(n, o)
            }

            function A(e) {
                return function() {
                    var t = this,
                        r = arguments;
                    return new Promise(function(n, o) {
                        var i = e.apply(t, r);

                        function a(e) {
                            B(i, n, o, a, s, "next", e)
                        }

                        function s(e) {
                            B(i, n, o, a, s, "throw", e)
                        }
                        a(void 0)
                    })
                }
            }

            function T(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function N(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? T(Object(r), !0).forEach(function(t) {
                        H(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : T(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function H(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != P(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != P(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == P(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function R(e) {
                return function(e) {
                    if (Array.isArray(e)) return L(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return L(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? L(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var F = function(e) {
                    return (0, u.y)(function(t, r) {
                        return {
                            marketDisplaySettings: void 0,
                            showAllMarkets: !1,
                            bundlesViewType: y.aUl.Disabled,
                            data: void 0,
                            betCards: [],
                            sportTypeId: 0,
                            marketGroupId: c.j3.Unset,
                            childMarketGroupId: c.j3.Unset,
                            isLive: !1,
                            servicePreLive: void 0,
                            serviceLive: void 0,
                            serviceMarketSettings: void 0,
                            boostedBetsCounts: new v.Ht({
                                instanceKey: e
                            }),
                            onResponse: function(e) {
                                var n = f.favourites.methods.getFavourites(),
                                    o = n.markets,
                                    i = n.marketBundles,
                                    a = r().showAllMarkets || r().bundlesViewType === y.aUl.Disabled ? h.ld : h.em,
                                    s = (0, m.jM)(e, function(t) {
                                        0 === t.boosts.length && (t.markets = t.markets.filter(function(e) {
                                            return e.typeId !== c.dE.BoostedOdds
                                        })), t.marketGroups = [].concat(R((0, h.MM)()), R((0, h.Eh)()), R(a({
                                            markets: t.markets,
                                            marketGroups: e.marketGroups,
                                            childMarketGroups: e.childMarketGroups
                                        })), R((0, h.bI)(t, o, r().bundlesViewType === y.aUl.MarketView ? i : [])), R(t.marketGroups))
                                    }),
                                    u = (0, h.vQ)(s.marketGroups, r().marketGroupId);
                                t(function(e) {
                                    return N({
                                        data: s
                                    }, e.marketGroupId !== u && {
                                        marketGroupId: u
                                    })
                                }), t({
                                    betCards: (0, l.zH)({
                                        odds: (0, l.AK)(e.odds),
                                        markets: (0, l.Pe)(e.markets),
                                        cards: [].concat(R(e.boosts), R(e.nonBoosts)),
                                        childMarkets: e.childMarkets,
                                        tipsters: e.tipsters,
                                        withBBId: !0
                                    })
                                }), r().boostedBetsCounts.fetch((0, l.pZ)(e))
                            },
                            fetchSettings: function(e) {
                                return A(M().m(function n() {
                                    var o, i, a;
                                    return M().w(function(n) {
                                        for (;;) switch (n.n) {
                                            case 0:
                                                if (0 !== e.id) {
                                                    n.n = 1;
                                                    break
                                                }
                                                return n.a(2);
                                            case 1:
                                                if ((o = e.sport.typeId) === r().sportTypeId) {
                                                    n.n = 4;
                                                    break
                                                }
                                                return t({
                                                    sportTypeId: o,
                                                    marketDisplaySettings: void 0
                                                }), n.n = 2, null === (i = r().serviceMarketSettings) || void 0 === i ? void 0 : i.fetch({
                                                    sportTypeId: o
                                                });
                                            case 2:
                                                if (null != (a = n.v) && a.data) {
                                                    n.n = 3;
                                                    break
                                                }
                                                return n.a(2);
                                            case 3:
                                                t({
                                                    marketDisplaySettings: (0, h.CI)(a.data.settings),
                                                    bundlesViewType: a.data.bundlesViewType,
                                                    showAllMarkets: a.data.showAllMarkets
                                                });
                                            case 4:
                                                return n.a(2)
                                        }
                                    }, n)
                                }))()
                            },
                            actions: {
                                setMarketGroupId: function(e) {
                                    return t({
                                        marketGroupId: e
                                    })
                                },
                                setChildMarketGroupId: function(e) {
                                    t({
                                        childMarketGroupId: e
                                    })
                                },
                                fetch: function(e) {
                                    var n, o = g.V.options.getOptions("boostedOddsOptions").showNonBoostsEventDetails;
                                    t({
                                        marketGroupId: c.j3.Unset
                                    }), t({
                                        childMarketGroupId: c.j3.Unset
                                    }), t({
                                        serviceLive: new d.hd({
                                            useValidation: !0,
                                            path: p.T9.eventDetails.getDetails,
                                            pollingDelay: 5e3,
                                            onResponse: function(e) {
                                                r().onResponse(e)
                                            }
                                        })
                                    }), t({
                                        servicePreLive: new d.hd({
                                            useValidation: !0,
                                            path: p.T9.eventDetails.getDetails,
                                            pollingDelay: 6e4,
                                            onResponse: function(e) {
                                                return A(M().m(function n() {
                                                    var i, a, s, l;
                                                    return M().w(function(n) {
                                                        for (;;) switch (n.n) {
                                                            case 0:
                                                                return n.n = 1, r().fetchSettings(e);
                                                            case 1:
                                                                r().onResponse(e), i = r(), a = i.isLive, "liveTime" in e && e.id && !a && (t({
                                                                    isLive: !0
                                                                }), null === (s = r().servicePreLive) || void 0 === s || s.stop(), null === (l = r().serviceLive) || void 0 === l || l.deferredFetch({
                                                                    eventId: e.id,
                                                                    showNonBoosts: o
                                                                }, {
                                                                    delay: 5e3
                                                                }));
                                                            case 2:
                                                                return n.a(2)
                                                        }
                                                    }, n)
                                                }))()
                                            }
                                        })
                                    }), t({
                                        serviceMarketSettings: new d.i9({
                                            useValidation: !0,
                                            path: p.T9.eventDetails.getMarketDisplaySettings
                                        })
                                    }), null === (n = r().servicePreLive) || void 0 === n || n.fetch(N(N({}, e), {}, {
                                        showNonBoosts: o
                                    }))
                                },
                                stop: function(e) {
                                    var n, o, i, a = e.clear,
                                        s = e.clearLiveFlag;
                                    null === (n = r().boostedBetsCounts) || void 0 === n || n.stop(), null === (o = r().servicePreLive) || void 0 === o || o.stop(), null === (i = r().serviceLive) || void 0 === i || i.stop(), t({
                                        servicePreLive: void 0
                                    }), t({
                                        serviceLive: void 0
                                    }), s ? t({
                                        isLive: !1
                                    }) : a && t({
                                        data: void 0,
                                        betCards: void 0,
                                        isLive: !1,
                                        marketGroupId: c.j3.Unset,
                                        childMarketGroupId: c.j3.Unset
                                    })
                                }
                            }
                        }
                    })
                },
                V = r(29269);
            const z = [0, 2e3, 1e4, 3e4, null];
            class DefaultReconnectPolicy {
                constructor(e) {
                    this._retryDelays = void 0 !== e ? [...e, null] : z
                }
                nextRetryDelayInMilliseconds(e) {
                    return this._retryDelays[e.previousRetryCount]
                }
            }
            class HeaderNames {}
            HeaderNames.Authorization = "Authorization", HeaderNames.Cookie = "Cookie";
            class HttpResponse {
                constructor(e, t, r) {
                    this.statusCode = e, this.statusText = t, this.content = r
                }
            }
            class HttpClient {
                get(e, t) {
                    return this.send({ ...t,
                        method: "GET",
                        url: e
                    })
                }
                post(e, t) {
                    return this.send({ ...t,
                        method: "POST",
                        url: e
                    })
                }
                delete(e, t) {
                    return this.send({ ...t,
                        method: "DELETE",
                        url: e
                    })
                }
                getCookieString(e) {
                    return ""
                }
            }
            class AccessTokenHttpClient extends HttpClient {
                constructor(e, t) {
                    super(), this._innerClient = e, this._accessTokenFactory = t
                }
                async send(e) {
                    let t = !0;
                    this._accessTokenFactory && (!this._accessToken || e.url && e.url.indexOf("/negotiate?") > 0) && (t = !1, this._accessToken = await this._accessTokenFactory()), this._setAuthorizationHeader(e);
                    const r = await this._innerClient.send(e);
                    return t && 401 === r.statusCode && this._accessTokenFactory ? (this._accessToken = await this._accessTokenFactory(), this._setAuthorizationHeader(e), await this._innerClient.send(e)) : r
                }
                _setAuthorizationHeader(e) {
                    e.headers || (e.headers = {}), this._accessToken ? e.headers[HeaderNames.Authorization] = `Bearer ${this._accessToken}` : this._accessTokenFactory && e.headers[HeaderNames.Authorization] && delete e.headers[HeaderNames.Authorization]
                }
                getCookieString(e) {
                    return this._innerClient.getCookieString(e)
                }
            }
            class HttpError extends Error {
                constructor(e, t) {
                    const r = new.target.prototype;
                    super(`${e}: Status code '${t}'`), this.statusCode = t, this.__proto__ = r
                }
            }
            class TimeoutError extends Error {
                constructor(e = "A timeout occurred.") {
                    const t = new.target.prototype;
                    super(e), this.__proto__ = t
                }
            }
            class AbortError extends Error {
                constructor(e = "An abort occurred.") {
                    const t = new.target.prototype;
                    super(e), this.__proto__ = t
                }
            }
            class UnsupportedTransportError extends Error {
                constructor(e, t) {
                    const r = new.target.prototype;
                    super(e), this.transport = t, this.errorType = "UnsupportedTransportError", this.__proto__ = r
                }
            }
            class DisabledTransportError extends Error {
                constructor(e, t) {
                    const r = new.target.prototype;
                    super(e), this.transport = t, this.errorType = "DisabledTransportError", this.__proto__ = r
                }
            }
            class FailedToStartTransportError extends Error {
                constructor(e, t) {
                    const r = new.target.prototype;
                    super(e), this.transport = t, this.errorType = "FailedToStartTransportError", this.__proto__ = r
                }
            }
            class FailedToNegotiateWithServerError extends Error {
                constructor(e) {
                    const t = new.target.prototype;
                    super(e), this.errorType = "FailedToNegotiateWithServerError", this.__proto__ = t
                }
            }
            class AggregateErrors extends Error {
                constructor(e, t) {
                    const r = new.target.prototype;
                    super(e), this.innerErrors = t, this.__proto__ = r
                }
            }
            var $;
            ! function(e) {
                e[e.Trace = 0] = "Trace", e[e.Debug = 1] = "Debug", e[e.Information = 2] = "Information", e[e.Warning = 3] = "Warning", e[e.Error = 4] = "Error", e[e.Critical = 5] = "Critical", e[e.None = 6] = "None"
            }($ || ($ = {}));
            class NullLogger {
                constructor() {}
                log(e, t) {}
            }
            NullLogger.instance = new NullLogger;
            class Arg {
                static isRequired(e, t) {
                    if (null == e) throw new Error(`The '${t}' argument is required.`)
                }
                static isNotEmpty(e, t) {
                    if (!e || e.match(/^\s*$/)) throw new Error(`The '${t}' argument should not be empty.`)
                }
                static isIn(e, t, r) {
                    if (!(e in t)) throw new Error(`Unknown ${r} value: ${e}.`)
                }
            }
            class Platform {
                static get isBrowser() {
                    return !Platform.isNode && "object" == typeof window && "object" == typeof window.document
                }
                static get isWebWorker() {
                    return !Platform.isNode && "object" == typeof self && "importScripts" in self
                }
                static get isReactNative() {
                    return !Platform.isNode && "object" == typeof window && void 0 === window.document
                }
                static get isNode() {
                    return "undefined" != typeof process && process.release && "node" === process.release.name
                }
            }

            function W(e, t) {
                let r = "";
                return G(e) ? (r = `Binary data of length ${e.byteLength}`, t && (r += `. Content: '${function(e){const t=new Uint8Array(e);let r="";return t.forEach(e=>{r+=`0x${e<16?"0":""}${e.toString(16)} `}),r.substr(0,r.length-1)}(e)}'`)) : "string" == typeof e && (r = `String data of length ${e.length}`, t && (r += `. Content: '${e}'`)), r
            }

            function G(e) {
                return e && "undefined" != typeof ArrayBuffer && (e instanceof ArrayBuffer || e.constructor && "ArrayBuffer" === e.constructor.name)
            }
            async function U(e, t, r, n, o, i) {
                const a = {},
                    [s, l] = q();
                a[s] = l, e.log($.Trace, `(${t} transport) sending data. ${W(o,i.logMessageContent)}.`);
                const c = G(o) ? "arraybuffer" : "text",
                    u = await r.post(n, {
                        content: o,
                        headers: { ...a,
                            ...i.headers
                        },
                        responseType: c,
                        timeout: i.timeout,
                        withCredentials: i.withCredentials
                    });
                e.log($.Trace, `(${t} transport) request complete. Response status: ${u.statusCode}.`)
            }
            class SubjectSubscription {
                constructor(e, t) {
                    this._subject = e, this._observer = t
                }
                dispose() {
                    const e = this._subject.observers.indexOf(this._observer);
                    e > -1 && this._subject.observers.splice(e, 1), 0 === this._subject.observers.length && this._subject.cancelCallback && this._subject.cancelCallback().catch(e => {})
                }
            }
            class ConsoleLogger {
                constructor(e) {
                    this._minLevel = e, this.out = console
                }
                log(e, t) {
                    if (e >= this._minLevel) {
                        const r = `[${(new Date).toISOString()}] ${$[e]}: ${t}`;
                        switch (e) {
                            case $.Critical:
                            case $.Error:
                                this.out.error(r);
                                break;
                            case $.Warning:
                                this.out.warn(r);
                                break;
                            case $.Information:
                                this.out.info(r);
                                break;
                            default:
                                this.out.log(r)
                        }
                    }
                }
            }

            function q() {
                let e = "X-SignalR-User-Agent";
                return Platform.isNode && (e = "User-Agent"), [e, K("9.0.6", Z(), J(), Q())]
            }

            function K(e, t, r, n) {
                let o = "Microsoft SignalR/";
                const i = e.split(".");
                return o += `${i[0]}.${i[1]}`, o += ` (${e}; `, o += t && "" !== t ? `${t}; ` : "Unknown OS; ", o += `${r}`, o += n ? `; ${n}` : "; Unknown Runtime Version", o += ")", o
            }

            function Z() {
                if (!Platform.isNode) return "";
                switch (process.platform) {
                    case "win32":
                        return "Windows NT";
                    case "darwin":
                        return "macOS";
                    case "linux":
                        return "Linux";
                    default:
                        return process.platform
                }
            }

            function Q() {
                if (Platform.isNode) return process.versions.node
            }

            function J() {
                return Platform.isNode ? "NodeJS" : "Browser"
            }

            function X(e) {
                return e.stack ? e.stack : e.message ? e.message : `${e}`
            }
            class FetchHttpClient extends HttpClient {
                constructor(e) {
                    if (super(), this._logger = e, "undefined" == typeof fetch || Platform.isNode) {
                        const e = require;
                        this._jar = new(e("tough-cookie").CookieJar), "undefined" == typeof fetch ? this._fetchType = e("node-fetch") : this._fetchType = fetch, this._fetchType = e("fetch-cookie")(this._fetchType, this._jar)
                    } else this._fetchType = fetch.bind(function() {
                        if ("undefined" != typeof globalThis) return globalThis;
                        if ("undefined" != typeof self) return self;
                        if ("undefined" != typeof window) return window;
                        if (void 0 !== r.g) return r.g;
                        throw new Error("could not find global")
                    }());
                    if ("undefined" == typeof AbortController) {
                        const e = require;
                        this._abortControllerType = e("abort-controller")
                    } else this._abortControllerType = AbortController
                }
                async send(e) {
                    if (e.abortSignal && e.abortSignal.aborted) throw new AbortError;
                    if (!e.method) throw new Error("No method defined.");
                    if (!e.url) throw new Error("No url defined.");
                    const t = new this._abortControllerType;
                    let r;
                    e.abortSignal && (e.abortSignal.onabort = () => {
                        t.abort(), r = new AbortError
                    });
                    let n, o = null;
                    if (e.timeout) {
                        const n = e.timeout;
                        o = setTimeout(() => {
                            t.abort(), this._logger.log($.Warning, "Timeout from HTTP request."), r = new TimeoutError
                        }, n)
                    }
                    "" === e.content && (e.content = void 0), e.content && (e.headers = e.headers || {}, G(e.content) ? e.headers["Content-Type"] = "application/octet-stream" : e.headers["Content-Type"] = "text/plain;charset=UTF-8");
                    try {
                        n = await this._fetchType(e.url, {
                            body: e.content,
                            cache: "no-cache",
                            credentials: !0 === e.withCredentials ? "include" : "same-origin",
                            headers: {
                                "X-Requested-With": "XMLHttpRequest",
                                ...e.headers
                            },
                            method: e.method,
                            mode: "cors",
                            redirect: "follow",
                            signal: t.signal
                        })
                    } catch (s) {
                        if (r) throw r;
                        throw this._logger.log($.Warning, `Error from HTTP request. ${s}.`), s
                    } finally {
                        o && clearTimeout(o), e.abortSignal && (e.abortSignal.onabort = null)
                    }
                    if (!n.ok) {
                        const e = await Y(n, "text");
                        throw new HttpError(e || n.statusText, n.status)
                    }
                    const i = Y(n, e.responseType),
                        a = await i;
                    return new HttpResponse(n.status, n.statusText, a)
                }
                getCookieString(e) {
                    let t = "";
                    return Platform.isNode && this._jar && this._jar.getCookies(e, (e, r) => t = r.join("; ")), t
                }
            }

            function Y(e, t) {
                let r;
                switch (t) {
                    case "arraybuffer":
                        r = e.arrayBuffer();
                        break;
                    case "text":
                    default:
                        r = e.text();
                        break;
                    case "blob":
                    case "document":
                    case "json":
                        throw new Error(`${t} is not supported.`)
                }
                return r
            }
            class XhrHttpClient extends HttpClient {
                constructor(e) {
                    super(), this._logger = e
                }
                send(e) {
                    return e.abortSignal && e.abortSignal.aborted ? Promise.reject(new AbortError) : e.method ? e.url ? new Promise((t, r) => {
                        const n = new XMLHttpRequest;
                        n.open(e.method, e.url, !0), n.withCredentials = void 0 === e.withCredentials || e.withCredentials, n.setRequestHeader("X-Requested-With", "XMLHttpRequest"), "" === e.content && (e.content = void 0), e.content && (G(e.content) ? n.setRequestHeader("Content-Type", "application/octet-stream") : n.setRequestHeader("Content-Type", "text/plain;charset=UTF-8"));
                        const o = e.headers;
                        o && Object.keys(o).forEach(e => {
                            n.setRequestHeader(e, o[e])
                        }), e.responseType && (n.responseType = e.responseType), e.abortSignal && (e.abortSignal.onabort = () => {
                            n.abort(), r(new AbortError)
                        }), e.timeout && (n.timeout = e.timeout), n.onload = () => {
                            e.abortSignal && (e.abortSignal.onabort = null), n.status >= 200 && n.status < 300 ? t(new HttpResponse(n.status, n.statusText, n.response || n.responseText)) : r(new HttpError(n.response || n.responseText || n.statusText, n.status))
                        }, n.onerror = () => {
                            this._logger.log($.Warning, `Error from HTTP request. ${n.status}: ${n.statusText}.`), r(new HttpError(n.statusText, n.status))
                        }, n.ontimeout = () => {
                            this._logger.log($.Warning, "Timeout from HTTP request."), r(new TimeoutError)
                        }, n.send(e.content)
                    }) : Promise.reject(new Error("No url defined.")) : Promise.reject(new Error("No method defined."))
                }
            }
            class DefaultHttpClient extends HttpClient {
                constructor(e) {
                    if (super(), "undefined" != typeof fetch || Platform.isNode) this._httpClient = new FetchHttpClient(e);
                    else {
                        if ("undefined" == typeof XMLHttpRequest) throw new Error("No usable HttpClient found.");
                        this._httpClient = new XhrHttpClient(e)
                    }
                }
                send(e) {
                    return e.abortSignal && e.abortSignal.aborted ? Promise.reject(new AbortError) : e.method ? e.url ? this._httpClient.send(e) : Promise.reject(new Error("No url defined.")) : Promise.reject(new Error("No method defined."))
                }
                getCookieString(e) {
                    return this._httpClient.getCookieString(e)
                }
            }
            var ee, te;
            ! function(e) {
                e[e.None = 0] = "None", e[e.WebSockets = 1] = "WebSockets", e[e.ServerSentEvents = 2] = "ServerSentEvents", e[e.LongPolling = 4] = "LongPolling"
            }(ee || (ee = {})),
            function(e) {
                e[e.Text = 1] = "Text", e[e.Binary = 2] = "Binary"
            }(te || (te = {}));
            class AbortController_AbortController {
                constructor() {
                    this._isAborted = !1, this.onabort = null
                }
                abort() {
                    this._isAborted || (this._isAborted = !0, this.onabort && this.onabort())
                }
                get signal() {
                    return this
                }
                get aborted() {
                    return this._isAborted
                }
            }
            class LongPollingTransport {
                get pollAborted() {
                    return this._pollAbort.aborted
                }
                constructor(e, t, r) {
                    this._httpClient = e, this._logger = t, this._pollAbort = new AbortController_AbortController, this._options = r, this._running = !1, this.onreceive = null, this.onclose = null
                }
                async connect(e, t) {
                    if (Arg.isRequired(e, "url"), Arg.isRequired(t, "transferFormat"), Arg.isIn(t, te, "transferFormat"), this._url = e, this._logger.log($.Trace, "(LongPolling transport) Connecting."), t === te.Binary && "undefined" != typeof XMLHttpRequest && "string" != typeof(new XMLHttpRequest).responseType) throw new Error("Binary protocols over XmlHttpRequest not implementing advanced features are not supported.");
                    const [r, n] = q(), o = {
                        [r]: n,
                        ...this._options.headers
                    }, i = {
                        abortSignal: this._pollAbort.signal,
                        headers: o,
                        timeout: 1e5,
                        withCredentials: this._options.withCredentials
                    };
                    t === te.Binary && (i.responseType = "arraybuffer");
                    const a = `${e}&_=${Date.now()}`;
                    this._logger.log($.Trace, `(LongPolling transport) polling: ${a}.`);
                    const s = await this._httpClient.get(a, i);
                    200 !== s.statusCode ? (this._logger.log($.Error, `(LongPolling transport) Unexpected response code: ${s.statusCode}.`), this._closeError = new HttpError(s.statusText || "", s.statusCode), this._running = !1) : this._running = !0, this._receiving = this._poll(this._url, i)
                }
                async _poll(e, t) {
                    try {
                        for (; this._running;) try {
                            const r = `${e}&_=${Date.now()}`;
                            this._logger.log($.Trace, `(LongPolling transport) polling: ${r}.`);
                            const n = await this._httpClient.get(r, t);
                            204 === n.statusCode ? (this._logger.log($.Information, "(LongPolling transport) Poll terminated by server."), this._running = !1) : 200 !== n.statusCode ? (this._logger.log($.Error, `(LongPolling transport) Unexpected response code: ${n.statusCode}.`), this._closeError = new HttpError(n.statusText || "", n.statusCode), this._running = !1) : n.content ? (this._logger.log($.Trace, `(LongPolling transport) data received. ${W(n.content,this._options.logMessageContent)}.`), this.onreceive && this.onreceive(n.content)) : this._logger.log($.Trace, "(LongPolling transport) Poll timed out, reissuing.")
                        } catch (r) {
                            this._running ? r instanceof TimeoutError ? this._logger.log($.Trace, "(LongPolling transport) Poll timed out, reissuing.") : (this._closeError = r, this._running = !1) : this._logger.log($.Trace, `(LongPolling transport) Poll errored after shutdown: ${r.message}`)
                        }
                    } finally {
                        this._logger.log($.Trace, "(LongPolling transport) Polling complete."), this.pollAborted || this._raiseOnClose()
                    }
                }
                async send(e) {
                    return this._running ? U(this._logger, "LongPolling", this._httpClient, this._url, e, this._options) : Promise.reject(new Error("Cannot send until the transport is connected"))
                }
                async stop() {
                    this._logger.log($.Trace, "(LongPolling transport) Stopping polling."), this._running = !1, this._pollAbort.abort();
                    try {
                        await this._receiving, this._logger.log($.Trace, `(LongPolling transport) sending DELETE request to ${this._url}.`);
                        const e = {},
                            [t, r] = q();
                        e[t] = r;
                        const n = {
                            headers: { ...e,
                                ...this._options.headers
                            },
                            timeout: this._options.timeout,
                            withCredentials: this._options.withCredentials
                        };
                        let o;
                        try {
                            await this._httpClient.delete(this._url, n)
                        } catch (xt) {
                            o = xt
                        }
                        o ? o instanceof HttpError && (404 === o.statusCode ? this._logger.log($.Trace, "(LongPolling transport) A 404 response was returned from sending a DELETE request.") : this._logger.log($.Trace, `(LongPolling transport) Error sending a DELETE request: ${o}`)) : this._logger.log($.Trace, "(LongPolling transport) DELETE request accepted.")
                    } finally {
                        this._logger.log($.Trace, "(LongPolling transport) Stop finished."), this._raiseOnClose()
                    }
                }
                _raiseOnClose() {
                    if (this.onclose) {
                        let e = "(LongPolling transport) Firing onclose event.";
                        this._closeError && (e += " Error: " + this._closeError), this._logger.log($.Trace, e), this.onclose(this._closeError)
                    }
                }
            }
            class ServerSentEventsTransport {
                constructor(e, t, r, n) {
                    this._httpClient = e, this._accessToken = t, this._logger = r, this._options = n, this.onreceive = null, this.onclose = null
                }
                async connect(e, t) {
                    return Arg.isRequired(e, "url"), Arg.isRequired(t, "transferFormat"), Arg.isIn(t, te, "transferFormat"), this._logger.log($.Trace, "(SSE transport) Connecting."), this._url = e, this._accessToken && (e += (e.indexOf("?") < 0 ? "?" : "&") + `access_token=${encodeURIComponent(this._accessToken)}`), new Promise((r, n) => {
                        let o, i = !1;
                        if (t === te.Text) {
                            if (Platform.isBrowser || Platform.isWebWorker) o = new this._options.EventSource(e, {
                                withCredentials: this._options.withCredentials
                            });
                            else {
                                const t = this._httpClient.getCookieString(e),
                                    r = {};
                                r.Cookie = t;
                                const [n, i] = q();
                                r[n] = i, o = new this._options.EventSource(e, {
                                    withCredentials: this._options.withCredentials,
                                    headers: { ...r,
                                        ...this._options.headers
                                    }
                                })
                            }
                            try {
                                o.onmessage = e => {
                                    if (this.onreceive) try {
                                        this._logger.log($.Trace, `(SSE transport) data received. ${W(e.data,this._options.logMessageContent)}.`), this.onreceive(e.data)
                                    } catch (t) {
                                        return void this._close(t)
                                    }
                                }, o.onerror = e => {
                                    i ? this._close() : n(new Error("EventSource failed to connect. The connection could not be found on the server, either the connection ID is not present on the server, or a proxy is refusing/buffering the connection. If you have multiple servers check that sticky sessions are enabled."))
                                }, o.onopen = () => {
                                    this._logger.log($.Information, `SSE connected to ${this._url}`), this._eventSource = o, i = !0, r()
                                }
                            } catch (a) {
                                return void n(a)
                            }
                        } else n(new Error("The Server-Sent Events transport only supports the 'Text' transfer format"))
                    })
                }
                async send(e) {
                    return this._eventSource ? U(this._logger, "SSE", this._httpClient, this._url, e, this._options) : Promise.reject(new Error("Cannot send until the transport is connected"))
                }
                stop() {
                    return this._close(), Promise.resolve()
                }
                _close(e) {
                    this._eventSource && (this._eventSource.close(), this._eventSource = void 0, this.onclose && this.onclose(e))
                }
            }
            class WebSocketTransport {
                constructor(e, t, r, n, o, i) {
                    this._logger = r, this._accessTokenFactory = t, this._logMessageContent = n, this._webSocketConstructor = o, this._httpClient = e, this.onreceive = null, this.onclose = null, this._headers = i
                }
                async connect(e, t) {
                    let r;
                    return Arg.isRequired(e, "url"), Arg.isRequired(t, "transferFormat"), Arg.isIn(t, te, "transferFormat"), this._logger.log($.Trace, "(WebSockets transport) Connecting."), this._accessTokenFactory && (r = await this._accessTokenFactory()), new Promise((n, o) => {
                        let i;
                        e = e.replace(/^http/, "ws");
                        const a = this._httpClient.getCookieString(e);
                        let s = !1;
                        if (Platform.isNode || Platform.isReactNative) {
                            const t = {},
                                [n, o] = q();
                            t[n] = o, r && (t[HeaderNames.Authorization] = `Bearer ${r}`), a && (t[HeaderNames.Cookie] = a), i = new this._webSocketConstructor(e, void 0, {
                                headers: { ...t,
                                    ...this._headers
                                }
                            })
                        } else r && (e += (e.indexOf("?") < 0 ? "?" : "&") + `access_token=${encodeURIComponent(r)}`);
                        i || (i = new this._webSocketConstructor(e)), t === te.Binary && (i.binaryType = "arraybuffer"), i.onopen = t => {
                            this._logger.log($.Information, `WebSocket connected to ${e}.`), this._webSocket = i, s = !0, n()
                        }, i.onerror = e => {
                            let t = null;
                            t = "undefined" != typeof ErrorEvent && e instanceof ErrorEvent ? e.error : "There was an error with the transport", this._logger.log($.Information, `(WebSockets transport) ${t}.`)
                        }, i.onmessage = e => {
                            if (this._logger.log($.Trace, `(WebSockets transport) data received. ${W(e.data,this._logMessageContent)}.`), this.onreceive) try {
                                this.onreceive(e.data)
                            } catch (t) {
                                return void this._close(t)
                            }
                        }, i.onclose = e => {
                            if (s) this._close(e);
                            else {
                                let t = null;
                                t = "undefined" != typeof ErrorEvent && e instanceof ErrorEvent ? e.error : "WebSocket failed to connect. The connection could not be found on the server, either the endpoint may not be a SignalR endpoint, the connection ID is not present on the server, or there is a proxy blocking WebSockets. If you have multiple servers check that sticky sessions are enabled.", o(new Error(t))
                            }
                        }
                    })
                }
                send(e) {
                    return this._webSocket && this._webSocket.readyState === this._webSocketConstructor.OPEN ? (this._logger.log($.Trace, `(WebSockets transport) sending data. ${W(e,this._logMessageContent)}.`), this._webSocket.send(e), Promise.resolve()) : Promise.reject("WebSocket is not in the OPEN state")
                }
                stop() {
                    return this._webSocket && this._close(void 0), Promise.resolve()
                }
                _close(e) {
                    this._webSocket && (this._webSocket.onclose = () => {}, this._webSocket.onmessage = () => {}, this._webSocket.onerror = () => {}, this._webSocket.close(), this._webSocket = void 0), this._logger.log($.Trace, "(WebSockets transport) socket closed."), this.onclose && (!this._isCloseEvent(e) || !1 !== e.wasClean && 1e3 === e.code ? e instanceof Error ? this.onclose(e) : this.onclose() : this.onclose(new Error(`WebSocket closed with status code: ${e.code} (${e.reason||"no reason given"}).`)))
                }
                _isCloseEvent(e) {
                    return e && "boolean" == typeof e.wasClean && "number" == typeof e.code
                }
            }
            class HttpConnection {
                constructor(e, t = {}) {
                    var r;
                    if (this._stopPromiseResolver = () => {}, this.features = {}, this._negotiateVersion = 1, Arg.isRequired(e, "url"), this._logger = void 0 === (r = t.logger) ? new ConsoleLogger($.Information) : null === r ? NullLogger.instance : void 0 !== r.log ? r : new ConsoleLogger(r), this.baseUrl = this._resolveUrl(e), (t = t || {}).logMessageContent = void 0 !== t.logMessageContent && t.logMessageContent, "boolean" != typeof t.withCredentials && void 0 !== t.withCredentials) throw new Error("withCredentials option was not a 'boolean' or 'undefined' value");
                    t.withCredentials = void 0 === t.withCredentials || t.withCredentials, t.timeout = void 0 === t.timeout ? 1e5 : t.timeout;
                    let n = null,
                        o = null;
                    if (Platform.isNode) {
                        const e = require;
                        n = e("ws"), o = e("eventsource")
                    }
                    Platform.isNode || "undefined" == typeof WebSocket || t.WebSocket ? Platform.isNode && !t.WebSocket && n && (t.WebSocket = n) : t.WebSocket = WebSocket, Platform.isNode || "undefined" == typeof EventSource || t.EventSource ? Platform.isNode && !t.EventSource && void 0 !== o && (t.EventSource = o) : t.EventSource = EventSource, this._httpClient = new AccessTokenHttpClient(t.httpClient || new DefaultHttpClient(this._logger), t.accessTokenFactory), this._connectionState = "Disconnected", this._connectionStarted = !1, this._options = t, this.onreceive = null, this.onclose = null
                }
                async start(e) {
                    if (e = e || te.Binary, Arg.isIn(e, te, "transferFormat"), this._logger.log($.Debug, `Starting connection with transfer format '${te[e]}'.`), "Disconnected" !== this._connectionState) return Promise.reject(new Error("Cannot start an HttpConnection that is not in the 'Disconnected' state."));
                    if (this._connectionState = "Connecting", this._startInternalPromise = this._startInternal(e), await this._startInternalPromise, "Disconnecting" === this._connectionState) {
                        const e = "Failed to start the HttpConnection before stop() was called.";
                        return this._logger.log($.Error, e), await this._stopPromise, Promise.reject(new AbortError(e))
                    }
                    if ("Connected" !== this._connectionState) {
                        const e = "HttpConnection.startInternal completed gracefully but didn't enter the connection into the connected state!";
                        return this._logger.log($.Error, e), Promise.reject(new AbortError(e))
                    }
                    this._connectionStarted = !0
                }
                send(e) {
                    return "Connected" !== this._connectionState ? Promise.reject(new Error("Cannot send data if the connection is not in the 'Connected' State.")) : (this._sendQueue || (this._sendQueue = new TransportSendQueue(this.transport)), this._sendQueue.send(e))
                }
                async stop(e) {
                    return "Disconnected" === this._connectionState ? (this._logger.log($.Debug, `Call to HttpConnection.stop(${e}) ignored because the connection is already in the disconnected state.`), Promise.resolve()) : "Disconnecting" === this._connectionState ? (this._logger.log($.Debug, `Call to HttpConnection.stop(${e}) ignored because the connection is already in the disconnecting state.`), this._stopPromise) : (this._connectionState = "Disconnecting", this._stopPromise = new Promise(e => {
                        this._stopPromiseResolver = e
                    }), await this._stopInternal(e), void(await this._stopPromise))
                }
                async _stopInternal(e) {
                    this._stopError = e;
                    try {
                        await this._startInternalPromise
                    } catch (t) {}
                    if (this.transport) {
                        try {
                            await this.transport.stop()
                        } catch (t) {
                            this._logger.log($.Error, `HttpConnection.transport.stop() threw error '${t}'.`), this._stopConnection()
                        }
                        this.transport = void 0
                    } else this._logger.log($.Debug, "HttpConnection.transport is undefined in HttpConnection.stop() because start() failed.")
                }
                async _startInternal(e) {
                    let t = this.baseUrl;
                    this._accessTokenFactory = this._options.accessTokenFactory, this._httpClient._accessTokenFactory = this._accessTokenFactory;
                    try {
                        if (this._options.skipNegotiation) {
                            if (this._options.transport !== ee.WebSockets) throw new Error("Negotiation can only be skipped when using the WebSocket transport directly.");
                            this.transport = this._constructTransport(ee.WebSockets), await this._startTransport(t, e)
                        } else {
                            let r = null,
                                n = 0;
                            do {
                                if (r = await this._getNegotiationResponse(t), "Disconnecting" === this._connectionState || "Disconnected" === this._connectionState) throw new AbortError("The connection was stopped during negotiation.");
                                if (r.error) throw new Error(r.error);
                                if (r.ProtocolVersion) throw new Error("Detected a connection attempt to an ASP.NET SignalR Server. This client only supports connecting to an ASP.NET Core SignalR Server. See https://aka.ms/signalr-core-differences for details.");
                                if (r.url && (t = r.url), r.accessToken) {
                                    const e = r.accessToken;
                                    this._accessTokenFactory = () => e, this._httpClient._accessToken = e, this._httpClient._accessTokenFactory = void 0
                                }
                                n++
                            } while (r.url && n < 100);
                            if (100 === n && r.url) throw new Error("Negotiate redirection limit exceeded.");
                            await this._createTransport(t, this._options.transport, r, e)
                        }
                        this.transport instanceof LongPollingTransport && (this.features.inherentKeepAlive = !0), "Connecting" === this._connectionState && (this._logger.log($.Debug, "The HttpConnection connected successfully."), this._connectionState = "Connected")
                    } catch (r) {
                        return this._logger.log($.Error, "Failed to start the connection: " + r), this._connectionState = "Disconnected", this.transport = void 0, this._stopPromiseResolver(), Promise.reject(r)
                    }
                }
                async _getNegotiationResponse(e) {
                    const t = {},
                        [r, n] = q();
                    t[r] = n;
                    const o = this._resolveNegotiateUrl(e);
                    this._logger.log($.Debug, `Sending negotiation request: ${o}.`);
                    try {
                        const e = await this._httpClient.post(o, {
                            content: "",
                            headers: { ...t,
                                ...this._options.headers
                            },
                            timeout: this._options.timeout,
                            withCredentials: this._options.withCredentials
                        });
                        if (200 !== e.statusCode) return Promise.reject(new Error(`Unexpected status code returned from negotiate '${e.statusCode}'`));
                        const r = JSON.parse(e.content);
                        return (!r.negotiateVersion || r.negotiateVersion < 1) && (r.connectionToken = r.connectionId), r.useStatefulReconnect && !0 !== this._options._useStatefulReconnect ? Promise.reject(new FailedToNegotiateWithServerError("Client didn't negotiate Stateful Reconnect but the server did.")) : r
                    } catch (i) {
                        let e = "Failed to complete negotiation with the server: " + i;
                        return i instanceof HttpError && 404 === i.statusCode && (e += " Either this is not a SignalR endpoint or there is a proxy blocking the connection."), this._logger.log($.Error, e), Promise.reject(new FailedToNegotiateWithServerError(e))
                    }
                }
                _createConnectUrl(e, t) {
                    return t ? e + (-1 === e.indexOf("?") ? "?" : "&") + `id=${t}` : e
                }
                async _createTransport(e, t, r, n) {
                    let o = this._createConnectUrl(e, r.connectionToken);
                    if (this._isITransport(t)) return this._logger.log($.Debug, "Connection was provided an instance of ITransport, using that directly."), this.transport = t, await this._startTransport(o, n), void(this.connectionId = r.connectionId);
                    const i = [],
                        a = r.availableTransports || [];
                    let s = r;
                    for (const c of a) {
                        const r = this._resolveTransportOrError(c, t, n, !0 === (null == s ? void 0 : s.useStatefulReconnect));
                        if (r instanceof Error) i.push(`${c.transport} failed:`), i.push(r);
                        else if (this._isITransport(r)) {
                            if (this.transport = r, !s) {
                                try {
                                    s = await this._getNegotiationResponse(e)
                                } catch (l) {
                                    return Promise.reject(l)
                                }
                                o = this._createConnectUrl(e, s.connectionToken)
                            }
                            try {
                                return await this._startTransport(o, n), void(this.connectionId = s.connectionId)
                            } catch (l) {
                                if (this._logger.log($.Error, `Failed to start the transport '${c.transport}': ${l}`), s = void 0, i.push(new FailedToStartTransportError(`${c.transport} failed: ${l}`, ee[c.transport])), "Connecting" !== this._connectionState) {
                                    const e = "Failed to select transport before stop() was called.";
                                    return this._logger.log($.Debug, e), Promise.reject(new AbortError(e))
                                }
                            }
                        }
                    }
                    return i.length > 0 ? Promise.reject(new AggregateErrors(`Unable to connect to the server with any of the available transports. ${i.join(" ")}`, i)) : Promise.reject(new Error("None of the transports supported by the client are supported by the server."))
                }
                _constructTransport(e) {
                    switch (e) {
                        case ee.WebSockets:
                            if (!this._options.WebSocket) throw new Error("'WebSocket' is not supported in your environment.");
                            return new WebSocketTransport(this._httpClient, this._accessTokenFactory, this._logger, this._options.logMessageContent, this._options.WebSocket, this._options.headers || {});
                        case ee.ServerSentEvents:
                            if (!this._options.EventSource) throw new Error("'EventSource' is not supported in your environment.");
                            return new ServerSentEventsTransport(this._httpClient, this._httpClient._accessToken, this._logger, this._options);
                        case ee.LongPolling:
                            return new LongPollingTransport(this._httpClient, this._logger, this._options);
                        default:
                            throw new Error(`Unknown transport: ${e}.`)
                    }
                }
                _startTransport(e, t) {
                    return this.transport.onreceive = this.onreceive, this.features.reconnect ? this.transport.onclose = async r => {
                        let n = !1;
                        if (this.features.reconnect) {
                            try {
                                this.features.disconnected(), await this.transport.connect(e, t), await this.features.resend()
                            } catch {
                                n = !0
                            }
                            n && this._stopConnection(r)
                        } else this._stopConnection(r)
                    } : this.transport.onclose = e => this._stopConnection(e), this.transport.connect(e, t)
                }
                _resolveTransportOrError(e, t, r, n) {
                    const o = ee[e.transport];
                    if (null == o) return this._logger.log($.Debug, `Skipping transport '${e.transport}' because it is not supported by this client.`), new Error(`Skipping transport '${e.transport}' because it is not supported by this client.`);
                    if (! function(e, t) {
                            return !e || 0 !== (t & e)
                        }(t, o)) return this._logger.log($.Debug, `Skipping transport '${ee[o]}' because it was disabled by the client.`), new DisabledTransportError(`'${ee[o]}' is disabled by the client.`, o);
                    if (!(e.transferFormats.map(e => te[e]).indexOf(r) >= 0)) return this._logger.log($.Debug, `Skipping transport '${ee[o]}' because it does not support the requested transfer format '${te[r]}'.`), new Error(`'${ee[o]}' does not support ${te[r]}.`);
                    if (o === ee.WebSockets && !this._options.WebSocket || o === ee.ServerSentEvents && !this._options.EventSource) return this._logger.log($.Debug, `Skipping transport '${ee[o]}' because it is not supported in your environment.'`), new UnsupportedTransportError(`'${ee[o]}' is not supported in your environment.`, o);
                    this._logger.log($.Debug, `Selecting transport '${ee[o]}'.`);
                    try {
                        return this.features.reconnect = o === ee.WebSockets ? n : void 0, this._constructTransport(o)
                    } catch (i) {
                        return i
                    }
                }
                _isITransport(e) {
                    return e && "object" == typeof e && "connect" in e
                }
                _stopConnection(e) {
                    if (this._logger.log($.Debug, `HttpConnection.stopConnection(${e}) called while in state ${this._connectionState}.`), this.transport = void 0, e = this._stopError || e, this._stopError = void 0, "Disconnected" !== this._connectionState) {
                        if ("Connecting" === this._connectionState) throw this._logger.log($.Warning, `Call to HttpConnection.stopConnection(${e}) was ignored because the connection is still in the connecting state.`), new Error(`HttpConnection.stopConnection(${e}) was called while the connection is still in the connecting state.`);
                        if ("Disconnecting" === this._connectionState && this._stopPromiseResolver(), e ? this._logger.log($.Error, `Connection disconnected with error '${e}'.`) : this._logger.log($.Information, "Connection disconnected."), this._sendQueue && (this._sendQueue.stop().catch(e => {
                                this._logger.log($.Error, `TransportSendQueue.stop() threw error '${e}'.`)
                            }), this._sendQueue = void 0), this.connectionId = void 0, this._connectionState = "Disconnected", this._connectionStarted) {
                            this._connectionStarted = !1;
                            try {
                                this.onclose && this.onclose(e)
                            } catch (t) {
                                this._logger.log($.Error, `HttpConnection.onclose(${e}) threw error '${t}'.`)
                            }
                        }
                    } else this._logger.log($.Debug, `Call to HttpConnection.stopConnection(${e}) was ignored because the connection is already in the disconnected state.`)
                }
                _resolveUrl(e) {
                    if (0 === e.lastIndexOf("https://", 0) || 0 === e.lastIndexOf("http://", 0)) return e;
                    if (!Platform.isBrowser) throw new Error(`Cannot resolve '${e}'.`);
                    const t = window.document.createElement("a");
                    return t.href = e, this._logger.log($.Information, `Normalizing '${e}' to '${t.href}'.`), t.href
                }
                _resolveNegotiateUrl(e) {
                    const t = new URL(e);
                    t.pathname.endsWith("/") ? t.pathname += "negotiate" : t.pathname += "/negotiate";
                    const r = new URLSearchParams(t.searchParams);
                    return r.has("negotiateVersion") || r.append("negotiateVersion", this._negotiateVersion.toString()), r.has("useStatefulReconnect") ? "true" === r.get("useStatefulReconnect") && (this._options._useStatefulReconnect = !0) : !0 === this._options._useStatefulReconnect && r.append("useStatefulReconnect", "true"), t.search = r.toString(), t.toString()
                }
            }
            class TransportSendQueue {
                constructor(e) {
                    this._transport = e, this._buffer = [], this._executing = !0, this._sendBufferedData = new PromiseSource, this._transportResult = new PromiseSource, this._sendLoopPromise = this._sendLoop()
                }
                send(e) {
                    return this._bufferData(e), this._transportResult || (this._transportResult = new PromiseSource), this._transportResult.promise
                }
                stop() {
                    return this._executing = !1, this._sendBufferedData.resolve(), this._sendLoopPromise
                }
                _bufferData(e) {
                    if (this._buffer.length && typeof this._buffer[0] != typeof e) throw new Error(`Expected data to be of type ${typeof this._buffer} but was of type ${typeof e}`);
                    this._buffer.push(e), this._sendBufferedData.resolve()
                }
                async _sendLoop() {
                    for (;;) {
                        if (await this._sendBufferedData.promise, !this._executing) {
                            this._transportResult && this._transportResult.reject("Connection stopped.");
                            break
                        }
                        this._sendBufferedData = new PromiseSource;
                        const t = this._transportResult;
                        this._transportResult = void 0;
                        const r = "string" == typeof this._buffer[0] ? this._buffer.join("") : TransportSendQueue._concatBuffers(this._buffer);
                        this._buffer.length = 0;
                        try {
                            await this._transport.send(r), t.resolve()
                        } catch (e) {
                            t.reject(e)
                        }
                    }
                }
                static _concatBuffers(e) {
                    const t = e.map(e => e.byteLength).reduce((e, t) => e + t),
                        r = new Uint8Array(t);
                    let n = 0;
                    for (const o of e) r.set(new Uint8Array(o), n), n += o.byteLength;
                    return r.buffer
                }
            }
            class PromiseSource {
                constructor() {
                    this.promise = new Promise((e, t) => [this._resolver, this._rejecter] = [e, t])
                }
                resolve() {
                    this._resolver()
                }
                reject(e) {
                    this._rejecter(e)
                }
            }
            class TextMessageFormat {
                static write(e) {
                    return `${e}${TextMessageFormat.RecordSeparator}`
                }
                static parse(e) {
                    if (e[e.length - 1] !== TextMessageFormat.RecordSeparator) throw new Error("Message is incomplete.");
                    const t = e.split(TextMessageFormat.RecordSeparator);
                    return t.pop(), t
                }
            }
            TextMessageFormat.RecordSeparatorCode = 30, TextMessageFormat.RecordSeparator = String.fromCharCode(TextMessageFormat.RecordSeparatorCode);
            class HandshakeProtocol {
                writeHandshakeRequest(e) {
                    return TextMessageFormat.write(JSON.stringify(e))
                }
                parseHandshakeResponse(e) {
                    let t, r;
                    if (G(e)) {
                        const n = new Uint8Array(e),
                            o = n.indexOf(TextMessageFormat.RecordSeparatorCode);
                        if (-1 === o) throw new Error("Message is incomplete.");
                        const i = o + 1;
                        t = String.fromCharCode.apply(null, Array.prototype.slice.call(n.slice(0, i))), r = n.byteLength > i ? n.slice(i).buffer : null
                    } else {
                        const n = e,
                            o = n.indexOf(TextMessageFormat.RecordSeparator);
                        if (-1 === o) throw new Error("Message is incomplete.");
                        const i = o + 1;
                        t = n.substring(0, i), r = n.length > i ? n.substring(i) : null
                    }
                    const n = TextMessageFormat.parse(t),
                        o = JSON.parse(n[0]);
                    if (o.type) throw new Error("Expected a handshake response from the server.");
                    return [r, o]
                }
            }
            var re;
            ! function(e) {
                e[e.Invocation = 1] = "Invocation", e[e.StreamItem = 2] = "StreamItem", e[e.Completion = 3] = "Completion", e[e.StreamInvocation = 4] = "StreamInvocation", e[e.CancelInvocation = 5] = "CancelInvocation", e[e.Ping = 6] = "Ping", e[e.Close = 7] = "Close", e[e.Ack = 8] = "Ack", e[e.Sequence = 9] = "Sequence"
            }(re || (re = {}));
            class Subject {
                constructor() {
                    this.observers = []
                }
                next(e) {
                    for (const t of this.observers) t.next(e)
                }
                error(e) {
                    for (const t of this.observers) t.error && t.error(e)
                }
                complete() {
                    for (const e of this.observers) e.complete && e.complete()
                }
                subscribe(e) {
                    return this.observers.push(e), new SubjectSubscription(this, e)
                }
            }
            class MessageBuffer {
                constructor(e, t, r) {
                    this._bufferSize = 1e5, this._messages = [], this._totalMessageCount = 0, this._waitForSequenceMessage = !1, this._nextReceivingSequenceId = 1, this._latestReceivedSequenceId = 0, this._bufferedByteCount = 0, this._reconnectInProgress = !1, this._protocol = e, this._connection = t, this._bufferSize = r
                }
                async _send(e) {
                    const t = this._protocol.writeMessage(e);
                    let r = Promise.resolve();
                    if (this._isInvocationMessage(e)) {
                        this._totalMessageCount++;
                        let e = () => {},
                            n = () => {};
                        G(t) ? this._bufferedByteCount += t.byteLength : this._bufferedByteCount += t.length, this._bufferedByteCount >= this._bufferSize && (r = new Promise((t, r) => {
                            e = t, n = r
                        })), this._messages.push(new BufferedItem(t, this._totalMessageCount, e, n))
                    }
                    try {
                        this._reconnectInProgress || await this._connection.send(t)
                    } catch {
                        this._disconnected()
                    }
                    await r
                }
                _ack(e) {
                    let t = -1;
                    for (let r = 0; r < this._messages.length; r++) {
                        const n = this._messages[r];
                        if (n._id <= e.sequenceId) t = r, G(n._message) ? this._bufferedByteCount -= n._message.byteLength : this._bufferedByteCount -= n._message.length, n._resolver();
                        else {
                            if (!(this._bufferedByteCount < this._bufferSize)) break;
                            n._resolver()
                        }
                    } - 1 !== t && (this._messages = this._messages.slice(t + 1))
                }
                _shouldProcessMessage(e) {
                    if (this._waitForSequenceMessage) return e.type === re.Sequence && (this._waitForSequenceMessage = !1, !0);
                    if (!this._isInvocationMessage(e)) return !0;
                    const t = this._nextReceivingSequenceId;
                    return this._nextReceivingSequenceId++, t <= this._latestReceivedSequenceId ? (t === this._latestReceivedSequenceId && this._ackTimer(), !1) : (this._latestReceivedSequenceId = t, this._ackTimer(), !0)
                }
                _resetSequence(e) {
                    e.sequenceId > this._nextReceivingSequenceId ? this._connection.stop(new Error("Sequence ID greater than amount of messages we've received.")) : this._nextReceivingSequenceId = e.sequenceId
                }
                _disconnected() {
                    this._reconnectInProgress = !0, this._waitForSequenceMessage = !0
                }
                async _resend() {
                    const e = 0 !== this._messages.length ? this._messages[0]._id : this._totalMessageCount + 1;
                    await this._connection.send(this._protocol.writeMessage({
                        type: re.Sequence,
                        sequenceId: e
                    }));
                    const t = this._messages;
                    for (const r of t) await this._connection.send(r._message);
                    this._reconnectInProgress = !1
                }
                _dispose(e) {
                    null != e || (e = new Error("Unable to reconnect to server."));
                    for (const t of this._messages) t._rejector(e)
                }
                _isInvocationMessage(e) {
                    switch (e.type) {
                        case re.Invocation:
                        case re.StreamItem:
                        case re.Completion:
                        case re.StreamInvocation:
                        case re.CancelInvocation:
                            return !0;
                        case re.Close:
                        case re.Sequence:
                        case re.Ping:
                        case re.Ack:
                            return !1
                    }
                }
                _ackTimer() {
                    void 0 === this._ackTimerHandle && (this._ackTimerHandle = setTimeout(async () => {
                        try {
                            this._reconnectInProgress || await this._connection.send(this._protocol.writeMessage({
                                type: re.Ack,
                                sequenceId: this._latestReceivedSequenceId
                            }))
                        } catch {}
                        clearTimeout(this._ackTimerHandle), this._ackTimerHandle = void 0
                    }, 1e3))
                }
            }
            class BufferedItem {
                constructor(e, t, r, n) {
                    this._message = e, this._id = t, this._resolver = r, this._rejector = n
                }
            }
            var ne;
            ! function(e) {
                e.Disconnected = "Disconnected", e.Connecting = "Connecting", e.Connected = "Connected", e.Disconnecting = "Disconnecting", e.Reconnecting = "Reconnecting"
            }(ne || (ne = {}));
            class HubConnection {
                static create(e, t, r, n, o, i, a) {
                    return new HubConnection(e, t, r, n, o, i, a)
                }
                constructor(e, t, r, n, o, i, a) {
                    this._nextKeepAlive = 0, this._freezeEventListener = () => {
                        this._logger.log($.Warning, "The page is being frozen, this will likely lead to the connection being closed and messages being lost. For more information see the docs at https://learn.microsoft.com/aspnet/core/signalr/javascript-client#bsleep")
                    }, Arg.isRequired(e, "connection"), Arg.isRequired(t, "logger"), Arg.isRequired(r, "protocol"), this.serverTimeoutInMilliseconds = null != o ? o : 3e4, this.keepAliveIntervalInMilliseconds = null != i ? i : 15e3, this._statefulReconnectBufferSize = null != a ? a : 1e5, this._logger = t, this._protocol = r, this.connection = e, this._reconnectPolicy = n, this._handshakeProtocol = new HandshakeProtocol, this.connection.onreceive = e => this._processIncomingData(e), this.connection.onclose = e => this._connectionClosed(e), this._callbacks = {}, this._methods = {}, this._closedCallbacks = [], this._reconnectingCallbacks = [], this._reconnectedCallbacks = [], this._invocationId = 0, this._receivedHandshakeResponse = !1, this._connectionState = ne.Disconnected, this._connectionStarted = !1, this._cachedPingMessage = this._protocol.writeMessage({
                        type: re.Ping
                    })
                }
                get state() {
                    return this._connectionState
                }
                get connectionId() {
                    return this.connection && this.connection.connectionId || null
                }
                get baseUrl() {
                    return this.connection.baseUrl || ""
                }
                set baseUrl(e) {
                    if (this._connectionState !== ne.Disconnected && this._connectionState !== ne.Reconnecting) throw new Error("The HubConnection must be in the Disconnected or Reconnecting state to change the url.");
                    if (!e) throw new Error("The HubConnection url must be a valid url.");
                    this.connection.baseUrl = e
                }
                start() {
                    return this._startPromise = this._startWithStateTransitions(), this._startPromise
                }
                async _startWithStateTransitions() {
                    if (this._connectionState !== ne.Disconnected) return Promise.reject(new Error("Cannot start a HubConnection that is not in the 'Disconnected' state."));
                    this._connectionState = ne.Connecting, this._logger.log($.Debug, "Starting HubConnection.");
                    try {
                        await this._startInternal(), Platform.isBrowser && window.document.addEventListener("freeze", this._freezeEventListener), this._connectionState = ne.Connected, this._connectionStarted = !0, this._logger.log($.Debug, "HubConnection connected successfully.")
                    } catch (e) {
                        return this._connectionState = ne.Disconnected, this._logger.log($.Debug, `HubConnection failed to start successfully because of error '${e}'.`), Promise.reject(e)
                    }
                }
                async _startInternal() {
                    this._stopDuringStartError = void 0, this._receivedHandshakeResponse = !1;
                    const e = new Promise((e, t) => {
                        this._handshakeResolver = e, this._handshakeRejecter = t
                    });
                    await this.connection.start(this._protocol.transferFormat);
                    try {
                        let t = this._protocol.version;
                        this.connection.features.reconnect || (t = 1);
                        const r = {
                            protocol: this._protocol.name,
                            version: t
                        };
                        if (this._logger.log($.Debug, "Sending handshake request."), await this._sendMessage(this._handshakeProtocol.writeHandshakeRequest(r)), this._logger.log($.Information, `Using HubProtocol '${this._protocol.name}'.`), this._cleanupTimeout(), this._resetTimeoutPeriod(), this._resetKeepAliveInterval(), await e, this._stopDuringStartError) throw this._stopDuringStartError;
                        (this.connection.features.reconnect || !1) && (this._messageBuffer = new MessageBuffer(this._protocol, this.connection, this._statefulReconnectBufferSize), this.connection.features.disconnected = this._messageBuffer._disconnected.bind(this._messageBuffer), this.connection.features.resend = () => {
                            if (this._messageBuffer) return this._messageBuffer._resend()
                        }), this.connection.features.inherentKeepAlive || await this._sendMessage(this._cachedPingMessage)
                    } catch (t) {
                        throw this._logger.log($.Debug, `Hub handshake failed with error '${t}' during start(). Stopping HubConnection.`), this._cleanupTimeout(), this._cleanupPingTimer(), await this.connection.stop(t), t
                    }
                }
                async stop() {
                    const e = this._startPromise;
                    this.connection.features.reconnect = !1, this._stopPromise = this._stopInternal(), await this._stopPromise;
                    try {
                        await e
                    } catch (t) {}
                }
                _stopInternal(e) {
                    if (this._connectionState === ne.Disconnected) return this._logger.log($.Debug, `Call to HubConnection.stop(${e}) ignored because it is already in the disconnected state.`), Promise.resolve();
                    if (this._connectionState === ne.Disconnecting) return this._logger.log($.Debug, `Call to HttpConnection.stop(${e}) ignored because the connection is already in the disconnecting state.`), this._stopPromise;
                    const t = this._connectionState;
                    return this._connectionState = ne.Disconnecting, this._logger.log($.Debug, "Stopping HubConnection."), this._reconnectDelayHandle ? (this._logger.log($.Debug, "Connection stopped during reconnect delay. Done reconnecting."), clearTimeout(this._reconnectDelayHandle), this._reconnectDelayHandle = void 0, this._completeClose(), Promise.resolve()) : (t === ne.Connected && this._sendCloseMessage(), this._cleanupTimeout(), this._cleanupPingTimer(), this._stopDuringStartError = e || new AbortError("The connection was stopped before the hub handshake could complete."), this.connection.stop(e))
                }
                async _sendCloseMessage() {
                    try {
                        await this._sendWithProtocol(this._createCloseMessage())
                    } catch {}
                }
                stream(e, ...t) {
                    const [r, n] = this._replaceStreamingParams(t), o = this._createStreamInvocation(e, t, n);
                    let i;
                    const a = new Subject;
                    return a.cancelCallback = () => {
                        const e = this._createCancelInvocation(o.invocationId);
                        return delete this._callbacks[o.invocationId], i.then(() => this._sendWithProtocol(e))
                    }, this._callbacks[o.invocationId] = (e, t) => {
                        t ? a.error(t) : e && (e.type === re.Completion ? e.error ? a.error(new Error(e.error)) : a.complete() : a.next(e.item))
                    }, i = this._sendWithProtocol(o).catch(e => {
                        a.error(e), delete this._callbacks[o.invocationId]
                    }), this._launchStreams(r, i), a
                }
                _sendMessage(e) {
                    return this._resetKeepAliveInterval(), this.connection.send(e)
                }
                _sendWithProtocol(e) {
                    return this._messageBuffer ? this._messageBuffer._send(e) : this._sendMessage(this._protocol.writeMessage(e))
                }
                send(e, ...t) {
                    const [r, n] = this._replaceStreamingParams(t), o = this._sendWithProtocol(this._createInvocation(e, t, !0, n));
                    return this._launchStreams(r, o), o
                }
                invoke(e, ...t) {
                    const [r, n] = this._replaceStreamingParams(t), o = this._createInvocation(e, t, !1, n);
                    return new Promise((e, t) => {
                        this._callbacks[o.invocationId] = (r, n) => {
                            n ? t(n) : r && (r.type === re.Completion ? r.error ? t(new Error(r.error)) : e(r.result) : t(new Error(`Unexpected message type: ${r.type}`)))
                        };
                        const n = this._sendWithProtocol(o).catch(e => {
                            t(e), delete this._callbacks[o.invocationId]
                        });
                        this._launchStreams(r, n)
                    })
                }
                on(e, t) {
                    e && t && (e = e.toLowerCase(), this._methods[e] || (this._methods[e] = []), -1 === this._methods[e].indexOf(t) && this._methods[e].push(t))
                }
                off(e, t) {
                    if (!e) return;
                    e = e.toLowerCase();
                    const r = this._methods[e];
                    if (r)
                        if (t) {
                            const n = r.indexOf(t); - 1 !== n && (r.splice(n, 1), 0 === r.length && delete this._methods[e])
                        } else delete this._methods[e]
                }
                onclose(e) {
                    e && this._closedCallbacks.push(e)
                }
                onreconnecting(e) {
                    e && this._reconnectingCallbacks.push(e)
                }
                onreconnected(e) {
                    e && this._reconnectedCallbacks.push(e)
                }
                _processIncomingData(e) {
                    if (this._cleanupTimeout(), this._receivedHandshakeResponse || (e = this._processHandshakeResponse(e), this._receivedHandshakeResponse = !0), e) {
                        const r = this._protocol.parseMessages(e, this._logger);
                        for (const e of r)
                            if (!this._messageBuffer || this._messageBuffer._shouldProcessMessage(e)) switch (e.type) {
                                case re.Invocation:
                                    this._invokeClientMethod(e).catch(e => {
                                        this._logger.log($.Error, `Invoke client method threw error: ${X(e)}`)
                                    });
                                    break;
                                case re.StreamItem:
                                case re.Completion:
                                    {
                                        const r = this._callbacks[e.invocationId];
                                        if (r) {
                                            e.type === re.Completion && delete this._callbacks[e.invocationId];
                                            try {
                                                r(e)
                                            } catch (t) {
                                                this._logger.log($.Error, `Stream callback threw error: ${X(t)}`)
                                            }
                                        }
                                        break
                                    }
                                case re.Ping:
                                    break;
                                case re.Close:
                                    {
                                        this._logger.log($.Information, "Close message received from server.");
                                        const t = e.error ? new Error("Server returned an error on close: " + e.error) : void 0;!0 === e.allowReconnect ? this.connection.stop(t) : this._stopPromise = this._stopInternal(t);
                                        break
                                    }
                                case re.Ack:
                                    this._messageBuffer && this._messageBuffer._ack(e);
                                    break;
                                case re.Sequence:
                                    this._messageBuffer && this._messageBuffer._resetSequence(e);
                                    break;
                                default:
                                    this._logger.log($.Warning, `Invalid message type: ${e.type}.`)
                            }
                    }
                    this._resetTimeoutPeriod()
                }
                _processHandshakeResponse(e) {
                    let t, r;
                    try {
                        [r, t] = this._handshakeProtocol.parseHandshakeResponse(e)
                    } catch (n) {
                        const e = "Error parsing handshake response: " + n;
                        this._logger.log($.Error, e);
                        const t = new Error(e);
                        throw this._handshakeRejecter(t), t
                    }
                    if (t.error) {
                        const e = "Server returned handshake error: " + t.error;
                        this._logger.log($.Error, e);
                        const r = new Error(e);
                        throw this._handshakeRejecter(r), r
                    }
                    return this._logger.log($.Debug, "Server handshake complete."), this._handshakeResolver(), r
                }
                _resetKeepAliveInterval() {
                    this.connection.features.inherentKeepAlive || (this._nextKeepAlive = (new Date).getTime() + this.keepAliveIntervalInMilliseconds, this._cleanupPingTimer())
                }
                _resetTimeoutPeriod() {
                    if (!(this.connection.features && this.connection.features.inherentKeepAlive || (this._timeoutHandle = setTimeout(() => this.serverTimeout(), this.serverTimeoutInMilliseconds), void 0 !== this._pingServerHandle))) {
                        let e = this._nextKeepAlive - (new Date).getTime();
                        e < 0 && (e = 0), this._pingServerHandle = setTimeout(async () => {
                            if (this._connectionState === ne.Connected) try {
                                await this._sendMessage(this._cachedPingMessage)
                            } catch {
                                this._cleanupPingTimer()
                            }
                        }, e)
                    }
                }
                serverTimeout() {
                    this.connection.stop(new Error("Server timeout elapsed without receiving a message from the server."))
                }
                async _invokeClientMethod(e) {
                    const t = e.target.toLowerCase(),
                        r = this._methods[t];
                    if (!r) return this._logger.log($.Warning, `No client method with the name '${t}' found.`), void(e.invocationId && (this._logger.log($.Warning, `No result given for '${t}' method and invocation ID '${e.invocationId}'.`), await this._sendWithProtocol(this._createCompletionMessage(e.invocationId, "Client didn't provide a result.", null))));
                    const n = r.slice(),
                        o = !!e.invocationId;
                    let i, a, s;
                    for (const c of n) try {
                        const r = i;
                        i = await c.apply(this, e.arguments), o && i && r && (this._logger.log($.Error, `Multiple results provided for '${t}'. Sending error to server.`), s = this._createCompletionMessage(e.invocationId, "Client provided multiple results.", null)), a = void 0
                    } catch (l) {
                        a = l, this._logger.log($.Error, `A callback for the method '${t}' threw error '${l}'.`)
                    }
                    s ? await this._sendWithProtocol(s) : o ? (a ? s = this._createCompletionMessage(e.invocationId, `${a}`, null) : void 0 !== i ? s = this._createCompletionMessage(e.invocationId, null, i) : (this._logger.log($.Warning, `No result given for '${t}' method and invocation ID '${e.invocationId}'.`), s = this._createCompletionMessage(e.invocationId, "Client didn't provide a result.", null)), await this._sendWithProtocol(s)) : i && this._logger.log($.Error, `Result given for '${t}' method but server is not expecting a result.`)
                }
                _connectionClosed(e) {
                    this._logger.log($.Debug, `HubConnection.connectionClosed(${e}) called while in state ${this._connectionState}.`), this._stopDuringStartError = this._stopDuringStartError || e || new AbortError("The underlying connection was closed before the hub handshake could complete."), this._handshakeResolver && this._handshakeResolver(), this._cancelCallbacksWithError(e || new Error("Invocation canceled due to the underlying connection being closed.")), this._cleanupTimeout(), this._cleanupPingTimer(), this._connectionState === ne.Disconnecting ? this._completeClose(e) : this._connectionState === ne.Connected && this._reconnectPolicy ? this._reconnect(e) : this._connectionState === ne.Connected && this._completeClose(e)
                }
                _completeClose(e) {
                    if (this._connectionStarted) {
                        this._connectionState = ne.Disconnected, this._connectionStarted = !1, this._messageBuffer && (this._messageBuffer._dispose(null != e ? e : new Error("Connection closed.")), this._messageBuffer = void 0), Platform.isBrowser && window.document.removeEventListener("freeze", this._freezeEventListener);
                        try {
                            this._closedCallbacks.forEach(t => t.apply(this, [e]))
                        } catch (t) {
                            this._logger.log($.Error, `An onclose callback called with error '${e}' threw error '${t}'.`)
                        }
                    }
                }
                async _reconnect(e) {
                    const t = Date.now();
                    let r = 0,
                        n = void 0 !== e ? e : new Error("Attempting to reconnect due to a unknown error."),
                        o = this._getNextRetryDelay(r++, 0, n);
                    if (null === o) return this._logger.log($.Debug, "Connection not reconnecting because the IRetryPolicy returned null on the first reconnect attempt."), void this._completeClose(e);
                    if (this._connectionState = ne.Reconnecting, e ? this._logger.log($.Information, `Connection reconnecting because of error '${e}'.`) : this._logger.log($.Information, "Connection reconnecting."), 0 !== this._reconnectingCallbacks.length) {
                        try {
                            this._reconnectingCallbacks.forEach(t => t.apply(this, [e]))
                        } catch (i) {
                            this._logger.log($.Error, `An onreconnecting callback called with error '${e}' threw error '${i}'.`)
                        }
                        if (this._connectionState !== ne.Reconnecting) return void this._logger.log($.Debug, "Connection left the reconnecting state in onreconnecting callback. Done reconnecting.")
                    }
                    for (; null !== o;) {
                        if (this._logger.log($.Information, `Reconnect attempt number ${r} will start in ${o} ms.`), await new Promise(e => {
                                this._reconnectDelayHandle = setTimeout(e, o)
                            }), this._reconnectDelayHandle = void 0, this._connectionState !== ne.Reconnecting) return void this._logger.log($.Debug, "Connection left the reconnecting state during reconnect delay. Done reconnecting.");
                        try {
                            if (await this._startInternal(), this._connectionState = ne.Connected, this._logger.log($.Information, "HubConnection reconnected successfully."), 0 !== this._reconnectedCallbacks.length) try {
                                this._reconnectedCallbacks.forEach(e => e.apply(this, [this.connection.connectionId]))
                            } catch (i) {
                                this._logger.log($.Error, `An onreconnected callback called with connectionId '${this.connection.connectionId}; threw error '${i}'.`)
                            }
                            return
                        } catch (i) {
                            if (this._logger.log($.Information, `Reconnect attempt failed because of error '${i}'.`), this._connectionState !== ne.Reconnecting) return this._logger.log($.Debug, `Connection moved to the '${this._connectionState}' from the reconnecting state during reconnect attempt. Done reconnecting.`), void(this._connectionState === ne.Disconnecting && this._completeClose());
                            n = i instanceof Error ? i : new Error(i.toString()), o = this._getNextRetryDelay(r++, Date.now() - t, n)
                        }
                    }
                    this._logger.log($.Information, `Reconnect retries have been exhausted after ${Date.now()-t} ms and ${r} failed attempts. Connection disconnecting.`), this._completeClose()
                }
                _getNextRetryDelay(e, t, r) {
                    try {
                        return this._reconnectPolicy.nextRetryDelayInMilliseconds({
                            elapsedMilliseconds: t,
                            previousRetryCount: e,
                            retryReason: r
                        })
                    } catch (n) {
                        return this._logger.log($.Error, `IRetryPolicy.nextRetryDelayInMilliseconds(${e}, ${t}) threw error '${n}'.`), null
                    }
                }
                _cancelCallbacksWithError(e) {
                    const t = this._callbacks;
                    this._callbacks = {}, Object.keys(t).forEach(r => {
                        const n = t[r];
                        try {
                            n(null, e)
                        } catch (o) {
                            this._logger.log($.Error, `Stream 'error' callback called with '${e}' threw error: ${X(o)}`)
                        }
                    })
                }
                _cleanupPingTimer() {
                    this._pingServerHandle && (clearTimeout(this._pingServerHandle), this._pingServerHandle = void 0)
                }
                _cleanupTimeout() {
                    this._timeoutHandle && clearTimeout(this._timeoutHandle)
                }
                _createInvocation(e, t, r, n) {
                    if (r) return 0 !== n.length ? {
                        target: e,
                        arguments: t,
                        streamIds: n,
                        type: re.Invocation
                    } : {
                        target: e,
                        arguments: t,
                        type: re.Invocation
                    }; {
                        const r = this._invocationId;
                        return this._invocationId++, 0 !== n.length ? {
                            target: e,
                            arguments: t,
                            invocationId: r.toString(),
                            streamIds: n,
                            type: re.Invocation
                        } : {
                            target: e,
                            arguments: t,
                            invocationId: r.toString(),
                            type: re.Invocation
                        }
                    }
                }
                _launchStreams(e, t) {
                    if (0 !== e.length) {
                        t || (t = Promise.resolve());
                        for (const r in e) e[r].subscribe({
                            complete: () => {
                                t = t.then(() => this._sendWithProtocol(this._createCompletionMessage(r)))
                            },
                            error: e => {
                                let n;
                                n = e instanceof Error ? e.message : e && e.toString ? e.toString() : "Unknown error", t = t.then(() => this._sendWithProtocol(this._createCompletionMessage(r, n)))
                            },
                            next: e => {
                                t = t.then(() => this._sendWithProtocol(this._createStreamItemMessage(r, e)))
                            }
                        })
                    }
                }
                _replaceStreamingParams(e) {
                    const t = [],
                        r = [];
                    for (let n = 0; n < e.length; n++) {
                        const o = e[n];
                        if (this._isObservable(o)) {
                            const i = this._invocationId;
                            this._invocationId++, t[i] = o, r.push(i.toString()), e.splice(n, 1)
                        }
                    }
                    return [t, r]
                }
                _isObservable(e) {
                    return e && e.subscribe && "function" == typeof e.subscribe
                }
                _createStreamInvocation(e, t, r) {
                    const n = this._invocationId;
                    return this._invocationId++, 0 !== r.length ? {
                        target: e,
                        arguments: t,
                        invocationId: n.toString(),
                        streamIds: r,
                        type: re.StreamInvocation
                    } : {
                        target: e,
                        arguments: t,
                        invocationId: n.toString(),
                        type: re.StreamInvocation
                    }
                }
                _createCancelInvocation(e) {
                    return {
                        invocationId: e,
                        type: re.CancelInvocation
                    }
                }
                _createStreamItemMessage(e, t) {
                    return {
                        invocationId: e,
                        item: t,
                        type: re.StreamItem
                    }
                }
                _createCompletionMessage(e, t, r) {
                    return t ? {
                        error: t,
                        invocationId: e,
                        type: re.Completion
                    } : {
                        invocationId: e,
                        result: r,
                        type: re.Completion
                    }
                }
                _createCloseMessage() {
                    return {
                        type: re.Close
                    }
                }
            }
            class JsonHubProtocol {
                constructor() {
                    this.name = "json", this.version = 2, this.transferFormat = te.Text
                }
                parseMessages(e, t) {
                    if ("string" != typeof e) throw new Error("Invalid input for JSON hub protocol. Expected a string.");
                    if (!e) return [];
                    null === t && (t = NullLogger.instance);
                    const r = TextMessageFormat.parse(e),
                        n = [];
                    for (const o of r) {
                        const e = JSON.parse(o);
                        if ("number" != typeof e.type) throw new Error("Invalid payload.");
                        switch (e.type) {
                            case re.Invocation:
                                this._isInvocationMessage(e);
                                break;
                            case re.StreamItem:
                                this._isStreamItemMessage(e);
                                break;
                            case re.Completion:
                                this._isCompletionMessage(e);
                                break;
                            case re.Ping:
                            case re.Close:
                                break;
                            case re.Ack:
                                this._isAckMessage(e);
                                break;
                            case re.Sequence:
                                this._isSequenceMessage(e);
                                break;
                            default:
                                t.log($.Information, "Unknown message type '" + e.type + "' ignored.");
                                continue
                        }
                        n.push(e)
                    }
                    return n
                }
                writeMessage(e) {
                    return TextMessageFormat.write(JSON.stringify(e))
                }
                _isInvocationMessage(e) {
                    this._assertNotEmptyString(e.target, "Invalid payload for Invocation message."), void 0 !== e.invocationId && this._assertNotEmptyString(e.invocationId, "Invalid payload for Invocation message.")
                }
                _isStreamItemMessage(e) {
                    if (this._assertNotEmptyString(e.invocationId, "Invalid payload for StreamItem message."), void 0 === e.item) throw new Error("Invalid payload for StreamItem message.")
                }
                _isCompletionMessage(e) {
                    if (e.result && e.error) throw new Error("Invalid payload for Completion message.");
                    !e.result && e.error && this._assertNotEmptyString(e.error, "Invalid payload for Completion message."), this._assertNotEmptyString(e.invocationId, "Invalid payload for Completion message.")
                }
                _isAckMessage(e) {
                    if ("number" != typeof e.sequenceId) throw new Error("Invalid SequenceId for Ack message.")
                }
                _isSequenceMessage(e) {
                    if ("number" != typeof e.sequenceId) throw new Error("Invalid SequenceId for Sequence message.")
                }
                _assertNotEmptyString(e, t) {
                    if ("string" != typeof e || "" === e) throw new Error(t)
                }
            }
            const oe = {
                trace: $.Trace,
                debug: $.Debug,
                info: $.Information,
                information: $.Information,
                warn: $.Warning,
                warning: $.Warning,
                error: $.Error,
                critical: $.Critical,
                none: $.None
            };
            class HubConnectionBuilder {
                configureLogging(e) {
                    if (Arg.isRequired(e, "logging"), void 0 !== e.log) this.logger = e;
                    else if ("string" == typeof e) {
                        const t = function(e) {
                            const t = oe[e.toLowerCase()];
                            if (void 0 !== t) return t;
                            throw new Error(`Unknown log level: ${e}`)
                        }(e);
                        this.logger = new ConsoleLogger(t)
                    } else this.logger = new ConsoleLogger(e);
                    return this
                }
                withUrl(e, t) {
                    return Arg.isRequired(e, "url"), Arg.isNotEmpty(e, "url"), this.url = e, this.httpConnectionOptions = "object" == typeof t ? { ...this.httpConnectionOptions,
                        ...t
                    } : { ...this.httpConnectionOptions,
                        transport: t
                    }, this
                }
                withHubProtocol(e) {
                    return Arg.isRequired(e, "protocol"), this.protocol = e, this
                }
                withAutomaticReconnect(e) {
                    if (this.reconnectPolicy) throw new Error("A reconnectPolicy has already been set.");
                    return e ? Array.isArray(e) ? this.reconnectPolicy = new DefaultReconnectPolicy(e) : this.reconnectPolicy = e : this.reconnectPolicy = new DefaultReconnectPolicy, this
                }
                withServerTimeout(e) {
                    return Arg.isRequired(e, "milliseconds"), this._serverTimeoutInMilliseconds = e, this
                }
                withKeepAliveInterval(e) {
                    return Arg.isRequired(e, "milliseconds"), this._keepAliveIntervalInMilliseconds = e, this
                }
                withStatefulReconnect(e) {
                    return void 0 === this.httpConnectionOptions && (this.httpConnectionOptions = {}), this.httpConnectionOptions._useStatefulReconnect = !0, this._statefulReconnectBufferSize = null == e ? void 0 : e.bufferSize, this
                }
                build() {
                    const e = this.httpConnectionOptions || {};
                    if (void 0 === e.logger && (e.logger = this.logger), !this.url) throw new Error("The 'HubConnectionBuilder.withUrl' method must be called before building the connection.");
                    const t = new HttpConnection(this.url, e);
                    return HubConnection.create(t, this.logger || NullLogger.instance, this.protocol || new JsonHubProtocol, this.reconnectPolicy, this._serverTimeoutInMilliseconds, this._keepAliveIntervalInMilliseconds, this._statefulReconnectBufferSize)
                }
            }
            var ie = r(90550);

            function ae(e) {
                let t = e.length;
                for (; --t >= 0;) e[t] = 0
            }
            const se = 256,
                le = 286,
                ce = 30,
                ue = 15,
                de = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
                fe = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
                pe = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
                he = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
                ye = new Array(576);
            ae(ye);
            const me = new Array(60);
            ae(me);
            const ge = new Array(512);
            ae(ge);
            const ve = new Array(256);
            ae(ve);
            const be = new Array(29);
            ae(be);
            const we = new Array(ce);

            function ke(e, t, r, n, o) {
                this.static_tree = e, this.extra_bits = t, this.extra_base = r, this.elems = n, this.max_length = o, this.has_stree = e && e.length
            }
            let _e, Se, Oe;

            function xe(e, t) {
                this.dyn_tree = e, this.max_code = 0, this.stat_desc = t
            }
            ae(we);
            const je = e => e < 256 ? ge[e] : ge[256 + (e >>> 7)],
                Ee = (e, t) => {
                    e.pending_buf[e.pending++] = 255 & t, e.pending_buf[e.pending++] = t >>> 8 & 255
                },
                Ce = (e, t, r) => {
                    e.bi_valid > 16 - r ? (e.bi_buf |= t << e.bi_valid & 65535, Ee(e, e.bi_buf), e.bi_buf = t >> 16 - e.bi_valid, e.bi_valid += r - 16) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += r)
                },
                Ie = (e, t, r) => {
                    Ce(e, r[2 * t], r[2 * t + 1])
                },
                Pe = (e, t) => {
                    let r = 0;
                    do {
                        r |= 1 & e, e >>>= 1, r <<= 1
                    } while (--t > 0);
                    return r >>> 1
                },
                Me = (e, t, r) => {
                    const n = new Array(16);
                    let o, i, a = 0;
                    for (o = 1; o <= ue; o++) a = a + r[o - 1] << 1, n[o] = a;
                    for (i = 0; i <= t; i++) {
                        let t = e[2 * i + 1];
                        0 !== t && (e[2 * i] = Pe(n[t]++, t))
                    }
                },
                De = e => {
                    let t;
                    for (t = 0; t < le; t++) e.dyn_ltree[2 * t] = 0;
                    for (t = 0; t < ce; t++) e.dyn_dtree[2 * t] = 0;
                    for (t = 0; t < 19; t++) e.bl_tree[2 * t] = 0;
                    e.dyn_ltree[512] = 1, e.opt_len = e.static_len = 0, e.sym_next = e.matches = 0
                },
                Be = e => {
                    e.bi_valid > 8 ? Ee(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0
                },
                Ae = (e, t, r, n) => {
                    const o = 2 * t,
                        i = 2 * r;
                    return e[o] < e[i] || e[o] === e[i] && n[t] <= n[r]
                },
                Te = (e, t, r) => {
                    const n = e.heap[r];
                    let o = r << 1;
                    for (; o <= e.heap_len && (o < e.heap_len && Ae(t, e.heap[o + 1], e.heap[o], e.depth) && o++, !Ae(t, n, e.heap[o], e.depth));) e.heap[r] = e.heap[o], r = o, o <<= 1;
                    e.heap[r] = n
                },
                Ne = (e, t, r) => {
                    let n, o, i, a, s = 0;
                    if (0 !== e.sym_next)
                        do {
                            n = 255 & e.pending_buf[e.sym_buf + s++], n += (255 & e.pending_buf[e.sym_buf + s++]) << 8, o = e.pending_buf[e.sym_buf + s++], 0 === n ? Ie(e, o, t) : (i = ve[o], Ie(e, i + se + 1, t), a = de[i], 0 !== a && (o -= be[i], Ce(e, o, a)), n--, i = je(n), Ie(e, i, r), a = fe[i], 0 !== a && (n -= we[i], Ce(e, n, a)))
                        } while (s < e.sym_next);
                    Ie(e, 256, t)
                },
                He = (e, t) => {
                    const r = t.dyn_tree,
                        n = t.stat_desc.static_tree,
                        o = t.stat_desc.has_stree,
                        i = t.stat_desc.elems;
                    let a, s, l, c = -1;
                    for (e.heap_len = 0, e.heap_max = 573, a = 0; a < i; a++) 0 !== r[2 * a] ? (e.heap[++e.heap_len] = c = a, e.depth[a] = 0) : r[2 * a + 1] = 0;
                    for (; e.heap_len < 2;) l = e.heap[++e.heap_len] = c < 2 ? ++c : 0, r[2 * l] = 1, e.depth[l] = 0, e.opt_len--, o && (e.static_len -= n[2 * l + 1]);
                    for (t.max_code = c, a = e.heap_len >> 1; a >= 1; a--) Te(e, r, a);
                    l = i;
                    do {
                        a = e.heap[1], e.heap[1] = e.heap[e.heap_len--], Te(e, r, 1), s = e.heap[1], e.heap[--e.heap_max] = a, e.heap[--e.heap_max] = s, r[2 * l] = r[2 * a] + r[2 * s], e.depth[l] = (e.depth[a] >= e.depth[s] ? e.depth[a] : e.depth[s]) + 1, r[2 * a + 1] = r[2 * s + 1] = l, e.heap[1] = l++, Te(e, r, 1)
                    } while (e.heap_len >= 2);
                    e.heap[--e.heap_max] = e.heap[1], ((e, t) => {
                        const r = t.dyn_tree,
                            n = t.max_code,
                            o = t.stat_desc.static_tree,
                            i = t.stat_desc.has_stree,
                            a = t.stat_desc.extra_bits,
                            s = t.stat_desc.extra_base,
                            l = t.stat_desc.max_length;
                        let c, u, d, f, p, h, y = 0;
                        for (f = 0; f <= ue; f++) e.bl_count[f] = 0;
                        for (r[2 * e.heap[e.heap_max] + 1] = 0, c = e.heap_max + 1; c < 573; c++) u = e.heap[c], f = r[2 * r[2 * u + 1] + 1] + 1, f > l && (f = l, y++), r[2 * u + 1] = f, u > n || (e.bl_count[f]++, p = 0, u >= s && (p = a[u - s]), h = r[2 * u], e.opt_len += h * (f + p), i && (e.static_len += h * (o[2 * u + 1] + p)));
                        if (0 !== y) {
                            do {
                                for (f = l - 1; 0 === e.bl_count[f];) f--;
                                e.bl_count[f]--, e.bl_count[f + 1] += 2, e.bl_count[l]--, y -= 2
                            } while (y > 0);
                            for (f = l; 0 !== f; f--)
                                for (u = e.bl_count[f]; 0 !== u;) d = e.heap[--c], d > n || (r[2 * d + 1] !== f && (e.opt_len += (f - r[2 * d + 1]) * r[2 * d], r[2 * d + 1] = f), u--)
                        }
                    })(e, t), Me(r, c, e.bl_count)
                },
                Re = (e, t, r) => {
                    let n, o, i = -1,
                        a = t[1],
                        s = 0,
                        l = 7,
                        c = 4;
                    for (0 === a && (l = 138, c = 3), t[2 * (r + 1) + 1] = 65535, n = 0; n <= r; n++) o = a, a = t[2 * (n + 1) + 1], ++s < l && o === a || (s < c ? e.bl_tree[2 * o] += s : 0 !== o ? (o !== i && e.bl_tree[2 * o]++, e.bl_tree[32]++) : s <= 10 ? e.bl_tree[34]++ : e.bl_tree[36]++, s = 0, i = o, 0 === a ? (l = 138, c = 3) : o === a ? (l = 6, c = 3) : (l = 7, c = 4))
                },
                Le = (e, t, r) => {
                    let n, o, i = -1,
                        a = t[1],
                        s = 0,
                        l = 7,
                        c = 4;
                    for (0 === a && (l = 138, c = 3), n = 0; n <= r; n++)
                        if (o = a, a = t[2 * (n + 1) + 1], !(++s < l && o === a)) {
                            if (s < c)
                                do {
                                    Ie(e, o, e.bl_tree)
                                } while (0 !== --s);
                            else 0 !== o ? (o !== i && (Ie(e, o, e.bl_tree), s--), Ie(e, 16, e.bl_tree), Ce(e, s - 3, 2)) : s <= 10 ? (Ie(e, 17, e.bl_tree), Ce(e, s - 3, 3)) : (Ie(e, 18, e.bl_tree), Ce(e, s - 11, 7));
                            s = 0, i = o, 0 === a ? (l = 138, c = 3) : o === a ? (l = 6, c = 3) : (l = 7, c = 4)
                        }
                };
            let Fe = !1;
            const Ve = (e, t, r, n) => {
                Ce(e, 0 + (n ? 1 : 0), 3), Be(e), Ee(e, r), Ee(e, ~r), r && e.pending_buf.set(e.window.subarray(t, t + r), e.pending), e.pending += r
            };
            var ze = e => {
                    Fe || ((() => {
                        let e, t, r, n, o;
                        const i = new Array(16);
                        for (r = 0, n = 0; n < 28; n++)
                            for (be[n] = r, e = 0; e < 1 << de[n]; e++) ve[r++] = n;
                        for (ve[r - 1] = n, o = 0, n = 0; n < 16; n++)
                            for (we[n] = o, e = 0; e < 1 << fe[n]; e++) ge[o++] = n;
                        for (o >>= 7; n < ce; n++)
                            for (we[n] = o << 7, e = 0; e < 1 << fe[n] - 7; e++) ge[256 + o++] = n;
                        for (t = 0; t <= ue; t++) i[t] = 0;
                        for (e = 0; e <= 143;) ye[2 * e + 1] = 8, e++, i[8]++;
                        for (; e <= 255;) ye[2 * e + 1] = 9, e++, i[9]++;
                        for (; e <= 279;) ye[2 * e + 1] = 7, e++, i[7]++;
                        for (; e <= 287;) ye[2 * e + 1] = 8, e++, i[8]++;
                        for (Me(ye, 287, i), e = 0; e < ce; e++) me[2 * e + 1] = 5, me[2 * e] = Pe(e, 5);
                        _e = new ke(ye, de, 257, le, ue), Se = new ke(me, fe, 0, ce, ue), Oe = new ke(new Array(0), pe, 0, 19, 7)
                    })(), Fe = !0), e.l_desc = new xe(e.dyn_ltree, _e), e.d_desc = new xe(e.dyn_dtree, Se), e.bl_desc = new xe(e.bl_tree, Oe), e.bi_buf = 0, e.bi_valid = 0, De(e)
                },
                $e = (e, t, r, n) => {
                    let o, i, a = 0;
                    e.level > 0 ? (2 === e.strm.data_type && (e.strm.data_type = (e => {
                        let t, r = 4093624447;
                        for (t = 0; t <= 31; t++, r >>>= 1)
                            if (1 & r && 0 !== e.dyn_ltree[2 * t]) return 0;
                        if (0 !== e.dyn_ltree[18] || 0 !== e.dyn_ltree[20] || 0 !== e.dyn_ltree[26]) return 1;
                        for (t = 32; t < se; t++)
                            if (0 !== e.dyn_ltree[2 * t]) return 1;
                        return 0
                    })(e)), He(e, e.l_desc), He(e, e.d_desc), a = (e => {
                        let t;
                        for (Re(e, e.dyn_ltree, e.l_desc.max_code), Re(e, e.dyn_dtree, e.d_desc.max_code), He(e, e.bl_desc), t = 18; t >= 3 && 0 === e.bl_tree[2 * he[t] + 1]; t--);
                        return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t
                    })(e), o = e.opt_len + 3 + 7 >>> 3, i = e.static_len + 3 + 7 >>> 3, i <= o && (o = i)) : o = i = r + 5, r + 4 <= o && -1 !== t ? Ve(e, t, r, n) : 4 === e.strategy || i === o ? (Ce(e, 2 + (n ? 1 : 0), 3), Ne(e, ye, me)) : (Ce(e, 4 + (n ? 1 : 0), 3), ((e, t, r, n) => {
                        let o;
                        for (Ce(e, t - 257, 5), Ce(e, r - 1, 5), Ce(e, n - 4, 4), o = 0; o < n; o++) Ce(e, e.bl_tree[2 * he[o] + 1], 3);
                        Le(e, e.dyn_ltree, t - 1), Le(e, e.dyn_dtree, r - 1)
                    })(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, a + 1), Ne(e, e.dyn_ltree, e.dyn_dtree)), De(e), n && Be(e)
                },
                We = (e, t, r) => (e.pending_buf[e.sym_buf + e.sym_next++] = t, e.pending_buf[e.sym_buf + e.sym_next++] = t >> 8, e.pending_buf[e.sym_buf + e.sym_next++] = r, 0 === t ? e.dyn_ltree[2 * r]++ : (e.matches++, t--, e.dyn_ltree[2 * (ve[r] + se + 1)]++, e.dyn_dtree[2 * je(t)]++), e.sym_next === e.sym_end),
                Ge = {
                    _tr_init: ze,
                    _tr_stored_block: Ve,
                    _tr_flush_block: $e,
                    _tr_tally: We,
                    _tr_align: e => {
                        Ce(e, 2, 3), Ie(e, 256, ye), (e => {
                            16 === e.bi_valid ? (Ee(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = 255 & e.bi_buf, e.bi_buf >>= 8, e.bi_valid -= 8)
                        })(e)
                    }
                };
            var Ue = (e, t, r, n) => {
                let o = 65535 & e,
                    i = e >>> 16 & 65535,
                    a = 0;
                for (; 0 !== r;) {
                    a = r > 2e3 ? 2e3 : r, r -= a;
                    do {
                        o = o + t[n++] | 0, i = i + o | 0
                    } while (--a);
                    o %= 65521, i %= 65521
                }
                return o | i << 16
            };
            const qe = new Uint32Array((() => {
                let e, t = [];
                for (var r = 0; r < 256; r++) {
                    e = r;
                    for (var n = 0; n < 8; n++) e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
                    t[r] = e
                }
                return t
            })());
            var Ke = (e, t, r, n) => {
                    const o = qe,
                        i = n + r;
                    e ^= -1;
                    for (let a = n; a < i; a++) e = e >>> 8 ^ o[255 & (e ^ t[a])];
                    return -1 ^ e
                },
                Ze = {
                    2: "need dictionary",
                    1: "stream end",
                    0: "",
                    "-1": "file error",
                    "-2": "stream error",
                    "-3": "data error",
                    "-4": "insufficient memory",
                    "-5": "buffer error",
                    "-6": "incompatible version"
                },
                Qe = {
                    Z_NO_FLUSH: 0,
                    Z_PARTIAL_FLUSH: 1,
                    Z_SYNC_FLUSH: 2,
                    Z_FULL_FLUSH: 3,
                    Z_FINISH: 4,
                    Z_BLOCK: 5,
                    Z_TREES: 6,
                    Z_OK: 0,
                    Z_STREAM_END: 1,
                    Z_NEED_DICT: 2,
                    Z_ERRNO: -1,
                    Z_STREAM_ERROR: -2,
                    Z_DATA_ERROR: -3,
                    Z_MEM_ERROR: -4,
                    Z_BUF_ERROR: -5,
                    Z_NO_COMPRESSION: 0,
                    Z_BEST_SPEED: 1,
                    Z_BEST_COMPRESSION: 9,
                    Z_DEFAULT_COMPRESSION: -1,
                    Z_FILTERED: 1,
                    Z_HUFFMAN_ONLY: 2,
                    Z_RLE: 3,
                    Z_FIXED: 4,
                    Z_DEFAULT_STRATEGY: 0,
                    Z_BINARY: 0,
                    Z_TEXT: 1,
                    Z_UNKNOWN: 2,
                    Z_DEFLATED: 8
                };
            const {
                _tr_init: Je,
                _tr_stored_block: Xe,
                _tr_flush_block: Ye,
                _tr_tally: et,
                _tr_align: tt
            } = Ge, {
                Z_NO_FLUSH: rt,
                Z_PARTIAL_FLUSH: nt,
                Z_FULL_FLUSH: ot,
                Z_FINISH: it,
                Z_BLOCK: at,
                Z_OK: st,
                Z_STREAM_END: lt,
                Z_STREAM_ERROR: ct,
                Z_DATA_ERROR: ut,
                Z_BUF_ERROR: dt,
                Z_DEFAULT_COMPRESSION: ft,
                Z_FILTERED: pt,
                Z_HUFFMAN_ONLY: ht,
                Z_RLE: yt,
                Z_FIXED: mt,
                Z_DEFAULT_STRATEGY: gt,
                Z_UNKNOWN: vt,
                Z_DEFLATED: bt
            } = Qe, wt = 258, kt = 262, _t = 42, St = 113, Ot = 666, xt = (e, t) => (e.msg = Ze[t], t), jt = e => 2 * e - (e > 4 ? 9 : 0), Et = e => {
                let t = e.length;
                for (; --t >= 0;) e[t] = 0
            }, Ct = e => {
                let t, r, n, o = e.w_size;
                t = e.hash_size, n = t;
                do {
                    r = e.head[--n], e.head[n] = r >= o ? r - o : 0
                } while (--t);
                t = o, n = t;
                do {
                    r = e.prev[--n], e.prev[n] = r >= o ? r - o : 0
                } while (--t)
            };
            let It = (e, t, r) => (t << e.hash_shift ^ r) & e.hash_mask;
            const Pt = e => {
                    const t = e.state;
                    let r = t.pending;
                    r > e.avail_out && (r = e.avail_out), 0 !== r && (e.output.set(t.pending_buf.subarray(t.pending_out, t.pending_out + r), e.next_out), e.next_out += r, t.pending_out += r, e.total_out += r, e.avail_out -= r, t.pending -= r, 0 === t.pending && (t.pending_out = 0))
                },
                Mt = (e, t) => {
                    Ye(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, Pt(e.strm)
                },
                Dt = (e, t) => {
                    e.pending_buf[e.pending++] = t
                },
                Bt = (e, t) => {
                    e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = 255 & t
                },
                At = (e, t, r, n) => {
                    let o = e.avail_in;
                    return o > n && (o = n), 0 === o ? 0 : (e.avail_in -= o, t.set(e.input.subarray(e.next_in, e.next_in + o), r), 1 === e.state.wrap ? e.adler = Ue(e.adler, t, o, r) : 2 === e.state.wrap && (e.adler = Ke(e.adler, t, o, r)), e.next_in += o, e.total_in += o, o)
                },
                Tt = (e, t) => {
                    let r, n, o = e.max_chain_length,
                        i = e.strstart,
                        a = e.prev_length,
                        s = e.nice_match;
                    const l = e.strstart > e.w_size - kt ? e.strstart - (e.w_size - kt) : 0,
                        c = e.window,
                        u = e.w_mask,
                        d = e.prev,
                        f = e.strstart + wt;
                    let p = c[i + a - 1],
                        h = c[i + a];
                    e.prev_length >= e.good_match && (o >>= 2), s > e.lookahead && (s = e.lookahead);
                    do {
                        if (r = t, c[r + a] === h && c[r + a - 1] === p && c[r] === c[i] && c[++r] === c[i + 1]) {
                            i += 2, r++;
                            do {} while (c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && c[++i] === c[++r] && i < f);
                            if (n = wt - (f - i), i = f - wt, n > a) {
                                if (e.match_start = t, a = n, n >= s) break;
                                p = c[i + a - 1], h = c[i + a]
                            }
                        }
                    } while ((t = d[t & u]) > l && 0 !== --o);
                    return a <= e.lookahead ? a : e.lookahead
                },
                Nt = e => {
                    const t = e.w_size;
                    let r, n, o;
                    do {
                        if (n = e.window_size - e.lookahead - e.strstart, e.strstart >= t + (t - kt) && (e.window.set(e.window.subarray(t, t + t - n), 0), e.match_start -= t, e.strstart -= t, e.block_start -= t, e.insert > e.strstart && (e.insert = e.strstart), Ct(e), n += t), 0 === e.strm.avail_in) break;
                        if (r = At(e.strm, e.window, e.strstart + e.lookahead, n), e.lookahead += r, e.lookahead + e.insert >= 3)
                            for (o = e.strstart - e.insert, e.ins_h = e.window[o], e.ins_h = It(e, e.ins_h, e.window[o + 1]); e.insert && (e.ins_h = It(e, e.ins_h, e.window[o + 3 - 1]), e.prev[o & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = o, o++, e.insert--, !(e.lookahead + e.insert < 3)););
                    } while (e.lookahead < kt && 0 !== e.strm.avail_in)
                },
                Ht = (e, t) => {
                    let r, n, o, i = e.pending_buf_size - 5 > e.w_size ? e.w_size : e.pending_buf_size - 5,
                        a = 0,
                        s = e.strm.avail_in;
                    do {
                        if (r = 65535, o = e.bi_valid + 42 >> 3, e.strm.avail_out < o) break;
                        if (o = e.strm.avail_out - o, n = e.strstart - e.block_start, r > n + e.strm.avail_in && (r = n + e.strm.avail_in), r > o && (r = o), r < i && (0 === r && t !== it || t === rt || r !== n + e.strm.avail_in)) break;
                        a = t === it && r === n + e.strm.avail_in ? 1 : 0, Xe(e, 0, 0, a), e.pending_buf[e.pending - 4] = r, e.pending_buf[e.pending - 3] = r >> 8, e.pending_buf[e.pending - 2] = ~r, e.pending_buf[e.pending - 1] = ~r >> 8, Pt(e.strm), n && (n > r && (n = r), e.strm.output.set(e.window.subarray(e.block_start, e.block_start + n), e.strm.next_out), e.strm.next_out += n, e.strm.avail_out -= n, e.strm.total_out += n, e.block_start += n, r -= n), r && (At(e.strm, e.strm.output, e.strm.next_out, r), e.strm.next_out += r, e.strm.avail_out -= r, e.strm.total_out += r)
                    } while (0 === a);
                    return s -= e.strm.avail_in, s && (s >= e.w_size ? (e.matches = 2, e.window.set(e.strm.input.subarray(e.strm.next_in - e.w_size, e.strm.next_in), 0), e.strstart = e.w_size, e.insert = e.strstart) : (e.window_size - e.strstart <= s && (e.strstart -= e.w_size, e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0), e.matches < 2 && e.matches++, e.insert > e.strstart && (e.insert = e.strstart)), e.window.set(e.strm.input.subarray(e.strm.next_in - s, e.strm.next_in), e.strstart), e.strstart += s, e.insert += s > e.w_size - e.insert ? e.w_size - e.insert : s), e.block_start = e.strstart), e.high_water < e.strstart && (e.high_water = e.strstart), a ? 4 : t !== rt && t !== it && 0 === e.strm.avail_in && e.strstart === e.block_start ? 2 : (o = e.window_size - e.strstart, e.strm.avail_in > o && e.block_start >= e.w_size && (e.block_start -= e.w_size, e.strstart -= e.w_size, e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0), e.matches < 2 && e.matches++, o += e.w_size, e.insert > e.strstart && (e.insert = e.strstart)), o > e.strm.avail_in && (o = e.strm.avail_in), o && (At(e.strm, e.window, e.strstart, o), e.strstart += o, e.insert += o > e.w_size - e.insert ? e.w_size - e.insert : o), e.high_water < e.strstart && (e.high_water = e.strstart), o = e.bi_valid + 42 >> 3, o = e.pending_buf_size - o > 65535 ? 65535 : e.pending_buf_size - o, i = o > e.w_size ? e.w_size : o, n = e.strstart - e.block_start, (n >= i || (n || t === it) && t !== rt && 0 === e.strm.avail_in && n <= o) && (r = n > o ? o : n, a = t === it && 0 === e.strm.avail_in && r === n ? 1 : 0, Xe(e, e.block_start, r, a), e.block_start += r, Pt(e.strm)), a ? 3 : 1)
                },
                Rt = (e, t) => {
                    let r, n;
                    for (;;) {
                        if (e.lookahead < kt) {
                            if (Nt(e), e.lookahead < kt && t === rt) return 1;
                            if (0 === e.lookahead) break
                        }
                        if (r = 0, e.lookahead >= 3 && (e.ins_h = It(e, e.ins_h, e.window[e.strstart + 3 - 1]), r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), 0 !== r && e.strstart - r <= e.w_size - kt && (e.match_length = Tt(e, r)), e.match_length >= 3)
                            if (n = et(e, e.strstart - e.match_start, e.match_length - 3), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= 3) {
                                e.match_length--;
                                do {
                                    e.strstart++, e.ins_h = It(e, e.ins_h, e.window[e.strstart + 3 - 1]), r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart
                                } while (0 !== --e.match_length);
                                e.strstart++
                            } else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = It(e, e.ins_h, e.window[e.strstart + 1]);
                        else n = et(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
                        if (n && (Mt(e, !1), 0 === e.strm.avail_out)) return 1
                    }
                    return e.insert = e.strstart < 2 ? e.strstart : 2, t === it ? (Mt(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.sym_next && (Mt(e, !1), 0 === e.strm.avail_out) ? 1 : 2
                },
                Lt = (e, t) => {
                    let r, n, o;
                    for (;;) {
                        if (e.lookahead < kt) {
                            if (Nt(e), e.lookahead < kt && t === rt) return 1;
                            if (0 === e.lookahead) break
                        }
                        if (r = 0, e.lookahead >= 3 && (e.ins_h = It(e, e.ins_h, e.window[e.strstart + 3 - 1]), r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = 2, 0 !== r && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - kt && (e.match_length = Tt(e, r), e.match_length <= 5 && (e.strategy === pt || 3 === e.match_length && e.strstart - e.match_start > 4096) && (e.match_length = 2)), e.prev_length >= 3 && e.match_length <= e.prev_length) {
                            o = e.strstart + e.lookahead - 3, n = et(e, e.strstart - 1 - e.prev_match, e.prev_length - 3), e.lookahead -= e.prev_length - 1, e.prev_length -= 2;
                            do {
                                ++e.strstart <= o && (e.ins_h = It(e, e.ins_h, e.window[e.strstart + 3 - 1]), r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart)
                            } while (0 !== --e.prev_length);
                            if (e.match_available = 0, e.match_length = 2, e.strstart++, n && (Mt(e, !1), 0 === e.strm.avail_out)) return 1
                        } else if (e.match_available) {
                            if (n = et(e, 0, e.window[e.strstart - 1]), n && Mt(e, !1), e.strstart++, e.lookahead--, 0 === e.strm.avail_out) return 1
                        } else e.match_available = 1, e.strstart++, e.lookahead--
                    }
                    return e.match_available && (n = et(e, 0, e.window[e.strstart - 1]), e.match_available = 0), e.insert = e.strstart < 2 ? e.strstart : 2, t === it ? (Mt(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.sym_next && (Mt(e, !1), 0 === e.strm.avail_out) ? 1 : 2
                };

            function Ft(e, t, r, n, o) {
                this.good_length = e, this.max_lazy = t, this.nice_length = r, this.max_chain = n, this.func = o
            }
            const Vt = [new Ft(0, 0, 0, 0, Ht), new Ft(4, 4, 8, 4, Rt), new Ft(4, 5, 16, 8, Rt), new Ft(4, 6, 32, 32, Rt), new Ft(4, 4, 16, 16, Lt), new Ft(8, 16, 32, 32, Lt), new Ft(8, 16, 128, 128, Lt), new Ft(8, 32, 128, 256, Lt), new Ft(32, 128, 258, 1024, Lt), new Ft(32, 258, 258, 4096, Lt)];

            function zt() {
                this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = bt, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new Uint16Array(1146), this.dyn_dtree = new Uint16Array(122), this.bl_tree = new Uint16Array(78), Et(this.dyn_ltree), Et(this.dyn_dtree), Et(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new Uint16Array(16), this.heap = new Uint16Array(573), Et(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new Uint16Array(573), Et(this.depth), this.sym_buf = 0, this.lit_bufsize = 0, this.sym_next = 0, this.sym_end = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0
            }
            const $t = e => {
                    if (!e) return 1;
                    const t = e.state;
                    return !t || t.strm !== e || t.status !== _t && 57 !== t.status && 69 !== t.status && 73 !== t.status && 91 !== t.status && 103 !== t.status && t.status !== St && t.status !== Ot ? 1 : 0
                },
                Wt = e => {
                    if ($t(e)) return xt(e, ct);
                    e.total_in = e.total_out = 0, e.data_type = vt;
                    const t = e.state;
                    return t.pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = 2 === t.wrap ? 57 : t.wrap ? _t : St, e.adler = 2 === t.wrap ? 0 : 1, t.last_flush = -2, Je(t), st
                },
                Gt = e => {
                    const t = Wt(e);
                    var r;
                    return t === st && ((r = e.state).window_size = 2 * r.w_size, Et(r.head), r.max_lazy_match = Vt[r.level].max_lazy, r.good_match = Vt[r.level].good_length, r.nice_match = Vt[r.level].nice_length, r.max_chain_length = Vt[r.level].max_chain, r.strstart = 0, r.block_start = 0, r.lookahead = 0, r.insert = 0, r.match_length = r.prev_length = 2, r.match_available = 0, r.ins_h = 0), t
                },
                Ut = (e, t, r, n, o, i) => {
                    if (!e) return ct;
                    let a = 1;
                    if (t === ft && (t = 6), n < 0 ? (a = 0, n = -n) : n > 15 && (a = 2, n -= 16), o < 1 || o > 9 || r !== bt || n < 8 || n > 15 || t < 0 || t > 9 || i < 0 || i > mt || 8 === n && 1 !== a) return xt(e, ct);
                    8 === n && (n = 9);
                    const s = new zt;
                    return e.state = s, s.strm = e, s.status = _t, s.wrap = a, s.gzhead = null, s.w_bits = n, s.w_size = 1 << s.w_bits, s.w_mask = s.w_size - 1, s.hash_bits = o + 7, s.hash_size = 1 << s.hash_bits, s.hash_mask = s.hash_size - 1, s.hash_shift = ~~((s.hash_bits + 3 - 1) / 3), s.window = new Uint8Array(2 * s.w_size), s.head = new Uint16Array(s.hash_size), s.prev = new Uint16Array(s.w_size), s.lit_bufsize = 1 << o + 6, s.pending_buf_size = 4 * s.lit_bufsize, s.pending_buf = new Uint8Array(s.pending_buf_size), s.sym_buf = s.lit_bufsize, s.sym_end = 3 * (s.lit_bufsize - 1), s.level = t, s.strategy = i, s.method = r, Gt(e)
                };
            var qt = {
                deflateInit: (e, t) => Ut(e, t, bt, 15, 8, gt),
                deflateInit2: Ut,
                deflateReset: Gt,
                deflateResetKeep: Wt,
                deflateSetHeader: (e, t) => $t(e) || 2 !== e.state.wrap ? ct : (e.state.gzhead = t, st),
                deflate: (e, t) => {
                    if ($t(e) || t > at || t < 0) return e ? xt(e, ct) : ct;
                    const r = e.state;
                    if (!e.output || 0 !== e.avail_in && !e.input || r.status === Ot && t !== it) return xt(e, 0 === e.avail_out ? dt : ct);
                    const n = r.last_flush;
                    if (r.last_flush = t, 0 !== r.pending) {
                        if (Pt(e), 0 === e.avail_out) return r.last_flush = -1, st
                    } else if (0 === e.avail_in && jt(t) <= jt(n) && t !== it) return xt(e, dt);
                    if (r.status === Ot && 0 !== e.avail_in) return xt(e, dt);
                    if (r.status === _t && 0 === r.wrap && (r.status = St), r.status === _t) {
                        let t = bt + (r.w_bits - 8 << 4) << 8,
                            n = -1;
                        if (n = r.strategy >= ht || r.level < 2 ? 0 : r.level < 6 ? 1 : 6 === r.level ? 2 : 3, t |= n << 6, 0 !== r.strstart && (t |= 32), t += 31 - t % 31, Bt(r, t), 0 !== r.strstart && (Bt(r, e.adler >>> 16), Bt(r, 65535 & e.adler)), e.adler = 1, r.status = St, Pt(e), 0 !== r.pending) return r.last_flush = -1, st
                    }
                    if (57 === r.status)
                        if (e.adler = 0, Dt(r, 31), Dt(r, 139), Dt(r, 8), r.gzhead) Dt(r, (r.gzhead.text ? 1 : 0) + (r.gzhead.hcrc ? 2 : 0) + (r.gzhead.extra ? 4 : 0) + (r.gzhead.name ? 8 : 0) + (r.gzhead.comment ? 16 : 0)), Dt(r, 255 & r.gzhead.time), Dt(r, r.gzhead.time >> 8 & 255), Dt(r, r.gzhead.time >> 16 & 255), Dt(r, r.gzhead.time >> 24 & 255), Dt(r, 9 === r.level ? 2 : r.strategy >= ht || r.level < 2 ? 4 : 0), Dt(r, 255 & r.gzhead.os), r.gzhead.extra && r.gzhead.extra.length && (Dt(r, 255 & r.gzhead.extra.length), Dt(r, r.gzhead.extra.length >> 8 & 255)), r.gzhead.hcrc && (e.adler = Ke(e.adler, r.pending_buf, r.pending, 0)), r.gzindex = 0, r.status = 69;
                        else if (Dt(r, 0), Dt(r, 0), Dt(r, 0), Dt(r, 0), Dt(r, 0), Dt(r, 9 === r.level ? 2 : r.strategy >= ht || r.level < 2 ? 4 : 0), Dt(r, 3), r.status = St, Pt(e), 0 !== r.pending) return r.last_flush = -1, st;
                    if (69 === r.status) {
                        if (r.gzhead.extra) {
                            let t = r.pending,
                                n = (65535 & r.gzhead.extra.length) - r.gzindex;
                            for (; r.pending + n > r.pending_buf_size;) {
                                let o = r.pending_buf_size - r.pending;
                                if (r.pending_buf.set(r.gzhead.extra.subarray(r.gzindex, r.gzindex + o), r.pending), r.pending = r.pending_buf_size, r.gzhead.hcrc && r.pending > t && (e.adler = Ke(e.adler, r.pending_buf, r.pending - t, t)), r.gzindex += o, Pt(e), 0 !== r.pending) return r.last_flush = -1, st;
                                t = 0, n -= o
                            }
                            let o = new Uint8Array(r.gzhead.extra);
                            r.pending_buf.set(o.subarray(r.gzindex, r.gzindex + n), r.pending), r.pending += n, r.gzhead.hcrc && r.pending > t && (e.adler = Ke(e.adler, r.pending_buf, r.pending - t, t)), r.gzindex = 0
                        }
                        r.status = 73
                    }
                    if (73 === r.status) {
                        if (r.gzhead.name) {
                            let t, n = r.pending;
                            do {
                                if (r.pending === r.pending_buf_size) {
                                    if (r.gzhead.hcrc && r.pending > n && (e.adler = Ke(e.adler, r.pending_buf, r.pending - n, n)), Pt(e), 0 !== r.pending) return r.last_flush = -1, st;
                                    n = 0
                                }
                                t = r.gzindex < r.gzhead.name.length ? 255 & r.gzhead.name.charCodeAt(r.gzindex++) : 0, Dt(r, t)
                            } while (0 !== t);
                            r.gzhead.hcrc && r.pending > n && (e.adler = Ke(e.adler, r.pending_buf, r.pending - n, n)), r.gzindex = 0
                        }
                        r.status = 91
                    }
                    if (91 === r.status) {
                        if (r.gzhead.comment) {
                            let t, n = r.pending;
                            do {
                                if (r.pending === r.pending_buf_size) {
                                    if (r.gzhead.hcrc && r.pending > n && (e.adler = Ke(e.adler, r.pending_buf, r.pending - n, n)), Pt(e), 0 !== r.pending) return r.last_flush = -1, st;
                                    n = 0
                                }
                                t = r.gzindex < r.gzhead.comment.length ? 255 & r.gzhead.comment.charCodeAt(r.gzindex++) : 0, Dt(r, t)
                            } while (0 !== t);
                            r.gzhead.hcrc && r.pending > n && (e.adler = Ke(e.adler, r.pending_buf, r.pending - n, n))
                        }
                        r.status = 103
                    }
                    if (103 === r.status) {
                        if (r.gzhead.hcrc) {
                            if (r.pending + 2 > r.pending_buf_size && (Pt(e), 0 !== r.pending)) return r.last_flush = -1, st;
                            Dt(r, 255 & e.adler), Dt(r, e.adler >> 8 & 255), e.adler = 0
                        }
                        if (r.status = St, Pt(e), 0 !== r.pending) return r.last_flush = -1, st
                    }
                    if (0 !== e.avail_in || 0 !== r.lookahead || t !== rt && r.status !== Ot) {
                        let n = 0 === r.level ? Ht(r, t) : r.strategy === ht ? ((e, t) => {
                            let r;
                            for (;;) {
                                if (0 === e.lookahead && (Nt(e), 0 === e.lookahead)) {
                                    if (t === rt) return 1;
                                    break
                                }
                                if (e.match_length = 0, r = et(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (Mt(e, !1), 0 === e.strm.avail_out)) return 1
                            }
                            return e.insert = 0, t === it ? (Mt(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.sym_next && (Mt(e, !1), 0 === e.strm.avail_out) ? 1 : 2
                        })(r, t) : r.strategy === yt ? ((e, t) => {
                            let r, n, o, i;
                            const a = e.window;
                            for (;;) {
                                if (e.lookahead <= wt) {
                                    if (Nt(e), e.lookahead <= wt && t === rt) return 1;
                                    if (0 === e.lookahead) break
                                }
                                if (e.match_length = 0, e.lookahead >= 3 && e.strstart > 0 && (o = e.strstart - 1, n = a[o], n === a[++o] && n === a[++o] && n === a[++o])) {
                                    i = e.strstart + wt;
                                    do {} while (n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && n === a[++o] && o < i);
                                    e.match_length = wt - (i - o), e.match_length > e.lookahead && (e.match_length = e.lookahead)
                                }
                                if (e.match_length >= 3 ? (r = et(e, 1, e.match_length - 3), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = et(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (Mt(e, !1), 0 === e.strm.avail_out)) return 1
                            }
                            return e.insert = 0, t === it ? (Mt(e, !0), 0 === e.strm.avail_out ? 3 : 4) : e.sym_next && (Mt(e, !1), 0 === e.strm.avail_out) ? 1 : 2
                        })(r, t) : Vt[r.level].func(r, t);
                        if (3 !== n && 4 !== n || (r.status = Ot), 1 === n || 3 === n) return 0 === e.avail_out && (r.last_flush = -1), st;
                        if (2 === n && (t === nt ? tt(r) : t !== at && (Xe(r, 0, 0, !1), t === ot && (Et(r.head), 0 === r.lookahead && (r.strstart = 0, r.block_start = 0, r.insert = 0))), Pt(e), 0 === e.avail_out)) return r.last_flush = -1, st
                    }
                    return t !== it ? st : r.wrap <= 0 ? lt : (2 === r.wrap ? (Dt(r, 255 & e.adler), Dt(r, e.adler >> 8 & 255), Dt(r, e.adler >> 16 & 255), Dt(r, e.adler >> 24 & 255), Dt(r, 255 & e.total_in), Dt(r, e.total_in >> 8 & 255), Dt(r, e.total_in >> 16 & 255), Dt(r, e.total_in >> 24 & 255)) : (Bt(r, e.adler >>> 16), Bt(r, 65535 & e.adler)), Pt(e), r.wrap > 0 && (r.wrap = -r.wrap), 0 !== r.pending ? st : lt)
                },
                deflateEnd: e => {
                    if ($t(e)) return ct;
                    const t = e.state.status;
                    return e.state = null, t === St ? xt(e, ut) : st
                },
                deflateSetDictionary: (e, t) => {
                    let r = t.length;
                    if ($t(e)) return ct;
                    const n = e.state,
                        o = n.wrap;
                    if (2 === o || 1 === o && n.status !== _t || n.lookahead) return ct;
                    if (1 === o && (e.adler = Ue(e.adler, t, r, 0)), n.wrap = 0, r >= n.w_size) {
                        0 === o && (Et(n.head), n.strstart = 0, n.block_start = 0, n.insert = 0);
                        let e = new Uint8Array(n.w_size);
                        e.set(t.subarray(r - n.w_size, r), 0), t = e, r = n.w_size
                    }
                    const i = e.avail_in,
                        a = e.next_in,
                        s = e.input;
                    for (e.avail_in = r, e.next_in = 0, e.input = t, Nt(n); n.lookahead >= 3;) {
                        let e = n.strstart,
                            t = n.lookahead - 2;
                        do {
                            n.ins_h = It(n, n.ins_h, n.window[e + 3 - 1]), n.prev[e & n.w_mask] = n.head[n.ins_h], n.head[n.ins_h] = e, e++
                        } while (--t);
                        n.strstart = e, n.lookahead = 2, Nt(n)
                    }
                    return n.strstart += n.lookahead, n.block_start = n.strstart, n.insert = n.lookahead, n.lookahead = 0, n.match_length = n.prev_length = 2, n.match_available = 0, e.next_in = a, e.input = s, e.avail_in = i, n.wrap = o, st
                },
                deflateInfo: "pako deflate (from Nodeca project)"
            };
            const Kt = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
            var Zt = function(e) {
                    const t = Array.prototype.slice.call(arguments, 1);
                    for (; t.length;) {
                        const r = t.shift();
                        if (r) {
                            if ("object" != typeof r) throw new TypeError(r + "must be non-object");
                            for (const t in r) Kt(r, t) && (e[t] = r[t])
                        }
                    }
                    return e
                },
                Qt = e => {
                    let t = 0;
                    for (let n = 0, o = e.length; n < o; n++) t += e[n].length;
                    const r = new Uint8Array(t);
                    for (let n = 0, o = 0, i = e.length; n < i; n++) {
                        let t = e[n];
                        r.set(t, o), o += t.length
                    }
                    return r
                };
            let Jt = !0;
            try {
                String.fromCharCode.apply(null, new Uint8Array(1))
            } catch (gi) {
                Jt = !1
            }
            const Xt = new Uint8Array(256);
            for (let vi = 0; vi < 256; vi++) Xt[vi] = vi >= 252 ? 6 : vi >= 248 ? 5 : vi >= 240 ? 4 : vi >= 224 ? 3 : vi >= 192 ? 2 : 1;
            Xt[254] = Xt[254] = 1;
            var Yt = e => {
                    if ("function" == typeof TextEncoder && TextEncoder.prototype.encode) return (new TextEncoder).encode(e);
                    let t, r, n, o, i, a = e.length,
                        s = 0;
                    for (o = 0; o < a; o++) r = e.charCodeAt(o), 55296 == (64512 & r) && o + 1 < a && (n = e.charCodeAt(o + 1), 56320 == (64512 & n) && (r = 65536 + (r - 55296 << 10) + (n - 56320), o++)), s += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
                    for (t = new Uint8Array(s), i = 0, o = 0; i < s; o++) r = e.charCodeAt(o), 55296 == (64512 & r) && o + 1 < a && (n = e.charCodeAt(o + 1), 56320 == (64512 & n) && (r = 65536 + (r - 55296 << 10) + (n - 56320), o++)), r < 128 ? t[i++] = r : r < 2048 ? (t[i++] = 192 | r >>> 6, t[i++] = 128 | 63 & r) : r < 65536 ? (t[i++] = 224 | r >>> 12, t[i++] = 128 | r >>> 6 & 63, t[i++] = 128 | 63 & r) : (t[i++] = 240 | r >>> 18, t[i++] = 128 | r >>> 12 & 63, t[i++] = 128 | r >>> 6 & 63, t[i++] = 128 | 63 & r);
                    return t
                },
                er = (e, t) => {
                    const r = t || e.length;
                    if ("function" == typeof TextDecoder && TextDecoder.prototype.decode) return (new TextDecoder).decode(e.subarray(0, t));
                    let n, o;
                    const i = new Array(2 * r);
                    for (o = 0, n = 0; n < r;) {
                        let t = e[n++];
                        if (t < 128) {
                            i[o++] = t;
                            continue
                        }
                        let a = Xt[t];
                        if (a > 4) i[o++] = 65533, n += a - 1;
                        else {
                            for (t &= 2 === a ? 31 : 3 === a ? 15 : 7; a > 1 && n < r;) t = t << 6 | 63 & e[n++], a--;
                            a > 1 ? i[o++] = 65533 : t < 65536 ? i[o++] = t : (t -= 65536, i[o++] = 55296 | t >> 10 & 1023, i[o++] = 56320 | 1023 & t)
                        }
                    }
                    return ((e, t) => {
                        if (t < 65534 && e.subarray && Jt) return String.fromCharCode.apply(null, e.length === t ? e : e.subarray(0, t));
                        let r = "";
                        for (let n = 0; n < t; n++) r += String.fromCharCode(e[n]);
                        return r
                    })(i, o)
                },
                tr = (e, t) => {
                    (t = t || e.length) > e.length && (t = e.length);
                    let r = t - 1;
                    for (; r >= 0 && 128 == (192 & e[r]);) r--;
                    return r < 0 || 0 === r ? t : r + Xt[e[r]] > t ? r : t
                };
            var rr = function() {
                this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0
            };
            const nr = Object.prototype.toString,
                {
                    Z_NO_FLUSH: or,
                    Z_SYNC_FLUSH: ir,
                    Z_FULL_FLUSH: ar,
                    Z_FINISH: sr,
                    Z_OK: lr,
                    Z_STREAM_END: cr,
                    Z_DEFAULT_COMPRESSION: ur,
                    Z_DEFAULT_STRATEGY: dr,
                    Z_DEFLATED: fr
                } = Qe;

            function pr(e) {
                this.options = Zt({
                    level: ur,
                    method: fr,
                    chunkSize: 16384,
                    windowBits: 15,
                    memLevel: 8,
                    strategy: dr
                }, e || {});
                let t = this.options;
                t.raw && t.windowBits > 0 ? t.windowBits = -t.windowBits : t.gzip && t.windowBits > 0 && t.windowBits < 16 && (t.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new rr, this.strm.avail_out = 0;
                let r = qt.deflateInit2(this.strm, t.level, t.method, t.windowBits, t.memLevel, t.strategy);
                if (r !== lr) throw new Error(Ze[r]);
                if (t.header && qt.deflateSetHeader(this.strm, t.header), t.dictionary) {
                    let e;
                    if (e = "string" == typeof t.dictionary ? Yt(t.dictionary) : "[object ArrayBuffer]" === nr.call(t.dictionary) ? new Uint8Array(t.dictionary) : t.dictionary, r = qt.deflateSetDictionary(this.strm, e), r !== lr) throw new Error(Ze[r]);
                    this._dict_set = !0
                }
            }

            function hr(e, t) {
                const r = new pr(t);
                if (r.push(e, !0), r.err) throw r.msg || Ze[r.err];
                return r.result
            }
            pr.prototype.push = function(e, t) {
                const r = this.strm,
                    n = this.options.chunkSize;
                let o, i;
                if (this.ended) return !1;
                for (i = t === ~~t ? t : !0 === t ? sr : or, "string" == typeof e ? r.input = Yt(e) : "[object ArrayBuffer]" === nr.call(e) ? r.input = new Uint8Array(e) : r.input = e, r.next_in = 0, r.avail_in = r.input.length;;)
                    if (0 === r.avail_out && (r.output = new Uint8Array(n), r.next_out = 0, r.avail_out = n), (i === ir || i === ar) && r.avail_out <= 6) this.onData(r.output.subarray(0, r.next_out)), r.avail_out = 0;
                    else {
                        if (o = qt.deflate(r, i), o === cr) return r.next_out > 0 && this.onData(r.output.subarray(0, r.next_out)), o = qt.deflateEnd(this.strm), this.onEnd(o), this.ended = !0, o === lr;
                        if (0 !== r.avail_out) {
                            if (i > 0 && r.next_out > 0) this.onData(r.output.subarray(0, r.next_out)), r.avail_out = 0;
                            else if (0 === r.avail_in) break
                        } else this.onData(r.output)
                    }
                return !0
            }, pr.prototype.onData = function(e) {
                this.chunks.push(e)
            }, pr.prototype.onEnd = function(e) {
                e === lr && (this.result = Qt(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg
            };
            var yr = {
                Deflate: pr,
                deflate: hr,
                deflateRaw: function(e, t) {
                    return (t = t || {}).raw = !0, hr(e, t)
                },
                gzip: function(e, t) {
                    return (t = t || {}).gzip = !0, hr(e, t)
                },
                constants: Qe
            };
            const mr = 16209;
            var gr = function(e, t) {
                let r, n, o, i, a, s, l, c, u, d, f, p, h, y, m, g, v, b, w, k, _, S, O, x;
                const j = e.state;
                r = e.next_in, O = e.input, n = r + (e.avail_in - 5), o = e.next_out, x = e.output, i = o - (t - e.avail_out), a = o + (e.avail_out - 257), s = j.dmax, l = j.wsize, c = j.whave, u = j.wnext, d = j.window, f = j.hold, p = j.bits, h = j.lencode, y = j.distcode, m = (1 << j.lenbits) - 1, g = (1 << j.distbits) - 1;
                e: do {
                    p < 15 && (f += O[r++] << p, p += 8, f += O[r++] << p, p += 8), v = h[f & m];
                    t: for (;;) {
                        if (b = v >>> 24, f >>>= b, p -= b, b = v >>> 16 & 255, 0 === b) x[o++] = 65535 & v;
                        else {
                            if (!(16 & b)) {
                                if (64 & b) {
                                    if (32 & b) {
                                        j.mode = 16191;
                                        break e
                                    }
                                    e.msg = "invalid literal/length code", j.mode = mr;
                                    break e
                                }
                                v = h[(65535 & v) + (f & (1 << b) - 1)];
                                continue t
                            }
                            for (w = 65535 & v, b &= 15, b && (p < b && (f += O[r++] << p, p += 8), w += f & (1 << b) - 1, f >>>= b, p -= b), p < 15 && (f += O[r++] << p, p += 8, f += O[r++] << p, p += 8), v = y[f & g];;) {
                                if (b = v >>> 24, f >>>= b, p -= b, b = v >>> 16 & 255, 16 & b) {
                                    if (k = 65535 & v, b &= 15, p < b && (f += O[r++] << p, p += 8, p < b && (f += O[r++] << p, p += 8)), k += f & (1 << b) - 1, k > s) {
                                        e.msg = "invalid distance too far back", j.mode = mr;
                                        break e
                                    }
                                    if (f >>>= b, p -= b, b = o - i, k > b) {
                                        if (b = k - b, b > c && j.sane) {
                                            e.msg = "invalid distance too far back", j.mode = mr;
                                            break e
                                        }
                                        if (_ = 0, S = d, 0 === u) {
                                            if (_ += l - b, b < w) {
                                                w -= b;
                                                do {
                                                    x[o++] = d[_++]
                                                } while (--b);
                                                _ = o - k, S = x
                                            }
                                        } else if (u < b) {
                                            if (_ += l + u - b, b -= u, b < w) {
                                                w -= b;
                                                do {
                                                    x[o++] = d[_++]
                                                } while (--b);
                                                if (_ = 0, u < w) {
                                                    b = u, w -= b;
                                                    do {
                                                        x[o++] = d[_++]
                                                    } while (--b);
                                                    _ = o - k, S = x
                                                }
                                            }
                                        } else if (_ += u - b, b < w) {
                                            w -= b;
                                            do {
                                                x[o++] = d[_++]
                                            } while (--b);
                                            _ = o - k, S = x
                                        }
                                        for (; w > 2;) x[o++] = S[_++], x[o++] = S[_++], x[o++] = S[_++], w -= 3;
                                        w && (x[o++] = S[_++], w > 1 && (x[o++] = S[_++]))
                                    } else {
                                        _ = o - k;
                                        do {
                                            x[o++] = x[_++], x[o++] = x[_++], x[o++] = x[_++], w -= 3
                                        } while (w > 2);
                                        w && (x[o++] = x[_++], w > 1 && (x[o++] = x[_++]))
                                    }
                                    break
                                }
                                if (64 & b) {
                                    e.msg = "invalid distance code", j.mode = mr;
                                    break e
                                }
                                v = y[(65535 & v) + (f & (1 << b) - 1)]
                            }
                        }
                        break
                    }
                } while (r < n && o < a);
                w = p >> 3, r -= w, p -= w << 3, f &= (1 << p) - 1, e.next_in = r, e.next_out = o, e.avail_in = r < n ? n - r + 5 : 5 - (r - n), e.avail_out = o < a ? a - o + 257 : 257 - (o - a), j.hold = f, j.bits = p
            };
            const vr = 15,
                br = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
                wr = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
                kr = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
                _r = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
            var Sr = (e, t, r, n, o, i, a, s) => {
                const l = s.bits;
                let c, u, d, f, p, h, y = 0,
                    m = 0,
                    g = 0,
                    v = 0,
                    b = 0,
                    w = 0,
                    k = 0,
                    _ = 0,
                    S = 0,
                    O = 0,
                    x = null;
                const j = new Uint16Array(16),
                    E = new Uint16Array(16);
                let C, I, P, M = null;
                for (y = 0; y <= vr; y++) j[y] = 0;
                for (m = 0; m < n; m++) j[t[r + m]]++;
                for (b = l, v = vr; v >= 1 && 0 === j[v]; v--);
                if (b > v && (b = v), 0 === v) return o[i++] = 20971520, o[i++] = 20971520, s.bits = 1, 0;
                for (g = 1; g < v && 0 === j[g]; g++);
                for (b < g && (b = g), _ = 1, y = 1; y <= vr; y++)
                    if (_ <<= 1, _ -= j[y], _ < 0) return -1;
                if (_ > 0 && (0 === e || 1 !== v)) return -1;
                for (E[1] = 0, y = 1; y < vr; y++) E[y + 1] = E[y] + j[y];
                for (m = 0; m < n; m++) 0 !== t[r + m] && (a[E[t[r + m]]++] = m);
                if (0 === e ? (x = M = a, h = 20) : 1 === e ? (x = br, M = wr, h = 257) : (x = kr, M = _r, h = 0), O = 0, m = 0, y = g, p = i, w = b, k = 0, d = -1, S = 1 << b, f = S - 1, 1 === e && S > 852 || 2 === e && S > 592) return 1;
                for (;;) {
                    C = y - k, a[m] + 1 < h ? (I = 0, P = a[m]) : a[m] >= h ? (I = M[a[m] - h], P = x[a[m] - h]) : (I = 96, P = 0), c = 1 << y - k, u = 1 << w, g = u;
                    do {
                        u -= c, o[p + (O >> k) + u] = C << 24 | I << 16 | P
                    } while (0 !== u);
                    for (c = 1 << y - 1; O & c;) c >>= 1;
                    if (0 !== c ? (O &= c - 1, O += c) : O = 0, m++, 0 === --j[y]) {
                        if (y === v) break;
                        y = t[r + a[m]]
                    }
                    if (y > b && (O & f) !== d) {
                        for (0 === k && (k = b), p += g, w = y - k, _ = 1 << w; w + k < v && (_ -= j[w + k], !(_ <= 0));) w++, _ <<= 1;
                        if (S += 1 << w, 1 === e && S > 852 || 2 === e && S > 592) return 1;
                        d = O & f, o[d] = b << 24 | w << 16 | p - i
                    }
                }
                return 0 !== O && (o[p + O] = y - k << 24 | 64 << 16), s.bits = b, 0
            };
            const {
                Z_FINISH: Or,
                Z_BLOCK: xr,
                Z_TREES: jr,
                Z_OK: Er,
                Z_STREAM_END: Cr,
                Z_NEED_DICT: Ir,
                Z_STREAM_ERROR: Pr,
                Z_DATA_ERROR: Mr,
                Z_MEM_ERROR: Dr,
                Z_BUF_ERROR: Br,
                Z_DEFLATED: Ar
            } = Qe, Tr = 16180, Nr = 16190, Hr = 16191, Rr = 16192, Lr = 16194, Fr = 16199, Vr = 16200, zr = 16206, $r = 16209, Wr = e => (e >>> 24 & 255) + (e >>> 8 & 65280) + ((65280 & e) << 8) + ((255 & e) << 24);

            function Gr() {
                this.strm = null, this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new Uint16Array(320), this.work = new Uint16Array(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0
            }
            const Ur = e => {
                    if (!e) return 1;
                    const t = e.state;
                    return !t || t.strm !== e || t.mode < Tr || t.mode > 16211 ? 1 : 0
                },
                qr = e => {
                    if (Ur(e)) return Pr;
                    const t = e.state;
                    return e.total_in = e.total_out = t.total = 0, e.msg = "", t.wrap && (e.adler = 1 & t.wrap), t.mode = Tr, t.last = 0, t.havedict = 0, t.flags = -1, t.dmax = 32768, t.head = null, t.hold = 0, t.bits = 0, t.lencode = t.lendyn = new Int32Array(852), t.distcode = t.distdyn = new Int32Array(592), t.sane = 1, t.back = -1, Er
                },
                Kr = e => {
                    if (Ur(e)) return Pr;
                    const t = e.state;
                    return t.wsize = 0, t.whave = 0, t.wnext = 0, qr(e)
                },
                Zr = (e, t) => {
                    let r;
                    if (Ur(e)) return Pr;
                    const n = e.state;
                    return t < 0 ? (r = 0, t = -t) : (r = 5 + (t >> 4), t < 48 && (t &= 15)), t && (t < 8 || t > 15) ? Pr : (null !== n.window && n.wbits !== t && (n.window = null), n.wrap = r, n.wbits = t, Kr(e))
                },
                Qr = (e, t) => {
                    if (!e) return Pr;
                    const r = new Gr;
                    e.state = r, r.strm = e, r.window = null, r.mode = Tr;
                    const n = Zr(e, t);
                    return n !== Er && (e.state = null), n
                };
            let Jr, Xr, Yr = !0;
            const en = e => {
                    if (Yr) {
                        Jr = new Int32Array(512), Xr = new Int32Array(32);
                        let t = 0;
                        for (; t < 144;) e.lens[t++] = 8;
                        for (; t < 256;) e.lens[t++] = 9;
                        for (; t < 280;) e.lens[t++] = 7;
                        for (; t < 288;) e.lens[t++] = 8;
                        for (Sr(1, e.lens, 0, 288, Jr, 0, e.work, {
                                bits: 9
                            }), t = 0; t < 32;) e.lens[t++] = 5;
                        Sr(2, e.lens, 0, 32, Xr, 0, e.work, {
                            bits: 5
                        }), Yr = !1
                    }
                    e.lencode = Jr, e.lenbits = 9, e.distcode = Xr, e.distbits = 5
                },
                tn = (e, t, r, n) => {
                    let o;
                    const i = e.state;
                    return null === i.window && (i.wsize = 1 << i.wbits, i.wnext = 0, i.whave = 0, i.window = new Uint8Array(i.wsize)), n >= i.wsize ? (i.window.set(t.subarray(r - i.wsize, r), 0), i.wnext = 0, i.whave = i.wsize) : (o = i.wsize - i.wnext, o > n && (o = n), i.window.set(t.subarray(r - n, r - n + o), i.wnext), (n -= o) ? (i.window.set(t.subarray(r - n, r), 0), i.wnext = n, i.whave = i.wsize) : (i.wnext += o, i.wnext === i.wsize && (i.wnext = 0), i.whave < i.wsize && (i.whave += o))), 0
                };
            var rn = {
                inflateReset: Kr,
                inflateReset2: Zr,
                inflateResetKeep: qr,
                inflateInit: e => Qr(e, 15),
                inflateInit2: Qr,
                inflate: (e, t) => {
                    let r, n, o, i, a, s, l, c, u, d, f, p, h, y, m, g, v, b, w, k, _, S, O = 0;
                    const x = new Uint8Array(4);
                    let j, E;
                    const C = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
                    if (Ur(e) || !e.output || !e.input && 0 !== e.avail_in) return Pr;
                    r = e.state, r.mode === Hr && (r.mode = Rr), a = e.next_out, o = e.output, l = e.avail_out, i = e.next_in, n = e.input, s = e.avail_in, c = r.hold, u = r.bits, d = s, f = l, S = Er;
                    e: for (;;) switch (r.mode) {
                        case Tr:
                            if (0 === r.wrap) {
                                r.mode = Rr;
                                break
                            }
                            for (; u < 16;) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            if (2 & r.wrap && 35615 === c) {
                                0 === r.wbits && (r.wbits = 15), r.check = 0, x[0] = 255 & c, x[1] = c >>> 8 & 255, r.check = Ke(r.check, x, 2, 0), c = 0, u = 0, r.mode = 16181;
                                break
                            }
                            if (r.head && (r.head.done = !1), !(1 & r.wrap) || (((255 & c) << 8) + (c >> 8)) % 31) {
                                e.msg = "incorrect header check", r.mode = $r;
                                break
                            }
                            if ((15 & c) !== Ar) {
                                e.msg = "unknown compression method", r.mode = $r;
                                break
                            }
                            if (c >>>= 4, u -= 4, _ = 8 + (15 & c), 0 === r.wbits && (r.wbits = _), _ > 15 || _ > r.wbits) {
                                e.msg = "invalid window size", r.mode = $r;
                                break
                            }
                            r.dmax = 1 << r.wbits, r.flags = 0, e.adler = r.check = 1, r.mode = 512 & c ? 16189 : Hr, c = 0, u = 0;
                            break;
                        case 16181:
                            for (; u < 16;) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            if (r.flags = c, (255 & r.flags) !== Ar) {
                                e.msg = "unknown compression method", r.mode = $r;
                                break
                            }
                            if (57344 & r.flags) {
                                e.msg = "unknown header flags set", r.mode = $r;
                                break
                            }
                            r.head && (r.head.text = c >> 8 & 1), 512 & r.flags && 4 & r.wrap && (x[0] = 255 & c, x[1] = c >>> 8 & 255, r.check = Ke(r.check, x, 2, 0)), c = 0, u = 0, r.mode = 16182;
                        case 16182:
                            for (; u < 32;) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            r.head && (r.head.time = c), 512 & r.flags && 4 & r.wrap && (x[0] = 255 & c, x[1] = c >>> 8 & 255, x[2] = c >>> 16 & 255, x[3] = c >>> 24 & 255, r.check = Ke(r.check, x, 4, 0)), c = 0, u = 0, r.mode = 16183;
                        case 16183:
                            for (; u < 16;) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            r.head && (r.head.xflags = 255 & c, r.head.os = c >> 8), 512 & r.flags && 4 & r.wrap && (x[0] = 255 & c, x[1] = c >>> 8 & 255, r.check = Ke(r.check, x, 2, 0)), c = 0, u = 0, r.mode = 16184;
                        case 16184:
                            if (1024 & r.flags) {
                                for (; u < 16;) {
                                    if (0 === s) break e;
                                    s--, c += n[i++] << u, u += 8
                                }
                                r.length = c, r.head && (r.head.extra_len = c), 512 & r.flags && 4 & r.wrap && (x[0] = 255 & c, x[1] = c >>> 8 & 255, r.check = Ke(r.check, x, 2, 0)), c = 0, u = 0
                            } else r.head && (r.head.extra = null);
                            r.mode = 16185;
                        case 16185:
                            if (1024 & r.flags && (p = r.length, p > s && (p = s), p && (r.head && (_ = r.head.extra_len - r.length, r.head.extra || (r.head.extra = new Uint8Array(r.head.extra_len)), r.head.extra.set(n.subarray(i, i + p), _)), 512 & r.flags && 4 & r.wrap && (r.check = Ke(r.check, n, p, i)), s -= p, i += p, r.length -= p), r.length)) break e;
                            r.length = 0, r.mode = 16186;
                        case 16186:
                            if (2048 & r.flags) {
                                if (0 === s) break e;
                                p = 0;
                                do {
                                    _ = n[i + p++], r.head && _ && r.length < 65536 && (r.head.name += String.fromCharCode(_))
                                } while (_ && p < s);
                                if (512 & r.flags && 4 & r.wrap && (r.check = Ke(r.check, n, p, i)), s -= p, i += p, _) break e
                            } else r.head && (r.head.name = null);
                            r.length = 0, r.mode = 16187;
                        case 16187:
                            if (4096 & r.flags) {
                                if (0 === s) break e;
                                p = 0;
                                do {
                                    _ = n[i + p++], r.head && _ && r.length < 65536 && (r.head.comment += String.fromCharCode(_))
                                } while (_ && p < s);
                                if (512 & r.flags && 4 & r.wrap && (r.check = Ke(r.check, n, p, i)), s -= p, i += p, _) break e
                            } else r.head && (r.head.comment = null);
                            r.mode = 16188;
                        case 16188:
                            if (512 & r.flags) {
                                for (; u < 16;) {
                                    if (0 === s) break e;
                                    s--, c += n[i++] << u, u += 8
                                }
                                if (4 & r.wrap && c !== (65535 & r.check)) {
                                    e.msg = "header crc mismatch", r.mode = $r;
                                    break
                                }
                                c = 0, u = 0
                            }
                            r.head && (r.head.hcrc = r.flags >> 9 & 1, r.head.done = !0), e.adler = r.check = 0, r.mode = Hr;
                            break;
                        case 16189:
                            for (; u < 32;) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            e.adler = r.check = Wr(c), c = 0, u = 0, r.mode = Nr;
                        case Nr:
                            if (0 === r.havedict) return e.next_out = a, e.avail_out = l, e.next_in = i, e.avail_in = s, r.hold = c, r.bits = u, Ir;
                            e.adler = r.check = 1, r.mode = Hr;
                        case Hr:
                            if (t === xr || t === jr) break e;
                        case Rr:
                            if (r.last) {
                                c >>>= 7 & u, u -= 7 & u, r.mode = zr;
                                break
                            }
                            for (; u < 3;) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            switch (r.last = 1 & c, c >>>= 1, u -= 1, 3 & c) {
                                case 0:
                                    r.mode = 16193;
                                    break;
                                case 1:
                                    if (en(r), r.mode = Fr, t === jr) {
                                        c >>>= 2, u -= 2;
                                        break e
                                    }
                                    break;
                                case 2:
                                    r.mode = 16196;
                                    break;
                                case 3:
                                    e.msg = "invalid block type", r.mode = $r
                            }
                            c >>>= 2, u -= 2;
                            break;
                        case 16193:
                            for (c >>>= 7 & u, u -= 7 & u; u < 32;) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            if ((65535 & c) != (c >>> 16 ^ 65535)) {
                                e.msg = "invalid stored block lengths", r.mode = $r;
                                break
                            }
                            if (r.length = 65535 & c, c = 0, u = 0, r.mode = Lr, t === jr) break e;
                        case Lr:
                            r.mode = 16195;
                        case 16195:
                            if (p = r.length, p) {
                                if (p > s && (p = s), p > l && (p = l), 0 === p) break e;
                                o.set(n.subarray(i, i + p), a), s -= p, i += p, l -= p, a += p, r.length -= p;
                                break
                            }
                            r.mode = Hr;
                            break;
                        case 16196:
                            for (; u < 14;) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            if (r.nlen = 257 + (31 & c), c >>>= 5, u -= 5, r.ndist = 1 + (31 & c), c >>>= 5, u -= 5, r.ncode = 4 + (15 & c), c >>>= 4, u -= 4, r.nlen > 286 || r.ndist > 30) {
                                e.msg = "too many length or distance symbols", r.mode = $r;
                                break
                            }
                            r.have = 0, r.mode = 16197;
                        case 16197:
                            for (; r.have < r.ncode;) {
                                for (; u < 3;) {
                                    if (0 === s) break e;
                                    s--, c += n[i++] << u, u += 8
                                }
                                r.lens[C[r.have++]] = 7 & c, c >>>= 3, u -= 3
                            }
                            for (; r.have < 19;) r.lens[C[r.have++]] = 0;
                            if (r.lencode = r.lendyn, r.lenbits = 7, j = {
                                    bits: r.lenbits
                                }, S = Sr(0, r.lens, 0, 19, r.lencode, 0, r.work, j), r.lenbits = j.bits, S) {
                                e.msg = "invalid code lengths set", r.mode = $r;
                                break
                            }
                            r.have = 0, r.mode = 16198;
                        case 16198:
                            for (; r.have < r.nlen + r.ndist;) {
                                for (; O = r.lencode[c & (1 << r.lenbits) - 1], m = O >>> 24, g = O >>> 16 & 255, v = 65535 & O, !(m <= u);) {
                                    if (0 === s) break e;
                                    s--, c += n[i++] << u, u += 8
                                }
                                if (v < 16) c >>>= m, u -= m, r.lens[r.have++] = v;
                                else {
                                    if (16 === v) {
                                        for (E = m + 2; u < E;) {
                                            if (0 === s) break e;
                                            s--, c += n[i++] << u, u += 8
                                        }
                                        if (c >>>= m, u -= m, 0 === r.have) {
                                            e.msg = "invalid bit length repeat", r.mode = $r;
                                            break
                                        }
                                        _ = r.lens[r.have - 1], p = 3 + (3 & c), c >>>= 2, u -= 2
                                    } else if (17 === v) {
                                        for (E = m + 3; u < E;) {
                                            if (0 === s) break e;
                                            s--, c += n[i++] << u, u += 8
                                        }
                                        c >>>= m, u -= m, _ = 0, p = 3 + (7 & c), c >>>= 3, u -= 3
                                    } else {
                                        for (E = m + 7; u < E;) {
                                            if (0 === s) break e;
                                            s--, c += n[i++] << u, u += 8
                                        }
                                        c >>>= m, u -= m, _ = 0, p = 11 + (127 & c), c >>>= 7, u -= 7
                                    }
                                    if (r.have + p > r.nlen + r.ndist) {
                                        e.msg = "invalid bit length repeat", r.mode = $r;
                                        break
                                    }
                                    for (; p--;) r.lens[r.have++] = _
                                }
                            }
                            if (r.mode === $r) break;
                            if (0 === r.lens[256]) {
                                e.msg = "invalid code -- missing end-of-block", r.mode = $r;
                                break
                            }
                            if (r.lenbits = 9, j = {
                                    bits: r.lenbits
                                }, S = Sr(1, r.lens, 0, r.nlen, r.lencode, 0, r.work, j), r.lenbits = j.bits, S) {
                                e.msg = "invalid literal/lengths set", r.mode = $r;
                                break
                            }
                            if (r.distbits = 6, r.distcode = r.distdyn, j = {
                                    bits: r.distbits
                                }, S = Sr(2, r.lens, r.nlen, r.ndist, r.distcode, 0, r.work, j), r.distbits = j.bits, S) {
                                e.msg = "invalid distances set", r.mode = $r;
                                break
                            }
                            if (r.mode = Fr, t === jr) break e;
                        case Fr:
                            r.mode = Vr;
                        case Vr:
                            if (s >= 6 && l >= 258) {
                                e.next_out = a, e.avail_out = l, e.next_in = i, e.avail_in = s, r.hold = c, r.bits = u, gr(e, f), a = e.next_out, o = e.output, l = e.avail_out, i = e.next_in, n = e.input, s = e.avail_in, c = r.hold, u = r.bits, r.mode === Hr && (r.back = -1);
                                break
                            }
                            for (r.back = 0; O = r.lencode[c & (1 << r.lenbits) - 1], m = O >>> 24, g = O >>> 16 & 255, v = 65535 & O, !(m <= u);) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            if (g && !(240 & g)) {
                                for (b = m, w = g, k = v; O = r.lencode[k + ((c & (1 << b + w) - 1) >> b)], m = O >>> 24, g = O >>> 16 & 255, v = 65535 & O, !(b + m <= u);) {
                                    if (0 === s) break e;
                                    s--, c += n[i++] << u, u += 8
                                }
                                c >>>= b, u -= b, r.back += b
                            }
                            if (c >>>= m, u -= m, r.back += m, r.length = v, 0 === g) {
                                r.mode = 16205;
                                break
                            }
                            if (32 & g) {
                                r.back = -1, r.mode = Hr;
                                break
                            }
                            if (64 & g) {
                                e.msg = "invalid literal/length code", r.mode = $r;
                                break
                            }
                            r.extra = 15 & g, r.mode = 16201;
                        case 16201:
                            if (r.extra) {
                                for (E = r.extra; u < E;) {
                                    if (0 === s) break e;
                                    s--, c += n[i++] << u, u += 8
                                }
                                r.length += c & (1 << r.extra) - 1, c >>>= r.extra, u -= r.extra, r.back += r.extra
                            }
                            r.was = r.length, r.mode = 16202;
                        case 16202:
                            for (; O = r.distcode[c & (1 << r.distbits) - 1], m = O >>> 24, g = O >>> 16 & 255, v = 65535 & O, !(m <= u);) {
                                if (0 === s) break e;
                                s--, c += n[i++] << u, u += 8
                            }
                            if (!(240 & g)) {
                                for (b = m, w = g, k = v; O = r.distcode[k + ((c & (1 << b + w) - 1) >> b)], m = O >>> 24, g = O >>> 16 & 255, v = 65535 & O, !(b + m <= u);) {
                                    if (0 === s) break e;
                                    s--, c += n[i++] << u, u += 8
                                }
                                c >>>= b, u -= b, r.back += b
                            }
                            if (c >>>= m, u -= m, r.back += m, 64 & g) {
                                e.msg = "invalid distance code", r.mode = $r;
                                break
                            }
                            r.offset = v, r.extra = 15 & g, r.mode = 16203;
                        case 16203:
                            if (r.extra) {
                                for (E = r.extra; u < E;) {
                                    if (0 === s) break e;
                                    s--, c += n[i++] << u, u += 8
                                }
                                r.offset += c & (1 << r.extra) - 1, c >>>= r.extra, u -= r.extra, r.back += r.extra
                            }
                            if (r.offset > r.dmax) {
                                e.msg = "invalid distance too far back", r.mode = $r;
                                break
                            }
                            r.mode = 16204;
                        case 16204:
                            if (0 === l) break e;
                            if (p = f - l, r.offset > p) {
                                if (p = r.offset - p, p > r.whave && r.sane) {
                                    e.msg = "invalid distance too far back", r.mode = $r;
                                    break
                                }
                                p > r.wnext ? (p -= r.wnext, h = r.wsize - p) : h = r.wnext - p, p > r.length && (p = r.length), y = r.window
                            } else y = o, h = a - r.offset, p = r.length;
                            p > l && (p = l), l -= p, r.length -= p;
                            do {
                                o[a++] = y[h++]
                            } while (--p);
                            0 === r.length && (r.mode = Vr);
                            break;
                        case 16205:
                            if (0 === l) break e;
                            o[a++] = r.length, l--, r.mode = Vr;
                            break;
                        case zr:
                            if (r.wrap) {
                                for (; u < 32;) {
                                    if (0 === s) break e;
                                    s--, c |= n[i++] << u, u += 8
                                }
                                if (f -= l, e.total_out += f, r.total += f, 4 & r.wrap && f && (e.adler = r.check = r.flags ? Ke(r.check, o, f, a - f) : Ue(r.check, o, f, a - f)), f = l, 4 & r.wrap && (r.flags ? c : Wr(c)) !== r.check) {
                                    e.msg = "incorrect data check", r.mode = $r;
                                    break
                                }
                                c = 0, u = 0
                            }
                            r.mode = 16207;
                        case 16207:
                            if (r.wrap && r.flags) {
                                for (; u < 32;) {
                                    if (0 === s) break e;
                                    s--, c += n[i++] << u, u += 8
                                }
                                if (4 & r.wrap && c !== (4294967295 & r.total)) {
                                    e.msg = "incorrect length check", r.mode = $r;
                                    break
                                }
                                c = 0, u = 0
                            }
                            r.mode = 16208;
                        case 16208:
                            S = Cr;
                            break e;
                        case $r:
                            S = Mr;
                            break e;
                        case 16210:
                            return Dr;
                        default:
                            return Pr
                    }
                    return e.next_out = a, e.avail_out = l, e.next_in = i, e.avail_in = s, r.hold = c, r.bits = u, (r.wsize || f !== e.avail_out && r.mode < $r && (r.mode < zr || t !== Or)) && tn(e, e.output, e.next_out, f - e.avail_out), d -= e.avail_in, f -= e.avail_out, e.total_in += d, e.total_out += f, r.total += f, 4 & r.wrap && f && (e.adler = r.check = r.flags ? Ke(r.check, o, f, e.next_out - f) : Ue(r.check, o, f, e.next_out - f)), e.data_type = r.bits + (r.last ? 64 : 0) + (r.mode === Hr ? 128 : 0) + (r.mode === Fr || r.mode === Lr ? 256 : 0), (0 === d && 0 === f || t === Or) && S === Er && (S = Br), S
                },
                inflateEnd: e => {
                    if (Ur(e)) return Pr;
                    let t = e.state;
                    return t.window && (t.window = null), e.state = null, Er
                },
                inflateGetHeader: (e, t) => {
                    if (Ur(e)) return Pr;
                    const r = e.state;
                    return 2 & r.wrap ? (r.head = t, t.done = !1, Er) : Pr
                },
                inflateSetDictionary: (e, t) => {
                    const r = t.length;
                    let n, o, i;
                    return Ur(e) ? Pr : (n = e.state, 0 !== n.wrap && n.mode !== Nr ? Pr : n.mode === Nr && (o = 1, o = Ue(o, t, r, 0), o !== n.check) ? Mr : (i = tn(e, t, r, r), i ? (n.mode = 16210, Dr) : (n.havedict = 1, Er)))
                },
                inflateInfo: "pako inflate (from Nodeca project)"
            };
            var nn = function() {
                this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1
            };
            const on = Object.prototype.toString,
                {
                    Z_NO_FLUSH: an,
                    Z_FINISH: sn,
                    Z_OK: ln,
                    Z_STREAM_END: cn,
                    Z_NEED_DICT: un,
                    Z_STREAM_ERROR: dn,
                    Z_DATA_ERROR: fn,
                    Z_MEM_ERROR: pn
                } = Qe;

            function hn(e) {
                this.options = Zt({
                    chunkSize: 65536,
                    windowBits: 15,
                    to: ""
                }, e || {});
                const t = this.options;
                t.raw && t.windowBits >= 0 && t.windowBits < 16 && (t.windowBits = -t.windowBits, 0 === t.windowBits && (t.windowBits = -15)), !(t.windowBits >= 0 && t.windowBits < 16) || e && e.windowBits || (t.windowBits += 32), t.windowBits > 15 && t.windowBits < 48 && (15 & t.windowBits || (t.windowBits |= 15)), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new rr, this.strm.avail_out = 0;
                let r = rn.inflateInit2(this.strm, t.windowBits);
                if (r !== ln) throw new Error(Ze[r]);
                if (this.header = new nn, rn.inflateGetHeader(this.strm, this.header), t.dictionary && ("string" == typeof t.dictionary ? t.dictionary = Yt(t.dictionary) : "[object ArrayBuffer]" === on.call(t.dictionary) && (t.dictionary = new Uint8Array(t.dictionary)), t.raw && (r = rn.inflateSetDictionary(this.strm, t.dictionary), r !== ln))) throw new Error(Ze[r])
            }

            function yn(e, t) {
                const r = new hn(t);
                if (r.push(e), r.err) throw r.msg || Ze[r.err];
                return r.result
            }
            hn.prototype.push = function(e, t) {
                const r = this.strm,
                    n = this.options.chunkSize,
                    o = this.options.dictionary;
                let i, a, s;
                if (this.ended) return !1;
                for (a = t === ~~t ? t : !0 === t ? sn : an, "[object ArrayBuffer]" === on.call(e) ? r.input = new Uint8Array(e) : r.input = e, r.next_in = 0, r.avail_in = r.input.length;;) {
                    for (0 === r.avail_out && (r.output = new Uint8Array(n), r.next_out = 0, r.avail_out = n), i = rn.inflate(r, a), i === un && o && (i = rn.inflateSetDictionary(r, o), i === ln ? i = rn.inflate(r, a) : i === fn && (i = un)); r.avail_in > 0 && i === cn && r.state.wrap > 0 && 0 !== e[r.next_in];) rn.inflateReset(r), i = rn.inflate(r, a);
                    switch (i) {
                        case dn:
                        case fn:
                        case un:
                        case pn:
                            return this.onEnd(i), this.ended = !0, !1
                    }
                    if (s = r.avail_out, r.next_out && (0 === r.avail_out || i === cn))
                        if ("string" === this.options.to) {
                            let e = tr(r.output, r.next_out),
                                t = r.next_out - e,
                                o = er(r.output, e);
                            r.next_out = t, r.avail_out = n - t, t && r.output.set(r.output.subarray(e, e + t), 0), this.onData(o)
                        } else this.onData(r.output.length === r.next_out ? r.output : r.output.subarray(0, r.next_out));
                    if (i !== ln || 0 !== s) {
                        if (i === cn) return i = rn.inflateEnd(this.strm), this.onEnd(i), this.ended = !0, !0;
                        if (0 === r.avail_in) break
                    }
                }
                return !0
            }, hn.prototype.onData = function(e) {
                this.chunks.push(e)
            }, hn.prototype.onEnd = function(e) {
                e === ln && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = Qt(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg
            };
            var mn = {
                Inflate: hn,
                inflate: yn,
                inflateRaw: function(e, t) {
                    return (t = t || {}).raw = !0, yn(e, t)
                },
                ungzip: yn,
                constants: Qe
            };
            const {
                Deflate: gn,
                deflate: vn,
                deflateRaw: bn,
                gzip: wn
            } = yr, {
                Inflate: kn,
                inflate: _n,
                inflateRaw: Sn,
                ungzip: On
            } = mn;
            var xn = bn,
                jn = Sn;

            function En(e) {
                return En = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, En(e)
            }

            function Cn(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, In(n.key), n)
                }
            }

            function In(e) {
                var t = function(e, t) {
                    if ("object" != En(e) || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != En(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == En(t) ? t : t + ""
            }
            var Pn = function() {
                return e = function e() {
                    ! function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, e)
                }, r = [{
                    key: "write",
                    value: function(e) {
                        var t = e.byteLength || e.length,
                            r = [];
                        do {
                            var n = 127 & t;
                            (t >>= 7) > 0 && (n |= 128), r.push(n)
                        } while (t > 0);
                        t = e.byteLength || e.length;
                        var o = new Uint8Array(r.length + t);
                        return o.set(r, 0), o.set(e, r.length), o.buffer
                    }
                }, {
                    key: "parse",
                    value: function(e) {
                        for (var t = [], r = new Uint8Array(e), n = [0, 7, 14, 21, 28], o = 0; o < e.byteLength;) {
                            var i = 0,
                                a = 0,
                                s = void 0;
                            do {
                                a |= (127 & (s = r[o + i])) << n[i], i++
                            } while (i < Math.min(5, e.byteLength - o) && 128 & s);
                            if (128 & s && i < 5) throw new Error("Cannot read message size.");
                            if (5 === i && s > 7) throw new Error("Messages bigger than 2GB are not supported.");
                            if (!(r.byteLength >= o + i + a)) throw new Error("Incomplete message.");
                            t.push(r.slice ? r.slice(o + i, o + i + a) : r.subarray(o + i, o + i + a)), o = o + i + a
                        }
                        return t
                    }
                }], (t = null) && Cn(e.prototype, t), r && Cn(e, r), Object.defineProperty(e, "prototype", {
                    writable: !1
                }), e;
                var e, t, r
            }();

            function Mn(e) {
                return Mn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Mn(e)
            }

            function Dn(e) {
                return function(e) {
                    if (Array.isArray(e)) return An(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Bn(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Bn(e, t) {
                if (e) {
                    if ("string" == typeof e) return An(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? An(e, t) : void 0
                }
            }

            function An(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function Tn(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Rn(n.key), n)
                }
            }

            function Nn(e, t, r) {
                (function(e, t) {
                    if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
                })(e, t), t.set(e, r)
            }

            function Hn(e, t, r) {
                return (t = Rn(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Rn(e) {
                var t = function(e, t) {
                    if ("object" != Mn(e) || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != Mn(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == Mn(t) ? t : t + ""
            }

            function Ln(e, t) {
                return e.get(function(e, t, r) {
                    if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : r;
                    throw new TypeError("Private element is not present on this object")
                }(e, t))
            }
            var Fn = new WeakMap,
                Vn = function() {
                    return e = function e() {
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), Hn(this, "name", "cjson"), Hn(this, "version", 1), Hn(this, "transferFormat", te.Binary), Nn(this, Fn, new JsonHubProtocol)
                    }, t = [{
                        key: "parseMessages",
                        value: function(e, t) {
                            var r, n = [],
                                o = function(e, t) {
                                    var r = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                                    if (!r) {
                                        if (Array.isArray(e) || (r = Bn(e)) || t && e && "number" == typeof e.length) {
                                            r && (e = r);
                                            var n = 0,
                                                o = function() {};
                                            return {
                                                s: o,
                                                n: function() {
                                                    return n >= e.length ? {
                                                        done: !0
                                                    } : {
                                                        done: !1,
                                                        value: e[n++]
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
                                            r = r.call(e)
                                        },
                                        n: function() {
                                            var e = r.next();
                                            return a = e.done, e
                                        },
                                        e: function(e) {
                                            s = !0, i = e
                                        },
                                        f: function() {
                                            try {
                                                a || null == r.return || r.return()
                                            } finally {
                                                if (s) throw i
                                            }
                                        }
                                    }
                                }(Pn.parse(e));
                            try {
                                for (o.s(); !(r = o.n()).done;) {
                                    var i = r.value,
                                        a = jn(i, {
                                            to: "string"
                                        });
                                    n.push.apply(n, Dn(Ln(Fn, this).parseMessages(a, t)))
                                }
                            } catch (xt) {
                                o.e(xt)
                            } finally {
                                o.f()
                            }
                            return n
                        }
                    }, {
                        key: "writeMessage",
                        value: function(e) {
                            var t = Ln(Fn, this).writeMessage(e),
                                r = xn(t);
                            return Pn.write(r)
                        }
                    }], t && Tn(e.prototype, t), r && Tn(e, r), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, t, r
                }();

            function zn(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function $n(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? zn(Object(r), !0).forEach(function(t) {
                        uo(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : zn(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Wn(e) {
                return Wn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Wn(e)
            }

            function Gn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Un(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Un(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Un(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function qn() {
                var e, t, r = "function" == typeof Symbol ? Symbol : {},
                    n = r.iterator || "@@iterator",
                    o = r.toStringTag || "@@toStringTag";

                function i(r, n, o, i) {
                    var l = n && n.prototype instanceof s ? n : s,
                        c = Object.create(l.prototype);
                    return Kn(c, "_invoke", function(r, n, o) {
                        var i, s, l, c = 0,
                            u = o || [],
                            d = !1,
                            f = {
                                p: 0,
                                n: 0,
                                v: e,
                                a: p,
                                f: p.bind(e, 4),
                                d: function(t, r) {
                                    return i = t, s = 0, l = e, f.n = r, a
                                }
                            };

                        function p(r, n) {
                            for (s = r, l = n, t = 0; !d && c && !o && t < u.length; t++) {
                                var o, i = u[t],
                                    p = f.p,
                                    h = i[2];
                                r > 3 ? (o = h === n) && (l = i[(s = i[4]) ? 5 : (s = 3, 3)], i[4] = i[5] = e) : i[0] <= p && ((o = r < 2 && p < i[1]) ? (s = 0, f.v = n, f.n = i[1]) : p < h && (o = r < 3 || i[0] > n || n > h) && (i[4] = r, i[5] = n, f.n = h, s = 0))
                            }
                            if (o || r > 1) return a;
                            throw d = !0, n
                        }
                        return function(o, u, h) {
                            if (c > 1) throw TypeError("Generator is already running");
                            for (d && 1 === u && p(u, h), s = u, l = h;
                                (t = s < 2 ? e : l) || !d;) {
                                i || (s ? s < 3 ? (s > 1 && (f.n = -1), p(s, l)) : f.n = l : f.v = l);
                                try {
                                    if (c = 2, i) {
                                        if (s || (o = "next"), t = i[o]) {
                                            if (!(t = t.call(i, l))) throw TypeError("iterator result is not an object");
                                            if (!t.done) return t;
                                            l = t.value, s < 2 && (s = 0)
                                        } else 1 === s && (t = i.return) && t.call(i), s < 2 && (l = TypeError("The iterator does not provide a '" + o + "' method"), s = 1);
                                        i = e
                                    } else if ((t = (d = f.n < 0) ? l : r.call(n, f)) !== a) break
                                } catch (t) {
                                    i = e, s = 1, l = t
                                } finally {
                                    c = 1
                                }
                            }
                            return {
                                value: t,
                                done: d
                            }
                        }
                    }(r, o, i), !0), c
                }
                var a = {};

                function s() {}

                function l() {}

                function c() {}
                t = Object.getPrototypeOf;
                var u = [][n] ? t(t([][n]())) : (Kn(t = {}, n, function() {
                        return this
                    }), t),
                    d = c.prototype = s.prototype = Object.create(u);

                function f(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, c) : (e.__proto__ = c, Kn(e, o, "GeneratorFunction")), e.prototype = Object.create(d), e
                }
                return l.prototype = c, Kn(d, "constructor", c), Kn(c, "constructor", l), l.displayName = "GeneratorFunction", Kn(c, o, "GeneratorFunction"), Kn(d), Kn(d, o, "Generator"), Kn(d, n, function() {
                    return this
                }), Kn(d, "toString", function() {
                    return "[object Generator]"
                }), (qn = function() {
                    return {
                        w: i,
                        m: f
                    }
                })()
            }

            function Kn(e, t, r, n) {
                var o = Object.defineProperty;
                try {
                    o({}, "", {})
                } catch (e) {
                    o = 0
                }
                Kn = function(e, t, r, n) {
                    if (t) o ? o(e, t, {
                        value: r,
                        enumerable: !n,
                        configurable: !n,
                        writable: !n
                    }) : e[t] = r;
                    else {
                        var i = function(t, r) {
                            Kn(e, t, function(e) {
                                return this._invoke(t, r, e)
                            })
                        };
                        i("next", 0), i("throw", 1), i("return", 2)
                    }
                }, Kn(e, t, r, n)
            }

            function Zn(e, t, r) {
                Qn(e, t), t.set(e, r)
            }

            function Qn(e, t) {
                if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
            }

            function Jn(e, t) {
                return e.get(Yn(e, t))
            }

            function Xn(e, t, r) {
                return e.set(Yn(e, t), r), r
            }

            function Yn(e, t, r) {
                if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : r;
                throw new TypeError("Private element is not present on this object")
            }

            function eo(e, t, r, n, o, i, a) {
                try {
                    var s = e[i](a),
                        l = s.value
                } catch (e) {
                    return void r(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(n, o)
            }

            function to(e) {
                return function() {
                    var t = this,
                        r = arguments;
                    return new Promise(function(n, o) {
                        var i = e.apply(t, r);

                        function a(e) {
                            eo(i, n, o, a, s, "next", e)
                        }

                        function s(e) {
                            eo(i, n, o, a, s, "throw", e)
                        }
                        a(void 0)
                    })
                }
            }

            function ro(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, fo(n.key), n)
                }
            }

            function no(e, t, r) {
                return t && ro(e.prototype, t), r && ro(e, r), Object.defineProperty(e, "prototype", {
                    writable: !1
                }), e
            }

            function oo(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function io(e, t, r) {
                return t = co(t),
                    function(e, t) {
                        if (t && ("object" == Wn(t) || "function" == typeof t)) return t;
                        if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                        return function(e) {
                            if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                            return e
                        }(e)
                    }(e, so() ? Reflect.construct(t, r || [], co(e).constructor) : t.apply(e, r))
            }

            function ao(e) {
                var t = "function" == typeof Map ? new Map : void 0;
                return ao = function(e) {
                    if (null === e || ! function(e) {
                            try {
                                return -1 !== Function.toString.call(e).indexOf("[native code]")
                            } catch (t) {
                                return "function" == typeof e
                            }
                        }(e)) return e;
                    if ("function" != typeof e) throw new TypeError("Super expression must either be null or a function");
                    if (void 0 !== t) {
                        if (t.has(e)) return t.get(e);
                        t.set(e, r)
                    }

                    function r() {
                        return function(e, t, r) {
                            if (so()) return Reflect.construct.apply(null, arguments);
                            var n = [null];
                            n.push.apply(n, t);
                            var o = new(e.bind.apply(e, n));
                            return r && lo(o, r.prototype), o
                        }(e, arguments, co(this).constructor)
                    }
                    return r.prototype = Object.create(e.prototype, {
                        constructor: {
                            value: r,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), lo(r, e)
                }, ao(e)
            }

            function so() {
                try {
                    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
                } catch (e) {}
                return (so = function() {
                    return !!e
                })()
            }

            function lo(e, t) {
                return lo = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                }, lo(e, t)
            }

            function co(e) {
                return co = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                }, co(e)
            }

            function uo(e, t, r) {
                return (t = fo(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function fo(e) {
                var t = function(e, t) {
                    if ("object" != Wn(e) || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != Wn(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == Wn(t) ? t : t + ""
            }
            var po = 0,
                ho = 1,
                yo = 2,
                mo = 3,
                go = uo(uo(uo(uo({}, po, "No hub connection by url provided"), ho, "Hub connection is unavailable"), yo, "Hub connection start has failed"), mo, "Hub connection retry has failed"),
                vo = function(e) {
                    function t(e) {
                        var r;
                        return oo(this, t), (r = io(this, t, [go[e]])).type = e, r.name = "HubError", r
                    }
                    return function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(e, "prototype", {
                            writable: !1
                        }), t && lo(e, t)
                    }(t, e), no(t)
                }(ao(Error));

            function bo(e) {
                return wo.apply(this, arguments)
            }

            function wo() {
                return (wo = to(qn().m(function e(t) {
                    var r, n;
                    return qn().w(function(e) {
                        for (;;) switch (e.n) {
                            case 0:
                                return e.p = 0, e.n = 1, t;
                            case 1:
                                return r = e.v, e.a(2, [null, r]);
                            case 2:
                                return e.p = 2, n = e.v, e.a(2, [n instanceof Error ? n : new Error(String(n)), null])
                        }
                    }, e, null, [
                        [0, 2]
                    ])
                }))).apply(this, arguments)
            }
            var ko = new(function() {
                    return no(function e() {
                        var t = this;
                        oo(this, e), uo(this, "accessToken", ""), uo(this, "connections", new Map), a.Bt.sub("onUserTokenChange", function(e) {
                            var r = e.accessToken;
                            t.accessToken = r
                        });
                        var r = function() {
                            t.connections.forEach(function(e) {
                                e.stop()
                            })
                        };
                        window.onbeforeunload = r, a.Bt.sub("onStopConnections", r), a.Bt.sub("onUserSignOut", function() {
                            r(), t.accessToken = ""
                        })
                    }, [{
                        key: "getConnection",
                        value: function(e, t) {
                            var r = this,
                                n = e(),
                                o = this.connections.get(n);
                            if (o) return o;
                            if (!this.accessToken) return null;
                            var i = (new HubConnectionBuilder).withUrl(n, {
                                accessTokenFactory: function() {
                                    return r.accessToken
                                },
                                transport: ee.WebSockets
                            }).withAutomaticReconnect([0, 1e3, 3e3, 5e3]).configureLogging($.Debug);
                            "cjson" === t && i.withHubProtocol(new Vn);
                            var a = i.build();
                            return this.connections.set(n, a), a
                        }
                    }])
                }()),
                _o = new WeakMap,
                So = new WeakMap,
                Oo = new WeakMap,
                xo = new WeakMap,
                jo = new WeakMap,
                Eo = new WeakMap,
                Co = new WeakSet,
                Io = new WeakMap,
                Po = function() {
                    return no(function e(t) {
                        var r, n, o = this;
                        oo(this, e), Qn(r = this, n = Co), n.add(r), Zn(this, _o, null), Zn(this, So, ie.i.culture), Zn(this, Oo, !1), Zn(this, xo, 0), Zn(this, jo, !1), Zn(this, Eo, void 0), Zn(this, Io, function() {
                            var e = to(qn().m(function e(t) {
                                var r, n, i;
                                return qn().w(function(e) {
                                    for (;;) switch (e.n) {
                                        case 0:
                                            if (r = Jn(Eo, o).change.validate(t), n = r.unavailable, i = r.ok, !n) {
                                                e.n = 1;
                                                break
                                            }
                                            return Jn(Eo, o).onError(new vo(ho)), e.a(2);
                                        case 1:
                                            if (i) {
                                                e.n = 2;
                                                break
                                            }
                                            return e.a(2);
                                        case 2:
                                            Jn(Eo, o).change.onResponse(t);
                                        case 3:
                                            return e.a(2)
                                    }
                                }, e)
                            }));
                            return function(t) {
                                return e.apply(this, arguments)
                            }
                        }()), Xn(Eo, this, t), a.Bt.sub("onCultureChange", function() {
                            var e = to(qn().m(function e(t) {
                                var r;
                                return qn().w(function(e) {
                                    for (;;) switch (e.n) {
                                        case 0:
                                            if (r = t.culture, Jn(Oo, o)) {
                                                e.n = 1;
                                                break
                                            }
                                            return e.a(2);
                                        case 1:
                                            return e.n = 2, o.stop();
                                        case 2:
                                            return Xn(So, o, r), e.n = 3, o.start();
                                        case 3:
                                            return e.a(2)
                                    }
                                }, e)
                            }));
                            return function(t) {
                                return e.apply(this, arguments)
                            }
                        }())
                    }, [{
                        key: "scheduleRestart",
                        value: function(e) {
                            var t = this;
                            console.log("[".concat((new Date).toISOString(), "] Debug: Restart scheduled in ").concat(e, "ms")), Xn(xo, this, window.setTimeout(to(qn().m(function e() {
                                return qn().w(function(e) {
                                    for (;;) switch (e.n) {
                                        case 0:
                                            return window.clearTimeout(Jn(xo, t)), e.n = 1, t.start();
                                        case 1:
                                            return e.a(2)
                                    }
                                }, e)
                            })), e))
                        }
                    }, {
                        key: "start",
                        value: (t = to(qn().m(function e() {
                            var t, r, n, o, i, a, s, l, c, u, d = this;
                            return qn().w(function(e) {
                                for (;;) switch (e.n) {
                                    case 0:
                                        if (t = ko.getConnection(Jn(Eo, this).getHubUrl, Jn(Eo, this).protocol)) {
                                            e.n = 1;
                                            break
                                        }
                                        return Jn(Eo, this).onError(new vo(po)), e.a(2);
                                    case 1:
                                        if (t.state !== ne.Disconnected) {
                                            e.n = 3;
                                            break
                                        }
                                        return e.n = 2, bo(t.start());
                                    case 2:
                                        if (r = e.v, !Gn(r, 1)[0]) {
                                            e.n = 3;
                                            break
                                        }
                                        return Jn(Eo, this).onError(new vo(yo)), e.a(2);
                                    case 3:
                                        return e.n = 4, Yn(Co, this, Ao).call(this, t);
                                    case 4:
                                        return Jn(Eo, this).onConnected(), console.log("[".concat((new Date).toISOString(), "] Debug: Invoke ").concat(Jn(Eo, this).subscribe.method)), e.n = 5, bo(t.invoke(Jn(Eo, this).subscribe.method, Yn(Co, this, Mo).call(this, Jn(Eo, this).subscribe.getPayload())));
                                    case 5:
                                        if (n = e.v, o = Gn(n, 2), i = o[0], a = o[1], !i) {
                                            e.n = 6;
                                            break
                                        }
                                        return Jn(Eo, this).onError(i), e.a(2);
                                    case 6:
                                        if (s = Jn(Eo, this).subscribe.validate(a), l = s.unavailable, c = s.ok, !l) {
                                            e.n = 7;
                                            break
                                        }
                                        return Jn(Eo, this).onError(new vo(ho)), e.a(2);
                                    case 7:
                                        if (c) {
                                            e.n = 8;
                                            break
                                        }
                                        return e.a(2);
                                    case 8:
                                        Jn(Eo, this).subscribe.onResponse(a), t.on(Yn(Co, this, Do).call(this, Jn(Eo, this).change.method, Jn(Eo, this).change.getPayload()), Jn(Io, this)), Xn(Oo, this, !0), u = Symbol("connectionId"), Xn(_o, this, u), t.onreconnecting(function() {
                                            Xn(jo, d, !0)
                                        }), t.onclose(function() {
                                            Jn(jo, d) && Jn(_o, d) === u && (Xn(jo, d, !1), Jn(Eo, d).onError(new vo(mo)))
                                        }), t.onreconnected(function() {
                                            Jn(Oo, d) && Jn(_o, d) === u && (Xn(jo, d, !1), d.start())
                                        });
                                    case 9:
                                        return e.a(2)
                                }
                            }, e, this)
                        })), function() {
                            return t.apply(this, arguments)
                        })
                    }, {
                        key: "stop",
                        value: (e = to(qn().m(function e() {
                            var t;
                            return qn().w(function(e) {
                                for (;;) switch (e.n) {
                                    case 0:
                                        if (Jn(Oo, this)) {
                                            e.n = 1;
                                            break
                                        }
                                        return Yn(Co, this, To).call(this), e.a(2);
                                    case 1:
                                        if (t = ko.getConnection(Jn(Eo, this).getHubUrl, Jn(Eo, this).protocol)) {
                                            e.n = 2;
                                            break
                                        }
                                        return e.a(2);
                                    case 2:
                                        if (Yn(Co, this, Bo).call(this, t)) {
                                            e.n = 3;
                                            break
                                        }
                                        return Yn(Co, this, To).call(this), e.a(2);
                                    case 3:
                                        return t.off(Yn(Co, this, Do).call(this, Jn(Eo, this).change.method, Jn(Eo, this).change.getPayload()), Jn(Io, this)), console.log("[".concat((new Date).toISOString(), "] Debug: Invoke ").concat(Jn(Eo, this).unsubscribe.method)), e.n = 4, t.invoke(Jn(Eo, this).unsubscribe.method, Yn(Co, this, Mo).call(this, Jn(Eo, this).unsubscribe.getPayload()));
                                    case 4:
                                        Yn(Co, this, To).call(this);
                                    case 5:
                                        return e.a(2)
                                }
                            }, e, this)
                        })), function() {
                            return e.apply(this, arguments)
                        })
                    }]);
                    var e, t
                }();

            function Mo(e) {
                return $n($n({}, e), {}, {
                    integration: ie.i.integration,
                    culture: Jn(So, this),
                    numFormat: ie.i.numFormat
                })
            }

            function Do(e, t) {
                return "".concat(String(e), "_").concat(Object.values(Yn(Co, this, Mo).call(this, t)).join("_"))
            }

            function Bo(e) {
                return e.state === ne.Connected
            }

            function Ao(e) {
                var t = this;
                return new Promise(function(r) {
                    Yn(Co, t, Bo).call(t, e) && r();
                    var n = setInterval(function() {
                        Yn(Co, t, Bo).call(t, e) && (clearInterval(n), r())
                    }, 100)
                })
            }

            function To() {
                console.log("[".concat((new Date).toISOString(), "] Debug: Stop hub")), Xn(Oo, this, !1), Xn(jo, this, !1), Xn(_o, this, null), window.clearTimeout(Jn(xo, this)), Xn(xo, this, 0)
            }
            "http://localhost".replace(/\/+$/, "");
            var No = function(e) {
                return e[e.FullEvent = 0] = "FullEvent", e[e.EventDeleted = 1] = "EventDeleted", e[e.SocketsTemporarilyUnavailable = 2] = "SocketsTemporarilyUnavailable", e
            }({});
            var Ho = function(e) {
                return e[e.Ok = 0] = "Ok", e[e.NotFound = 1] = "NotFound", e[e.ValidationError = 2] = "ValidationError", e[e.UnknownError = 3] = "UnknownError", e[e.SocketsTemporarilyUnavailable = 4] = "SocketsTemporarilyUnavailable", e
            }({});
            var Ro = r(17266);

            function Lo(e) {
                return Lo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Lo(e)
            }

            function Fo(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Vo(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Fo(Object(r), !0).forEach(function(t) {
                        zo(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Fo(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function zo(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Lo(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Lo(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Lo(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function $o(e) {
                return function(e) {
                    if (Array.isArray(e)) return Wo(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Wo(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Wo(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Wo(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function Go() {
                var e, t, r = "function" == typeof Symbol ? Symbol : {},
                    n = r.iterator || "@@iterator",
                    o = r.toStringTag || "@@toStringTag";

                function i(r, n, o, i) {
                    var l = n && n.prototype instanceof s ? n : s,
                        c = Object.create(l.prototype);
                    return Uo(c, "_invoke", function(r, n, o) {
                        var i, s, l, c = 0,
                            u = o || [],
                            d = !1,
                            f = {
                                p: 0,
                                n: 0,
                                v: e,
                                a: p,
                                f: p.bind(e, 4),
                                d: function(t, r) {
                                    return i = t, s = 0, l = e, f.n = r, a
                                }
                            };

                        function p(r, n) {
                            for (s = r, l = n, t = 0; !d && c && !o && t < u.length; t++) {
                                var o, i = u[t],
                                    p = f.p,
                                    h = i[2];
                                r > 3 ? (o = h === n) && (l = i[(s = i[4]) ? 5 : (s = 3, 3)], i[4] = i[5] = e) : i[0] <= p && ((o = r < 2 && p < i[1]) ? (s = 0, f.v = n, f.n = i[1]) : p < h && (o = r < 3 || i[0] > n || n > h) && (i[4] = r, i[5] = n, f.n = h, s = 0))
                            }
                            if (o || r > 1) return a;
                            throw d = !0, n
                        }
                        return function(o, u, h) {
                            if (c > 1) throw TypeError("Generator is already running");
                            for (d && 1 === u && p(u, h), s = u, l = h;
                                (t = s < 2 ? e : l) || !d;) {
                                i || (s ? s < 3 ? (s > 1 && (f.n = -1), p(s, l)) : f.n = l : f.v = l);
                                try {
                                    if (c = 2, i) {
                                        if (s || (o = "next"), t = i[o]) {
                                            if (!(t = t.call(i, l))) throw TypeError("iterator result is not an object");
                                            if (!t.done) return t;
                                            l = t.value, s < 2 && (s = 0)
                                        } else 1 === s && (t = i.return) && t.call(i), s < 2 && (l = TypeError("The iterator does not provide a '" + o + "' method"), s = 1);
                                        i = e
                                    } else if ((t = (d = f.n < 0) ? l : r.call(n, f)) !== a) break
                                } catch (t) {
                                    i = e, s = 1, l = t
                                } finally {
                                    c = 1
                                }
                            }
                            return {
                                value: t,
                                done: d
                            }
                        }
                    }(r, o, i), !0), c
                }
                var a = {};

                function s() {}

                function l() {}

                function c() {}
                t = Object.getPrototypeOf;
                var u = [][n] ? t(t([][n]())) : (Uo(t = {}, n, function() {
                        return this
                    }), t),
                    d = c.prototype = s.prototype = Object.create(u);

                function f(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, c) : (e.__proto__ = c, Uo(e, o, "GeneratorFunction")), e.prototype = Object.create(d), e
                }
                return l.prototype = c, Uo(d, "constructor", c), Uo(c, "constructor", l), l.displayName = "GeneratorFunction", Uo(c, o, "GeneratorFunction"), Uo(d), Uo(d, o, "Generator"), Uo(d, n, function() {
                    return this
                }), Uo(d, "toString", function() {
                    return "[object Generator]"
                }), (Go = function() {
                    return {
                        w: i,
                        m: f
                    }
                })()
            }

            function Uo(e, t, r, n) {
                var o = Object.defineProperty;
                try {
                    o({}, "", {})
                } catch (e) {
                    o = 0
                }
                Uo = function(e, t, r, n) {
                    if (t) o ? o(e, t, {
                        value: r,
                        enumerable: !n,
                        configurable: !n,
                        writable: !n
                    }) : e[t] = r;
                    else {
                        var i = function(t, r) {
                            Uo(e, t, function(e) {
                                return this._invoke(t, r, e)
                            })
                        };
                        i("next", 0), i("throw", 1), i("return", 2)
                    }
                }, Uo(e, t, r, n)
            }

            function qo(e, t, r, n, o, i, a) {
                try {
                    var s = e[i](a),
                        l = s.value
                } catch (e) {
                    return void r(e)
                }
                s.done ? t(l) : Promise.resolve(l).then(n, o)
            }

            function Ko(e) {
                return function() {
                    var t = this,
                        r = arguments;
                    return new Promise(function(n, o) {
                        var i = e.apply(t, r);

                        function a(e) {
                            qo(i, n, o, a, s, "next", e)
                        }

                        function s(e) {
                            qo(i, n, o, a, s, "throw", e)
                        }
                        a(void 0)
                    })
                }
            }
            var Zo = (0, r(74331).Ak)(),
                Qo = 6e4,
                Jo = function(e) {
                    return (0, u.y)(function(t, r) {
                        var n, o = "json" === (0, l.jr)().get("protocol") || Ro.k.systemParameters.getData().socketsAllowJson ? "json" : "cjson",
                            i = new Po({
                                getHubUrl: function() {
                                    return "".concat((0, p.GN)().webSocket, "/hub?guid=").concat(Zo)
                                },
                                protocol: o,
                                subscribe: {
                                    method: "SubscribeOnEvent",
                                    getPayload: function() {
                                        return {
                                            eventId: r().eventId
                                        }
                                    },
                                    validate: function(e) {
                                        return {
                                            unavailable: e.code === Ho.SocketsTemporarilyUnavailable,
                                            ok: e.code === Ho.Ok && Boolean(e.event)
                                        }
                                    },
                                    onResponse: function(e) {
                                        r().onResponse(e.event)
                                    }
                                },
                                unsubscribe: {
                                    method: "UnSubscribeFromEvent",
                                    getPayload: function() {
                                        return {
                                            eventId: r().eventId
                                        }
                                    },
                                    validate: function() {
                                        return {
                                            unavailable: !1,
                                            ok: !0
                                        }
                                    },
                                    onResponse: function() {}
                                },
                                change: {
                                    method: "EventChanged",
                                    getPayload: function() {
                                        return {
                                            eventId: r().eventId
                                        }
                                    },
                                    validate: function(e) {
                                        return {
                                            unavailable: e.msgType === No.SocketsTemporarilyUnavailable,
                                            ok: !0
                                        }
                                    },
                                    onResponse: function(e) {
                                        e.msgType !== No.EventDeleted ? e.event && r().onResponse(e.event) : r().onResponse(h.PV)
                                    }
                                },
                                onConnected: function() {
                                    r().stopPolling()
                                },
                                onError: (n = Ko(Go().m(function e(t) {
                                    var n;
                                    return Go().w(function(e) {
                                        for (;;) switch (e.n) {
                                            case 0:
                                                if (!(t instanceof vo)) {
                                                    e.n = 7;
                                                    break
                                                }
                                                n = t.type, e.n = n === yo ? 1 : n === mo ? 2 : n === ho ? 3 : n === po ? 5 : 6;
                                                break;
                                            case 1:
                                                return r().startPolling(5e3), i.scheduleRestart(Qo), e.a(3, 6);
                                            case 2:
                                                return r().startPolling(100), i.scheduleRestart(Qo), e.a(3, 6);
                                            case 3:
                                                return e.n = 4, i.stop();
                                            case 4:
                                                return r().startPolling(100), i.scheduleRestart(Qo), e.a(3, 6);
                                            case 5:
                                                r().startPolling(5e3);
                                            case 6:
                                                e.n = 8;
                                                break;
                                            case 7:
                                                return r().startPolling(100), i.scheduleRestart(Qo), e.n = 8, i.stop().catch(function() {});
                                            case 8:
                                                return e.a(2)
                                        }
                                    }, e)
                                })), function(e) {
                                    return n.apply(this, arguments)
                                })
                            });
                        return {
                            marketDisplaySettings: void 0,
                            showAllMarkets: !1,
                            bundlesViewType: y.aUl.Disabled,
                            data: void 0,
                            betCards: [],
                            sportTypeId: 0,
                            marketGroupId: c.j3.Unset,
                            childMarketGroupId: c.j3.Unset,
                            eventId: 0,
                            isLive: !1,
                            servicePreLive: void 0,
                            serviceLive: void 0,
                            serviceMarketSettings: void 0,
                            stopPolling: function() {
                                var e, n;
                                (r().serviceLive || r().servicePreLive) && (console.log("[".concat((new Date).toISOString(), "] Debug: Stop existing polling")), r().boostedBetsCounts.stop(), null === (e = r().servicePreLive) || void 0 === e || e.stop(), null === (n = r().serviceLive) || void 0 === n || n.stop(), t({
                                    serviceLive: void 0,
                                    servicePreLive: void 0
                                }))
                            },
                            startPolling: function(e) {
                                var n;
                                console.log("[".concat((new Date).toISOString(), "] Debug: Switching to polling"));
                                var o, a = g.V.options.getOptions("boostedOddsOptions").showNonBoostsEventDetails;
                                r().stopPolling(), console.log("[".concat((new Date).toISOString(), "] Debug: Start new polling")), t({
                                    serviceLive: new d.hd({
                                        useValidation: !0,
                                        path: p.T9.eventDetails.getDetails,
                                        pollingDelay: 5e3,
                                        onResponse: (o = Ko(Go().m(function e(t) {
                                            return Go().w(function(e) {
                                                for (;;) switch (e.n) {
                                                    case 0:
                                                        if (0 !== t.id) {
                                                            e.n = 2;
                                                            break
                                                        }
                                                        return e.n = 1, i.stop();
                                                    case 1:
                                                        r().stopPolling();
                                                    case 2:
                                                        r().onResponse(t);
                                                    case 3:
                                                        return e.a(2)
                                                }
                                            }, e)
                                        })), function(e) {
                                            return o.apply(this, arguments)
                                        })
                                    })
                                }), null === (n = r().serviceLive) || void 0 === n || n.deferredFetch({
                                    eventId: r().eventId,
                                    showNonBoosts: a
                                }, {
                                    delay: e
                                })
                            },
                            onResponse: function(e) {
                                var n = f.favourites.methods.getFavourites(),
                                    o = n.markets,
                                    i = n.marketBundles,
                                    a = r().showAllMarkets || r().bundlesViewType === y.aUl.Disabled ? h.ld : h.em,
                                    s = (0, m.jM)(e, function(t) {
                                        0 === t.boosts.length && (t.markets = t.markets.filter(function(e) {
                                            return e.typeId !== c.dE.BoostedOdds
                                        })), t.marketGroups = [].concat($o((0, h.MM)()), $o((0, h.Eh)()), $o(a({
                                            markets: t.markets,
                                            marketGroups: e.marketGroups,
                                            childMarketGroups: e.childMarketGroups
                                        })), $o((0, h.bI)(t, o, r().bundlesViewType === y.aUl.MarketView ? i : [])), $o(t.marketGroups))
                                    }),
                                    u = (0, h.vQ)(s.marketGroups, r().marketGroupId);
                                t(function(e) {
                                    return Vo({
                                        data: s
                                    }, e.marketGroupId !== u && {
                                        marketGroupId: u
                                    })
                                }), t({
                                    betCards: (0, l.zH)({
                                        odds: (0, l.AK)(e.odds),
                                        markets: (0, l.Pe)(e.markets),
                                        cards: [].concat($o(e.boosts), $o(e.nonBoosts)),
                                        childMarkets: e.childMarkets,
                                        tipsters: e.tipsters,
                                        withBBId: !0
                                    })
                                }), r().boostedBetsCounts.fetch((0, l.pZ)(e))
                            },
                            boostedBetsCounts: new v.Ht({
                                instanceKey: e
                            }),
                            fetchSettings: function(e) {
                                return Ko(Go().m(function n() {
                                    var o, i, a;
                                    return Go().w(function(n) {
                                        for (;;) switch (n.n) {
                                            case 0:
                                                if (0 !== e.id) {
                                                    n.n = 1;
                                                    break
                                                }
                                                return n.a(2);
                                            case 1:
                                                if ((o = e.sport.typeId) === r().sportTypeId) {
                                                    n.n = 4;
                                                    break
                                                }
                                                return t({
                                                    sportTypeId: o,
                                                    marketDisplaySettings: void 0
                                                }), n.n = 2, null === (i = r().serviceMarketSettings) || void 0 === i ? void 0 : i.fetch({
                                                    sportTypeId: o
                                                });
                                            case 2:
                                                if (null != (a = n.v) && a.data) {
                                                    n.n = 3;
                                                    break
                                                }
                                                return n.a(2);
                                            case 3:
                                                t({
                                                    marketDisplaySettings: (0, h.CI)(a.data.settings),
                                                    bundlesViewType: a.data.bundlesViewType,
                                                    showAllMarkets: a.data.showAllMarkets
                                                });
                                            case 4:
                                                return n.a(2)
                                        }
                                    }, n)
                                }))()
                            },
                            actions: {
                                setMarketGroupId: function(e) {
                                    return t({
                                        marketGroupId: e
                                    })
                                },
                                setChildMarketGroupId: function(e) {
                                    return t({
                                        childMarketGroupId: e
                                    })
                                },
                                fetch: function(e) {
                                    return Ko(Go().m(function n() {
                                        var o, a, s;
                                        return Go().w(function(n) {
                                            for (;;) switch (n.n) {
                                                case 0:
                                                    a = g.V.options.getOptions("boostedOddsOptions"), s = a.showNonBoostsEventDetails, t({
                                                        marketGroupId: c.j3.Unset,
                                                        childMarketGroupId: c.j3.Unset
                                                    }), t({
                                                        serviceMarketSettings: new d.i9({
                                                            useValidation: !0,
                                                            path: p.T9.eventDetails.getMarketDisplaySettings
                                                        })
                                                    }), t({
                                                        servicePreLive: new d.hd({
                                                            useValidation: !0,
                                                            path: p.T9.eventDetails.getDetails,
                                                            pollingDelay: 6e4,
                                                            onResponse: function(n) {
                                                                return Ko(Go().m(function o() {
                                                                    var a, s;
                                                                    return Go().w(function(o) {
                                                                        for (;;) switch (o.n) {
                                                                            case 0:
                                                                                return o.n = 1, r().fetchSettings(n);
                                                                            case 1:
                                                                                if (r().onResponse(n), a = r(), s = a.isLive, "liveTime" in n && n.id && !s) {
                                                                                    o.n = 2;
                                                                                    break
                                                                                }
                                                                                return o.a(2);
                                                                            case 2:
                                                                                return t({
                                                                                    isLive: !0,
                                                                                    eventId: e.eventId
                                                                                }), o.n = 3, i.start();
                                                                            case 3:
                                                                                return o.a(2)
                                                                        }
                                                                    }, o)
                                                                }))()
                                                            }
                                                        })
                                                    }), null === (o = r().servicePreLive) || void 0 === o || o.fetch(Vo(Vo({}, e), {}, {
                                                        showNonBoosts: s
                                                    }));
                                                case 1:
                                                    return n.a(2)
                                            }
                                        }, n)
                                    }))()
                                },
                                stop: function(e) {
                                    return Ko(Go().m(function n() {
                                        var o, a;
                                        return Go().w(function(n) {
                                            for (;;) switch (n.n) {
                                                case 0:
                                                    if (o = e.clear, a = e.clearLiveFlag, r().stopPolling(), 0 === r().eventId) {
                                                        n.n = 2;
                                                        break
                                                    }
                                                    return n.n = 1, i.stop();
                                                case 1:
                                                    t({
                                                        eventId: 0
                                                    });
                                                case 2:
                                                    a ? t({
                                                        isLive: !1
                                                    }) : o && t({
                                                        data: void 0,
                                                        betCards: void 0,
                                                        isLive: !1,
                                                        marketGroupId: c.j3.Unset,
                                                        childMarketGroupId: c.j3.Unset
                                                    });
                                                case 3:
                                                    return n.a(2)
                                            }
                                        }, n)
                                    }))()
                                }
                            }
                        }
                    })
                },
                Xo = r(31085);

            function Yo(e) {
                return Yo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Yo(e)
            }

            function ei(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ti(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ei(Object(r), !0).forEach(function(t) {
                        ri(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ei(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ri(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Yo(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Yo(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Yo(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function ni(e) {
                return function(e) {
                    if (Array.isArray(e)) return oi(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return oi(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? oi(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oi(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var ii = {},
                ai = function(e) {
                    var t = e.instanceKey;
                    if (!ii[t]) {
                        var r = (0, V.YW)({
                            mode: (0, l.jr)().get("detailsMode"),
                            socketsEnabled: Ro.k.systemParameters.getData().socketsEnabled.includes("EventDetails")
                        }).with({
                            mode: "byGroup"
                        }, function() {
                            return I
                        }).with({
                            mode: "socket"
                        }, {
                            socketsEnabled: !0
                        }, function() {
                            return Jo
                        }).otherwise(function() {
                            return F
                        });
                        ii[t] = r(t)
                    }
                    return ii[t]
                },
                si = (0, i.createContext)(null),
                li = function(e) {
                    var t = e.children,
                        r = e.instanceKey,
                        o = (0, i.useRef)(ai({
                            instanceKey: r
                        })),
                        a = (0, n.Pj)(o.current, function(e) {
                            return e.boostedBetsCounts
                        });
                    return (0, i.useEffect)(function() {
                        return function() {
                            o.current.getState().actions.stop({
                                clear: !0
                            })
                        }
                    }, []), (0, Xo.jsx)(si.Provider, {
                        value: o.current,
                        children: (0, Xo.jsx)(v.kF, {
                            value: {
                                store: a
                            },
                            children: t
                        })
                    })
                },
                ci = function() {
                    var e = (0, i.useContext)(si);
                    if (!e) throw new Error("Missing EventDetailsContext.Provider in the tree");
                    return (0, n.Pj)(e, function(e) {
                        var t, r = !(null !== (t = e.data) && void 0 !== t && t.id);
                        return e.marketDisplaySettings || r ? e.data : void 0
                    })
                },
                ui = function() {
                    var e = (0, i.useContext)(si);
                    if (!e) throw new Error("Missing EventDetailsContext.Provider in the tree");
                    var t = Ro.k.auth.useRegDate(),
                        r = (0, n.Pj)(e, function(e) {
                            return e.betCards
                        }),
                        o = (0, n.Pj)(e, function(e) {
                            return e.boostedBetsCounts
                        }).useSnap().counts;
                    return (0, l.Fy)(r, {
                        counts: o,
                        regDate: t
                    })
                },
                di = function() {
                    var e = (0, i.useContext)(si);
                    if (!e) throw new Error("Missing EventDetailsContext.Provider in the tree");
                    return (0, n.Pj)(e, function(e) {
                        return e.actions
                    })
                },
                fi = function() {
                    var e = (0, i.useContext)(si);
                    if (!e) throw new Error("Missing EventDetailsContext.Provider in the tree");
                    return (0, s.n)(e, function(e) {
                        return [e.marketGroupId, e.actions.setMarketGroupId]
                    }, o.x)
                },
                pi = function(e) {
                    var t = (0, i.useContext)(si);
                    if (!t) throw new Error("Missing EventDetailsContext.Provider in the tree");
                    return (0, s.n)(t, function(t) {
                        var r = t.childMarketGroupId === c.j3.Unset,
                            n = e.some(function(e) {
                                return e.id === t.childMarketGroupId
                            });
                        return r || !n ? [0 !== e.length ? e[0].id : t.childMarketGroupId, t.actions.setChildMarketGroupId] : [t.childMarketGroupId, t.actions.setChildMarketGroupId]
                    }, o.x)
                },
                hi = function() {
                    var e = (0, i.useContext)(si);
                    if (!e) throw new Error("Missing EventDetailsContext.Provider in the tree");
                    return (0, n.Pj)(e, function(e) {
                        return e.marketDisplaySettings
                    })
                },
                yi = function() {
                    var e = (0, i.useContext)(si);
                    if (!e) throw new Error("Missing EventDetailsContext.Provider in the tree");
                    return (0, n.Pj)(e, function(e) {
                        return e.bundlesViewType
                    })
                },
                mi = function() {
                    var e = (0, i.useContext)(si);
                    if (!e) throw new Error("Missing EventDetailsContext.Provider in the tree");
                    return (0, n.Pj)(e, function(e) {
                        return e.showAllMarkets
                    })
                };
            a.Bt.sub("onFavouriteMarketsChange", function(e) {
                var t = e.markets,
                    r = e.marketBundles;
                Object.keys(ii).forEach(function(e) {
                    var n = ai({
                            instanceKey: e
                        }),
                        o = n.getState(),
                        i = o.data,
                        a = o.bundlesViewType;
                    if (null != i && i.id) {
                        var s = ni(i.marketGroups),
                            l = (0, h.No)(s),
                            c = l > -1,
                            u = (0, h.bI)(i, t, a === y.aUl.MarketView ? r : []);
                        s.splice.apply(s, [c ? l : 2, c ? 1 : 0].concat(ni(u))), n.setState(function(e) {
                            return ti({
                                data: ti(ti({}, i), {}, {
                                    marketGroups: s
                                })
                            }, 0 === u.length && {
                                marketGroupId: (0, h.vQ)(s, e.marketGroupId)
                            })
                        })
                    }
                })
            }), a.Bt.sub("onUserSignOut", function() {
                for (var e = 0, t = Object.values(ii); e < t.length; e++) {
                    var r, n = t[e],
                        o = null === (r = n.getState().data) || void 0 === r ? void 0 : r.marketGroups;
                    o && n.getState().actions.setMarketGroupId((0, h.vQ)(o, n.getState().marketGroupId))
                }
            })
        },
        30585: (e, t, r) => {
            r.d(t, {
                O: () => Dl
            });
            var n = r(14041),
                o = r(94135),
                i = r(17712),
                a = r(58999),
                s = r(38089),
                l = r(96858),
                c = r(74617),
                u = r(21668),
                d = r(31085),
                f = (0, n.createContext)(null),
                p = function(e) {
                    var t = e.children,
                        r = (0, n.useRef)((0, s.vt)()((0, u.D)(function(e) {
                            return {
                                correctScore: void 0,
                                selectedMarketId: 0,
                                sliderLabel: "",
                                isSliderDirty: !1,
                                selectedOddLines: {},
                                setCorrectScore: function(t) {
                                    e({
                                        correctScore: t
                                    })
                                },
                                setSelectedMarketId: function(t) {
                                    e({
                                        selectedMarketId: t
                                    })
                                },
                                setSliderLabel: function(t) {
                                    e({
                                        sliderLabel: t
                                    })
                                },
                                setIsSliderDirty: function(t) {
                                    e({
                                        isSliderDirty: t
                                    })
                                },
                                setSelectedOddLine: function(t) {
                                    var r = t.marketId,
                                        n = t.sv;
                                    e(function(e) {
                                        e.selectedOddLines[r] = n
                                    })
                                }
                            }
                        })));
                    return (0, d.jsx)(f.Provider, {
                        value: r.current,
                        children: t
                    })
                },
                h = r(18118),
                y = function(e) {
                    var t = e.hint;
                    return (0, d.jsxs)(h.T5, {
                        children: [(0, d.jsx)(h.kI, {}), (0, d.jsx)(h.C$, {
                            children: t
                        })]
                    })
                },
                m = r(31734),
                g = r(73784),
                v = r(71051),
                b = r(27322),
                w = r(17209),
                k = r(131),
                _ = r(37498),
                S = function(e) {
                    var t = e.onClick,
                        r = e.isOpen,
                        n = e.market,
                        o = e.variants,
                        i = e.variant,
                        a = e.offers,
                        s = e.onChangeVariant;
                    return (0, d.jsxs)(h.AY, {
                        onClick: t,
                        children: [(0, d.jsx)(g.FavouriteIndicator, {
                            type: g.FavouriteIndicatorType.Market,
                            typeId: n.typeId
                        }), (0, d.jsxs)(h.zG, {
                            children: [(0, d.jsx)(h.Av, {
                                children: n.name
                            }), (0, d.jsx)(O, {
                                marketTypeId: n.typeId
                            })]
                        }), (0, d.jsx)(v.g, {
                            variants: o,
                            variant: i,
                            onChangeVariant: s
                        }), (0, d.jsxs)(h.KI, {
                            children: [0 !== a.length ? (0, d.jsx)(b.mZ, {
                                offers: a,
                                short: !0
                            }) : null, (0, d.jsx)(h.J8, {
                                isOpen: r
                            })]
                        })]
                    })
                },
                O = function(e) {
                    var t = e.marketTypeId,
                        r = (0, _.m)(),
                        n = (0, w.y)(null == r ? void 0 : r.typeId, t);
                    return n ? (0, d.jsx)(k.wV, {
                        title: (0, d.jsx)(h.X9, {
                            children: n
                        }),
                        children: (0, d.jsx)(h.ET, {
                            iconName: "Info"
                        })
                    }) : null
                },
                x = r(64968),
                j = r(4626),
                E = r(23730),
                C = r(93129),
                I = function(e) {
                    var t = e.marketTypeId,
                        r = e.isBB,
                        n = e.childMarkets,
                        o = (0, j.Kn)(),
                        i = o.useBetsByMarketType(t, n),
                        a = o.cashOut.useSnap().showInMarkets;
                    return !r && i.length && a ? (0, d.jsx)(h.Xg, {
                        children: i.map(function(e) {
                            return (0, d.jsxs)(h.r8, {
                                children: [(0, d.jsxs)(h.De, {
                                    children: [(0, d.jsx)(h.Nt, {
                                        children: e.selections[0].name
                                    }), (0, d.jsx)(h.AR, {
                                        children: e.selections[0].marketName
                                    }), (0, d.jsxs)(h.qF, {
                                        children: [(0, d.jsxs)(h.WI, {
                                            children: [(0, d.jsx)(x.K, {
                                                messageKey: "Total stake"
                                            }), ": ", (0, d.jsx)(E.a, {
                                                value: e.totalStake,
                                                currency: e.currency
                                            })]
                                        }), (0, d.jsxs)(h.MZ, {
                                            children: [(0, d.jsx)(x.K, {
                                                messageKey: "Total win"
                                            }), ": ", (0, d.jsx)(E.a, {
                                                value: e.totalWin,
                                                currency: e.currency
                                            })]
                                        })]
                                    })]
                                }), (0, d.jsx)(h.h5, {
                                    children: (0, d.jsx)(C.Xh, {
                                        bet: e
                                    })
                                })]
                            }, e.id)
                        })
                    }) : null
                };

            function P(e) {
                return P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, P(e)
            }
            var M = ["children", "showHeader"];

            function D(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function B(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? D(Object(r), !0).forEach(function(t) {
                        A(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : D(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function A(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != P(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != P(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == P(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function T(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return N(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? N(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var H = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, M),
                        o = T((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, B(B({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(R, B(B({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(R, B(B({}, n), {}, {
                        children: t
                    }))
                },
                R = function(e) {
                    var t = e.children,
                        r = e.market,
                        n = e.showHint,
                        o = e.marketOdds;
                    return (0, d.jsxs)(h.$0, {
                        children: [n && r.hint ? (0, d.jsx)(y, {
                            hint: r.hint
                        }) : null, (0, d.jsx)(h.m1, {
                            children: o.map(function(e, n) {
                                return (0, d.jsx)(h.Ju, {
                                    children: e.map(function(e) {
                                        return t({
                                            odd: e,
                                            market: r
                                        })
                                    })
                                }, n)
                            })
                        }), (0, d.jsx)(I, {
                            marketTypeId: r.typeId,
                            isBB: r.isBB
                        })]
                    })
                },
                L = function(e) {
                    var t, r = e.columns,
                        n = e.children,
                        o = e.market,
                        i = r.filter(function(e) {
                            return !e.isMB
                        }),
                        a = null !== (t = r.find(function(e) {
                            return e.isMB
                        })) && void 0 !== t ? t : 0 !== i.length ? i[0] : void 0;
                    return a ? (0, d.jsxs)(h.Ju, {
                        style: {
                            gridTemplateColumns: 0 !== i.length ? "1fr auto" : "1fr"
                        },
                        children: [n({
                            odd: a,
                            market: o
                        }), 0 !== i.length ? (0, d.jsxs)(k.eB, {
                            showOptions: 0 !== i.length,
                            maxHeight: 400,
                            children: [(0, d.jsx)(h.uZ, {}), (0, d.jsx)(h.fr, {
                                withPortal: !0,
                                style: {
                                    width: "auto"
                                },
                                children: i.map(function(e) {
                                    return n({
                                        odd: e,
                                        market: o
                                    })
                                })
                            })]
                        }) : null]
                    }, a.id) : null
                },
                F = r(24662),
                V = r(59349),
                z = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant1styled__EventDetailsMarketBoxContainer",
                    componentId: "sc-16olq6k-0"
                })(["display:flex;flex-direction:column;overflow:auto;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, F.AH)(["box-shadow:", ";background:", ";", ""], null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, V.se.getBorderStyles(t))
                }),
                $ = (0, F.Ay)(h.dr).withConfig({
                    displayName: "EventDetailsMarketBoxVariant1styled__EventDetailsMarketColumns",
                    componentId: "sc-16olq6k-1"
                })(["grid-auto-flow:initial;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));"]);

            function W(e) {
                return W = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, W(e)
            }
            var G = ["children", "showHeader"];

            function U(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function q(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? U(Object(r), !0).forEach(function(t) {
                        K(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : U(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function K(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != W(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != W(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == W(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Q(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var J = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, G),
                        o = Z((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(z, {
                        children: [(0, d.jsx)(S, q(q({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(X, q(q({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(X, q(q({}, n), {}, {
                        children: t
                    }))
                },
                X = function(e) {
                    var t = e.desktopOdds,
                        r = e.children,
                        n = e.market,
                        o = e.showHint;
                    return (0, d.jsxs)(h.$0, {
                        children: [o && n.hint ? (0, d.jsx)(y, {
                            hint: n.hint
                        }) : null, (0, d.jsx)($, {
                            children: t.map(function(e, t) {
                                return (0, d.jsx)(L, {
                                    market: n,
                                    columns: e,
                                    children: r
                                }, t)
                            })
                        }), (0, d.jsx)(I, {
                            marketTypeId: n.typeId,
                            isBB: n.isBB
                        })]
                    })
                },
                Y = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant2styled__EventDetailsMarketBoxContainer",
                    componentId: "sc-mq43ve-0"
                })(["display:flex;flex-direction:column;overflow:auto;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, F.AH)(["box-shadow:", ";background:", ";", ""], null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, V.se.getBorderStyles(t))
                });

            function ee(e) {
                return ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ee(e)
            }
            var te = ["children", "showHeader"];

            function re(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ne(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? re(Object(r), !0).forEach(function(t) {
                        oe(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : re(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function oe(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ee(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != ee(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ee(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function ie(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ae(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ae(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ae(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var se = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, te),
                        o = ie((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(Y, {
                        children: [(0, d.jsx)(S, ne(ne({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(le, ne(ne({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(le, ne(ne({}, n), {}, {
                        children: t
                    }))
                },
                le = function(e) {
                    var t = e.children,
                        r = e.market,
                        n = e.showHint,
                        o = e.marketOdds;
                    return (0, d.jsxs)(h.$0, {
                        children: [n && r.hint ? (0, d.jsx)(y, {
                            hint: r.hint
                        }) : null, (0, d.jsx)(h.m1, {
                            children: o.map(function(e, n) {
                                return (0, d.jsx)(h.Ju, {
                                    children: e.map(function(e) {
                                        return t({
                                            odd: e,
                                            market: r
                                        })
                                    })
                                }, n)
                            })
                        }), (0, d.jsx)(I, {
                            marketTypeId: r.typeId,
                            isBB: r.isBB
                        })]
                    })
                },
                ce = r(90550),
                ue = r(52554),
                de = F.Ay.div.withConfig({
                    displayName: "CountPickerstyled__CountPickerWrapper",
                    componentId: "sc-16a4i5k-0"
                })(["display:grid;grid-auto-flow:column;align-items:center;grid-template-columns:1fr max-content;", ""], function(e) {
                    var t = e.theme.preset.CountPicker;
                    return (0, F.AH)(["background:", ";", ";", ";grid-gap:", ";"], null == t ? void 0 : t.background, V.se.getPaddingStyles(t), V.se.getBorderStyles(t), (0, V.o$)(null == t ? void 0 : t.spacing))
                }),
                fe = F.Ay.span.withConfig({
                    displayName: "CountPickerstyled__CountPickerValue",
                    componentId: "sc-16a4i5k-1"
                })(["align-self:center;", " text-align:center;"], function(e) {
                    var t = e.theme.preset.CountPickerValue;
                    return (0, F.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, V.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                pe = F.Ay.button.withConfig({
                    displayName: "CountPickerstyled__CountPickerButton",
                    componentId: "sc-16a4i5k-2"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.CountPickerButton,
                        n = t.CountPickerButtonDisabled,
                        o = t.CountPickerButtonHovered;
                    return (0, F.AH)(["", ""], V.se.getButtonStyles({
                        common: r,
                        disabled: n,
                        hovered: o
                    }))
                }),
                he = F.Ay.div.withConfig({
                    displayName: "CountPickerstyled__CountPickerContainer",
                    componentId: "sc-16a4i5k-3"
                })(["display:grid;grid-template-columns:max-content 40px max-content;align-items:center;"]),
                ye = (0, F.Ay)(ue.Jg).withConfig({
                    displayName: "CountPickerstyled__MinusIcon",
                    componentId: "sc-16a4i5k-4"
                })(["display:block;"]),
                me = (0, F.Ay)(ue.Jg).withConfig({
                    displayName: "CountPickerstyled__PlusIcon",
                    componentId: "sc-16a4i5k-5"
                })(["display:block;"]),
                ge = F.Ay.div.withConfig({
                    displayName: "CountPickerstyled__OddLabel",
                    componentId: "sc-16a4i5k-6"
                })(["max-width:100%;width:100%;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.OddBoxLabel,
                        n = t.OddBoxNameOnTopLabel,
                        o = null != n ? n : r;
                    return (0, F.AH)(["color:", ";text-shadow:", ";", " ", ""], null == o ? void 0 : o.color, null == o ? void 0 : o.textShadow, V.se.getFontStyles(null == o ? void 0 : o.font), V.se.getFadedTextStyles("rtl" === ce.i.direction))
                }),
                ve = function(e) {
                    var t = e.competitorName,
                        r = e.maxCount,
                        n = e.minCount,
                        o = e.onChange,
                        i = e.count,
                        a = e.allowExceedMax ? i > r : i >= r;
                    return (0, d.jsxs)(de, {
                        children: [(0, d.jsx)(ge, {
                            children: t
                        }), (0, d.jsxs)(he, {
                            children: [(0, d.jsx)(pe, {
                                disabled: i <= n,
                                onClick: function() {
                                    return o(i - 1)
                                },
                                children: (0, d.jsx)(ye, {
                                    iconName: "Minus"
                                })
                            }), (0, d.jsx)(fe, {
                                children: !r || r < i ? "".concat(i, "+") : i
                            }), (0, d.jsx)(pe, {
                                disabled: !r || a,
                                onClick: function() {
                                    return o(i + 1)
                                },
                                children: (0, d.jsx)(me, {
                                    iconName: "Plus"
                                })
                            })]
                        })]
                    })
                },
                be = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant3styled__EventDetailsMarketWithSliderContainer",
                    componentId: "sc-mr4xbc-0"
                })(["display:grid;justify-content:space-between;grid-template-columns:repeat(3,1fr);&[data-resolution='", "']{grid-template-columns:1fr;}column-gap:8px;", ""], a.Hw.Mobile, function(e) {
                    var t, r, n = e.theme.preset,
                        o = n.EventDetailsMarketBox,
                        i = n.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["row-gap:", ";column-gap:", ";background:", ";"], (0, V.o$)(null !== (t = null == i ? void 0 : i.rowSpacing) && void 0 !== t ? t : null == o ? void 0 : o.spacing), (0, V.o$)(null !== (r = null == i ? void 0 : i.columnSpacing) && void 0 !== r ? r : null == o ? void 0 : o.spacing), null == o ? void 0 : o.background)
                }),
                we = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant3styled__EventDetailsOddContainer",
                    componentId: "sc-mr4xbc-1"
                })(["display:grid;"]),
                ke = r(69046),
                _e = r(21920);

            function Se(e) {
                return function(e) {
                    if (Array.isArray(e)) return Oe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Oe(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Oe(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Oe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var xe = function(e) {
                    var t = e.reduce(function(e, t) {
                        return t.forEach(function(t) {
                            var r;
                            t.sv && (e.get(t.sv) || e.set(t.sv, []), e.set(t.sv, [].concat(Se(null !== (r = e.get(t.sv)) && void 0 !== r ? r : []), [t])))
                        }), e
                    }, new Map);
                    return Se(t)
                },
                je = function(e, t) {
                    return t.find(function(t) {
                        return t.typeId === e.id
                    })
                },
                Ee = function(e) {
                    var t = e.market,
                        r = e.type,
                        n = e.odds,
                        o = r === a.Hw.Mobile ? t.mobileOddIds : t.desktopOddIds;
                    return (0, _e.h)({
                        ids: o,
                        odds: n,
                        isBB: t.isBB
                    }).flat()
                };

            function Ce(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ie(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Ie(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ie(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Pe = function(e) {
                    var t, r, o = e.marketId,
                        i = e.odds,
                        a = e.headers,
                        s = function(e) {
                            var t = (0, n.useContext)(f);
                            if (!t) throw new Error("Missing PrintOddsContext.Provider in the tree");
                            return (0, l.n)(t, function(t) {
                                var r = t.selectedOddLines,
                                    n = t.setSelectedOddLine;
                                return [r[e], function(t) {
                                    return n({
                                        marketId: e,
                                        sv: t
                                    })
                                }]
                            }, c.x)
                        }(o),
                        u = Ce(s, 2),
                        d = u[0],
                        p = u[1],
                        h = (0, ke.j5)(),
                        y = a.length ? xe([i]).map(function(e) {
                            var t = Ce(e, 2),
                                r = t[0],
                                n = t[1];
                            return [r, a.map(function(e) {
                                return je(e, n)
                            })]
                        }) : xe([i]),
                        m = y.length > 1,
                        g = i.some(function(e) {
                            return e.sv === d
                        }),
                        v = null !== (t = null === (r = y.find(function(e) {
                            return Ce(e, 1)[0] === d
                        })) || void 0 === r ? void 0 : r[1]) && void 0 !== t ? t : [];
                    return (0, n.useLayoutEffect)(function() {
                        if (!d || !g) {
                            var e = Me(i);
                            if (!e) return;
                            p(e)
                        }
                    }, [d, g, i, p]), {
                        selectedLine: d,
                        oddsBySelectedLine: v,
                        showMore: m,
                        oddsByLine: y,
                        onChange: function(e) {
                            e && e.sv && !h.includes(e.id) && p(e.sv)
                        }
                    }
                },
                Me = function(e) {
                    var t, r, n;
                    return null !== (t = null === (r = e.find(function(e) {
                        return e.isMB
                    })) || void 0 === r ? void 0 : r.sv) && void 0 !== t ? t : null === (n = e[0]) || void 0 === n ? void 0 : n.sv
                };

            function De(e) {
                return function(e) {
                    if (Array.isArray(e)) return Te(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Ae(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Be(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || Ae(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ae(e, t) {
                if (e) {
                    if ("string" == typeof e) return Te(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Te(e, t) : void 0
                }
            }

            function Te(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Ne = function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                        r = (0, n.useMemo)(function() {
                            return Re(e)
                        }, [e]),
                        o = (0, n.useMemo)(function() {
                            return He(e)
                        }, [e]),
                        i = Be(function(e) {
                            var t = (0, n.useContext)(f);
                            if (!t) throw new Error("Missing PrintOddsContext.Provider in the tree");
                            return t.getState().correctScore || t.setState({
                                correctScore: e
                            }), (0, l.n)(t, function(t) {
                                var r = t.correctScore,
                                    n = t.setCorrectScore;
                                return [null != r ? r : e, n]
                            }, c.x)
                        }(Le(e, t)), 2),
                        a = i[0],
                        s = i[1];
                    return {
                        score: a,
                        maxScore: r,
                        minScore: o,
                        resetScore: function(e, t) {
                            s(Le(e, t))
                        },
                        handleChangeScore: function(e, t) {
                            var r = De(a);
                            r[t] = e, s(r)
                        }
                    }
                },
                He = function(e) {
                    var t = [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY];
                    return e.some(function(e) {
                        return e.name.includes(":")
                    }) ? (e.forEach(function(e) {
                        e.name.split(":").forEach(function(e, r) {
                            var n = Number(e);
                            !Number.isNaN(n) && t[r] > n && (t[r] = n)
                        })
                    }), t) : [0, 0]
                },
                Re = function(e) {
                    var t = [0, 0];
                    return e.forEach(function(e) {
                        e.name.split(":").forEach(function(e, r) {
                            var n = Number(e);
                            !Number.isNaN(n) && t[r] < n && (t[r] = n)
                        })
                    }), t
                },
                Le = function(e, t) {
                    for (var r = He(e), n = Re(e), o = Be(t ? r.reverse() : r, 2), i = o[0], a = o[1], s = Be(t ? n.reverse() : n, 2), l = s[0], c = s[1], u = a; u <= c; u++)
                        for (var d, f = function() {
                                var r = t ? [u, p] : [p, u],
                                    n = "".concat(r[0], ":").concat(r[1]);
                                if (e.find(function(e) {
                                        return e.name === n
                                    })) return {
                                    v: r
                                }
                            }, p = i; p <= l; p++)
                            if (d = f()) return d.v;
                    return [i, a]
                };

            function Fe(e) {
                return function(e) {
                    if (Array.isArray(e)) return ze(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Ve(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ve(e, t) {
                if (e) {
                    if ("string" == typeof e) return ze(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ze(e, t) : void 0
                }
            }

            function ze(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var $e = function(e) {
                    var t, r = e.selectedCompetitorId,
                        n = e.childMarkets,
                        o = e.competitors,
                        i = null === (t = n[0]) || void 0 === t ? void 0 : t.competitorId,
                        a = n.length <= 4,
                        s = i && !a;
                    return {
                        childMarketsByCompetitor: i ? a ? We(n, o) : n.filter(function(e) {
                            return e.competitorId === r
                        }) : n,
                        showCompetitorFilter: s
                    }
                },
                We = function(e, t) {
                    var r, n = [],
                        o = function(e, t) {
                            var r = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                            if (!r) {
                                if (Array.isArray(e) || (r = Ve(e)) || t && e && "number" == typeof e.length) {
                                    r && (e = r);
                                    var n = 0,
                                        o = function() {};
                                    return {
                                        s: o,
                                        n: function() {
                                            return n >= e.length ? {
                                                done: !0
                                            } : {
                                                done: !1,
                                                value: e[n++]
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
                                    r = r.call(e)
                                },
                                n: function() {
                                    var e = r.next();
                                    return a = e.done, e
                                },
                                e: function(e) {
                                    s = !0, i = e
                                },
                                f: function() {
                                    try {
                                        a || null == r.return || r.return()
                                    } finally {
                                        if (s) throw i
                                    }
                                }
                            }
                        }(t);
                    try {
                        var i = function() {
                            var t = r.value;
                            n.push.apply(n, Fe(e.filter(function(e) {
                                return e.competitorId === t.id
                            })))
                        };
                        for (o.s(); !(r = o.n()).done;) i()
                    } catch (a) {
                        o.e(a)
                    } finally {
                        o.f()
                    }
                    return n
                };

            function Ge(e) {
                return Ge = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ge(e)
            }
            var Ue = ["children", "showHeader"];

            function qe(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Ke(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? qe(Object(r), !0).forEach(function(t) {
                        Ze(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : qe(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Ze(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ge(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Ge(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ge(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Qe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Je(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Je(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Je(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Xe = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, Ue),
                        o = Qe((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, Ke(Ke({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(Ye, Ke(Ke({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(Ye, Ke(Ke({}, n), {}, {
                        children: t
                    }))
                },
                Ye = function(e) {
                    var t = e.children,
                        r = e.market,
                        o = e.competitors,
                        i = e.showHint,
                        a = e.marketOdds,
                        s = e.type,
                        l = a.flat(),
                        c = Ne(l),
                        u = c.score,
                        f = c.maxScore,
                        p = c.minScore,
                        m = c.handleChangeScore,
                        g = (0, n.useMemo)(function() {
                            var e = l.some(function(e) {
                                return e.name.includes(":")
                            });
                            if (u.find(function(e, t) {
                                    return e > f[t]
                                }) || !e) return l.find(function(e) {
                                return !e.name.match("\\d+:\\d+")
                            });
                            var t = "".concat(u[0], ":").concat(u[1]);
                            return l.find(function(e) {
                                return e.name === t
                            })
                        }, [u, l, f]);
                    return (0, d.jsxs)(h.$0, {
                        children: [i && r.hint ? (0, d.jsx)(y, {
                            hint: r.hint
                        }) : null, u ? (0, d.jsxs)(be, {
                            "data-resolution": s,
                            children: [o.map(function(e, t) {
                                return (0, d.jsx)(ve, {
                                    competitorName: e.name,
                                    count: u[t],
                                    maxCount: f[t],
                                    minCount: p[t],
                                    onChange: function(e) {
                                        return m(e, t)
                                    },
                                    allowExceedMax: !0
                                }, e.id)
                            }), (0, d.jsx)(we, {
                                children: g && t({
                                    odd: g,
                                    market: r
                                })
                            })]
                        }) : null, (0, d.jsx)(I, {
                            marketTypeId: r.typeId,
                            isBB: r.isBB
                        })]
                    })
                },
                et = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant4styled__EventDetailsMarketBoxContainer",
                    componentId: "sc-15tkdem-0"
                })(["display:flex;flex-direction:column;overflow:auto;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, F.AH)(["box-shadow:", ";background:", ";", ""], null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, V.se.getBorderStyles(t))
                }),
                tt = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant4styled__ChildMarketBoxContainer",
                    componentId: "sc-15tkdem-1"
                })(["display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;"]),
                rt = (0, F.Ay)(tt).withConfig({
                    displayName: "EventDetailsMarketBoxVariant4styled__ChildMarketsHeadersContainer",
                    componentId: "sc-15tkdem-2"
                })([""]),
                nt = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant4styled__ChildMarketHeader",
                    componentId: "sc-15tkdem-3"
                })([""]),
                ot = (0, F.Ay)(h.Aq).withConfig({
                    displayName: "EventDetailsMarketBoxVariant4styled__HeaderName",
                    componentId: "sc-15tkdem-4"
                })([""]),
                it = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant4styled__ChildMarketName",
                    componentId: "sc-15tkdem-5"
                })(["display:flex;justify-content:center;align-self:stretch;flex-direction:column;gap:2px;align-items:start;"]),
                at = (0, F.Ay)(h.kY).withConfig({
                    displayName: "EventDetailsMarketBoxVariant4styled__ChildMarketCompetitor",
                    componentId: "sc-15tkdem-6"
                })([""]),
                st = F.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant4styled__ShowMoreButton",
                    componentId: "sc-15tkdem-7"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.ShowMoreButton,
                        n = t.ShowMoreButtonHovered;
                    return (0, F.AH)(["", ";"], V.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                lt = function(e) {
                    var t, r, n, o = e.market,
                        i = e.children,
                        s = e.odds,
                        l = e.type,
                        c = e.headers,
                        u = e.competitors.find(function(e) {
                            return e.id === o.competitorId
                        });
                    return (0, d.jsxs)(tt, {
                        title: o.shortName,
                        children: [(0, d.jsxs)(it, {
                            children: [o.shortName, u ? (0, d.jsx)(at, {
                                children: u.name
                            }) : null]
                        }), (0, d.jsx)(h.m1, {
                            children: (t = o, r = l === a.Hw.Mobile ? t.mobileOddIds : t.desktopOddIds, n = (0, _e.h)({
                                ids: r,
                                odds: s,
                                isBB: t.isBB
                            }).flat(), c.map(function(e) {
                                return je(e, n)
                            })).map(function(e, t) {
                                return (0, d.jsx)(h.Ju, {
                                    children: e && i({
                                        odd: e,
                                        market: o,
                                        variant: a.TF.OddValueOnly
                                    })
                                }, t)
                            })
                        })]
                    }, o.id)
                },
                ct = function(e) {
                    var t = e.headers;
                    return (0, d.jsxs)(rt, {
                        children: [(0, d.jsx)("div", {}), (0, d.jsx)(h.m1, {
                            children: t.map(function(e) {
                                return (0, d.jsx)(nt, {
                                    children: (0, d.jsx)(ot, {
                                        children: e.name
                                    })
                                }, e.id)
                            })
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
            var dt = ["children", "showHeader"];

            function ft(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function pt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ft(Object(r), !0).forEach(function(t) {
                        ht(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ft(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ht(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ut(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != ut(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ut(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function yt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return mt(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? mt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function mt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var gt = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, dt),
                        o = yt((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(et, {
                        children: [(0, d.jsx)(S, pt(pt({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(vt, pt(pt({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(vt, pt(pt({}, n), {}, {
                        children: t
                    }))
                },
                vt = function(e) {
                    var t = e.children,
                        r = e.childMarkets,
                        o = e.odds,
                        i = e.market,
                        a = e.showHint,
                        s = e.type,
                        l = e.competitors,
                        c = yt((0, n.useState)(!1), 2),
                        u = c[0],
                        f = c[1],
                        p = u ? r : r.slice(0, 5),
                        m = i.headers ? i.headers[0].odds : [];
                    return (0, d.jsxs)(h.$0, {
                        children: [a && i.hint ? (0, d.jsx)(y, {
                            hint: i.hint
                        }) : null, (0, d.jsxs)(h.wF, {
                            children: [(0, d.jsx)(ct, {
                                headers: m
                            }), (0, d.jsx)(h.Ag, {
                                children: p.map(function(e) {
                                    return (0, d.jsx)(lt, {
                                        market: e,
                                        headers: m,
                                        odds: o,
                                        type: s,
                                        competitors: l,
                                        children: t
                                    }, e.id)
                                })
                            }), r.length > 5 ? (0, d.jsx)(st, {
                                onClick: function() {
                                    return f(!u)
                                },
                                children: (0, d.jsx)(x.K, {
                                    messageKey: u ? "Show less players" : "Show more players"
                                })
                            }) : null]
                        }), (0, d.jsx)(I, {
                            marketTypeId: i.typeId,
                            isBB: i.isBB,
                            childMarkets: r
                        })]
                    })
                },
                bt = r(5240),
                wt = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant5styled__EventDetailsMarketBoxContainer",
                    componentId: "sc-1vu3u38-0"
                })(["display:flex;flex-direction:column;overflow:auto;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, F.AH)(["box-shadow:", ";background:", ";", ""], null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, V.se.getBorderStyles(t))
                }),
                kt = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant5styled__ChildMarketWrapper",
                    componentId: "sc-1vu3u38-1"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, F.AH)(["grid-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.spacing))
                }),
                _t = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant5styled__ChildMarketsContainer",
                    componentId: "sc-1vu3u38-2"
                })(["cursor:pointer;display:grid;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, F.AH)(["background:", ";", ";"], null == t ? void 0 : t.background, V.se.getBorderStyles(t))
                }),
                St = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant5styled__ChildMarketOptions",
                    componentId: "sc-1vu3u38-3"
                })(["display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));grid-auto-rows:max-content;max-height:200px;overflow:auto;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketOption;
                    return (0, F.AH)(["background:", ";"], null == t ? void 0 : t.background)
                }),
                Ot = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant5styled__ChildMarketOption",
                    componentId: "sc-1vu3u38-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketOption;
                    return (0, F.AH)(["", " color:", ";background:", ";", ";"], V.se.getPaddingStyles(t), null == t ? void 0 : t.color, null == t ? void 0 : t.background, V.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                xt = (0, F.Ay)(Ot).withConfig({
                    displayName: "EventDetailsMarketBoxVariant5styled__ChildMarketOptionsHeader",
                    componentId: "sc-1vu3u38-5"
                })(["display:grid;grid-template-columns:1fr auto;align-items:center;user-select:none;"]),
                jt = (0, F.Ay)(Ot).withConfig({
                    displayName: "EventDetailsMarketBoxVariant5styled__AvailableChildMarketOption",
                    componentId: "sc-1vu3u38-6"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketOptionHovered;
                    return !bt.CN && (0, F.AH)(["@media (hover:hover) and (pointer:fine){:hover{background:", ";color:", ";}}"], null == t ? void 0 : t.background, null == t ? void 0 : t.color)
                }),
                Et = (0, F.Ay)(k.QE).withConfig({
                    displayName: "EventDetailsMarketBoxVariant5styled__ChildMarketsOpenIndicator",
                    componentId: "sc-1vu3u38-7"
                })([""]);

            function Ct(e) {
                return Ct = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ct(e)
            }
            var It = ["children", "showHeader"];

            function Pt(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Mt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Pt(Object(r), !0).forEach(function(t) {
                        Dt(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Pt(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Dt(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ct(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Ct(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ct(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Bt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return At(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? At(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function At(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Tt = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, It),
                        o = Bt((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(wt, {
                        children: [(0, d.jsx)(S, Mt(Mt({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(Nt, Mt(Mt({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(Nt, Mt(Mt({}, n), {}, {
                        children: t
                    }))
                },
                Nt = function(e) {
                    var t = e.children,
                        r = e.childMarkets,
                        o = e.odds,
                        i = e.market,
                        s = e.showHint,
                        l = e.type,
                        c = Bt((0, n.useState)(0 !== r.length ? r[0] : {
                            id: 0,
                            name: "",
                            desktopOddIds: [],
                            mobileOddIds: [],
                            isMB: !1,
                            isBB: !1,
                            sportMarketId: 0,
                            typeId: 0,
                            shortName: "",
                            so: 0
                        }), 2),
                        u = c[0],
                        f = c[1],
                        p = Bt((0, n.useState)(!1), 2),
                        m = p[0],
                        g = p[1],
                        v = l === a.Hw.Mobile ? u.mobileOddIds : u.desktopOddIds,
                        b = (0, _e.h)({
                            ids: v,
                            odds: o,
                            isBB: u.isBB
                        });
                    return (0, d.jsxs)(h.$0, {
                        children: [s && i.hint ? (0, d.jsx)(y, {
                            hint: i.hint
                        }) : null, (0, d.jsxs)(kt, {
                            children: [(0, d.jsxs)(_t, {
                                children: [(0, d.jsxs)(xt, {
                                    onClick: function() {
                                        return r.length > 1 && g(!m)
                                    },
                                    children: [u.shortName, r.length > 1 && (0, d.jsx)(Et, {
                                        isOpen: m
                                    })]
                                }), m ? (0, d.jsx)(St, {
                                    children: r.map(function(e) {
                                        return (0, d.jsx)(jt, {
                                            title: String(e.shortName),
                                            onClick: function() {
                                                g(!m), f(e)
                                            },
                                            children: e.shortName
                                        }, e.id)
                                    })
                                }) : null]
                            }), (0, d.jsx)(h.m1, {
                                children: b.map(function(e, r) {
                                    return (0, d.jsx)(h.Ju, {
                                        children: e.map(function(e) {
                                            return t({
                                                odd: e,
                                                market: u
                                            })
                                        })
                                    }, r)
                                })
                            })]
                        }), (0, d.jsx)(I, {
                            marketTypeId: u.typeId,
                            market: u,
                            childMarkets: r,
                            isBB: i.isBB
                        })]
                    })
                },
                Ht = r(48363),
                Rt = r(17266),
                Lt = r(41540),
                Ft = r(16814),
                Vt = function(e) {
                    var t = e.selectedBallsLength,
                        r = e.shuffleBalls,
                        n = Rt.k.useFormatActions().formatOdd,
                        o = (0, Ht.H2)(),
                        i = (0, w.WD)().translate;
                    return (0, d.jsxs)(Ft.Zo, {
                        children: [(0, d.jsxs)(Ft.GF, {
                            onClick: function() {
                                return r(t)
                            },
                            children: [(0, d.jsx)(ue.Jg, {
                                iconName: "Shuffle"
                            }), (0, d.jsx)(x.K, {
                                messageKey: "quickPick"
                            })]
                        }), (0, d.jsxs)(k.eB, {
                            showOptions: 0 !== o.length,
                            middleware: [(0, Lt.cY)(4), (0, Lt.BN)(), (0, Lt.RK)({
                                allowedPlacements: ["bottom-end", "top-end"]
                            })],
                            strategy: "absolute",
                            children: [(0, d.jsx)(Ft.HN, {
                                children: t
                            }), (0, d.jsx)(Ft.Nu, {
                                style: {
                                    width: "auto"
                                },
                                children: o.slice().map(function(e) {
                                    return (0, d.jsxs)(Ft.WY, {
                                        "data-selected": e.id === t,
                                        onClick: function() {
                                            return r(e.id)
                                        },
                                        children: [(0, d.jsxs)(Ft.uZ, {
                                            children: [e.id, " ", i(1 === e.id ? "Number" : "Numbers")]
                                        }), (0, d.jsx)(Ft.hY, {
                                            children: n(e.price)
                                        })]
                                    }, e.id)
                                })
                            })]
                        })]
                    })
                };

            function zt(e) {
                return zt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, zt(e)
            }
            var $t = ["children", "showHeader"];

            function Wt(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Gt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Wt(Object(r), !0).forEach(function(t) {
                        Ut(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Wt(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Ut(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != zt(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != zt(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == zt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function qt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || Zt(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Kt(e) {
                return function(e) {
                    if (Array.isArray(e)) return Qt(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Zt(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Zt(e, t) {
                if (e) {
                    if ("string" == typeof e) return Qt(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Qt(e, t) : void 0
                }
            }

            function Qt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Jt = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, $t),
                        o = qt((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        s = o[1];
                    return r ? a.dE.PickNWithBonusBall !== n.market.typeId ? (0, d.jsxs)(Ft.Nx, {
                        children: [(0, d.jsx)(S, Gt(Gt({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return s(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(Xt, Gt(Gt({}, n), {}, {
                            children: t
                        })) : null]
                    }) : null : (0, d.jsx)(Xt, Gt(Gt({}, n), {}, {
                        children: t
                    }))
                },
                Xt = function(e) {
                    var t = e.numberOfMainBalls,
                        r = e.odds,
                        i = e.market,
                        s = e.showHint,
                        l = e.onOddSelect,
                        c = e.type === a.Hw.Mobile,
                        u = qt((0, _e.h)({
                            ids: i.desktopOddIds,
                            odds: r,
                            isBB: i.isBB
                        }), 1)[0],
                        f = qt((0, n.useState)([]), 2),
                        p = f[0],
                        h = f[1],
                        m = (0, Ht.WG)();
                    return (0, d.jsxs)(Ft.BP, {
                        children: [s && i.hint ? (0, d.jsx)(Ft.RE, {
                            children: (0, d.jsx)(y, {
                                hint: i.hint
                            })
                        }) : null, (0, d.jsx)(Ft.WR, {
                            children: u.map(function(e) {
                                return (0, d.jsx)(Ft.bk, {
                                    selected: p.includes(e.id),
                                    onClick: function() {
                                        return r = e.id, void(p.includes(r) ? h(p.filter(function(e) {
                                            return e !== r
                                        })) : t && t <= p.length || a.dE.BonusBall === i.typeId && 0 !== p.length || h([].concat(Kt(p), [r])));
                                        var r
                                    },
                                    children: e.name
                                }, e.id)
                            })
                        }), (0, d.jsxs)(Ft.bq, {
                            "data-is-mobile": c,
                            children: [i.typeId === a.dE.PickN ? (0, d.jsx)(Vt, {
                                selectedBallsLength: p.length || 1,
                                shuffleBalls: function(e) {
                                    h(function(e) {
                                        for (var t = function(e, t, n) {
                                                var o = [r[n], r[t]];
                                                e[t] = o[0], r[n] = o[1]
                                            }, r = Kt(e), n = r.length - 1; n > 0; n--) {
                                            var o = Math.floor(Math.random() * (n + 1));
                                            t(r, n, o)
                                        }
                                        return r
                                    }(u.map(function(e) {
                                        return e.id
                                    })).slice(0, e))
                                }
                            }) : null, (0, d.jsxs)(Ft.BA, {
                                children: [0 !== p.length ? (0, d.jsx)(Ft.U9, {
                                    disabled: 0 === p.length,
                                    onClick: function() {
                                        h([])
                                    },
                                    children: (0, d.jsx)(x.K, {
                                        messageKey: "Clear all"
                                    })
                                }) : null, (0, d.jsx)(Ft.Uy, {
                                    disabled: 0 === p.length || m,
                                    onClick: function() {
                                        var e = u.filter(function(e) {
                                                return p.includes(e.id)
                                            }),
                                            t = e.map(function(e) {
                                                return {
                                                    odd: e,
                                                    market: i
                                                }
                                            });
                                        null == l || l(Gt(Gt({}, e[0]), {}, {
                                            oddStatus: o.qG_.Open,
                                            id: Date.now(),
                                            name: e.map(function(e) {
                                                return e.name
                                            }).join(", ")
                                        }), {
                                            lotteryBalls: t
                                        }), h([])
                                    },
                                    children: (0, d.jsx)(x.K, {
                                        messageKey: "Add to betslip"
                                    })
                                })]
                            })]
                        }), (0, d.jsx)(I, {
                            marketTypeId: i.typeId,
                            isBB: i.isBB
                        })]
                    })
                },
                Yt = r(23020),
                er = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant7styled__EventDetailsMarketBoxContainer",
                    componentId: "sc-1uf7r87-0"
                })([""]),
                tr = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant7styled__EventDetailsMarketBoxWrapper",
                    componentId: "sc-1uf7r87-1"
                })(["display:grid;grid-gap:8px;overflow:hidden;"]),
                rr = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant7styled__BoostedOddsHeader",
                    componentId: "sc-1uf7r87-2"
                })(["display:grid;gap:8px;grid-auto-flow:column;grid-template-columns:max-content 1fr;align-items:center;user-select:none;", ""], function(e) {
                    var t, r = e.theme.preset.BoostedOddsHeader;
                    return (0, F.AH)(["svg{color:", ";}background:", ";box-shadow:", ";text-shadow:", ";color:", ";text-transform:", ";", ";", ";", ";"], null !== (t = null == r ? void 0 : r.iconColor) && void 0 !== t ? t : null == r ? void 0 : r.color, null == r ? void 0 : r.background, null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.textShadow, null == r ? void 0 : r.color, null == r ? void 0 : r.textTransform, V.se.getPaddingStyles(r), V.se.getFontStyles(null == r ? void 0 : r.font), V.se.getBorderStyles(r))
                }),
                nr = (0, F.Ay)(rr).withConfig({
                    displayName: "EventDetailsMarketBoxVariant7styled__EventDetailsMarketBoostedHeader",
                    componentId: "sc-1uf7r87-3"
                })(["cursor:pointer;display:flex;", "{flex:1;}", ""], h.Av, function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, F.AH)(["", ";"], V.se.getBorderRadiusStyle(null == t ? void 0 : t.borderRadius))
                }),
                or = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant7styled__EventDetailsMarketBoxBody",
                    componentId: "sc-1uf7r87-4"
                })(["display:grid;grid-gap:8px;"]),
                ir = r(19100),
                ar = r(66882);

            function sr(e) {
                return sr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, sr(e)
            }
            var lr = ["children", "showHeader", "betCards"];

            function cr(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ur(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? cr(Object(r), !0).forEach(function(t) {
                        dr(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : cr(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function dr(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != sr(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != sr(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == sr(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function fr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return pr(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? pr(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var hr = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = e.betCards,
                        o = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, lr),
                        i = fr((0, m.w)(o.market.id, o.shouldBeOpen), 2),
                        a = i[0],
                        s = i[1],
                        l = ir.V.options.useOptions("boostedOddsOptions"),
                        c = l.showHeaderIcon,
                        u = l.showHeader,
                        f = (null == u || u) && r;
                    return null != n && n.length ? (0, d.jsx)(er, {
                        children: (0, d.jsxs)(tr, {
                            children: [f ? (0, d.jsxs)(nr, {
                                onClick: function() {
                                    return s(o.market.id, !a)
                                },
                                children: [c ? (0, d.jsx)(Yt.Jj, {}) : null, (0, d.jsx)(h.Av, {
                                    children: (0, d.jsx)(x.K, {
                                        messageKey: "boostedOdds"
                                    })
                                }), (0, d.jsxs)(h.KI, {
                                    children: [0 !== o.offers.length ? (0, d.jsx)(b.mZ, {
                                        offers: o.offers
                                    }) : null, (0, d.jsx)(h.J8, {
                                        isOpen: a
                                    })]
                                })]
                            }) : null, !f || a ? (0, d.jsx)(yr, ur(ur({}, o), {}, {
                                betCards: n,
                                children: t
                            })) : null]
                        })
                    }) : null
                },
                yr = function(e) {
                    var t = e.children,
                        r = e.showHint,
                        n = e.market,
                        o = e.betCards,
                        i = e.eventId;
                    return (0, d.jsxs)(or, {
                        children: [r && n.hint ? (0, d.jsx)(y, {
                            hint: n.hint
                        }) : null, (0, d.jsx)(Yt.Lk, {
                            eventId: i,
                            onSelect: ar.Z,
                            betCards: o,
                            withBackground: !0,
                            children: t
                        }), (0, d.jsx)(I, {
                            marketTypeId: n.typeId,
                            isBB: n.isBB
                        })]
                    })
                };

            function mr(e, t = -1 / 0, r = 1 / 0) {
                return Math.min(Math.max(e, t), r)
            }

            function gr(e, t) {
                let r = e,
                    n = t.toString(),
                    o = n.indexOf("."),
                    i = o >= 0 ? n.length - o : 0;
                if (i > 0) {
                    let e = Math.pow(10, i);
                    r = Math.round(r * e) / e
                }
                return r
            }

            function vr(e, t, r, n) {
                t = Number(t), r = Number(r);
                let o = (e - (isNaN(t) ? 0 : t)) % n,
                    i = gr(2 * Math.abs(o) >= n ? e + Math.sign(o) * (n - Math.abs(o)) : e - o, n);
                return isNaN(t) ? !isNaN(r) && i > r && (i = Math.floor(gr(r / n, n)) * n) : i < t ? i = t : !isNaN(r) && i > r && (i = t + Math.floor(gr((r - t) / n, n)) * n), i = gr(i, n), i
            }

            function br(e, t, r) {
                let [o, i] = (0, n.useState)(e || t), a = (0, n.useRef)(void 0 !== e), s = void 0 !== e;
                (0, n.useEffect)(() => {
                    a.current;
                    a.current = s
                }, [s]);
                let l = s ? e : o,
                    c = (0, n.useCallback)((e, ...t) => {
                        let n = (e, ...t) => {
                            r && (Object.is(l, e) || r(e, ...t)), s || (l = e)
                        };
                        if ("function" == typeof e) {
                            0,
                            i((r, ...o) => {
                                let i = e(s ? l : r, ...o);
                                return n(i, ...t), s ? r : i
                            })
                        }
                        else s || i(e), n(e, ...t)
                    }, [s, l, r]);
                return [l, c]
            }
            const wr = 0,
                kr = 100,
                _r = 1;

            function Sr(e) {
                const {
                    isDisabled: t = !1,
                    minValue: r = wr,
                    maxValue: o = kr,
                    numberFormatter: i,
                    step: a = _r,
                    orientation: s = "horizontal"
                } = e;
                let l = (0, n.useMemo)(() => {
                        let e = (o - r) / 10;
                        return e = vr(e, 0, e + a, a), Math.max(e, a)
                    }, [a, o, r]),
                    c = (0, n.useCallback)(e => null == e ? void 0 : e.map((t, n) => vr(t, 0 === n ? r : e[n - 1], n === e.length - 1 ? o : e[n + 1], a)), [r, o, a]),
                    u = (0, n.useMemo)(() => c(xr(e.value)), [e.value]),
                    d = (0, n.useMemo)(() => {
                        var t;
                        return c(null !== (t = xr(e.defaultValue)) && void 0 !== t ? t : [r])
                    }, [e.defaultValue, r]),
                    f = jr(e.value, e.defaultValue, e.onChange),
                    p = jr(e.value, e.defaultValue, e.onChangeEnd);
                const [h, y] = br(u, d, f), [m, g] = (0, n.useState)(new Array(h.length).fill(!1)), v = (0, n.useRef)(new Array(h.length).fill(!0)), [b, w] = (0, n.useState)(void 0), k = (0, n.useRef)(h), _ = (0, n.useRef)(m);

                function S(e) {
                    return (e - r) / (o - r)
                }

                function O(e) {
                    return 0 === e ? r : h[e - 1]
                }

                function x(e) {
                    return e === h.length - 1 ? o : h[e + 1]
                }

                function j(e) {
                    return v.current[e]
                }

                function E(e, r) {
                    if (t || !j(e)) return;
                    r = vr(r, O(e), x(e), a), (e => {
                        k.current = e, y(e)
                    })(Or(k.current, e, r))
                }

                function C(e) {
                    return i.format(e)
                }

                function I(e) {
                    return mr(function(e) {
                        return Math.round((e - r) / a) * a + r
                    }(e * (o - r) + r), r, o)
                }
                return {
                    values: h,
                    getThumbValue: e => h[e],
                    setThumbValue: E,
                    setThumbPercent: function(e, t) {
                        E(e, I(t))
                    },
                    isThumbDragging: e => m[e],
                    setThumbDragging: function(e, r) {
                        if (t || !j(e)) return;
                        r && (k.current = h);
                        const n = _.current[e];
                        var o;
                        _.current = Or(_.current, e, r), o = _.current, _.current = o, g(o), p && n && !_.current.some(Boolean) && p(k.current)
                    },
                    focusedThumb: b,
                    setFocusedThumb: w,
                    getThumbPercent: e => S(h[e]),
                    getValuePercent: S,
                    getThumbValueLabel: e => C(h[e]),
                    getFormattedValue: C,
                    getThumbMinValue: O,
                    getThumbMaxValue: x,
                    getPercentValue: I,
                    isThumbEditable: j,
                    setThumbEditable: function(e, t) {
                        v.current[e] = t
                    },
                    incrementThumb: function(e, t = 1) {
                        let n = Math.max(t, a);
                        E(e, vr(h[e] + n, r, o, a))
                    },
                    decrementThumb: function(e, t = 1) {
                        let n = Math.max(t, a);
                        E(e, vr(h[e] - n, r, o, a))
                    },
                    step: a,
                    pageSize: l,
                    orientation: s,
                    isDisabled: t
                }
            }

            function Or(e, t, r) {
                return e[t] === r ? e : [...e.slice(0, t), r, ...e.slice(t + 1)]
            }

            function xr(e) {
                if (null != e) return Array.isArray(e) ? e : [e]
            }

            function jr(e, t, r) {
                return n => {
                    "number" == typeof e || "number" == typeof t ? null == r || r(n[0]) : null == r || r(n)
                }
            }
            const Er = new Set(["Arab", "Syrc", "Samr", "Mand", "Thaa", "Mend", "Nkoo", "Adlm", "Rohg", "Hebr"]),
                Cr = new Set(["ae", "ar", "arc", "bcc", "bqi", "ckb", "dv", "fa", "glk", "he", "ku", "mzn", "nqo", "pnb", "ps", "sd", "ug", "ur", "yi"]);

            function Ir(e) {
                if (Intl.Locale) {
                    let t = new Intl.Locale(e).maximize(),
                        r = "function" == typeof t.getTextInfo ? t.getTextInfo() : t.textInfo;
                    if (r) return "rtl" === r.direction;
                    if (t.script) return Er.has(t.script)
                }
                let t = e.split("-")[0];
                return Cr.has(t)
            }
            var Pr = r(41814);
            const Mr = Symbol.for("react-aria.i18n.locale");

            function Dr() {
                let e = "undefined" != typeof window && window[Mr] || "undefined" != typeof navigator && (navigator.language || navigator.userLanguage) || "en-US";
                try {
                    Intl.DateTimeFormat.supportedLocalesOf([e])
                } catch {
                    e = "en-US"
                }
                return {
                    locale: e,
                    direction: Ir(e) ? "rtl" : "ltr"
                }
            }
            let Br = Dr(),
                Ar = new Set;

            function Tr() {
                Br = Dr();
                for (let e of Ar) e(Br)
            }

            function Nr() {
                let e = (0, Pr.wR)(),
                    [t, r] = (0, n.useState)(Br);
                return (0, n.useEffect)(() => (0 === Ar.size && window.addEventListener("languagechange", Tr), Ar.add(r), () => {
                    Ar.delete(r), 0 === Ar.size && window.removeEventListener("languagechange", Tr)
                }), []), e ? {
                    locale: "en-US",
                    direction: "ltr"
                } : t
            }
            const Hr = n.createContext(null);

            function Rr() {
                let e = Nr();
                return (0, n.useContext)(Hr) || e
            }
            let Lr = new Map,
                Fr = !1;
            try {
                Fr = "exceptZero" === new Intl.NumberFormat("de-DE", {
                    signDisplay: "exceptZero"
                }).resolvedOptions().signDisplay
            } catch {}
            let Vr = !1;
            try {
                Vr = "unit" === new Intl.NumberFormat("de-DE", {
                    style: "unit",
                    unit: "degree"
                }).resolvedOptions().style
            } catch {}
            const zr = {
                degree: {
                    narrow: {
                        default: "\xb0",
                        "ja-JP": " \u5ea6",
                        "zh-TW": "\u5ea6",
                        "sl-SI": " \xb0"
                    }
                }
            };
            class $488c6ddbf4ef74c2$export$cc77c4ff7e8673c5 {
                format(e) {
                    let t = "";
                    if (t = Fr || null == this.options.signDisplay ? this.numberFormatter.format(e) : function(e, t, r) {
                            if ("auto" === t) return e.format(r);
                            if ("never" === t) return e.format(Math.abs(r)); {
                                let n = !1;
                                if ("always" === t ? n = r > 0 || Object.is(r, 0) : "exceptZero" === t && (Object.is(r, -0) || Object.is(r, 0) ? r = Math.abs(r) : n = r > 0), n) {
                                    let t = e.format(-r),
                                        n = e.format(r),
                                        o = t.replace(n, "").replace(/\u200e|\u061C/, "");
                                    return 1 !== [...o].length && console.warn("@react-aria/i18n polyfill for NumberFormat signDisplay: Unsupported case"), t.replace(n, "!!!").replace(o, "+").replace("!!!", n)
                                }
                                return e.format(r)
                            }
                        }(this.numberFormatter, this.options.signDisplay, e), "unit" === this.options.style && !Vr) {
                        var r;
                        let {
                            unit: e,
                            unitDisplay: n = "short",
                            locale: o
                        } = this.resolvedOptions();
                        if (!e) return t;
                        let i = null === (r = zr[e]) || void 0 === r ? void 0 : r[n];
                        t += i[o] || i.default
                    }
                    return t
                }
                formatToParts(e) {
                    return this.numberFormatter.formatToParts(e)
                }
                formatRange(e, t) {
                    if ("function" == typeof this.numberFormatter.formatRange) return this.numberFormatter.formatRange(e, t);
                    if (t < e) throw new RangeError("End date must be >= start date");
                    return `${this.format(e)} \u2013 ${this.format(t)}`
                }
                formatRangeToParts(e, t) {
                    if ("function" == typeof this.numberFormatter.formatRangeToParts) return this.numberFormatter.formatRangeToParts(e, t);
                    if (t < e) throw new RangeError("End date must be >= start date");
                    let r = this.numberFormatter.formatToParts(e),
                        n = this.numberFormatter.formatToParts(t);
                    return [...r.map(e => ({ ...e,
                        source: "startRange"
                    })), {
                        type: "literal",
                        value: " \u2013 ",
                        source: "shared"
                    }, ...n.map(e => ({ ...e,
                        source: "endRange"
                    }))]
                }
                resolvedOptions() {
                    let e = this.numberFormatter.resolvedOptions();
                    return Fr || null == this.options.signDisplay || (e = { ...e,
                        signDisplay: this.options.signDisplay
                    }), Vr || "unit" !== this.options.style || (e = { ...e,
                        style: "unit",
                        unit: this.options.unit,
                        unitDisplay: this.options.unitDisplay
                    }), e
                }
                constructor(e, t = {}) {
                    this.numberFormatter = function(e, t = {}) {
                        let {
                            numberingSystem: r
                        } = t;
                        r && e.includes("-nu-") && (e.includes("-u-") || (e += "-u-"), e += `-nu-${r}`);
                        if ("unit" === t.style && !Vr) {
                            var n;
                            let {
                                unit: e,
                                unitDisplay: r = "short"
                            } = t;
                            if (!e) throw new Error('unit option must be provided with style: "unit"');
                            if (!(null === (n = zr[e]) || void 0 === n ? void 0 : n[r])) throw new Error(`Unsupported unit ${e} with unitDisplay = ${r}`);
                            t = { ...t,
                                style: "decimal"
                            }
                        }
                        let o = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
                        if (Lr.has(o)) return Lr.get(o);
                        let i = new Intl.NumberFormat(e, t);
                        return Lr.set(o, i), i
                    }(e, t), this.options = t
                }
            }
            const $r = new WeakMap;

            function Wr(e, t) {
                let r = $r.get(e);
                if (!r) throw new Error("Unknown slider state");
                return `${r.id}-${t}`
            }
            var Gr = r(47323),
                Ur = r(57694),
                qr = r(82401),
                Kr = r(4235),
                Zr = r(97318);
            let Qr = "default",
                Jr = "",
                Xr = new WeakMap;

            function Yr(e) {
                if ((0, qr.un)()) {
                    if ("default" === Qr) {
                        const t = (0, Kr.TW)(e);
                        Jr = t.documentElement.style.webkitUserSelect, t.documentElement.style.webkitUserSelect = "none"
                    }
                    Qr = "disabled"
                } else if (e instanceof HTMLElement || e instanceof SVGElement) {
                    let t = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
                    Xr.set(e, e.style[t]), e.style[t] = "none"
                }
            }

            function en(e) {
                if ((0, qr.un)()) {
                    if ("disabled" !== Qr) return;
                    Qr = "restoring", setTimeout(() => {
                        (0, Zr.v)(() => {
                            if ("restoring" === Qr) {
                                const t = (0, Kr.TW)(e);
                                "none" === t.documentElement.style.webkitUserSelect && (t.documentElement.style.webkitUserSelect = Jr || ""), Jr = "", Qr = "default"
                            }
                        })
                    }, 300)
                } else if ((e instanceof HTMLElement || e instanceof SVGElement) && e && Xr.has(e)) {
                    let t = Xr.get(e),
                        r = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
                    "none" === e.style[r] && (e.style[r] = t), "" === e.getAttribute("style") && e.removeAttribute("style"), Xr.delete(e)
                }
            }
            var tn = r(30430);

            function rn(e) {
                let {
                    onMoveStart: t,
                    onMove: r,
                    onMoveEnd: o
                } = e, i = (0, n.useRef)({
                    didMove: !1,
                    lastPosition: null,
                    id: null
                }), {
                    addGlobalListener: a,
                    removeGlobalListener: s
                } = (0, Gr.A)(), l = (0, tn.J)((e, n, o, a) => {
                    0 === o && 0 === a || (i.current.didMove || (i.current.didMove = !0, null == t || t({
                        type: "movestart",
                        pointerType: n,
                        shiftKey: e.shiftKey,
                        metaKey: e.metaKey,
                        ctrlKey: e.ctrlKey,
                        altKey: e.altKey
                    })), null == r || r({
                        type: "move",
                        pointerType: n,
                        deltaX: o,
                        deltaY: a,
                        shiftKey: e.shiftKey,
                        metaKey: e.metaKey,
                        ctrlKey: e.ctrlKey,
                        altKey: e.altKey
                    }))
                }), c = (0, tn.J)((e, t) => {
                    en(), i.current.didMove && (null == o || o({
                        type: "moveend",
                        pointerType: t,
                        shiftKey: e.shiftKey,
                        metaKey: e.metaKey,
                        ctrlKey: e.ctrlKey,
                        altKey: e.altKey
                    }))
                });
                return {
                    moveProps: (0, n.useMemo)(() => {
                        let e = {},
                            t = () => {
                                Yr(), i.current.didMove = !1
                            }; {
                            let r = e => {
                                    if (e.pointerId === i.current.id) {
                                        var t, r;
                                        let a = e.pointerType || "mouse";
                                        var n, o;
                                        l(e, a, e.pageX - (null !== (n = null === (t = i.current.lastPosition) || void 0 === t ? void 0 : t.pageX) && void 0 !== n ? n : 0), e.pageY - (null !== (o = null === (r = i.current.lastPosition) || void 0 === r ? void 0 : r.pageY) && void 0 !== o ? o : 0)), i.current.lastPosition = {
                                            pageX: e.pageX,
                                            pageY: e.pageY
                                        }
                                    }
                                },
                                n = e => {
                                    if (e.pointerId === i.current.id) {
                                        let t = e.pointerType || "mouse";
                                        c(e, t), i.current.id = null, s(window, "pointermove", r, !1), s(window, "pointerup", n, !1), s(window, "pointercancel", n, !1)
                                    }
                                };
                            e.onPointerDown = e => {
                                0 === e.button && null == i.current.id && (t(), e.stopPropagation(), e.preventDefault(), i.current.lastPosition = {
                                    pageX: e.pageX,
                                    pageY: e.pageY
                                }, i.current.id = e.pointerId, a(window, "pointermove", r, !1), a(window, "pointerup", n, !1), a(window, "pointercancel", n, !1))
                            }
                        }
                        let r = (e, r, n) => {
                            t(), l(e, "keyboard", r, n), c(e, "keyboard")
                        };
                        return e.onKeyDown = e => {
                            switch (e.key) {
                                case "Left":
                                case "ArrowLeft":
                                    e.preventDefault(), e.stopPropagation(), r(e, -1, 0);
                                    break;
                                case "Right":
                                case "ArrowRight":
                                    e.preventDefault(), e.stopPropagation(), r(e, 1, 0);
                                    break;
                                case "Up":
                                case "ArrowUp":
                                    e.preventDefault(), e.stopPropagation(), r(e, 0, -1);
                                    break;
                                case "Down":
                                case "ArrowDown":
                                    e.preventDefault(), e.stopPropagation(), r(e, 0, 1)
                            }
                        }, e
                    }, [i, a, s, l, c])
                }
            }
            var nn = r(47428);

            function on(e) {
                let t = (0, n.useRef)({
                    isFocused: !1,
                    observer: null
                });
                (0, nn.N)(() => {
                    const e = t.current;
                    return () => {
                        e.observer && (e.observer.disconnect(), e.observer = null)
                    }
                }, []);
                let r = (0, tn.J)(t => {
                    null == e || e(t)
                });
                return (0, n.useCallback)(e => {
                    if (e.target instanceof HTMLButtonElement || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
                        t.current.isFocused = !0;
                        let n = e.target,
                            o = e => {
                                if (t.current.isFocused = !1, n.disabled) {
                                    let t = function(e) {
                                        let t = e;
                                        return t.nativeEvent = e, t.isDefaultPrevented = () => t.defaultPrevented, t.isPropagationStopped = () => t.cancelBubble, t.persist = () => {}, t
                                    }(e);
                                    r(t)
                                }
                                t.current.observer && (t.current.observer.disconnect(), t.current.observer = null)
                            };
                        n.addEventListener("focusout", o, {
                            once: !0
                        }), t.current.observer = new MutationObserver(() => {
                            if (t.current.isFocused && n.disabled) {
                                var e;
                                null === (e = t.current.observer) || void 0 === e || e.disconnect();
                                let r = n === document.activeElement ? null : document.activeElement;
                                n.dispatchEvent(new FocusEvent("blur", {
                                    relatedTarget: r
                                })), n.dispatchEvent(new FocusEvent("focusout", {
                                    bubbles: !0,
                                    relatedTarget: r
                                }))
                            }
                        }), t.current.observer.observe(n, {
                            attributes: !0,
                            attributeFilter: ["disabled"]
                        })
                    }
                }, [r])
            }
            let an = !1;
            var sn = r(47983);
            let ln = null,
                cn = new Set,
                un = new Map,
                dn = !1,
                fn = !1;

            function pn(e, t) {
                for (let r of cn) r(e, t)
            }

            function hn(e) {
                dn = !0,
                    function(e) {
                        return !(e.metaKey || !(0, qr.cX)() && e.altKey || e.ctrlKey || "Control" === e.key || "Shift" === e.key || "Meta" === e.key)
                    }(e) && (ln = "keyboard", pn("keyboard", e))
            }

            function yn(e) {
                ln = "pointer", "mousedown" !== e.type && "pointerdown" !== e.type || (dn = !0, pn("pointer", e))
            }

            function mn(e) {
                (0, sn.Y)(e) && (dn = !0, ln = "virtual")
            }

            function gn(e) {
                e.target !== window && e.target !== document && !an && e.isTrusted && (dn || fn || (ln = "virtual", pn("virtual", e)), dn = !1, fn = !1)
            }

            function vn() {
                an || (dn = !1, fn = !0)
            }

            function bn(e) {
                if ("undefined" == typeof window || "undefined" == typeof document || un.get((0, Kr.mD)(e))) return;
                const t = (0, Kr.mD)(e),
                    r = (0, Kr.TW)(e);
                let n = t.HTMLElement.prototype.focus;
                t.HTMLElement.prototype.focus = function() {
                    dn = !0, n.apply(this, arguments)
                }, r.addEventListener("keydown", hn, !0), r.addEventListener("keyup", hn, !0), r.addEventListener("click", mn, !0), t.addEventListener("focus", gn, !0), t.addEventListener("blur", vn, !1), "undefined" != typeof PointerEvent && (r.addEventListener("pointerdown", yn, !0), r.addEventListener("pointermove", yn, !0), r.addEventListener("pointerup", yn, !0)), t.addEventListener("beforeunload", () => {
                    wn(e)
                }, {
                    once: !0
                }), un.set(t, {
                    focus: n
                })
            }
            const wn = (e, t) => {
                const r = (0, Kr.mD)(e),
                    n = (0, Kr.TW)(e);
                t && n.removeEventListener("DOMContentLoaded", t), un.has(r) && (r.HTMLElement.prototype.focus = un.get(r).focus, n.removeEventListener("keydown", hn, !0), n.removeEventListener("keyup", hn, !0), n.removeEventListener("click", mn, !0), r.removeEventListener("focus", gn, !0), r.removeEventListener("blur", vn, !1), "undefined" != typeof PointerEvent && (n.removeEventListener("pointerdown", yn, !0), n.removeEventListener("pointermove", yn, !0), n.removeEventListener("pointerup", yn, !0)), un.delete(r))
            };
            "undefined" != typeof document && function(e) {
                const t = (0, Kr.TW)(e);
                let r;
                "loading" !== t.readyState ? bn(e) : (r = () => {
                    bn(e)
                }, t.addEventListener("DOMContentLoaded", r))
            }();
            new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);
            var kn = r(90506);

            function _n(e, t) {
                let {
                    id: r,
                    "aria-label": n,
                    "aria-labelledby": o
                } = e;
                if (r = (0, kn.Bi)(r), o && n) {
                    let e = new Set([r, ...o.trim().split(/\s+/)]);
                    o = [...e].join(" ")
                } else o && (o = o.trim().split(/\s+/).join(" "));
                return n || o || !t || (n = t), {
                    id: r,
                    "aria-label": n,
                    "aria-labelledby": o
                }
            }

            function Sn(e) {
                let {
                    id: t,
                    label: r,
                    "aria-labelledby": n,
                    "aria-label": o,
                    labelElementType: i = "label"
                } = e;
                t = (0, kn.Bi)(t);
                let a = (0, kn.Bi)(),
                    s = {};
                return r && (n = n ? `${a} ${n}` : a, s = {
                    id: a,
                    htmlFor: "label" === i ? t : void 0
                }), {
                    labelProps: s,
                    fieldProps: _n({
                        id: t,
                        "aria-label": o,
                        "aria-labelledby": n
                    })
                }
            }

            function On(e, t, r) {
                let {
                    labelProps: o,
                    fieldProps: i
                } = Sn(e), a = "vertical" === e.orientation;
                var s;
                $r.set(t, {
                    id: null !== (s = o.id) && void 0 !== s ? s : i.id,
                    "aria-describedby": e["aria-describedby"],
                    "aria-details": e["aria-details"]
                });
                let {
                    direction: l
                } = Rr(), {
                    addGlobalListener: c,
                    removeGlobalListener: u
                } = (0, Gr.A)();
                const d = (0, n.useRef)(null),
                    f = "rtl" === l,
                    p = (0, n.useRef)(null),
                    {
                        moveProps: h
                    } = rn({
                        onMoveStart() {
                            p.current = null
                        },
                        onMove({
                            deltaX: e,
                            deltaY: n
                        }) {
                            if (!r.current) return;
                            let {
                                height: o,
                                width: i
                            } = r.current.getBoundingClientRect(), s = a ? o : i;
                            null == p.current && null != d.current && (p.current = t.getThumbPercent(d.current) * s);
                            let l = a ? n : e;
                            if ((a || f) && (l = -l), p.current += l, null != d.current && r.current) {
                                const e = mr(p.current / s, 0, 1);
                                t.setThumbPercent(d.current, e)
                            }
                        },
                        onMoveEnd() {
                            null != d.current && (t.setThumbDragging(d.current, !1), d.current = null)
                        }
                    });
                let y = (0, n.useRef)(void 0),
                    m = (n, o, i, s) => {
                        if (r.current && !e.isDisabled && t.values.every((e, r) => !t.isThumbDragging(r))) {
                            let {
                                height: e,
                                width: u,
                                top: f,
                                left: p
                            } = r.current.getBoundingClientRect();
                            let h = ((a ? s : i) - (a ? f : p)) / (a ? e : u);
                            ("rtl" === l || a) && (h = 1 - h);
                            let m, v = t.getPercentValue(h),
                                b = t.values.findIndex(e => v - e < 0);
                            if (0 === b) m = b;
                            else if (-1 === b) m = t.values.length - 1;
                            else {
                                let e = t.values[b - 1],
                                    r = t.values[b];
                                m = Math.abs(e - v) < Math.abs(r - v) ? b - 1 : b
                            }
                            m >= 0 && t.isThumbEditable(m) ? (n.preventDefault(), d.current = m, t.setFocusedThumb(m), y.current = o, t.setThumbDragging(d.current, !0), t.setThumbValue(m, v), c(window, "mouseup", g, !1), c(window, "touchend", g, !1), c(window, "pointerup", g, !1)) : d.current = null
                        }
                    },
                    g = e => {
                        var r, n;
                        (null !== (n = e.pointerId) && void 0 !== n ? n : null === (r = e.changedTouches) || void 0 === r ? void 0 : r[0].identifier) === y.current && (null != d.current && (t.setThumbDragging(d.current, !1), d.current = null), u(window, "mouseup", g, !1), u(window, "touchend", g, !1), u(window, "pointerup", g, !1))
                    };
                return "htmlFor" in o && o.htmlFor && (delete o.htmlFor, o.onClick = () => {
                    var e, r;
                    null === (e = document.getElementById(Wr(t, 0))) || void 0 === e || e.focus(), ln = r = "keyboard", pn(r, null)
                }), {
                    labelProps: o,
                    groupProps: {
                        role: "group",
                        ...i
                    },
                    trackProps: (0, Ur.v)({
                        onMouseDown(e) {
                            0 !== e.button || e.altKey || e.ctrlKey || e.metaKey || m(e, void 0, e.clientX, e.clientY)
                        },
                        onPointerDown(e) {
                            "mouse" === e.pointerType && (0 !== e.button || e.altKey || e.ctrlKey || e.metaKey) || m(e, e.pointerId, e.clientX, e.clientY)
                        },
                        onTouchStart(e) {
                            m(e, e.changedTouches[0].identifier, e.changedTouches[0].clientX, e.changedTouches[0].clientY)
                        },
                        style: {
                            position: "relative",
                            touchAction: "none"
                        }
                    }, h),
                    outputProps: {
                        htmlFor: t.values.map((e, r) => Wr(t, r)).join(" "),
                        "aria-live": "off"
                    }
                }
            }
            var xn = function(e) {
                    return (0, V._u)((0, V.o$)(null == e ? void 0 : e.height), (0, V.o$)(null == e ? void 0 : e.borderWidth), (0, V.o$)(null == e ? void 0 : e.borderWidth))
                },
                jn = F.Ay.div.withConfig({
                    displayName: "EventDetailsSliderstyled__EventDetailsSliderContainer",
                    componentId: "sc-1812brl-0"
                })(["display:grid;align-items:end;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsSlider,
                        n = t.EventDetailsSliderThumb;
                    return (0, F.AH)(["height:", ";", ""], (0, V._u)(xn(n), (0, V.o$)(20)), V.se.getPaddingStyles(r))
                }),
                En = F.Ay.div.withConfig({
                    displayName: "EventDetailsSliderstyled__EventDetailsSliderTrack",
                    componentId: "sc-1812brl-1"
                })(["width:100%;cursor:pointer;position:relative;&:before{content:'';display:block;position:absolute;width:100%;top:50%;transform:translateY(-50%);}&:after{content:'';display:block;position:absolute;top:50%;transform:translateY(-50%);}", ""], function(e) {
                    var t = e.theme,
                        r = e.progress,
                        n = t.preset,
                        o = n.EventDetailsSliderTrack,
                        i = n.EventDetailsSliderTrackProgress,
                        a = n.EventDetailsSliderThumb;
                    return (0, F.AH)(["height:", ";&:before{background:", ";height:", ";", "}&:after{height:", ";width:", "%;background:", ";border-color:", ";", "}"], xn(a), null == o ? void 0 : o.background, (0, V.o$)(null == o ? void 0 : o.height), V.se.getBorderStyles(o), (0, V.o$)(null == o ? void 0 : o.height), "rtl" === ce.i.direction ? 100 - r : r, null == i ? void 0 : i.background, null == i ? void 0 : i.borderColor, V.se.getBorderRadiusStyle(null == o ? void 0 : o.borderRadius))
                }),
                Cn = F.Ay.span.withConfig({
                    displayName: "EventDetailsSliderstyled__EventDetailsSliderMark",
                    componentId: "sc-1812brl-2"
                })(["position:absolute;top:50%;transform:translate(-50%,-50%);border-radius:50%;", ""], function(e) {
                    var t = e.theme,
                        r = e.left,
                        n = t.preset,
                        o = n.EventDetailsSliderTrack,
                        i = n.EventDetailsSliderMarkBalanced,
                        a = n.EventDetailsSliderMarkBalancedSelected,
                        s = n.EventDetailsSliderThumb,
                        l = (0, V._u)((0, V.o$)(null == o ? void 0 : o.height), (0, V.o$)(-2));
                    return (0, F.AH)(["left:", "%;", " &[data-min='true']{transform:translate(0,-50%);}&[data-max='true']{transform:translate(-100%,-50%);}&[data-most-balance='true']{z-index:2;background-clip:content-box;&[data-selected='false']{background:", ";", " ", "}&[data-selected='true']{background:", ";", " ", " &[data-min='true']{left:calc(", " / 2);transform:translate(-50%,-50%);}&[data-max='true']{left:calc( 100% - calc(", " / 2) );transform:translate(-50%,-50%);}}}"], r, V.se.getSizeStyles({
                        width: l,
                        height: l
                    }), null == i ? void 0 : i.background, V.se.getSizeStyles(i), V.se.getBorderStyles(i), null == a ? void 0 : a.background, V.se.getSizeStyles(a), V.se.getBorderStyles(a), xn(s), xn(s))
                }),
                In = (0, F.Ay)("div").withConfig({
                    displayName: "EventDetailsSliderstyled__EventDetailsSliderThumbLabel",
                    componentId: "sc-1812brl-3"
                })(["position:absolute;left:50%;transform:translate(-50%);", ""], function(e) {
                    var t, r = e.theme.preset,
                        n = r.EventDetailsSlider,
                        o = r.EventDetailsSliderSelected;
                    return (0, F.AH)(["color:", ";top:", ";", ""], null == o ? void 0 : o.color, (0, V.o$)(-20), V.se.getFontStyles(null !== (t = null == o ? void 0 : o.font) && void 0 !== t ? t : null == n ? void 0 : n.font))
                }),
                Pn = F.Ay.div.withConfig({
                    displayName: "EventDetailsSliderstyled__EventDetailsSliderThumbContainer",
                    componentId: "sc-1812brl-4"
                })(["top:50%;z-index:1;"]),
                Mn = (0, F.Ay)("div").withConfig({
                    displayName: "EventDetailsSliderstyled__EventDetailsSliderThumbCircle",
                    componentId: "sc-1812brl-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsSliderThumb;
                    return (0, F.AH)(["background:", ";", " ", ""], null == t ? void 0 : t.background, V.se.getBorderStyles(t), V.se.getSizeStyles(t))
                }),
                Dn = r(37425);

            function Bn(e, t, r) {
                let o = (0, n.useRef)(t),
                    i = (0, tn.J)(() => {
                        r && r(o.current)
                    });
                (0, n.useEffect)(() => {
                    var t;
                    let r = null == e || null === (t = e.current) || void 0 === t ? void 0 : t.form;
                    return null == r || r.addEventListener("reset", i), () => {
                        null == r || r.removeEventListener("reset", i)
                    }
                }, [e, i])
            }

            function An(e) {
                if (!e) return;
                let t = !0;
                return r => {
                    let n = { ...r,
                        preventDefault() {
                            r.preventDefault()
                        },
                        isDefaultPrevented: () => r.isDefaultPrevented(),
                        stopPropagation() {
                            t = !0
                        },
                        continuePropagation() {
                            t = !1
                        },
                        isPropagationStopped: () => t
                    };
                    e(n), t && r.stopPropagation()
                }
            }

            function Tn(e) {
                return {
                    keyboardProps: e.isDisabled ? {} : {
                        onKeyDown: An(e.onKeyDown),
                        onKeyUp: An(e.onKeyUp)
                    }
                }
            }
            let Nn = !1;

            function Hn() {
                return Nn
            }

            function Rn(e, t) {
                if (!Hn()) return !(!t || !e) && e.contains(t);
                if (!e || !t) return !1;
                let r = t;
                for (; null !== r;) {
                    if (r === e) return !0;
                    r = "SLOT" === r.tagName && r.assignedSlot ? r.assignedSlot.parentNode : (0, Kr.Ng)(r) ? r.host : r.parentNode
                }
                return !1
            }
            const Ln = (e = document) => {
                var t;
                if (!Hn()) return e.activeElement;
                let r = e.activeElement;
                for (; r && "shadowRoot" in r && (null === (t = r.shadowRoot) || void 0 === t ? void 0 : t.activeElement);) r = r.shadowRoot.activeElement;
                return r
            };

            function Fn(e) {
                return Hn() && e.target.shadowRoot && e.composedPath ? e.composedPath()[0] : e.target
            }

            function Vn(e) {
                const t = (0, Kr.TW)(e),
                    r = Ln(t);
                if ("virtual" === ln) {
                    let n = r;
                    (0, Zr.v)(() => {
                        Ln(t) === n && e.isConnected && (0, Dn.e)(e)
                    })
                } else(0, Dn.e)(e)
            }

            function zn(e) {
                let {
                    isDisabled: t,
                    onFocus: r,
                    onBlur: o,
                    onFocusChange: i
                } = e;
                const a = (0, n.useCallback)(e => {
                        if (e.target === e.currentTarget) return o && o(e), i && i(!1), !0
                    }, [o, i]),
                    s = on(a),
                    l = (0, n.useCallback)(e => {
                        const t = (0, Kr.TW)(e.target),
                            n = t ? Ln(t) : Ln();
                        e.target === e.currentTarget && n === Fn(e.nativeEvent) && (r && r(e), i && i(!0), s(e))
                    }, [i, r, s]);
                return {
                    focusProps: {
                        onFocus: !t && (r || i || o) ? l : void 0,
                        onBlur: t || !o && !i ? void 0 : a
                    }
                }
            }
            var $n = r(93755);
            let Wn = n.createContext(null);

            function Gn(e, t) {
                let {
                    focusProps: r
                } = zn(e), {
                    keyboardProps: o
                } = Tn(e), i = (0, Ur.v)(r, o), a = function(e) {
                    let t = (0, n.useContext)(Wn) || {};
                    (0, $n.w)(t, e);
                    let {
                        ref: r,
                        ...o
                    } = t;
                    return o
                }(t), s = e.isDisabled ? {} : a, l = (0, n.useRef)(e.autoFocus);
                (0, n.useEffect)(() => {
                    l.current && t.current && Vn(t.current), l.current = !1
                }, [t]);
                let c = e.excludeFromTabOrder ? -1 : 0;
                return e.isDisabled && (c = void 0), {
                    focusableProps: (0, Ur.v)({ ...i,
                        tabIndex: c
                    }, s)
                }
            }

            function Un(e, t) {
                let {
                    index: r = 0,
                    isRequired: o,
                    validationState: i,
                    isInvalid: a,
                    trackRef: s,
                    inputRef: l,
                    orientation: c = t.orientation,
                    name: u
                } = e, d = e.isDisabled || t.isDisabled, f = "vertical" === c, {
                    direction: p
                } = Rr(), {
                    addGlobalListener: h,
                    removeGlobalListener: y
                } = (0, Gr.A)(), m = $r.get(t);
                var g;
                const {
                    labelProps: v,
                    fieldProps: b
                } = Sn({ ...e,
                    id: Wr(t, r),
                    "aria-labelledby": `${m.id} ${null!==(g=e["aria-labelledby"])&&void 0!==g?g:""}`.trim()
                }), w = t.values[r], k = (0, n.useCallback)(() => {
                    l.current && (0, Dn.e)(l.current)
                }, [l]), _ = t.focusedThumb === r;
                (0, n.useEffect)(() => {
                    _ && k()
                }, [_, k]);
                let S = "rtl" === p,
                    O = (0, n.useRef)(null),
                    {
                        keyboardProps: x
                    } = Tn({
                        onKeyDown(e) {
                            let {
                                getThumbMaxValue: n,
                                getThumbMinValue: o,
                                decrementThumb: i,
                                incrementThumb: a,
                                setThumbValue: s,
                                setThumbDragging: l,
                                pageSize: c
                            } = t;
                            if (/^(PageUp|PageDown|Home|End)$/.test(e.key)) {
                                switch (e.preventDefault(), l(r, !0), e.key) {
                                    case "PageUp":
                                        a(r, c);
                                        break;
                                    case "PageDown":
                                        i(r, c);
                                        break;
                                    case "Home":
                                        s(r, o(r));
                                        break;
                                    case "End":
                                        s(r, n(r))
                                }
                                l(r, !1)
                            } else e.continuePropagation()
                        }
                    }),
                    {
                        moveProps: j
                    } = rn({
                        onMoveStart() {
                            O.current = null, t.setThumbDragging(r, !0)
                        },
                        onMove({
                            deltaX: e,
                            deltaY: n,
                            pointerType: o,
                            shiftKey: i
                        }) {
                            const {
                                getThumbPercent: a,
                                setThumbPercent: l,
                                decrementThumb: c,
                                incrementThumb: u,
                                step: d,
                                pageSize: p
                            } = t;
                            if (!s.current) return;
                            let {
                                width: h,
                                height: y
                            } = s.current.getBoundingClientRect(), m = f ? y : h;
                            if (null == O.current && (O.current = a(r) * m), "keyboard" === o) e > 0 && S || e < 0 && !S || n > 0 ? c(r, i ? p : d) : u(r, i ? p : d);
                            else {
                                let t = f ? n : e;
                                (f || S) && (t = -t), O.current += t, l(r, mr(O.current / m, 0, 1))
                            }
                        },
                        onMoveEnd() {
                            t.setThumbDragging(r, !1)
                        }
                    });
                t.setThumbEditable(r, !d);
                const {
                    focusableProps: E
                } = Gn((0, Ur.v)(e, {
                    onFocus: () => t.setFocusedThumb(r),
                    onBlur: () => t.setFocusedThumb(void 0)
                }), l);
                let C = (0, n.useRef)(void 0),
                    I = e => {
                        k(), C.current = e, t.setThumbDragging(r, !0), h(window, "mouseup", P, !1), h(window, "touchend", P, !1), h(window, "pointerup", P, !1)
                    },
                    P = e => {
                        var n, o;
                        (null !== (o = e.pointerId) && void 0 !== o ? o : null === (n = e.changedTouches) || void 0 === n ? void 0 : n[0].identifier) === C.current && (k(), t.setThumbDragging(r, !1), y(window, "mouseup", P, !1), y(window, "touchend", P, !1), y(window, "pointerup", P, !1))
                    },
                    M = t.getThumbPercent(r);
                (f || "rtl" === p) && (M = 1 - M);
                let D = d ? {} : (0, Ur.v)(x, j, {
                    onMouseDown: e => {
                        0 !== e.button || e.altKey || e.ctrlKey || e.metaKey || I()
                    },
                    onPointerDown: e => {
                        0 !== e.button || e.altKey || e.ctrlKey || e.metaKey || I(e.pointerId)
                    },
                    onTouchStart: e => {
                        I(e.changedTouches[0].identifier)
                    }
                });
                return Bn(l, w, e => {
                    t.setThumbValue(r, e)
                }), {
                    inputProps: (0, Ur.v)(E, b, {
                        type: "range",
                        tabIndex: d ? void 0 : 0,
                        min: t.getThumbMinValue(r),
                        max: t.getThumbMaxValue(r),
                        step: t.step,
                        value: w,
                        name: u,
                        disabled: d,
                        "aria-orientation": c,
                        "aria-valuetext": t.getThumbValueLabel(r),
                        "aria-required": o || void 0,
                        "aria-invalid": a || "invalid" === i || void 0,
                        "aria-errormessage": e["aria-errormessage"],
                        "aria-describedby": [m["aria-describedby"], e["aria-describedby"]].filter(Boolean).join(" "),
                        "aria-details": [m["aria-details"], e["aria-details"]].filter(Boolean).join(" "),
                        onChange: e => {
                            t.setThumbValue(r, parseFloat(e.target.value))
                        }
                    }),
                    thumbProps: { ...D,
                        style: {
                            position: "absolute",
                            [f ? "top" : "left"]: 100 * M + "%",
                            transform: "translate(-50%, -50%)",
                            touchAction: "none"
                        }
                    },
                    labelProps: v,
                    isDragging: t.isThumbDragging(r),
                    isDisabled: d,
                    isFocused: _
                }
            }

            function qn(e) {
                let t = e;
                return t.nativeEvent = e, t.isDefaultPrevented = () => t.defaultPrevented, t.isPropagationStopped = () => t.cancelBubble, t.persist = () => {}, t
            }

            function Kn(e, t) {
                Object.defineProperty(e, "target", {
                    value: t
                }), Object.defineProperty(e, "currentTarget", {
                    value: t
                })
            }

            function Zn(e) {
                let t = (0, n.useRef)({
                    isFocused: !1,
                    observer: null
                });
                (0, nn.N)(() => {
                    const e = t.current;
                    return () => {
                        e.observer && (e.observer.disconnect(), e.observer = null)
                    }
                }, []);
                let r = (0, tn.J)(t => {
                    null == e || e(t)
                });
                return (0, n.useCallback)(e => {
                    if (e.target instanceof HTMLButtonElement || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
                        t.current.isFocused = !0;
                        let n = e.target,
                            o = e => {
                                if (t.current.isFocused = !1, n.disabled) {
                                    let t = qn(e);
                                    r(t)
                                }
                                t.current.observer && (t.current.observer.disconnect(), t.current.observer = null)
                            };
                        n.addEventListener("focusout", o, {
                            once: !0
                        }), t.current.observer = new MutationObserver(() => {
                            if (t.current.isFocused && n.disabled) {
                                var e;
                                null === (e = t.current.observer) || void 0 === e || e.disconnect();
                                let r = n === document.activeElement ? null : document.activeElement;
                                n.dispatchEvent(new FocusEvent("blur", {
                                    relatedTarget: r
                                })), n.dispatchEvent(new FocusEvent("focusout", {
                                    bubbles: !0,
                                    relatedTarget: r
                                }))
                            }
                        }), t.current.observer.observe(n, {
                            attributes: !0,
                            attributeFilter: ["disabled"]
                        })
                    }
                }, [r])
            }

            function Qn(e) {
                let {
                    isDisabled: t,
                    onBlurWithin: r,
                    onFocusWithin: o,
                    onFocusWithinChange: i
                } = e, a = (0, n.useRef)({
                    isFocusWithin: !1
                }), {
                    addGlobalListener: s,
                    removeAllGlobalListeners: l
                } = (0, Gr.A)(), c = (0, n.useCallback)(e => {
                    e.currentTarget.contains(e.target) && a.current.isFocusWithin && !e.currentTarget.contains(e.relatedTarget) && (a.current.isFocusWithin = !1, l(), r && r(e), i && i(!1))
                }, [r, i, a, l]), u = Zn(c), d = (0, n.useCallback)(e => {
                    if (!e.currentTarget.contains(e.target)) return;
                    const t = (0, Kr.TW)(e.target),
                        r = Ln(t);
                    if (!a.current.isFocusWithin && r === Fn(e.nativeEvent)) {
                        o && o(e), i && i(!0), a.current.isFocusWithin = !0, u(e);
                        let r = e.currentTarget;
                        s(t, "focus", e => {
                            if (a.current.isFocusWithin && !Rn(r, e.target)) {
                                let n = new t.defaultView.FocusEvent("blur", {
                                    relatedTarget: e.target
                                });
                                Kn(n, r);
                                let o = qn(n);
                                c(o)
                            }
                        }, {
                            capture: !0
                        })
                    }
                }, [o, i, u, s, c]);
                return t ? {
                    focusWithinProps: {
                        onFocus: void 0,
                        onBlur: void 0
                    }
                } : {
                    focusWithinProps: {
                        onFocus: d,
                        onBlur: c
                    }
                }
            }
            const Jn = {
                border: 0,
                clip: "rect(0 0 0 0)",
                clipPath: "inset(50%)",
                height: "1px",
                margin: "-1px",
                overflow: "hidden",
                padding: 0,
                position: "absolute",
                width: "1px",
                whiteSpace: "nowrap"
            };

            function Xn(e) {
                let {
                    children: t,
                    elementType: r = "div",
                    isFocusable: o,
                    style: i,
                    ...a
                } = e, {
                    visuallyHiddenProps: s
                } = function(e = {}) {
                    let {
                        style: t,
                        isFocusable: r
                    } = e, [o, i] = (0, n.useState)(!1), {
                        focusWithinProps: a
                    } = Qn({
                        isDisabled: !r,
                        onFocusWithinChange: e => i(e)
                    });
                    return {
                        visuallyHiddenProps: { ...a,
                            style: (0, n.useMemo)(() => o ? t : t ? { ...Jn,
                                ...t
                            } : Jn, [o])
                        }
                    }
                }(e);
                return n.createElement(r, (0, Ur.v)(a, s), t)
            }

            function Yn(e) {
                return Yn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Yn(e)
            }
            var eo = ["maxValue"];

            function to(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ro(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? to(Object(r), !0).forEach(function(t) {
                        no(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : to(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function no(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Yn(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Yn(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Yn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function oo(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return io(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? io(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function io(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var ao = function(e) {
                    var t = e.minValue,
                        r = e.maxValue;
                    return (e.value - t) / (r - t) * 100
                },
                so = function(e) {
                    if (0 === e.length) return "";
                    var t = oo(e, 1)[0],
                        r = e.find(function(e) {
                            return e.isMB
                        });
                    return r ? r.label : t.label
                },
                lo = function(e, t) {
                    return {
                        min: t === e.getThumbMinValue(0),
                        max: t === e.getThumbMaxValue(0)
                    }
                },
                co = function(e) {
                    var t, r, n = e.maxValue,
                        o = void 0 === n ? 100 : n,
                        i = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, eo);
                    return {
                        marks: null === (t = i.marks) || void 0 === t ? void 0 : t.map(function(e, t) {
                            return ro(ro({}, e), {}, {
                                value: o - t
                            })
                        }),
                        value: o - (null !== (r = null == i ? void 0 : i.value) && void 0 !== r ? r : 0),
                        onChange: function(e) {
                            var t;
                            null === (t = i.onChange) || void 0 === t || t.call(i, o - e)
                        }
                    }
                };

            function uo(e) {
                return uo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, uo(e)
            }

            function fo(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function po(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? fo(Object(r), !0).forEach(function(t) {
                        ho(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : fo(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ho(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != uo(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != uo(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == uo(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var yo = function(e) {
                var t = e.state,
                    r = e.trackRef,
                    o = e.label,
                    i = (0, n.useRef)(null),
                    a = Un({
                        trackRef: r,
                        inputRef: i
                    }, t),
                    s = a.thumbProps,
                    l = a.inputProps,
                    c = lo(t, t.getThumbValue(0)),
                    u = c.min,
                    f = c.max;
                return (0, d.jsxs)(Pn, po(po({}, s), {}, {
                    style: po(po(po({}, s.style), u && {
                        transform: "translate(0, -50%)"
                    }), f && {
                        transform: "translate(-100%, -50%)"
                    }),
                    children: [(0, d.jsx)(Mn, {
                        children: o ? (0, d.jsx)(In, {
                            children: o
                        }) : null
                    }), (0, d.jsx)(Xn, {
                        children: (0, d.jsx)("input", po({
                            ref: i
                        }, l))
                    })]
                }))
            };

            function mo(e) {
                return mo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, mo(e)
            }
            var go = ["minValue", "maxValue", "name"];

            function vo(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function bo(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? vo(Object(r), !0).forEach(function(t) {
                        wo(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : vo(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function wo(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != mo(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != mo(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == mo(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var ko = function(e) {
                    var t, r = e.minValue,
                        o = void 0 === r ? 0 : r,
                        i = e.maxValue,
                        a = void 0 === i ? 100 : i,
                        s = e.name,
                        l = void 0 === s ? " " : s,
                        c = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, go),
                        u = "rtl" === ce.i.direction ? co(bo(bo({}, c), {}, {
                            maxValue: a
                        })) : c,
                        f = u.onChange,
                        p = u.value,
                        h = u.marks,
                        y = (0, n.useRef)(null),
                        m = function(e = {}) {
                            let {
                                locale: t
                            } = Rr();
                            return (0, n.useMemo)(() => new $488c6ddbf4ef74c2$export$cc77c4ff7e8673c5(t, e), [t, e])
                        }(),
                        g = Sr(bo(bo({}, c), {}, {
                            numberFormatter: m,
                            minValue: o,
                            maxValue: a,
                            value: p,
                            onChange: f
                        })),
                        v = On(bo({
                            minValue: o,
                            maxValue: a,
                            "aria-label": l.trim()
                        }, c), g, y),
                        b = v.groupProps,
                        w = v.trackProps,
                        k = g.getThumbValue(0),
                        _ = null == h || null === (t = h.find(function(e) {
                            return e.value === p
                        })) || void 0 === t ? void 0 : t.label,
                        S = null == h ? void 0 : h.find(function(e) {
                            return e.isMB
                        }),
                        O = lo(g, null == S ? void 0 : S.value),
                        x = O.min,
                        j = O.max;
                    return (0, d.jsx)(jn, bo(bo({}, b), {}, {
                        children: (0, d.jsxs)(En, bo(bo({
                            ref: y,
                            progress: 100 * g.getThumbPercent(0)
                        }, w), {}, {
                            children: [S ? (0, d.jsx)(Cn, {
                                "data-most-balance": !0,
                                "data-selected": S.value === k,
                                "data-min": x,
                                "data-max": j,
                                left: ao({
                                    minValue: o,
                                    maxValue: a,
                                    value: S.value
                                })
                            }) : null, (0, d.jsx)(yo, {
                                label: _,
                                state: g,
                                trackRef: y
                            })]
                        }))
                    }))
                },
                _o = function(e) {
                    var t, r, o = (0, n.useMemo)(function() {
                            return e.flat().reduce(function(e, t) {
                                var r;
                                return e.some(function(e) {
                                    return e.label === t.sv
                                }) || e.push({
                                    label: null !== (r = t.sv) && void 0 !== r ? r : "",
                                    value: e.length,
                                    isMB: t.isMB
                                }), e
                            }, [])
                        }, [e]),
                        i = function() {
                            var e = (0, n.useContext)(f);
                            if (!e) throw new Error("Missing PrintOddsContext.Provider in the tree");
                            return (0, l.n)(e, function(e) {
                                return {
                                    sliderLabel: e.sliderLabel,
                                    isSliderDirty: e.isSliderDirty,
                                    setIsSliderDirty: e.setIsSliderDirty,
                                    setSliderLabel: e.setSliderLabel
                                }
                            }, c.x)
                        }(),
                        a = i.sliderLabel,
                        s = i.setSliderLabel,
                        u = i.setIsSliderDirty,
                        d = i.isSliderDirty,
                        p = null !== (t = null === (r = o.find(function(e) {
                            return e.label === a
                        })) || void 0 === r ? void 0 : r.value) && void 0 !== t ? t : 0;
                    o.map(function(e) {
                        return e.label
                    }).includes(a) || (s(so(o)), u(!1));
                    return (0, n.useLayoutEffect)(function() {
                        d || s(so(o))
                    }, [o]), {
                        sliderMarks: o,
                        sliderLabel: a,
                        sliderValue: p,
                        handleSliderChange: function(e) {
                            var t, r = null === (t = o.find(function(t) {
                                return t.value === e
                            })) || void 0 === t ? void 0 : t.label;
                            r && (d || u(!0), s(r))
                        }
                    }
                };

            function So(e) {
                return So = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, So(e)
            }
            var Oo = ["children", "showHeader"];

            function xo(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function jo(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? xo(Object(r), !0).forEach(function(t) {
                        Eo(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : xo(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Eo(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != So(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != So(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == So(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Co(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Io(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Io(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Io(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Po = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, Oo),
                        o = Co((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, jo(jo({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(Mo, jo(jo({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(Mo, jo(jo({}, n), {}, {
                        children: t
                    }))
                },
                Mo = function(e) {
                    var t = e.children,
                        r = e.market,
                        n = e.showHint,
                        o = e.marketOdds,
                        i = _o(o),
                        a = i.handleSliderChange,
                        s = i.sliderLabel,
                        l = i.sliderValue,
                        c = i.sliderMarks,
                        u = o.map(function(e) {
                            return e.filter(function(e) {
                                return e.sv === s
                            })
                        });
                    return (0, d.jsxs)(h.$0, {
                        children: [n && r.hint ? (0, d.jsx)(y, {
                            hint: r.hint
                        }) : null, (0, d.jsx)(h.m1, {
                            children: u.map(function(e, n) {
                                return (0, d.jsx)(h.Ju, {
                                    children: e.map(function(e) {
                                        return t({
                                            odd: e,
                                            market: r
                                        })
                                    })
                                }, n)
                            })
                        }), (0, d.jsx)(ko, {
                            minValue: 0,
                            maxValue: c.length - 1,
                            value: l,
                            marks: c,
                            onChange: a,
                            name: r.name
                        }), (0, d.jsx)(I, {
                            marketTypeId: r.typeId,
                            isBB: r.isBB
                        })]
                    })
                },
                Do = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant9styled__EventDetailsMarketSVContainer",
                    componentId: "sc-1ckbiti-0"
                })(["display:grid;gap:8px;"]),
                Bo = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant9styled__EventDetailsMarketOddHeader",
                    componentId: "sc-1ckbiti-1"
                })(["text-align:start;display:flex;gap:4px;"]);

            function Ao(e) {
                return Ao = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ao(e)
            }
            var To = ["children", "showHeader"];

            function No(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Ho(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? No(Object(r), !0).forEach(function(t) {
                        Ro(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : No(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Ro(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ao(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Ao(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ao(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Lo(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Fo(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Fo(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Fo(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Vo = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, To),
                        o = Lo((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, Ho(Ho({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(zo, Ho(Ho({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(zo, Ho(Ho({}, n), {}, {
                        children: t
                    }))
                },
                zo = function(e) {
                    var t = e.children,
                        r = e.market,
                        n = e.showHint,
                        o = e.marketOdds,
                        i = xe(o),
                        s = r.typeId === a.dE.Handicap1x2;
                    return (0, d.jsxs)(h.$0, {
                        children: [n && r.hint ? (0, d.jsx)(y, {
                            hint: r.hint
                        }) : null, i.map(function(e) {
                            var n = Lo(e, 2),
                                o = n[0],
                                i = n[1];
                            return (0, d.jsxs)(Do, {
                                children: [o ? (0, d.jsxs)(Bo, {
                                    children: [s ? (0, d.jsx)(x.K, {
                                        messageKey: "Starts"
                                    }) : null, (0, d.jsx)("span", {
                                        children: o
                                    })]
                                }) : null, (0, d.jsx)(h.m1, {
                                    children: i.map(function(e) {
                                        return (0, d.jsx)(h.Ju, {
                                            children: t({
                                                odd: e,
                                                market: r,
                                                showSV: !1
                                            })
                                        }, e.id)
                                    })
                                })]
                            }, o)
                        }), (0, d.jsx)(I, {
                            marketTypeId: r.typeId,
                            isBB: r.isBB
                        })]
                    })
                },
                $o = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant10styled__EventDetailsMarketOddHeader",
                    componentId: "sc-1ny8hkb-0"
                })([""]),
                Wo = (0, F.Ay)(h.Aq).withConfig({
                    displayName: "EventDetailsMarketBoxVariant10styled__HeaderName",
                    componentId: "sc-1ny8hkb-1"
                })([""]),
                Go = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant10styled__ChildMarketBoxContainer",
                    componentId: "sc-1ny8hkb-2"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:repeat(auto-fit,minmax(0,1fr));align-items:flex-start;", ""], function(e) {
                    var t, r = e.theme.preset,
                        n = r.EventDetailsMarketBox,
                        o = r.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";"], (0, V.o$)(null !== (t = null == o ? void 0 : o.columnSpacing) && void 0 !== t ? t : null == n ? void 0 : n.spacing))
                }),
                Uo = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant10styled__ChildMarketName",
                    componentId: "sc-1ny8hkb-3"
                })(["display:flex;align-items:center;align-self:stretch;justify-content:center;"]),
                qo = function(e) {
                    var t = e.headers;
                    return (0, d.jsxs)(h.m1, {
                        children: [(0, d.jsx)("div", {}), t.map(function(e) {
                            return (0, d.jsx)(h.Ju, {
                                children: (0, d.jsx)($o, {
                                    children: (0, d.jsx)(Wo, {
                                        children: e.name
                                    })
                                })
                            }, e.id)
                        })]
                    })
                };

            function Ko(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Zo(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Zo(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Zo(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Qo = function(e) {
                var t = e.marketOdds,
                    r = e.headers,
                    n = e.market,
                    o = e.children,
                    i = xe(t),
                    s = function(e) {
                        return r.map(function(t) {
                            return je(t, e)
                        })
                    };
                return i.map(function(e) {
                    var t = Ko(e, 2),
                        r = t[0],
                        i = t[1];
                    return (0, d.jsxs)(Go, {
                        children: [(0, d.jsx)(Uo, {
                            children: r
                        }), s(i).map(function(e, t) {
                            return (0, d.jsx)(h.Ju, {
                                children: e ? o({
                                    odd: e,
                                    market: n,
                                    variant: a.TF.OddValueOnly
                                }) : null
                            }, t)
                        })]
                    }, r)
                })
            };

            function Jo(e) {
                return Jo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Jo(e)
            }
            var Xo = ["children", "showHeader"];

            function Yo(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ei(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Yo(Object(r), !0).forEach(function(t) {
                        ti(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Yo(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ti(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Jo(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Jo(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Jo(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function ri(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ni(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ni(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ni(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var oi = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, Xo),
                        o = ri((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, ei(ei({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(ii, ei(ei({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(ii, ei(ei({}, n), {}, {
                        children: t
                    }))
                },
                ii = function(e) {
                    var t, r, n = e.children,
                        o = e.market,
                        i = e.showHint,
                        a = e.marketOdds,
                        s = null !== (t = null === (r = o.headers) || void 0 === r || null === (r = r[0]) || void 0 === r ? void 0 : r.odds) && void 0 !== t ? t : [];
                    return (0, d.jsxs)(h.$0, {
                        children: [i && o.hint ? (0, d.jsx)(y, {
                            hint: o.hint
                        }) : null, (0, d.jsx)(qo, {
                            headers: s
                        }), (0, d.jsx)(Qo, {
                            marketOdds: a,
                            market: o,
                            headers: s,
                            children: n
                        }), (0, d.jsx)(I, {
                            marketTypeId: o.typeId,
                            isBB: o.isBB
                        })]
                    })
                },
                ai = r(67527),
                si = F.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxTabsstyled__EventDetailsMarketBoxTab",
                    componentId: "sc-uikaj6-0"
                })(["display:flex;align-items:center;cursor:pointer;touch-action:manipulation;gap:4px;", ""], function(e) {
                    var t = e.theme,
                        r = e.selected,
                        n = t.preset,
                        o = n.EventDetailsMarketBoxTab,
                        i = n.EventDetailsMarketBoxTabSelected;
                    return (0, F.AH)(["", ";", ""], (0, k.k5)({
                        common: o,
                        selected: i,
                        isSelected: r
                    }), r && (0, F.AH)(["", "{border-color:", ";svg{color:", ";}}"], ai.E3, null == i ? void 0 : i.color, null == i ? void 0 : i.color))
                }),
                li = (0, F.Ay)(k.tU).withConfig({
                    displayName: "EventDetailsMarketBoxTabsstyled__EventDetailsMarketBoxTabsContainer",
                    componentId: "sc-uikaj6-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsMarketBoxTabs,
                        n = t.EventDetailsMarketBoxTab;
                    return (0, F.AH)(["", ""], (0, k.qE)({
                        tabsContainer: r,
                        tab: n
                    }))
                }),
                ci = r(8145),
                ui = function(e) {
                    var t = e.competitors,
                        r = e.onChange,
                        o = e.selectedId,
                        i = e.champId,
                        a = e.sportId,
                        s = e.showLogos,
                        l = (0, n.useContext)(ci.VG).imageType;
                    return (0, d.jsx)(li, {
                        children: t.map(function(e) {
                            return (0, d.jsxs)(si, {
                                onClick: function() {
                                    return t = e.id, void(o !== t && r(t));
                                    var t
                                },
                                selected: o === e.id,
                                children: [(0, d.jsx)(h.gr, {
                                    showImage: s,
                                    champId: i,
                                    sportId: a,
                                    competitor: e,
                                    imageType: l,
                                    placeholder: (0, d.jsx)(h.ZW, {})
                                }), e.name]
                            }, e.id)
                        })
                    })
                },
                di = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketBoxContainer",
                    componentId: "sc-pt3a5o-0"
                })(["display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.columnSpacing))
                }),
                fi = (0, F.Ay)(di).withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketsHeadersContainer",
                    componentId: "sc-pt3a5o-1"
                })([""]),
                pi = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketHeader",
                    componentId: "sc-pt3a5o-2"
                })([""]),
                hi = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketHeaderOdd",
                    componentId: "sc-pt3a5o-3"
                })([""]),
                yi = (0, F.Ay)(h.Aq).withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__HeaderName",
                    componentId: "sc-pt3a5o-4"
                })([""]),
                mi = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketPlayer",
                    componentId: "sc-pt3a5o-5"
                })(["display:flex;align-items:center;align-self:stretch;overflow:hidden;"]),
                gi = (0, F.Ay)(h.S3).withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketPlayerName",
                    componentId: "sc-pt3a5o-6"
                })([""]),
                vi = F.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ShowMoreButton",
                    componentId: "sc-pt3a5o-7"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.ShowMoreButton,
                        n = t.ShowMoreButtonHovered;
                    return (0, F.AH)(["", ";"], V.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                bi = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketOdd",
                    componentId: "sc-pt3a5o-8"
                })(["display:grid;"]),
                wi = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketColumns",
                    componentId: "sc-pt3a5o-9"
                })(["display:grid;gap:8px;grid-template-columns:minmax(6ch,1fr) 3fr 40px;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.columnSpacing))
                }),
                ki = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketLine",
                    componentId: "sc-pt3a5o-10"
                })(["display:grid;align-items:center;justify-content:center;& > span{", ";}"], V.se.getClippedTextStyles()),
                _i = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant11styled__ChildMarketOddContainer",
                    componentId: "sc-pt3a5o-11"
                })(["display:grid;"]),
                Si = function(e) {
                    var t = e.headers;
                    return (0, d.jsxs)(fi, {
                        children: [(0, d.jsx)("div", {}), (0, d.jsx)(h.m1, {
                            children: null == t ? void 0 : t.map(function(e) {
                                return (0, d.jsxs)(wi, {
                                    children: [(0, d.jsx)(pi, {
                                        children: (0, d.jsx)(yi, {
                                            children: (0, d.jsx)(x.K, {
                                                messageKey: "line"
                                            })
                                        })
                                    }), (0, d.jsx)(hi, {
                                        children: (0, d.jsx)(yi, {
                                            children: null == e ? void 0 : e.name
                                        })
                                    }), (0, d.jsx)(pi, {})]
                                }, e.id)
                            })
                        })]
                    })
                };

            function Oi(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return xi(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? xi(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function xi(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var ji = function(e) {
                    var t, r, o = e.market,
                        i = e.children,
                        s = e.odds,
                        l = e.headers,
                        c = e.type,
                        u = e.champId,
                        f = e.sportId,
                        p = e.competitor,
                        y = e.showLogos,
                        m = (0, n.useContext)(ci.VG).imageType,
                        g = Pe({
                            odds: Ee({
                                market: o,
                                odds: s,
                                type: c
                            }),
                            marketId: o.id,
                            headers: l
                        }),
                        v = g.oddsBySelectedLine,
                        b = g.selectedLine,
                        w = g.oddsByLine,
                        _ = g.onChange,
                        S = g.showMore;
                    return (0, d.jsxs)(di, {
                        title: null !== (t = o.childName) && void 0 !== t ? t : o.shortName,
                        children: [(0, d.jsxs)(mi, {
                            children: [p ? (0, d.jsx)(h.gr, {
                                showImage: y,
                                champId: u,
                                sportId: f,
                                competitor: p,
                                imageType: m,
                                placeholder: (0, d.jsx)(h.ZW, {})
                            }) : null, (0, d.jsx)(gi, {
                                children: null !== (r = o.childName) && void 0 !== r ? r : o.shortName
                            })]
                        }), (0, d.jsxs)(wi, {
                            children: [(0, d.jsx)(ki, {
                                children: (0, d.jsx)("span", {
                                    children: b
                                })
                            }), v.map(function(e, t) {
                                var r;
                                return (0, d.jsx)(bi, {
                                    children: e ? i({
                                        odd: e,
                                        market: o,
                                        variant: a.TF.OddValueOnly
                                    }) : null
                                }, null !== (r = null == e ? void 0 : e.id) && void 0 !== r ? r : t)
                            }), S ? (0, d.jsxs)(k.eB, {
                                showOptions: S,
                                maxHeight: 400,
                                children: [(0, d.jsx)(h.uZ, {}), (0, d.jsx)(h.fr, {
                                    withPortal: !0,
                                    style: {
                                        width: "auto"
                                    },
                                    children: w.map(function(e) {
                                        var t = Oi(e, 2);
                                        t[0];
                                        return t[1].map(function(e, t) {
                                            var r;
                                            return (0, d.jsx)(_i, {
                                                children: e ? i({
                                                    odd: e,
                                                    market: o,
                                                    variant: a.TF.OddValueAndSPOV,
                                                    onPress: function() {
                                                        return _(e)
                                                    }
                                                }) : null
                                            }, null !== (r = null == e ? void 0 : e.id) && void 0 !== r ? r : t)
                                        })
                                    })
                                })]
                            }) : (0, d.jsx)(ki, {})]
                        })]
                    }, o.id)
                },
                Ei = r(94216);

            function Ci(e) {
                return Ci = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ci(e)
            }
            var Ii = ["children", "showHeader"];

            function Pi(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Mi(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Pi(Object(r), !0).forEach(function(t) {
                        Di(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Pi(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Di(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ci(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Ci(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ci(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Bi(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ai(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Ai(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ai(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Ti = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, Ii),
                        o = Bi((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, Mi(Mi({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(Ni, Mi(Mi({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(Ni, Mi(Mi({}, n), {}, {
                        children: t
                    }))
                },
                Ni = function(e) {
                    var t, r, o, i = e.children,
                        a = e.childMarkets,
                        s = e.odds,
                        l = e.market,
                        c = e.showHint,
                        u = e.type,
                        f = e.competitors,
                        p = e.champId,
                        m = e.sportId,
                        g = e.showLogos,
                        v = Bi((0, n.useState)(!1), 2),
                        b = v[0],
                        w = v[1],
                        k = Bi((0, n.useState)(null !== (t = null === (r = f[0]) || void 0 === r ? void 0 : r.id) && void 0 !== t ? t : 0), 2),
                        _ = k[0],
                        S = k[1],
                        O = null === (o = a[0]) || void 0 === o ? void 0 : o.competitorId,
                        j = O ? a.filter(function(e) {
                            return e.competitorId === _
                        }) : a,
                        E = b ? j : j.slice(0, 5),
                        C = l.headers ? l.headers[0].odds : [];
                    return (0, d.jsxs)(h.$0, {
                        children: [c && l.hint ? (0, d.jsx)(y, {
                            hint: l.hint
                        }) : null, (0, d.jsxs)(h.wF, {
                            children: [O ? (0, d.jsx)(ui, {
                                showLogos: g,
                                champId: p,
                                sportId: m,
                                competitors: f,
                                selectedId: _,
                                onChange: S
                            }) : null, (0, d.jsx)(Si, {
                                headers: C
                            }), (0, d.jsx)(h.Ag, {
                                children: E.map(function(e) {
                                    return (0, d.jsx)(ji, {
                                        showLogos: g,
                                        competitor: (t = e.competitorId, (0, Ei.h)(t) ? (0, bt.Hc)(f, t) : void 0),
                                        champId: p,
                                        sportId: m,
                                        market: e,
                                        odds: s,
                                        type: u,
                                        headers: C,
                                        children: i
                                    }, e.id);
                                    var t
                                })
                            }), j.length > 5 ? (0, d.jsx)(vi, {
                                onClick: function() {
                                    return w(!b)
                                },
                                children: (0, d.jsx)(x.K, {
                                    messageKey: b ? "Show less players" : "Show more players"
                                })
                            }) : null]
                        }), (0, d.jsx)(I, {
                            marketTypeId: l.typeId,
                            isBB: l.isBB,
                            childMarkets: a
                        })]
                    })
                },
                Hi = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketBoxContainer",
                    componentId: "sc-1973pru-0"
                })(["display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.columnSpacing))
                }),
                Ri = (0, F.Ay)(Hi).withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketsHeadersContainer",
                    componentId: "sc-1973pru-1"
                })([""]),
                Li = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketHeader",
                    componentId: "sc-1973pru-2"
                })([""]),
                Fi = (0, F.Ay)(h.Aq).withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__HeaderName",
                    componentId: "sc-1973pru-3"
                })([""]),
                Vi = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketHeaderOdd",
                    componentId: "sc-1973pru-4"
                })([""]),
                zi = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketPlayer",
                    componentId: "sc-1973pru-5"
                })(["display:flex;align-items:center;align-self:stretch;overflow:hidden;"]),
                $i = (0, F.Ay)(h.S3).withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketPlayerName",
                    componentId: "sc-1973pru-6"
                })([""]),
                Wi = F.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ShowMoreButton",
                    componentId: "sc-1973pru-7"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.ShowMoreButton,
                        n = t.ShowMoreButtonHovered;
                    return (0, F.AH)(["", ";"], V.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                Gi = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketOdd",
                    componentId: "sc-1973pru-8"
                })(["display:grid;"]),
                Ui = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketColumns",
                    componentId: "sc-1973pru-9"
                })(["display:grid;gap:8px;grid-template-columns:minmax(6ch,1fr) 3fr 40px;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.columnSpacing))
                }),
                qi = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketLine",
                    componentId: "sc-1973pru-10"
                })(["display:grid;align-items:center;justify-content:center;& > span{", ";}"], V.se.getClippedTextStyles()),
                Ki = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant12styled__ChildMarketOddContainer",
                    componentId: "sc-1973pru-11"
                })(["display:grid;"]),
                Zi = function() {
                    return (0, d.jsxs)(Ri, {
                        children: [(0, d.jsx)("div", {}), (0, d.jsxs)(Ui, {
                            children: [(0, d.jsx)(Li, {
                                children: (0, d.jsx)(Fi, {
                                    children: (0, d.jsx)(x.K, {
                                        messageKey: "line"
                                    })
                                })
                            }), (0, d.jsx)(Vi, {
                                children: (0, d.jsx)(Fi, {
                                    children: (0, d.jsx)(x.K, {
                                        messageKey: "over"
                                    })
                                })
                            }), (0, d.jsx)(Li, {})]
                        })]
                    })
                };

            function Qi(e) {
                return Qi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Qi(e)
            }

            function Ji(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Xi(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Xi(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Xi(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function Yi(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ea(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Yi(Object(r), !0).forEach(function(t) {
                        ta(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Yi(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ta(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Qi(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Qi(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Qi(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var ra = function(e) {
                var t, r, o = e.market,
                    i = e.children,
                    s = e.odds,
                    l = e.type,
                    c = e.competitor,
                    u = e.champId,
                    f = e.sportId,
                    p = e.showLogos,
                    y = (0, n.useContext)(ci.VG).imageType,
                    m = Pe({
                        odds: Ee({
                            market: o,
                            odds: s,
                            type: l
                        }).map(function(e) {
                            return ea(ea({}, e), {}, {
                                sv: e.name
                            })
                        }),
                        marketId: o.id,
                        headers: []
                    }),
                    g = m.oddsBySelectedLine,
                    v = m.selectedLine,
                    b = m.oddsByLine,
                    w = m.onChange,
                    _ = m.showMore;
                return (0, d.jsxs)(Hi, {
                    title: null !== (t = o.childName) && void 0 !== t ? t : o.shortName,
                    children: [(0, d.jsxs)(zi, {
                        children: [c ? (0, d.jsx)(h.gr, {
                            showImage: p,
                            champId: u,
                            sportId: f,
                            competitor: c,
                            imageType: y,
                            placeholder: (0, d.jsx)(h.ZW, {})
                        }) : null, (0, d.jsx)($i, {
                            children: null !== (r = o.childName) && void 0 !== r ? r : o.shortName
                        })]
                    }), (0, d.jsxs)(Ui, {
                        children: [(0, d.jsx)(qi, {
                            children: (0, d.jsx)("span", {
                                children: v
                            })
                        }), g.map(function(e, t) {
                            var r;
                            return (0, d.jsx)(Gi, {
                                children: e ? i({
                                    odd: e,
                                    market: o,
                                    variant: a.TF.OddValueOnly
                                }) : null
                            }, null !== (r = null == e ? void 0 : e.id) && void 0 !== r ? r : t)
                        }), _ ? (0, d.jsxs)(k.eB, {
                            showOptions: _,
                            maxHeight: 400,
                            children: [(0, d.jsx)(h.uZ, {}), (0, d.jsx)(h.fr, {
                                withPortal: !0,
                                style: {
                                    width: "auto"
                                },
                                children: b.map(function(e) {
                                    var t = Ji(e, 2);
                                    t[0];
                                    return t[1].map(function(e, t) {
                                        var r;
                                        return (0, d.jsx)(Ki, {
                                            children: e ? i({
                                                odd: e,
                                                market: o,
                                                variant: a.TF.OddValueAndSPOV,
                                                onPress: function() {
                                                    return w(e)
                                                }
                                            }) : null
                                        }, null !== (r = null == e ? void 0 : e.id) && void 0 !== r ? r : t)
                                    })
                                })
                            })]
                        }) : (0, d.jsx)(qi, {})]
                    })]
                }, o.id)
            };

            function na(e) {
                return na = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, na(e)
            }
            var oa = ["children", "showHeader"];

            function ia(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function aa(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ia(Object(r), !0).forEach(function(t) {
                        sa(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ia(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function sa(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != na(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != na(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == na(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function la(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ca(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ca(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ca(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var ua = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, oa),
                        o = la((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, aa(aa({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(da, aa(aa({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(da, aa(aa({}, n), {}, {
                        children: t
                    }))
                },
                da = function(e) {
                    var t, r, o = e.children,
                        i = e.childMarkets,
                        a = e.odds,
                        s = e.market,
                        l = e.showHint,
                        c = e.type,
                        u = e.champId,
                        f = e.sportId,
                        p = e.competitors,
                        m = e.showLogos,
                        g = la((0, n.useState)(!1), 2),
                        v = g[0],
                        b = g[1],
                        w = la((0, n.useState)(null !== (t = null === (r = p[0]) || void 0 === r ? void 0 : r.id) && void 0 !== t ? t : 0), 2),
                        k = w[0],
                        _ = w[1],
                        S = $e({
                            childMarkets: i,
                            competitors: p,
                            selectedCompetitorId: k
                        }),
                        O = S.childMarketsByCompetitor,
                        j = S.showCompetitorFilter,
                        E = v ? O : O.slice(0, 5);
                    return (0, d.jsxs)(h.$0, {
                        children: [l && s.hint ? (0, d.jsx)(y, {
                            hint: s.hint
                        }) : null, (0, d.jsxs)(h.wF, {
                            children: [j ? (0, d.jsx)(ui, {
                                showLogos: m,
                                competitors: p,
                                selectedId: k,
                                onChange: _,
                                champId: u,
                                sportId: f
                            }) : null, (0, d.jsx)(Zi, {}), (0, d.jsx)(h.Ag, {
                                children: E.map(function(e) {
                                    return (0, d.jsx)(ra, {
                                        showLogos: m,
                                        competitor: (t = e.competitorId, (0, Ei.h)(t) ? (0, bt.Hc)(p, t) : void 0),
                                        champId: u,
                                        sportId: f,
                                        market: e,
                                        odds: a,
                                        type: c,
                                        children: o
                                    }, e.id);
                                    var t
                                })
                            }), O.length > 5 ? (0, d.jsx)(Wi, {
                                onClick: function() {
                                    return b(!v)
                                },
                                children: (0, d.jsx)(x.K, {
                                    messageKey: v ? "Show less players" : "Show more players"
                                })
                            }) : null]
                        }), (0, d.jsx)(I, {
                            childMarkets: i,
                            marketTypeId: s.typeId,
                            isBB: s.isBB
                        })]
                    })
                },
                fa = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant13styled__EventDetailsMarketBoxContainer",
                    componentId: "sc-zp0mbx-0"
                })(["display:flex;flex-direction:column;overflow:auto;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBox;
                    return (0, F.AH)(["box-shadow:", ";background:", ";", ""], null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, V.se.getBorderStyles(t))
                }),
                pa = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant13styled__ChildMarketBoxContainer",
                    componentId: "sc-zp0mbx-1"
                })(["display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.columnSpacing))
                }),
                ha = (0, F.Ay)(pa).withConfig({
                    displayName: "EventDetailsMarketBoxVariant13styled__ChildMarketsHeadersContainer",
                    componentId: "sc-zp0mbx-2"
                })([""]),
                ya = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant13styled__ChildMarketHeader",
                    componentId: "sc-zp0mbx-3"
                })([""]),
                ma = (0, F.Ay)(h.Aq).withConfig({
                    displayName: "EventDetailsMarketBoxVariant13styled__HeaderName",
                    componentId: "sc-zp0mbx-4"
                })([""]),
                ga = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant13styled__ChildMarketPlayer",
                    componentId: "sc-zp0mbx-5"
                })(["display:flex;align-items:center;align-self:stretch;overflow:hidden;"]),
                va = (0, F.Ay)(h.S3).withConfig({
                    displayName: "EventDetailsMarketBoxVariant13styled__ChildMarketPlayerName",
                    componentId: "sc-zp0mbx-6"
                })([""]),
                ba = F.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant13styled__ShowMoreButton",
                    componentId: "sc-zp0mbx-7"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.ShowMoreButton,
                        n = t.ShowMoreButtonHovered;
                    return (0, F.AH)(["", ";"], V.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                wa = function(e) {
                    var t, r, o, i, s, l = e.market,
                        c = e.children,
                        u = e.odds,
                        f = e.type,
                        p = e.headers,
                        y = e.competitor,
                        m = e.champId,
                        g = e.sportId,
                        v = e.showLogos,
                        b = (0, n.useContext)(ci.VG).imageType;
                    return (0, d.jsxs)(pa, {
                        title: null !== (t = l.childName) && void 0 !== t ? t : l.shortName,
                        children: [(0, d.jsxs)(ga, {
                            children: [y ? (0, d.jsx)(h.gr, {
                                showImage: v,
                                champId: m,
                                sportId: g,
                                competitor: y,
                                imageType: b,
                                placeholder: (0, d.jsx)(h.ZW, {})
                            }) : null, (0, d.jsx)(va, {
                                children: null !== (r = l.childName) && void 0 !== r ? r : l.shortName
                            })]
                        }), (0, d.jsx)(h.m1, {
                            children: (o = l, i = f === a.Hw.Mobile ? o.mobileOddIds : o.desktopOddIds, s = (0, _e.h)({
                                ids: i,
                                odds: u,
                                isBB: o.isBB
                            }).flat(), p.map(function(e) {
                                return je(e, s)
                            })).map(function(e, t) {
                                return (0, d.jsx)(h.Ju, {
                                    children: e && c({
                                        odd: e,
                                        market: l,
                                        variant: a.TF.OddValueOnly
                                    })
                                }, t)
                            })
                        })]
                    }, l.id)
                },
                ka = function(e) {
                    var t = e.headers;
                    return (0, d.jsxs)(ha, {
                        children: [(0, d.jsx)("div", {}), (0, d.jsx)(h.m1, {
                            children: t.map(function(e) {
                                return (0, d.jsx)(ya, {
                                    children: (0, d.jsx)(ma, {
                                        children: e.name
                                    })
                                }, e.id)
                            })
                        })]
                    })
                };

            function _a(e) {
                return _a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, _a(e)
            }
            var Sa = ["children", "showHeader"];

            function Oa(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function xa(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Oa(Object(r), !0).forEach(function(t) {
                        ja(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Oa(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ja(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != _a(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != _a(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == _a(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Ea(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ca(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Ca(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ca(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Ia = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, Sa),
                        o = Ea((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(fa, {
                        children: [(0, d.jsx)(S, xa(xa({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(Pa, xa(xa({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(Pa, xa(xa({}, n), {}, {
                        children: t
                    }))
                },
                Pa = function(e) {
                    var t, r, o, i = e.children,
                        a = e.childMarkets,
                        s = e.odds,
                        l = e.market,
                        c = e.showHint,
                        u = e.champId,
                        f = e.sportId,
                        p = e.type,
                        m = e.competitors,
                        g = e.showLogos,
                        v = Ea((0, n.useState)(!1), 2),
                        b = v[0],
                        w = v[1],
                        k = Ea((0, n.useState)(null !== (t = null === (r = m[0]) || void 0 === r ? void 0 : r.id) && void 0 !== t ? t : 0), 2),
                        _ = k[0],
                        S = k[1],
                        O = l.headers ? l.headers[0].odds : [],
                        j = null === (o = a[0]) || void 0 === o ? void 0 : o.competitorId,
                        E = j ? a.filter(function(e) {
                            return e.competitorId === _
                        }) : a,
                        C = b ? E : E.slice(0, 5);
                    return (0, d.jsxs)(h.$0, {
                        children: [c && l.hint ? (0, d.jsx)(y, {
                            hint: l.hint
                        }) : null, (0, d.jsxs)(h.wF, {
                            children: [j ? (0, d.jsx)(ui, {
                                showLogos: g,
                                competitors: m,
                                selectedId: _,
                                champId: u,
                                sportId: f,
                                onChange: S
                            }) : null, (0, d.jsx)(ka, {
                                headers: O
                            }), (0, d.jsx)(h.Ag, {
                                children: C.map(function(e) {
                                    return (0, d.jsx)(wa, {
                                        showLogos: g,
                                        competitor: (t = e.competitorId, (0, Ei.h)(t) ? (0, bt.Hc)(m, t) : void 0),
                                        champId: u,
                                        sportId: f,
                                        market: e,
                                        headers: O,
                                        odds: s,
                                        type: p,
                                        children: i
                                    }, e.id);
                                    var t
                                })
                            }), a.length > 5 ? (0, d.jsx)(ba, {
                                onClick: function() {
                                    return w(!b)
                                },
                                children: (0, d.jsx)(x.K, {
                                    messageKey: b ? "Show less players" : "Show more players"
                                })
                            }) : null]
                        }), (0, d.jsx)(I, {
                            marketTypeId: l.typeId,
                            isBB: l.isBB,
                            childMarkets: a
                        })]
                    })
                },
                Ma = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ChildMarketBoxContainer",
                    componentId: "sc-mauedi-0"
                })(["display:grid;grid-template-columns:minmax(90px,1fr) 1fr;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.columnSpacing))
                }),
                Da = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__MoreOddsContainer",
                    componentId: "sc-mauedi-1"
                })(["display:grid;gap:8px;"]),
                Ba = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__MoreOddsRow",
                    componentId: "sc-mauedi-2"
                })(["display:grid;gap:8px;grid-auto-flow:column;grid-auto-columns:1fr;"]),
                Aa = (0, F.Ay)(Ma).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ChildMarketsHeadersContainer",
                    componentId: "sc-mauedi-3"
                })([""]),
                Ta = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ChildMarketHeader",
                    componentId: "sc-mauedi-4"
                })([""]),
                Na = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ChildMarketHeaderOdd",
                    componentId: "sc-mauedi-5"
                })([""]),
                Ha = (0, F.Ay)(h.Aq).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__HeaderName",
                    componentId: "sc-mauedi-6"
                })([""]),
                Ra = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ChildMarketPlayer",
                    componentId: "sc-mauedi-7"
                })(["display:flex;align-items:center;align-self:stretch;overflow:hidden;"]),
                La = (0, F.Ay)(h.S3).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ChildMarketPlayerName",
                    componentId: "sc-mauedi-8"
                })([""]),
                Fa = F.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ShowMoreButton",
                    componentId: "sc-mauedi-9"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.ShowMoreButton,
                        n = t.ShowMoreButtonHovered;
                    return (0, F.AH)(["", ";"], V.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                Va = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ChildMarketOdd",
                    componentId: "sc-mauedi-10"
                })(["display:grid;"]),
                za = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ChildMarketColumns",
                    componentId: "sc-mauedi-11"
                })(["display:grid;gap:8px;grid-template-columns:minmax(6ch,1fr) repeat(", ",minmax(60px,3fr)) ", ";", ""], function(e) {
                    return e.$headers
                }, function(e) {
                    return e.$showMoreColumn ? "40px" : ""
                }, function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.columnSpacing))
                }),
                $a = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__ChildMarketLine",
                    componentId: "sc-mauedi-12"
                })(["display:grid;align-items:center;justify-content:center;& > span{", ";}"], V.se.getClippedTextStyles()),
                Wa = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__MoreOddsHeaders",
                    componentId: "sc-mauedi-13"
                })(["display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;"]),
                Ga = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__MoreOddsPortalContainer",
                    componentId: "sc-mauedi-14"
                })(["width:304px;display:grid;z-index:3;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.AdditionalMarkets;
                    return (0, F.AH)(["row-gap:", ";background:", ";", ";", ";box-shadow:", ";"], (0, V.o$)(null == t ? void 0 : t.rowSpacing), null == t ? void 0 : t.background, V.se.getPaddingStyles(t), V.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                Ua = (0, F.Ay)(k.QE).withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__MoreOddsOpenIndicator",
                    componentId: "sc-mauedi-15"
                })([""]),
                qa = F.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant14styled__MoreOddsButton",
                    componentId: "sc-mauedi-16"
                })(["display:flex;align-items:center;justify-content:center;cursor:pointer;width:40px;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.AdditionalMarketsButton,
                        n = t.AdditionalMarketsButtonHovered;
                    return (0, F.AH)(["", ""], V.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                Ka = function(e) {
                    var t = e.headers,
                        r = e.showMoreColumn;
                    return (0, d.jsxs)(Aa, {
                        children: [(0, d.jsx)("div", {}), (0, d.jsxs)(za, {
                            $showMoreColumn: r,
                            $headers: t.length,
                            children: [(0, d.jsx)(Ta, {
                                children: (0, d.jsx)(Ha, {
                                    children: (0, d.jsx)(x.K, {
                                        messageKey: "line"
                                    })
                                })
                            }), t.map(function(e) {
                                return (0, d.jsx)(Na, {
                                    children: (0, d.jsx)(Ha, {
                                        children: null == e ? void 0 : e.name
                                    })
                                }, e.id)
                            }), r ? (0, d.jsx)(Ta, {}) : null]
                        })]
                    })
                },
                Za = r(8671);

            function Qa(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ja(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Ja(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ja(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Xa = function(e) {
                var t, r, o = e.market,
                    s = e.children,
                    l = e.odds,
                    c = e.headers,
                    u = e.type,
                    f = e.showMoreColumn,
                    p = e.competitor,
                    y = e.champId,
                    m = e.sportId,
                    g = e.showLogos,
                    v = (0, n.useContext)(ci.VG).imageType,
                    b = Ee({
                        market: o,
                        odds: l,
                        type: u
                    }),
                    w = Pe({
                        marketId: o.id,
                        odds: b,
                        headers: c
                    }),
                    _ = w.showMore,
                    S = w.onChange,
                    O = w.selectedLine,
                    j = w.oddsBySelectedLine,
                    E = w.oddsByLine,
                    C = Qa((0, n.useState)(!1), 2),
                    I = C[0],
                    P = C[1],
                    M = (0, Za.we)({
                        placement: "bottom-end",
                        middleware: [(0, Lt.cY)(4), (0, Lt.UU)()]
                    }),
                    D = M.x,
                    B = M.y,
                    A = M.refs,
                    T = M.strategy;
                return (0, i.Ls)([A.floating], function() {
                    return P(!1)
                }), (0, d.jsxs)(Ma, {
                    title: null !== (t = o.childName) && void 0 !== t ? t : o.shortName,
                    children: [(0, d.jsxs)(Ra, {
                        children: [p ? (0, d.jsx)(h.gr, {
                            showImage: g,
                            champId: y,
                            sportId: m,
                            competitor: p,
                            imageType: v,
                            placeholder: (0, d.jsx)(h.ZW, {})
                        }) : null, (0, d.jsx)(La, {
                            children: null !== (r = o.childName) && void 0 !== r ? r : o.shortName
                        })]
                    }), (0, d.jsxs)(za, {
                        $showMoreColumn: f,
                        $headers: c.length,
                        children: [(0, d.jsx)($a, {
                            children: (0, d.jsx)("span", {
                                children: O
                            })
                        }), (0, d.jsx)(n.Fragment, {
                            children: j.map(function(e, t) {
                                var r;
                                return (0, d.jsx)(Va, {
                                    children: e ? s({
                                        odd: e,
                                        market: o,
                                        variant: a.TF.OddValueOnly
                                    }) : null
                                }, null !== (r = null == e ? void 0 : e.id) && void 0 !== r ? r : t)
                            })
                        }), _ ? (0, d.jsxs)(n.Fragment, {
                            children: [(0, d.jsx)(qa, {
                                ref: A.setReference,
                                onClick: function() {
                                    return P(!0)
                                },
                                children: (0, d.jsx)(Ua, {
                                    isOpen: I
                                })
                            }), I ? (0, d.jsx)(k.ZL, {
                                portalRef: A.reference.current,
                                children: (0, d.jsxs)(Ga, {
                                    ref: A.setFloating,
                                    style: {
                                        top: B || "",
                                        left: D || "",
                                        position: T
                                    },
                                    children: [(0, d.jsxs)(Wa, {
                                        children: [(0, d.jsx)(Ta, {
                                            children: (0, d.jsx)(Ha, {
                                                children: (0, d.jsx)(x.K, {
                                                    messageKey: "line"
                                                })
                                            })
                                        }), c.map(function(e) {
                                            return (0, d.jsx)(Ta, {
                                                children: e.name
                                            }, e.id)
                                        })]
                                    }), (0, d.jsx)(Da, {
                                        children: E.map(function(e) {
                                            var t = Qa(e, 2),
                                                r = t[0],
                                                n = t[1];
                                            return (0, d.jsxs)(Ba, {
                                                children: [(0, d.jsx)($a, {
                                                    children: (0, d.jsx)("span", {
                                                        children: r
                                                    })
                                                }), n.map(function(e, t) {
                                                    var r;
                                                    return (0, d.jsx)(Va, {
                                                        onClickCapture: function() {
                                                            return S(e)
                                                        },
                                                        children: e ? s({
                                                            odd: e,
                                                            market: o,
                                                            variant: a.TF.OddValueOnly
                                                        }) : null
                                                    }, null !== (r = null == e ? void 0 : e.id) && void 0 !== r ? r : t)
                                                })]
                                            }, r)
                                        })
                                    })]
                                })
                            }) : null]
                        }) : f ? (0, d.jsx)($a, {}) : null]
                    })]
                }, o.id)
            };

            function Ya(e) {
                return Ya = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ya(e)
            }
            var es = ["children", "showHeader"];

            function ts(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function rs(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ts(Object(r), !0).forEach(function(t) {
                        ns(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ts(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ns(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ya(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Ya(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ya(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function os(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return is(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? is(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function is(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var as = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, es),
                        o = os((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, rs(rs({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(ss, rs(rs({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(ss, rs(rs({}, n), {}, {
                        children: t
                    }))
                },
                ss = function(e) {
                    var t, r, o = e.children,
                        i = e.childMarkets,
                        a = e.odds,
                        s = e.market,
                        l = e.showHint,
                        c = e.champId,
                        u = e.sportId,
                        f = e.type,
                        p = e.competitors,
                        m = e.showLogos,
                        g = os((0, n.useState)(!1), 2),
                        v = g[0],
                        b = g[1],
                        w = os((0, n.useState)(null !== (t = null === (r = p[0]) || void 0 === r ? void 0 : r.id) && void 0 !== t ? t : 0), 2),
                        k = w[0],
                        _ = w[1],
                        S = $e({
                            childMarkets: i,
                            competitors: p,
                            selectedCompetitorId: k
                        }),
                        O = S.childMarketsByCompetitor,
                        j = S.showCompetitorFilter,
                        E = v ? O : O.slice(0, 5),
                        C = s.headers ? s.headers[0].odds : [],
                        P = (0, n.useMemo)(function() {
                            return i.some(function(e) {
                                var t = Ee({
                                    market: e,
                                    odds: a,
                                    type: f
                                });
                                return xe([t]).length > 1
                            })
                        }, [i, a, f]);
                    return (0, d.jsxs)(h.$0, {
                        children: [l && s.hint ? (0, d.jsx)(y, {
                            hint: s.hint
                        }) : null, (0, d.jsxs)(h.wF, {
                            children: [j ? (0, d.jsx)(ui, {
                                showLogos: m,
                                competitors: p,
                                selectedId: k,
                                champId: c,
                                sportId: u,
                                onChange: _
                            }) : null, (0, d.jsx)(Ka, {
                                headers: C,
                                showMoreColumn: P
                            }), (0, d.jsx)(h.Ag, {
                                children: E.map(function(e) {
                                    return (0, d.jsx)(Xa, {
                                        showLogos: m,
                                        competitor: (t = e.competitorId, (0, Ei.h)(t) ? (0, bt.Hc)(p, t) : void 0),
                                        champId: c,
                                        sportId: u,
                                        market: e,
                                        odds: a,
                                        type: f,
                                        headers: C,
                                        showMoreColumn: P,
                                        children: o
                                    }, e.id);
                                    var t
                                })
                            }), O.length > 5 ? (0, d.jsx)(Fa, {
                                onClick: function() {
                                    return b(!v)
                                },
                                children: (0, d.jsx)(x.K, {
                                    messageKey: v ? "Show less players" : "Show more players"
                                })
                            }) : null]
                        }), (0, d.jsx)(I, {
                            marketTypeId: s.typeId,
                            isBB: s.isBB,
                            childMarkets: i
                        })]
                    })
                },
                ls = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant15styled__ChildMarketsOddList",
                    componentId: "sc-1wc8g7q-0"
                })(["display:grid;grid-template-columns:repeat(", ",minmax(0,1fr));grid-auto-flow:row dense;", ""], function(e) {
                    return e.$columns
                }, function(e) {
                    var t, r, n = e.theme.preset.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";grid-row-gap:", ";"], (0, V.o$)(null !== (t = null == n ? void 0 : n.columnSpacing) && void 0 !== t ? t : 8), (0, V.o$)(null !== (r = null == n ? void 0 : n.rowSpacing) && void 0 !== r ? r : 8))
                }),
                cs = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant15styled__ChildMarketOdd",
                    componentId: "sc-1wc8g7q-1"
                })(["display:grid;grid-column:", ";"], function(e) {
                    return e.$column
                }),
                us = function(e) {
                    var t = e.market,
                        r = e.children,
                        n = e.odds,
                        o = e.selectionColumns,
                        i = e.type,
                        a = Ee({
                            market: t,
                            odds: n,
                            type: i
                        });
                    return a.map(function(e) {
                        return e ? (0, d.jsx)(cs, {
                            $column: (n = e.typeId, o.findIndex(function(e) {
                                return e.includes(n)
                            }) + 1),
                            children: r({
                                odd: e,
                                market: t
                            })
                        }, e.id) : null;
                        var n
                    })
                };

            function ds(e) {
                return ds = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ds(e)
            }
            var fs = ["children", "showHeader"];

            function ps(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function hs(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ps(Object(r), !0).forEach(function(t) {
                        ys(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ps(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ys(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ds(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != ds(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ds(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function ms(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return gs(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? gs(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function gs(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var vs = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, fs),
                        o = ms((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, hs(hs({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(bs, hs(hs({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(bs, hs(hs({}, n), {}, {
                        children: t
                    }))
                },
                bs = function(e) {
                    var t = e.children,
                        r = e.childMarkets,
                        o = e.odds,
                        i = e.market,
                        s = e.showHint,
                        l = e.type,
                        c = e.selectionColumns,
                        u = void 0 === c ? [] : c,
                        f = e.mobileSelectionColumns,
                        p = void 0 === f ? [] : f,
                        m = l === a.Hw.Mobile ? p : u;
                    return (0, d.jsxs)(h.$0, {
                        children: [s && i.hint ? (0, d.jsx)(y, {
                            hint: i.hint
                        }) : null, (0, d.jsx)(ls, {
                            $columns: m.length,
                            children: r.map(function(e) {
                                return (0, d.jsx)(n.Fragment, {
                                    children: (0, d.jsx)(us, {
                                        market: e,
                                        odds: o,
                                        type: l,
                                        selectionColumns: m,
                                        children: t
                                    }, e.id)
                                }, e.id)
                            })
                        }), (0, d.jsx)(I, {
                            marketTypeId: i.typeId,
                            isBB: i.isBB,
                            childMarkets: r
                        })]
                    })
                },
                ws = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant16styled__ChildMarketBox",
                    componentId: "sc-1ovvnji-0"
                })(["display:contents;", ""], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, F.AH)(["grid-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.spacing))
                }),
                ks = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant16styled__ChildMarketName",
                    componentId: "sc-1ovvnji-1"
                })(["display:flex;align-items:center;align-self:stretch;"]),
                _s = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant16styled__EventDetailsMarketColumn",
                    componentId: "sc-1ovvnji-2"
                })(["display:grid;grid-template-columns:1fr max-content;grid-gap:8px;width:100%;", ""], function(e) {
                    var t, r = e.theme.preset,
                        n = r.EventDetailsMarketBox,
                        o = r.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-gap:", ";"], (0, V.o$)(null !== (t = null == o ? void 0 : o.rowSpacing) && void 0 !== t ? t : null == n ? void 0 : n.spacing))
                });

            function Ss(e) {
                return Ss = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ss(e)
            }
            var Os = ["children", "showHeader"];

            function xs(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function js(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? xs(Object(r), !0).forEach(function(t) {
                        Es(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : xs(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Es(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ss(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Ss(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ss(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Cs(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Is(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Is(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Is(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Ps = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, Os),
                        o = Cs((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, js(js({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(Ms, js(js({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(Ms, js(js({}, n), {}, {
                        children: t
                    }))
                },
                Ms = function(e) {
                    var t = e.children,
                        r = e.market,
                        n = e.showHint,
                        o = e.marketOdds;
                    return (0, d.jsxs)(h.$0, {
                        children: [n && r.hint ? (0, d.jsx)(y, {
                            hint: r.hint
                        }) : null, (0, d.jsx)(h.m1, {
                            children: o.map(function(e, n) {
                                return (0, d.jsx)(_s, {
                                    children: e.map(function(e) {
                                        return (0, d.jsxs)(ws, {
                                            children: [(0, d.jsx)(ks, {
                                                children: e.name
                                            }), t({
                                                odd: e,
                                                market: r,
                                                variant: a.TF.OddValueOnly
                                            })]
                                        }, e.id)
                                    })
                                }, n)
                            })
                        }), (0, d.jsx)(I, {
                            marketTypeId: r.typeId,
                            isBB: r.isBB
                        })]
                    })
                },
                Ds = (0, F.Ay)(k.eB.Header).withConfig({
                    displayName: "EventDetailsMarketBoxVariant17styled__ChildMarketSelectMenuHeader",
                    componentId: "sc-hz8pzi-0"
                })(["cursor:pointer;user-select:none;border-width:0;justify-items:start;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsMarketOption,
                        n = t.EventDetailsMarketBox;
                    return (0, F.AH)(["color:", ";background:", ";", ";", ";", ";", ";"], null == r ? void 0 : r.color, null == r ? void 0 : r.background, V.se.getPaddingStyles(r), V.se.getFontStyles(null == r ? void 0 : r.font), V.se.getClippedTextStyles(), V.se.getBorderStyles(n))
                }),
                Bs = (0, F.Ay)(k.eB.Options).withConfig({
                    displayName: "EventDetailsMarketBoxVariant17styled__ChildMarketSelectMenuOptions",
                    componentId: "sc-hz8pzi-1"
                })(["overflow:auto;gap:2px;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsMarketOption,
                        n = t.EventDetailsMarketBox;
                    return (0, F.AH)(["background:", ";", ";"], null == r ? void 0 : r.background, V.se.getBorderStyles(n))
                }),
                As = (0, F.Ay)(k.eB.Option).withConfig({
                    displayName: "EventDetailsMarketBoxVariant17styled__ChildMarketSelectMenuOption",
                    componentId: "sc-hz8pzi-2"
                })(["border-width:0;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsMarketOption,
                        n = t.EventDetailsMarketOptionHovered;
                    return (0, F.AH)(["color:", ";background:", ";", ";", ";", ";", ""], null == r ? void 0 : r.color, null == r ? void 0 : r.background, V.se.getPaddingStyles(r), V.se.getFontStyles(null == r ? void 0 : r.font), V.se.getClippedTextStyles(), !bt.CN && (0, F.AH)(["@media (hover:hover) and (pointer:fine){:hover{color:", ";background:", ";}}"], null == n ? void 0 : n.color, null == n ? void 0 : n.background))
                }),
                Ts = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant17styled__EventDetailsMarketColumns",
                    componentId: "sc-hz8pzi-3"
                })(["display:grid;grid-template-columns:repeat(3,1fr);&[data-resolution='", "']{grid-template-columns:1fr;}", ""], a.Hw.Mobile, function(e) {
                    var t, r, n = e.theme.preset,
                        o = n.EventDetailsMarketBox,
                        i = n.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";grid-row-gap:", ";"], (0, V.o$)(null !== (t = null == i ? void 0 : i.columnSpacing) && void 0 !== t ? t : null == o ? void 0 : o.spacing), (0, V.o$)(null !== (r = null == i ? void 0 : i.rowSpacing) && void 0 !== r ? r : null == o ? void 0 : o.spacing))
                });

            function Ns(e) {
                return Ns = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ns(e)
            }
            var Hs = ["children", "showHeader"];

            function Rs(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Ls(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Rs(Object(r), !0).forEach(function(t) {
                        Fs(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Rs(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Fs(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ns(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Ns(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ns(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Vs(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return zs(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? zs(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function zs(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var $s = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, Hs),
                        o = Vs((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, Ls(Ls({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(Gs, Ls(Ls({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(Gs, Ls(Ls({}, n), {}, {
                        children: t
                    }))
                },
                Ws = {
                    id: 0,
                    name: "",
                    desktopOddIds: [],
                    mobileOddIds: [],
                    isMB: !1,
                    isBB: !1,
                    sportMarketId: 0,
                    typeId: 0,
                    shortName: "",
                    so: 0
                },
                Gs = function(e) {
                    var t, r = e.children,
                        o = e.childMarkets,
                        i = e.market,
                        s = e.showHint,
                        u = e.competitors,
                        p = e.type,
                        m = e.odds,
                        g = Vs(function(e) {
                            var t = (0, n.useContext)(f);
                            if (!t) throw new Error("Missing PrintOddsContext.Provider in the tree");
                            return t.getState().selectedMarketId || t.setState({
                                selectedMarketId: e
                            }), (0, l.n)(t, function(e) {
                                return [e.selectedMarketId, e.setSelectedMarketId]
                            }, c.x)
                        }(0 !== o.length ? o[0].id : Ws.id), 2),
                        v = g[0],
                        b = g[1],
                        w = (0, n.useRef)([]),
                        _ = null !== (t = (0, n.useMemo)(function() {
                            return o.find(function(e) {
                                return e.id === v
                            })
                        }, [o, v])) && void 0 !== t ? t : Ws,
                        S = (0, n.useCallback)(function(e) {
                            var t = p === a.Hw.Mobile ? e.mobileOddIds : e.desktopOddIds;
                            return (0, _e.h)({
                                ids: t,
                                odds: m,
                                isBB: e.isBB
                            }).flat()
                        }, [m, p]),
                        O = (0, n.useMemo)(function() {
                            return S(_)
                        }, [_, S]),
                        x = Ne(O, Us(_, u)),
                        j = x.score,
                        E = x.minScore,
                        C = x.maxScore,
                        P = x.handleChangeScore,
                        M = x.resetScore,
                        D = (0, n.useMemo)(function() {
                            var e = "".concat(j[0], ":").concat(j[1]);
                            return O.find(function(t) {
                                return t.name === e
                            })
                        }, [j, O]),
                        B = (0, n.useMemo)(function() {
                            return O.find(function(e) {
                                return !e.name.match("\\d+:\\d+")
                            })
                        }, [O]),
                        A = j.find(function(e, t) {
                            return e > C[t]
                        }) ? B : D;
                    return (0, n.useEffect)(function() {
                        if (A && (w.current = j), !A && w.current === j) {
                            var e = S(_);
                            if (!e.length) return;
                            M(e, Us(_, u))
                        }
                    }, [A, j, _, u, M, S]), (0, d.jsxs)(h.$0, {
                        children: [s && i.hint ? (0, d.jsx)(y, {
                            hint: i.hint
                        }) : null, (0, d.jsxs)(k.eB, {
                            showOptions: !0,
                            maxHeight: 300,
                            children: [(0, d.jsx)(Ds, {
                                children: _.shortName
                            }), (0, d.jsx)(Bs, {
                                children: o.map(function(e) {
                                    return (0, d.jsx)(As, {
                                        onClick: function() {
                                            return function(e) {
                                                b(e.id), M(S(e), Us(e, u))
                                            }(e)
                                        },
                                        children: e.shortName
                                    }, e.id)
                                })
                            })]
                        }), (0, d.jsxs)(Ts, {
                            "data-resolution": p,
                            children: [u.map(function(e, t) {
                                return (0, d.jsx)(ve, {
                                    competitorName: e.name,
                                    maxCount: C[t],
                                    minCount: E[t],
                                    count: j[t],
                                    onChange: function(e) {
                                        return P(e, t)
                                    },
                                    allowExceedMax: Boolean(B)
                                }, e.id)
                            }), A && r({
                                odd: A,
                                market: _
                            })]
                        }), (0, d.jsx)(I, {
                            marketTypeId: _.typeId,
                            isBB: _.isBB
                        })]
                    })
                },
                Us = function(e, t) {
                    return t.findIndex(function(t) {
                        return t.id === e.competitorId
                    }) > 0
                },
                qs = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketBoxContainer",
                    componentId: "sc-q6erwa-0"
                })(["display:grid;grid-template-columns:minmax(90px,1fr) 1fr;gap:8px;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsMarketBoxOddList,
                        n = t.EventDetailsChildMarketBoxStatisticHovered,
                        o = t.EventDetailsChildMarketBoxStatisticNumberHovered;
                    return (0, F.AH)(["grid-column-gap:", ";", ""], (0, V.o$)(null == r ? void 0 : r.columnSpacing), !bt.CN && (0, F.AH)(["@media (hover:hover) and (pointer:fine){:hover{", "{color:", ";}", "{&[data-highlighted='true']{color:", ";}}}}"], nl, null == n ? void 0 : n.color, ol, null == o ? void 0 : o.color))
                }),
                Ks = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__MoreOddsContainer",
                    componentId: "sc-q6erwa-1"
                })(["display:grid;gap:8px;"]),
                Zs = (0, F.Ay)(h.Wm).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__MoreOddsRow",
                    componentId: "sc-q6erwa-2"
                })(["display:grid;gap:8px;grid-auto-flow:column;grid-auto-columns:1fr;"]),
                Qs = (0, F.Ay)(qs).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketsHeadersContainer",
                    componentId: "sc-q6erwa-3"
                })([""]),
                Js = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketHeader",
                    componentId: "sc-q6erwa-4"
                })([""]),
                Xs = (0, F.Ay)(h.ZS).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketHeaderOdd",
                    componentId: "sc-q6erwa-5"
                })([""]),
                Ys = (0, F.Ay)(h.Aq).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__HeaderName",
                    componentId: "sc-q6erwa-6"
                })([""]),
                el = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketNameContainer",
                    componentId: "sc-q6erwa-7"
                })(["display:grid;align-items:center;align-self:stretch;"]),
                tl = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketPlayer",
                    componentId: "sc-q6erwa-8"
                })(["display:flex;align-items:center;align-self:stretch;overflow:hidden;gap:4px;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsChildMarketBox;
                    return (0, F.AH)(["gap:", ";"], (0, V.o$)(null == t ? void 0 : t.spacing))
                }),
                rl = (0, F.Ay)(h.S3).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketPlayerName",
                    componentId: "sc-q6erwa-9"
                })([""]),
                nl = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketStatistic",
                    componentId: "sc-q6erwa-10"
                })(["display:flex;gap:4px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.EventDetailsChildMarketBoxStatistic;
                    return (0, F.AH)(["", " ", ""], V.se.getTextStyles(t), V.se.getFadedTextStyles("rtl" === ce.i.direction))
                }),
                ol = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketStatisticNumber",
                    componentId: "sc-q6erwa-11"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsChildMarketBoxStatisticNumber;
                    return (0, F.AH)(["&[data-highlighted='true']{color:", ";}"], null == t ? void 0 : t.color)
                }),
                il = F.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ShowMoreButton",
                    componentId: "sc-q6erwa-12"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.ShowMoreButton,
                        n = t.ShowMoreButtonHovered;
                    return (0, F.AH)(["", ";"], V.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                al = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketOdd",
                    componentId: "sc-q6erwa-13"
                })(["display:grid;"]),
                sl = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketColumns",
                    componentId: "sc-q6erwa-14"
                })(["display:grid;gap:8px;grid-template-columns:minmax(6ch,1fr) repeat(", ",minmax(60px,3fr)) ", ";", ""], function(e) {
                    return e.$headers
                }, function(e) {
                    return e.$showMoreColumn ? "40px" : ""
                }, function(e) {
                    var t = e.theme.preset.EventDetailsMarketBoxOddList;
                    return (0, F.AH)(["grid-column-gap:", ";"], (0, V.o$)(null == t ? void 0 : t.columnSpacing))
                }),
                ll = (0, F.Ay)(h.Le).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__ChildMarketLine",
                    componentId: "sc-q6erwa-15"
                })(["display:grid;align-items:center;justify-content:center;& > span{", ";}"], V.se.getClippedTextStyles()),
                cl = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__MoreOddsHeaders",
                    componentId: "sc-q6erwa-16"
                })(["display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;"]),
                ul = F.Ay.div.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__MoreOddsPortalContainer",
                    componentId: "sc-q6erwa-17"
                })(["width:304px;display:grid;z-index:3;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.AdditionalMarkets;
                    return (0, F.AH)(["row-gap:", ";background:", ";", ";", ";box-shadow:", ";"], (0, V.o$)(null == t ? void 0 : t.rowSpacing), null == t ? void 0 : t.background, V.se.getPaddingStyles(t), V.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                dl = (0, F.Ay)(k.QE).withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__MoreOddsOpenIndicator",
                    componentId: "sc-q6erwa-18"
                })([""]),
                fl = F.Ay.button.withConfig({
                    displayName: "EventDetailsMarketBoxVariant18styled__MoreOddsButton",
                    componentId: "sc-q6erwa-19"
                })(["display:flex;align-items:center;justify-content:center;cursor:pointer;width:40px;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.AdditionalMarketsButton,
                        n = t.AdditionalMarketsButtonHovered;
                    return (0, F.AH)(["", ""], V.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                pl = function(e) {
                    var t = e.headers,
                        r = e.showMoreColumn;
                    return (0, d.jsxs)(Qs, {
                        children: [(0, d.jsx)("div", {}), (0, d.jsxs)(sl, {
                            $showMoreColumn: r,
                            $headers: t.length,
                            children: [(0, d.jsx)(Js, {
                                children: (0, d.jsx)(Ys, {
                                    children: (0, d.jsx)(x.K, {
                                        messageKey: "line"
                                    })
                                })
                            }), t.map(function(e) {
                                return (0, d.jsx)(Xs, {
                                    children: (0, d.jsx)(Ys, {
                                        children: null == e ? void 0 : e.name
                                    })
                                }, e.id)
                            }), r ? (0, d.jsx)(Js, {}) : null]
                        })]
                    })
                };

            function hl(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return yl(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? yl(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function yl(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var ml = function(e) {
                var t, r, o = e.market,
                    s = e.children,
                    l = e.odds,
                    c = e.headers,
                    u = e.type,
                    f = e.showMoreColumn,
                    p = e.competitor,
                    y = e.champId,
                    m = e.sportId,
                    g = e.showLogos,
                    v = e.isLive,
                    b = (0, n.useContext)(ci.VG).imageType,
                    w = Ee({
                        market: o,
                        odds: l,
                        type: u
                    }),
                    _ = Pe({
                        marketId: o.id,
                        odds: w,
                        headers: c
                    }),
                    S = _.showMore,
                    O = _.onChange,
                    j = _.selectedLine,
                    E = _.oddsBySelectedLine,
                    C = _.oddsByLine,
                    I = hl((0, n.useState)(!1), 2),
                    P = I[0],
                    M = I[1],
                    D = o.statistic || 0,
                    B = (0, Za.we)({
                        placement: "bottom-end",
                        middleware: [(0, Lt.cY)(4), (0, Lt.UU)()]
                    }),
                    A = B.x,
                    T = B.y,
                    N = B.refs,
                    H = B.strategy;
                return (0, i.Ls)([N.floating], function() {
                    return M(!1)
                }), (0, d.jsxs)(qs, {
                    title: null !== (t = o.childName) && void 0 !== t ? t : o.shortName,
                    children: [(0, d.jsxs)(el, {
                        children: [(0, d.jsxs)(tl, {
                            children: [p ? (0, d.jsx)(h.gr, {
                                showImage: g,
                                champId: y,
                                sportId: m,
                                competitor: p,
                                imageType: b,
                                placeholder: (0, d.jsx)(h.ZW, {})
                            }) : null, (0, d.jsx)(rl, {
                                children: null !== (r = o.childName) && void 0 !== r ? r : o.shortName
                            })]
                        }), v ? (0, d.jsxs)(nl, {
                            children: [(0, d.jsx)(x.K, {
                                messageKey: "count"
                            }), ":", (0, d.jsx)(ol, {
                                "data-highlighted": Number(D) > 0,
                                children: D
                            })]
                        }) : null]
                    }), (0, d.jsxs)(sl, {
                        $showMoreColumn: f,
                        $headers: c.length,
                        children: [(0, d.jsx)(ll, {
                            children: (0, d.jsx)("span", {
                                children: j
                            })
                        }), (0, d.jsx)(n.Fragment, {
                            children: E.map(function(e, t) {
                                var r;
                                return (0, d.jsx)(al, {
                                    children: e ? s({
                                        odd: e,
                                        market: o,
                                        variant: a.TF.OddValueOnly
                                    }) : null
                                }, null !== (r = null == e ? void 0 : e.id) && void 0 !== r ? r : t)
                            })
                        }), S ? (0, d.jsxs)(n.Fragment, {
                            children: [(0, d.jsx)(fl, {
                                ref: N.setReference,
                                onClick: function() {
                                    return M(!0)
                                },
                                children: (0, d.jsx)(dl, {
                                    isOpen: P
                                })
                            }), P ? (0, d.jsx)(k.ZL, {
                                portalRef: N.reference.current,
                                children: (0, d.jsxs)(ul, {
                                    ref: N.setFloating,
                                    style: {
                                        top: T || "",
                                        left: A || "",
                                        position: H
                                    },
                                    children: [(0, d.jsxs)(cl, {
                                        children: [(0, d.jsx)(Js, {
                                            children: (0, d.jsx)(Ys, {
                                                children: (0, d.jsx)(x.K, {
                                                    messageKey: "line"
                                                })
                                            })
                                        }), c.map(function(e) {
                                            return (0, d.jsx)(Js, {
                                                children: e.name
                                            }, e.id)
                                        })]
                                    }), (0, d.jsx)(Ks, {
                                        children: C.map(function(e) {
                                            var t = hl(e, 2),
                                                r = t[0],
                                                n = t[1];
                                            return (0, d.jsxs)(Zs, {
                                                children: [(0, d.jsx)(ll, {
                                                    children: (0, d.jsx)("span", {
                                                        children: r
                                                    })
                                                }), n.map(function(e, t) {
                                                    var r;
                                                    return (0, d.jsx)(al, {
                                                        onClickCapture: function() {
                                                            return O(e)
                                                        },
                                                        children: e ? s({
                                                            odd: e,
                                                            market: o,
                                                            variant: a.TF.OddValueOnly
                                                        }) : null
                                                    }, null !== (r = null == e ? void 0 : e.id) && void 0 !== r ? r : t)
                                                })]
                                            }, r)
                                        })
                                    })]
                                })
                            }) : null]
                        }) : f ? (0, d.jsx)(ll, {}) : null]
                    })]
                }, o.id)
            };

            function gl(e) {
                return gl = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, gl(e)
            }
            var vl = ["children", "showHeader"];

            function bl(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function wl(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? bl(Object(r), !0).forEach(function(t) {
                        kl(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : bl(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function kl(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != gl(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != gl(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == gl(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function _l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Sl(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Sl(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Sl(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Ol = function(e) {
                    var t = e.children,
                        r = e.showHeader,
                        n = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, vl),
                        o = _l((0, m.w)(n.market.id, n.shouldBeOpen), 2),
                        i = o[0],
                        a = o[1];
                    return r ? (0, d.jsxs)(h.Nx, {
                        children: [(0, d.jsx)(S, wl(wl({}, n), {}, {
                            isOpen: i,
                            onClick: function() {
                                return a(n.market.id, !i)
                            }
                        })), i ? (0, d.jsx)(xl, wl(wl({}, n), {}, {
                            children: t
                        })) : null]
                    }) : (0, d.jsx)(xl, wl(wl({}, n), {}, {
                        children: t
                    }))
                },
                xl = function(e) {
                    var t, r, o = e.children,
                        i = e.childMarkets,
                        a = e.odds,
                        s = e.market,
                        l = e.showHint,
                        c = e.champId,
                        u = e.sportId,
                        f = e.type,
                        p = e.competitors,
                        m = e.showLogos,
                        g = e.isLive,
                        v = _l((0, n.useState)(!1), 2),
                        b = v[0],
                        w = v[1],
                        k = _l((0, n.useState)(null !== (t = null === (r = p[0]) || void 0 === r ? void 0 : r.id) && void 0 !== t ? t : 0), 2),
                        _ = k[0],
                        S = k[1],
                        O = $e({
                            childMarkets: i,
                            competitors: p,
                            selectedCompetitorId: _
                        }),
                        j = O.childMarketsByCompetitor,
                        E = O.showCompetitorFilter,
                        C = b ? j : j.slice(0, 5),
                        P = s.headers ? s.headers[0].odds : [],
                        M = (0, n.useMemo)(function() {
                            return i.some(function(e) {
                                var t = Ee({
                                    market: e,
                                    odds: a,
                                    type: f
                                });
                                return xe([t]).length > 1
                            })
                        }, [i, a, f]);
                    return (0, d.jsxs)(h.$0, {
                        children: [l && s.hint ? (0, d.jsx)(y, {
                            hint: s.hint
                        }) : null, (0, d.jsxs)(h.wF, {
                            children: [E ? (0, d.jsx)(ui, {
                                showLogos: m,
                                competitors: p,
                                selectedId: _,
                                champId: c,
                                sportId: u,
                                onChange: S
                            }) : null, (0, d.jsx)(pl, {
                                headers: P,
                                showMoreColumn: M
                            }), (0, d.jsx)(h.Ag, {
                                children: C.map(function(e) {
                                    return (0, d.jsx)(ml, {
                                        showLogos: m,
                                        competitor: (t = e.competitorId, (0, Ei.h)(t) ? (0, bt.Hc)(p, t) : void 0),
                                        champId: c,
                                        sportId: u,
                                        market: e,
                                        odds: a,
                                        type: f,
                                        headers: P,
                                        showMoreColumn: M,
                                        isLive: g,
                                        children: o
                                    }, e.id);
                                    var t
                                })
                            }), j.length > 5 ? (0, d.jsx)(il, {
                                onClick: function() {
                                    return w(!b)
                                },
                                children: (0, d.jsx)(x.K, {
                                    messageKey: b ? "Show less players" : "Show more players"
                                })
                            }) : null]
                        }), (0, d.jsx)(I, {
                            marketTypeId: s.typeId,
                            isBB: s.isBB,
                            childMarkets: i
                        })]
                    })
                },
                jl = r(67350);

            function El(e) {
                return El = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, El(e)
            }
            var Cl = ["children", "variants", "variant", "showHeader", "liveTime"];

            function Il(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Pl(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Il(Object(r), !0).forEach(function(t) {
                        Ml(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Il(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Ml(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != El(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != El(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == El(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var Dl = function(e) {
                var t = e.children,
                    r = e.variants,
                    s = void 0 === r ? [o.Q3O.Default] : r,
                    l = e.variant,
                    c = e.showHeader,
                    u = void 0 === c || c,
                    f = e.liveTime,
                    y = function(e, t) {
                        if (null == e) return {};
                        var r, n, o = function(e, t) {
                            if (null == e) return {};
                            var r = {};
                            for (var n in e)
                                if ({}.hasOwnProperty.call(e, n)) {
                                    if (-1 !== t.indexOf(n)) continue;
                                    r[n] = e[n]
                                }
                            return r
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                        }
                        return o
                    }(e, Cl),
                    m = (0, i.sg)(),
                    g = m.type,
                    v = m.ref,
                    b = g === a.Hw.Mobile ? y.mobileOdds : y.desktopOdds,
                    w = (0, jl.kj)({
                        marketOdds: b,
                        variants: s,
                        marketId: y.market.id
                    }),
                    k = w.variant,
                    _ = w.setVariant,
                    S = w.availableVariants,
                    O = (0, Ei.h)(l),
                    x = O ? l : k,
                    j = (0, Ei.h)(f),
                    E = (0, n.useContext)(ci.VG).imageType,
                    C = (0, ai.VI)({
                        competitors: y.competitors,
                        imageType: E,
                        champId: y.champId,
                        sportId: y.sportId
                    }),
                    I = (0, n.useMemo)(function() {
                        switch (x) {
                            case o.Q3O.WithSpecialValue:
                                return J;
                            case o.Q3O.OneMinute:
                                return se;
                            case o.Q3O.CorrectScore:
                                return Xe;
                            case o.Q3O.WithChildMarketsGrouped:
                                return gt;
                            case o.Q3O.WithChildMarkets:
                                return Tt;
                            case o.Q3O.LotteryBalls:
                                return Jt;
                            case o.Q3O.BoostedOdds:
                                return hr;
                            case o.Q3O.Slider:
                                return Po;
                            case o.Q3O.ListWithLabels:
                                return Vo;
                            case o.Q3O.TableSelectionsAndSPOV:
                                return oi;
                            case o.Q3O.PlayerWithSPOVTableAndTeamTabs:
                                return Ti;
                            case o.Q3O.PlayerWithSPOVTableAndTeamTabs_SelNameLines:
                                return ua;
                            case o.Q3O.WithChildMarketsGroupedWithTeamTabs:
                                return Ia;
                            case o.Q3O.PlayerOverUnderWithSPOVTableAndTeamTabs:
                                return as;
                            case o.Q3O.DefaultWithChildMarkets:
                                return vs;
                            case o.Q3O.OutrightEventBoxAccordion:
                                return Ps;
                            case o.Q3O.CorrectscoreAndGoalscorer:
                                return $s;
                            case o.Q3O.PlayerOverUnderWithSPOVTableAndTeamTabs_WithStats:
                                return Ol;
                            case o.Q3O.Default:
                            default:
                                return H
                        }
                    }, [x]);
                return (0, d.jsx)(p, {
                    children: (0, d.jsx)(h.S, {
                        ref: v,
                        children: (0, d.jsx)(I, Pl(Pl({}, y), {}, {
                            variant: x,
                            variants: S,
                            onChangeVariant: function(e) {
                                O || _(e)
                            },
                            type: g,
                            marketOdds: b,
                            showHeader: u,
                            isLive: j,
                            showLogos: C,
                            children: t
                        }))
                    })
                })
            }
        },
        31624: (e, t, r) => {
            r.d(t, {
                z: () => ee
            });
            var n = r(14041),
                o = r(58999),
                i = r(59349),
                a = r(24662),
                s = r(131),
                l = r(21913),
                c = r(67527);

            function u(e) {
                return u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, u(e)
            }

            function d(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function f(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? d(Object(r), !0).forEach(function(t) {
                        p(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : d(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function p(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != u(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != u(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == u(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var h = a.Ay.button.withConfig({
                    displayName: "EventDetailsTabsstyled__EventDetailsTabContainer",
                    componentId: "sc-1t5l6c6-0"
                })(["display:grid;grid-auto-flow:column;align-items:center;grid-column-gap:6px;cursor:pointer;touch-action:manipulation;position:relative;:disabled{opacity:0.7;}", ""], function(e) {
                    var t = e.theme,
                        r = e.selected,
                        n = e.oneMinute,
                        o = t.preset,
                        i = o.EventDetailsTab,
                        l = o.EventDetailsTabSelected,
                        c = o.EventDetailsMinuteTab,
                        u = o.EventDetailsMinuteTabSelected,
                        d = n ? f(f({}, i), c) : i,
                        p = n ? f(f({}, l), u) : l;
                    return (0, a.AH)(["&[data-focus-visible='false']{&:focus{outline:none;}}", ";"], (0, s.k5)({
                        common: d,
                        selected: p,
                        isSelected: r
                    }))
                }),
                y = (0, a.Ay)(s.tU).withConfig({
                    displayName: "EventDetailsTabsstyled__EventDetailsTabsContainer",
                    componentId: "sc-1t5l6c6-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventDetailsTabs,
                        n = t.EventDetailsTab;
                    return (0, a.AH)(["", ""], (0, s.qE)({
                        tabsContainer: r,
                        tab: n
                    }))
                }),
                m = (0, a.Ay)(l.Tt).withConfig({
                    displayName: "EventDetailsTabsstyled__ZeroMargin",
                    componentId: "sc-1t5l6c6-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventDetailsTabZeroMargin;
                    return (0, a.AH)(["", " ", ""], i.se.getPaddingStyles(t), i.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                g = a.Ay.div.withConfig({
                    displayName: "EventDetailsTabsstyled__LabelContainer",
                    componentId: "sc-1t5l6c6-3"
                })(["display:flex;", ""], function(e) {
                    var t, r = e.theme.preset,
                        n = r.EventDetailsTabLabelIcon,
                        o = r.EventDetailsTabZeroMargin,
                        s = (0, i._h)(o).normalized;
                    return null != n && n.iconHeight ? (0, a.AH)(["img{", "}"], i.se.getSizeStyles({
                        height: null == n ? void 0 : n.iconHeight
                    })) : (0, a.AH)(["", " img{height:calc( ", " + ", " + ", " );}"], i.se.getFontStyles(null == o ? void 0 : o.font), (0, i.a0)(null == o || null === (t = o.font) || void 0 === t ? void 0 : t[4]), s.top, s.bottom)
                }),
                v = a.Ay.div.withConfig({
                    displayName: "EventDetailsTabsstyled__TabIconContainer",
                    componentId: "sc-1t5l6c6-4"
                })(["display:flex;", ""], function(e) {
                    var t, r = e.theme.preset,
                        n = r.EventDetailsTabLabelIcon,
                        o = r.EventDetailsTabZeroMargin;
                    return null != n && n.iconHeight ? (0, a.AH)(["svg{", "}"], i.se.getSizeStyles({
                        height: null == n ? void 0 : n.iconHeight
                    })) : (0, a.AH)(["", " svg{height:", ";}"], i.se.getFontStyles(null == o ? void 0 : o.font), (0, i.a0)(null == o || null === (t = o.font) || void 0 === t ? void 0 : t[4]))
                }),
                b = (0, a.Ay)(c.RW).withConfig({
                    displayName: "EventDetailsTabsstyled__TabsInsightsIcon",
                    componentId: "sc-1t5l6c6-5"
                })(["width:16px;height:16px;"]),
                w = a.Ay.div.withConfig({
                    displayName: "EventDetailsTabsstyled__EventDetailsTabsWrapper",
                    componentId: "sc-1t5l6c6-6"
                })(["display:flex;"]),
                k = a.Ay.div.withConfig({
                    displayName: "EventDetailsTabsstyled__EventDetailsTabSearchWrapper",
                    componentId: "sc-1t5l6c6-7"
                })(["position:relative;display:flex;align-items:center;flex:1;", ""], function(e) {
                    var t, r = e.theme.preset.EventDetailsTabsContainer;
                    return (0, a.AH)(["gap:", ";"], (0, i.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 8))
                }),
                _ = a.Ay.div.withConfig({
                    displayName: "EventDetailsTabsstyled__EventDetailsTabSearchContainer",
                    componentId: "sc-1t5l6c6-8"
                })(["display:flex;align-items:center;&[data-enabled-search='true']{", "{opacity:0;pointer-events:none;overflow:hidden;}}", ""], w, function(e) {
                    var t, r = e.theme.preset.EventDetailsTabsContainer;
                    return (0, a.AH)(["background:", ";gap:", ";", " ", ""], null == r ? void 0 : r.background, (0, i.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 8), i.se.getPaddingStyles(r), i.se.getBorderStyles(r))
                }),
                S = r(17209),
                O = r(58453),
                x = r(5240),
                j = a.Ay.div.withConfig({
                    displayName: "EventMarketSearchInputstyled__SearchInputContainer",
                    componentId: "sc-za3x1h-0"
                })(["display:grid;grid-template-columns:max-content;align-items:center;&[data-enabled=true]{grid-template-columns:max-content 1fr;&[data-static=false]{position:absolute;inset:0;}}", ""], function(e) {
                    var t, r = e.theme.preset.EventDetailsTabsContainer;
                    return (0, a.AH)(["gap:", ""], (0, i.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 8))
                }),
                E = a.Ay.input.withConfig({
                    displayName: "EventMarketSearchInputstyled__SearchInput",
                    componentId: "sc-za3x1h-1"
                })(["outline:none;-webkit-appearance:none;background:unset;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.EventMarketSearchInput,
                        n = t.EventMarketSearchInputPlaceholder,
                        o = t.EventMarketSearchInputFocused;
                    return (0, a.AH)(["color:", ";", " ", " ", ";::placeholder{color:", ";}:focus{color:", ";}", ""], null == r ? void 0 : r.color, i.se.getBorderStyles(r), i.se.getClippedTextStyles(), i.se.getFontStyles(null == r ? void 0 : r.font), null == n ? void 0 : n.color, null == o ? void 0 : o.color, !x.CN && (0, a.AH)(["@media (hover:hover) and (pointer:fine){:hover{color:", ";}}"], null == o ? void 0 : o.color))
                }),
                C = a.Ay.button.withConfig({
                    displayName: "EventMarketSearchInputstyled__SearchButton",
                    componentId: "sc-za3x1h-2"
                })(["cursor:pointer;display:flex;align-items:center;border:none;background:none;padding:0;z-index:1;", ""], function(e) {
                    var t, r, n, o = e.theme.preset,
                        s = o.EventMarketSearchInput,
                        l = o.EventDetailsSearchButton,
                        c = o.EventDetailsSearchButtonHovered,
                        u = null != l ? l : s;
                    return (0, a.AH)(["", " & > svg{", " color:", ";}"], i.se.getButtonStyles({
                        common: l,
                        hovered: c
                    }), i.se.getSizeStyles({
                        width: null !== (t = null == l ? void 0 : l.iconWidth) && void 0 !== t ? t : 16,
                        height: null !== (r = null == l ? void 0 : l.iconHeight) && void 0 !== r ? r : "100%"
                    }), null !== (n = null == u ? void 0 : u.iconColor) && void 0 !== n ? n : null == u ? void 0 : u.color)
                }),
                I = r(52554),
                P = r(31085),
                M = function(e) {
                    var t = e.enabledSearch,
                        r = e.searchString,
                        o = e.onInputChange,
                        i = e.onClickSearchIcon,
                        a = e.isStatic,
                        s = e.onFocus,
                        l = (0, S.WD)().translate,
                        c = (0, n.useRef)(null);
                    return (0, n.useEffect)(function() {
                        var e;
                        t && (null === (e = c.current) || void 0 === e || e.focus())
                    }, [t]), (0, P.jsxs)(j, {
                        "data-enabled": a || t,
                        "data-static": Boolean(a),
                        children: [(0, P.jsx)(C, {
                            onClick: i,
                            children: t ? (0, P.jsx)(I.Jg, {
                                iconName: "Close"
                            }) : (0, P.jsx)(I.Jg, {
                                iconName: "Search"
                            })
                        }), a || t ? (0, P.jsx)(O.$1, {
                            children: (0, P.jsx)(E, {
                                onFocus: s,
                                ref: c,
                                "data-enabled": t,
                                value: r,
                                onChange: function(e) {
                                    return o(e.target.value)
                                },
                                placeholder: l("Search market")
                            })
                        }) : null]
                    })
                },
                D = r(30225),
                B = r(3105),
                A = a.Ay.div.withConfig({
                    displayName: "EventDetailsTabsVariant1styled__EventDetailsTabSearchContainer",
                    componentId: "sc-1gb4v0s-0"
                })(["display:grid;", ""], function(e) {
                    var t, r = e.theme.preset.EventDetailsTabsContainer;
                    return (0, a.AH)(["background:", ";gap:", ";", " ", ""], null == r ? void 0 : r.background, (0, i.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 8), i.se.getPaddingStyles(r), i.se.getBorderStyles(r))
                }),
                T = a.Ay.div.withConfig({
                    displayName: "EventDetailsTabsVariant1styled__EventDetailsTabSearchWrapper",
                    componentId: "sc-1gb4v0s-1"
                })(["display:grid;&[data-show-search=true]{grid-template-columns:1fr;grid-auto-flow:column;}", ""], function(e) {
                    var t, r = e.theme.preset.EventDetailsTabsContainer;
                    return (0, a.AH)(["gap:", ";"], (0, i.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 8))
                }),
                N = (0, a.Ay)(s.tU).withConfig({
                    displayName: "EventDetailsTabsVariant1styled__EventDetailsTabsContainer",
                    componentId: "sc-1gb4v0s-2"
                })(["", "{display:flex;flex-wrap:wrap;overflow:visible;}", ""], s.aW, function(e) {
                    var t = e.theme.preset.EventDetailsTabs;
                    return (0, a.AH)(["", " ", " background:", ";", "{flex-shrink:1;}", "{column-gap:", ";row-gap:0;}"], i.se.getPaddingStyles(t), i.se.getBorderStyles(t), null == t ? void 0 : t.background, s.TW, s.aW, (0, i.o$)(null == t ? void 0 : t.spacing))
                });

            function H(e) {
                return H = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, H(e)
            }

            function R(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != H(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != H(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == H(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var L = R(R({}, o.BY.Default, function(e) {
                    var t = e.selectedTab,
                        r = e.showChatIcon,
                        n = e.handleSearchIconClick,
                        o = e.eventId,
                        i = e.eventName,
                        a = e.children,
                        s = e.searchName,
                        l = e.setSearchName,
                        c = e.isSearchActive,
                        u = (0, B.kk)().showEventDetailsMarketSearch;
                    return (0, P.jsxs)(_, {
                        "data-enabled-search": c,
                        children: [(0, P.jsxs)(k, {
                            children: [u ? (0, P.jsx)(M, {
                                enabledSearch: c,
                                searchString: s,
                                onInputChange: l,
                                onClickSearchIcon: n
                            }) : null, (0, P.jsx)(w, {
                                "data-search-available": u,
                                children: (0, P.jsx)(y, {
                                    selectedTab: t,
                                    children: a
                                })
                            })]
                        }), r ? (0, P.jsx)(D.j3, {
                            eventId: o,
                            eventName: i
                        }) : null]
                    })
                }), o.BY.Grid, function(e) {
                    var t = e.selectedTab,
                        r = e.showChatIcon,
                        n = e.isSearchActive,
                        o = e.searchName,
                        i = e.setSearchName,
                        a = e.handleSearchIconClick,
                        s = e.switchMarketFilterMode,
                        l = e.eventId,
                        c = e.eventName,
                        u = e.children,
                        d = (0, B.kk)().showEventDetailsMarketSearch;
                    return (0, P.jsxs)(A, {
                        children: [d ? (0, P.jsxs)(T, {
                            "data-show-search": d,
                            children: [d ? (0, P.jsx)(M, {
                                isStatic: !0,
                                enabledSearch: n,
                                searchString: o,
                                onInputChange: i,
                                onClickSearchIcon: a,
                                onFocus: function() {
                                    return !n && s()
                                }
                            }) : null, r ? (0, P.jsx)(D.j3, {
                                eventId: l,
                                eventName: c
                            }) : null]
                        }) : null, (0, P.jsxs)(N, {
                            selectedTab: t,
                            children: [!d && r ? (0, P.jsx)(D.j3, {
                                eventId: l,
                                eventName: c
                            }) : null, u]
                        })]
                    })
                }),
                F = r(8145),
                V = r(19100),
                z = r(83633),
                $ = r(94135),
                W = r(40858),
                G = function() {
                    return (0, P.jsxs)("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 16 16",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        children: [(0, P.jsxs)("g", {
                            clipPath: "url(#clip0_2722_13)",
                            children: [(0, P.jsx)("path", {
                                d: "M8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15Z",
                                stroke: "currentColor",
                                strokeWidth: "1.5"
                            }), (0, P.jsx)("path", {
                                d: "M8 5V8",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round"
                            }), (0, P.jsx)(W.P.path, {
                                d: "M12 8H8",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                animate: {
                                    rotate: 360
                                },
                                transition: {
                                    duration: 1,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: "linear"
                                },
                                style: {
                                    originX: 0
                                }
                            })]
                        }), (0, P.jsx)("defs", {
                            children: (0, P.jsx)("clipPath", {
                                id: "clip0_2722_13",
                                children: (0, P.jsx)("rect", {
                                    width: "16",
                                    height: "16",
                                    fill: "white"
                                })
                            })
                        })]
                    })
                },
                U = r(52045),
                q = r(82498),
                K = function(e) {
                    var t, r, n = e.marketGroup,
                        i = e.onMarketGroupChange,
                        a = e.marketGroupId,
                        s = e.offerOptions,
                        c = e.isDisabled,
                        u = (0, q.Y0)().isFocusVisible;
                    return (0, P.jsxs)(h, {
                        onClick: function() {
                            i(n.id), z.Bt.emit("onEventMarketGroupChange", {
                                id: n.id,
                                name: n.name
                            })
                        },
                        selected: n.id === a,
                        oneMinute: n.type === $.hoV.OneMinute,
                        "data-focus-visible": u,
                        disabled: c,
                        children: [n.type === $.hoV.OneMinute ? (0, P.jsx)(v, {
                            children: (0, P.jsx)(G, {})
                        }) : null, n.id === o.j3.Chat ? (0, P.jsx)(v, {
                            children: (0, P.jsx)(I.Jg, {
                                iconName: "Chat"
                            })
                        }) : null, n.type === $.hoV.Insights ? (0, P.jsx)(v, {
                            children: (0, P.jsx)(b, {})
                        }) : null, n.name, null === (t = n.offers) || void 0 === t || !t.find(function(e) {
                            return e.type === $.p4R.ZeroMargin
                        }) || null != s && s.hideOffers.includes($.p4R.ZeroMargin) ? null : (0, P.jsx)(g, {
                            children: (0, P.jsx)(l.h4, {
                                tooltipStrategy: "fixed",
                                children: function(e) {
                                    return (0, P.jsx)(m, {
                                        children: e
                                    })
                                }
                            })
                        }), null === (r = n.offers) || void 0 === r || !r.find(function(e) {
                            return e.type === $.p4R.EnhancedOdds
                        }) || null != s && s.hideOffers.includes($.p4R.EnhancedOdds) ? null : (0, P.jsx)(g, {
                            children: (0, P.jsx)(U.r, {
                                tooltipStrategy: "fixed"
                            })
                        })]
                    }, n.id)
                };

            function Z(e) {
                return Z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Z(e)
            }
            var Q = ["variant"];

            function J(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function X(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? J(Object(r), !0).forEach(function(t) {
                        Y(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : J(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Y(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Z(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Z(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Z(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var ee = function(e) {
                var t = e.variant,
                    r = function(e, t) {
                        if (null == e) return {};
                        var r, n, o = function(e, t) {
                            if (null == e) return {};
                            var r = {};
                            for (var n in e)
                                if ({}.hasOwnProperty.call(e, n)) {
                                    if (-1 !== t.indexOf(n)) continue;
                                    r[n] = e[n]
                                }
                            return r
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < i.length; n++) r = i[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                        }
                        return o
                    }(e, Q),
                    i = r.marketGroups,
                    a = r.onMarketGroupChange,
                    s = r.marketGroupId,
                    l = (0, n.useContext)(F.gI).variants,
                    c = V.V.options.useOptions("offerOptions"),
                    u = r.searchName,
                    d = r.isSearchActive,
                    f = r.switchMarketFilterMode,
                    p = (0, n.useMemo)(function() {
                        var e;
                        return L[null !== (e = null != t ? t : null == l ? void 0 : l.EventDetailsMarketGroups) && void 0 !== e ? e : o.BY.Default]
                    }, [t, null == l ? void 0 : l.EventDetailsMarketGroups]),
                    h = function(e) {
                        a(e), d && f()
                    };
                return (0, P.jsx)(p, X(X({
                    selectedTab: i.findIndex(function(e) {
                        return e.id === s
                    })
                }, r), {}, {
                    children: i.map(function(e) {
                        return (0, P.jsx)(K, {
                            isDisabled: Boolean(d && u),
                            marketGroup: e,
                            marketGroupId: s,
                            offerOptions: c,
                            onMarketGroupChange: h
                        }, e.id)
                    })
                }))
            }
        },
        31734: (e, t, r) => {
            r.d(t, {
                w: () => c
            });
            var n = r(38089),
                o = r(29265);

            function i(e) {
                return i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, i(e)
            }

            function a(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != i(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != i(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var s = (0, n.vt)(function() {
                    return {}
                }),
                l = function(e, t) {
                    return s.setState(a({}, e.toString(), t))
                },
                c = function(e, t) {
                    return s((0, o.k)(function(r) {
                        return ["boolean" == typeof r[e.toString()] ? r[e.toString()] : Boolean(t), l]
                    }))
                }
        },
        38874: (e, t, r) => {
            r.d(t, {
                K: () => n
            });
            var n = function(e) {
                return e[e.Tabs = 0] = "Tabs", e[e.Search = 1] = "Search", e
            }({})
        },
        48363: (e, t, r) => {
            r.d(t, {
                WG: () => w,
                nk: () => b,
                Ww: () => g,
                H2: () => v
            });
            var n = r(38089),
                o = r(64349),
                i = r(33673),
                a = r(69046),
                s = r(83633);

            function l(e) {
                return l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, l(e)
            }

            function c(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function u(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? c(Object(r), !0).forEach(function(t) {
                        d(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : c(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function d(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != l(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != l(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == l(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var f = function() {
                    return "".concat((0, i.GN)().web, "widget/GetPickNPrices")
                },
                p = function() {
                    return "".concat((0, i.GN)().web, "widget/GetChampInfo")
                },
                h = function() {
                    return "".concat((0, i.GN)().lottery, "calc")
                },
                y = {
                    calcPending: !1,
                    selection: void 0
                },
                m = (0, n.vt)(function(e, t) {
                    return u(u({}, y), {}, {
                        champInfo: "",
                        pickNPrices: [],
                        actions: {
                            fetchLotteryBalls: function(e) {
                                t().pickNPricesService.fetch({
                                    eventId: e
                                })
                            },
                            stopLotteryBalls: function() {
                                return t().pickNPricesService.stop()
                            },
                            fetchChampInfo: function(e) {
                                t().champInfoService.fetch({
                                    champId: e
                                })
                            },
                            stopChampInfo: function() {
                                return t().champInfoService.stop()
                            },
                            toggleBonusBallCheckBox: function(e) {
                                var r = t().actions,
                                    n = a.JX.selections.find(function(t) {
                                        return t.odd.id === e
                                    });
                                n && !t().calcPending && (a.MD.messages.resetMessage(), r.calcBalls(n, !n.includedBonusBall))
                            },
                            calcBalls: function(r) {
                                var n, o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : r.includedBonusBall,
                                    i = (null === (n = r.lotteryBalls) || void 0 === n ? void 0 : n.map(function(e) {
                                        return {
                                            feedSelectionId: e.odd.id,
                                            marketTypeId: e.market.typeId,
                                            selectionTypeId: e.odd.typeId
                                        }
                                    })) || [];
                                t().calcService.fetch({
                                    eventId: r.event.id,
                                    includingBonusBall: Boolean(o),
                                    combination: i
                                }), e({
                                    selection: u(u({}, r), "includedBonusBall" in r && {
                                        includedBonusBall: o
                                    }),
                                    calcPending: !0
                                })
                            }
                        },
                        pickNPricesService: new o.hd({
                            useValidation: !0,
                            path: f,
                            onResponse: function(t) {
                                var r = t.pickNPrices.filter(function(e) {
                                    return e.id > 0
                                }).sort(function(e, t) {
                                    return e.id - t.id
                                });
                                e({
                                    pickNPrices: r
                                })
                            }
                        }),
                        champInfoService: new o.hd({
                            useValidation: !0,
                            path: p,
                            onResponse: function(t) {
                                var r = t.info;
                                e({
                                    champInfo: r
                                })
                            }
                        }),
                        calcService: new o.hd({
                            path: h,
                            headers: {
                                "Content-Type": "application/json"
                            },
                            method: "POST",
                            onResponse: function(r) {
                                var n = r.result,
                                    o = t().selection;
                                if (o) {
                                    var i;
                                    if (null == n || !n.replacedSelections) return a.JX.toggle(u(u({}, o), {}, {
                                        odd: u(u({}, o.odd), {}, {
                                            price: null !== (i = null == n ? void 0 : n.price) && void 0 !== i ? i : o.odd.price
                                        })
                                    })), void e(y);
                                    var s = a.JX.selections.find(function(e) {
                                        return e.odd.id === o.odd.id
                                    });
                                    s && (n.replacedSelections.forEach(function(e) {
                                        var t, r, o, i, l = u(u({}, s.market), {}, {
                                                typeId: null !== (t = e.marketType) && void 0 !== t ? t : s.market.typeId,
                                                id: null !== (r = e.feedMarketId) && void 0 !== r ? r : s.market.id
                                            }),
                                            c = null === (o = e.selections) || void 0 === o ? void 0 : o.map(function(e) {
                                                var t;
                                                return null === (t = s.availableBalls) || void 0 === t ? void 0 : t.find(function(t) {
                                                    return t.id === e
                                                })
                                            }).map(function(e) {
                                                return {
                                                    odd: e,
                                                    market: l
                                                }
                                            }),
                                            d = u(u({}, s), {}, {
                                                lotteryBalls: c,
                                                includedBonusBall: !s.includedBonusBall,
                                                market: l,
                                                odd: u(u({}, s.odd), {}, {
                                                    price: null !== (i = n.price) && void 0 !== i ? i : s.odd.price
                                                })
                                            });
                                        a.JX.update(d, d.odd.id)
                                    }), a.Is.calculate(), e(y))
                                }
                            }
                        })
                    })
                });
            s.Bt.sub("onOddSelected", function(e) {
                var t = e.selection,
                    r = e.options;
                null != r && r.isLottery && m.getState().actions.calcBalls(t)
            });
            var g = function() {
                    return m(function(e) {
                        return e.actions
                    })
                },
                v = function() {
                    return m(function(e) {
                        return e.pickNPrices
                    })
                },
                b = function() {
                    return m(function(e) {
                        return e.champInfo
                    })
                },
                w = function() {
                    return m(function(e) {
                        return e.calcPending
                    })
                }
        },
        49237: (e, t, r) => {
            r.r(t), r.d(t, {
                EventDetailsMarkets: () => h,
                default: () => y
            });
            var n = r(28316),
                o = r(94135),
                i = r(14041),
                a = r(31794),
                s = r(31085);

            function l(e) {
                return l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, l(e)
            }

            function c(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function u(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? c(Object(r), !0).forEach(function(t) {
                        f(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : c(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function d() {
                return d = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r)({}).hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }, d.apply(null, arguments)
            }

            function f(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != l(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != l(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == l(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var p = f(f(f({}, o.aUl.Disabled, (0, i.lazy)(function() {
                    return Promise.all([r.e(6729), r.e(9966)]).then(r.bind(r, 89966))
                })), o.aUl.MarketView, (0, i.lazy)(function() {
                    return Promise.all([r.e(6729), r.e(9344)]).then(r.bind(r, 9344))
                })), o.aUl.SubgroupView, (0, i.lazy)(function() {
                    return Promise.all([r.e(6729), r.e(2639)]).then(r.bind(r, 92639))
                })),
                h = function(e) {
                    var t = d({}, (function(e) {
                            if (null == e) throw new TypeError("Cannot destructure " + e)
                        }(e), e)),
                        r = (0, n.cv)(),
                        l = (0, i.useMemo)(function() {
                            return p[null != r ? r : o.aUl.Disabled]
                        }, [r]);
                    return (0, s.jsx)(i.Suspense, {
                        fallback: (0, s.jsx)(a.nS, {}),
                        children: (0, s.jsx)(l, u({}, t))
                    })
                };
            const y = h
        },
        53228: (e, t, r) => {
            r.d(t, {
                L: () => c
            });
            var n = r(58999),
                o = r(93129),
                i = r(30225),
                a = r(38874),
                s = r(67350),
                l = r(31085),
                c = function(e) {
                    var t = e.groupId,
                        r = e.children,
                        c = e.eventName,
                        u = e.eventId,
                        d = e.filterMode,
                        f = d === a.K.Search;
                    if ((0, s.$F)({
                            id: u,
                            marketGroupId: t,
                            filterMode: d
                        }), f) return r;
                    switch (t) {
                        case n.j3.Bets:
                            return (0, l.jsx)(o.mz, {
                                useFilters: !1
                            });
                        case n.j3.Chat:
                            return (0, l.jsx)(i.wx, {
                                eventId: u,
                                eventName: c
                            });
                        default:
                            return r
                    }
                }
        },
        62037: (e, t, r) => {
            r.d(t, {
                U: () => c
            });
            var n = function(e, t, r) {
                    if (r || 2 === arguments.length)
                        for (var n, o = 0, i = t.length; o < i; o++) !n && o in t || (n || (n = Array.prototype.slice.call(t, 0, o)), n[o] = t[o]);
                    return e.concat(n || Array.prototype.slice.call(t))
                },
                o = {
                    asc: function(e, t) {
                        return e > t
                    },
                    desc: function(e, t) {
                        return e < t
                    }
                };

            function i(e, t) {
                var r = Array.isArray(t) ? t : Array.from(t),
                    o = r[0],
                    i = r.slice(1);
                if (!s(o)) {
                    var l = a.apply(void 0, i);
                    return e(o, l)
                }
                var c = a.apply(void 0, n([o], i, !1));
                return function(t) {
                    return e(t, c)
                }
            }

            function a(e, t) {
                for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
                var s = "function" == typeof e ? e : e[0],
                    l = "function" == typeof e ? "asc" : e[1],
                    c = o[l],
                    u = void 0 === t ? void 0 : a.apply(void 0, n([t], r, !1));
                return function(e, t) {
                    var r, n = s(e),
                        o = s(t);
                    return c(n, o) ? 1 : c(o, n) ? -1 : null !== (r = null == u ? void 0 : u(e, t)) && void 0 !== r ? r : 0
                }
            }

            function s(e) {
                if (l(e)) return !0;
                if ("object" != typeof e || !Array.isArray(e)) return !1;
                var t = e,
                    r = t[0],
                    n = t[1],
                    i = t.slice(2);
                return l(r) && "string" == typeof n && n in o && 0 === i.length
            }
            var l = function(e) {
                return "function" == typeof e && 1 === e.length
            };

            function c() {
                return i(u, arguments)
            }
            var u = function(e, t) {
                return e.slice().sort(t)
            };
            ! function(e) {
                e.strict = e
            }(c || (c = {}))
        },
        63916: (e, t, r) => {
            r.d(t, {
                N: () => i,
                s: () => o
            });
            var n = r(58999),
                o = function(e) {
                    var t = e.childMarketIds,
                        r = e.childMarkets,
                        n = e.isBB,
                        o = [];
                    return null == t || t.forEach(function(e) {
                        var t = null == r ? void 0 : r.find(function(t) {
                            return t.id === e && t.isBB === n
                        });
                        t && o.push(t)
                    }), o
                },
                i = function(e) {
                    return e.filter(function(e) {
                        return ![n.j3.FavouriteMarkets, n.j3.All].includes(e.id)
                    }).length > 1
                }
        },
        66882: (e, t, r) => {
            function n() {
                return o
            }

            function o() {}
            r.d(t, {
                Z: () => n
            })
        },
        67350: (e, t, r) => {
            r.d(t, {
                Jw: () => k,
                kU: () => w,
                $F: () => l,
                LI: () => b,
                Eu: () => u,
                kj: () => F,
                FN: () => H,
                y9: () => v,
                lX: () => j,
                Lb: () => G
            });
            var n = r(4626),
                o = r(14041),
                i = r(58999),
                a = r(38874),
                s = r(3105),
                l = function(e) {
                    var t = e.id,
                        r = e.marketGroupId,
                        l = e.filterMode,
                        c = (0, o.useRef)(!1),
                        u = (0, n.Kn)(),
                        d = u.useSnap().showCashOutInMarkets,
                        f = (0, s.kk)().showBets;
                    (0, n.ao)(t), (0, o.useEffect)(function() {
                        if (t) return function() {
                            c.current = !1
                        }
                    }, [t]), (0, o.useEffect)(function() {
                        if (f || d) {
                            var e = r === i.j3.Bets,
                                n = l === a.K.Search;
                            if (!f || d || e) return (!c.current || e && !n) && (u.fetchBetsByEvent(t), c.current = !0),
                                function() {
                                    u.stopBetHistory()
                                }
                        }
                    }, [t, u.fetchBetsByEvent, u.stopBetHistory, r, l, f, d])
                },
                c = r(48363),
                u = function(e) {
                    var t = (0, c.Ww)();
                    (0, o.useEffect)(function() {
                        return e.quickPickEnabled && (t.fetchLotteryBalls(e.id), t.fetchChampInfo(e.champ.id)),
                            function() {
                                t.stopLotteryBalls(), t.stopChampInfo()
                            }
                    }, [e.quickPickEnabled, e.id, t, e.champ.id])
                },
                d = r(5240);

            function f(e) {
                return f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, f(e)
            }

            function p(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function h(e) {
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
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != f(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != f(n)) return n;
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

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return g(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? g(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function g(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var v = function(e, t) {
                    var r = m((0, o.useState)(""), 2),
                        n = r[0],
                        i = r[1],
                        a = e ? t.filter(function(e) {
                            return e.name.toLowerCase().includes(n.toLowerCase())
                        }) : t;
                    return {
                        searchName: n,
                        setSearchName: i,
                        filteredItems: a,
                        clearSearch: function() {
                            return i("")
                        }
                    }
                },
                b = function() {
                    var e = m((0, o.useState)(""), 2),
                        t = e[0],
                        r = e[1];
                    return {
                        searchName: t,
                        setSearchName: r,
                        clearSearch: function() {
                            return r("")
                        }
                    }
                },
                w = function(e) {
                    var t = e.search,
                        r = e.marketIds,
                        n = e.marketsMap;
                    return r.filter(function(e) {
                        var r;
                        return null === (r = n.get((0, d.aQ)(e, !1))) || void 0 === r ? void 0 : r.name.toLowerCase().includes(t.toLowerCase())
                    })
                },
                k = function(e) {
                    var t = e.search,
                        r = e.bundles,
                        n = e.marketsMap;
                    return r.map(function(e) {
                        return h(h({}, e), {}, {
                            marketIds: w({
                                search: t,
                                marketsMap: n,
                                marketIds: e.marketIds
                            })
                        })
                    }).filter(function(e) {
                        return e.marketIds.length
                    })
                },
                _ = r(94135),
                S = r(17266);

            function O(e) {
                return function(e) {
                    if (Array.isArray(e)) return x(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return x(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? x(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var j = function(e) {
                    var t = e.et,
                        r = e.showAll,
                        n = e.marketGroups,
                        a = S.k.auth.useAccessToken(),
                        l = (0, s.kk)(),
                        c = l.showBets,
                        u = l.showChat,
                        d = a && t !== _.wfL.Outright && c,
                        f = a && t !== _.wfL.Outright && u;
                    return (0, o.useMemo)(function() {
                        var e = [].concat(O(r ? [] : [i.j3.All]), O(d ? [] : [i.j3.Bets]), O(f ? [] : [i.j3.Chat]));
                        return e.length > 0 ? n.filter(function(t) {
                            return !e.includes(t.id)
                        }) : n
                    }, [n, d, r, f])
                },
                E = r(8145),
                C = r(13983),
                I = r(83633);

            function P(e) {
                return P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, P(e)
            }

            function M(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function D(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? M(Object(r), !0).forEach(function(t) {
                        B(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : M(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function B(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != P(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != P(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == P(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? T(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var N = function(e, t) {
                    var r = e.find(function(e) {
                        return e.odds.findIndex(function(e) {
                            return "preBoostedPrice" in t && e.selectionId === t.id
                        }) > -1
                    });
                    return null == r ? void 0 : r.tipsterId
                },
                H = function(e, t) {
                    var r, n = e.marketGroups,
                        l = e.odds,
                        c = e.childMarketGroups,
                        u = e.markets,
                        f = e.liveTime,
                        p = e.isParlay,
                        h = e.extraInfo,
                        y = e.pitchers,
                        m = e.rc,
                        g = e.startDate,
                        v = e.id,
                        b = e.name,
                        w = e.eventCode,
                        k = e.sport,
                        S = e.competitors,
                        O = e.category,
                        x = e.et,
                        j = e.champ,
                        P = e.boosts,
                        M = A((0, o.useState)(a.K.Tabs), 2),
                        B = M[0],
                        T = M[1],
                        H = n.findIndex(function(e) {
                            return B === a.K.Tabs ? e.id === t : e.id === i.j3.All
                        }),
                        R = (0, s.kk)(),
                        L = R.showEventDetailsNote,
                        F = R.showEventDetailsMarketSearch,
                        V = n[H],
                        z = (0, C.MV)(),
                        $ = (0, o.useMemo)(function() {
                            return (0, d.AK)(l)
                        }, [l]),
                        W = (null == V ? void 0 : V.type) === _.hoV.BetBuilder,
                        G = (null == V || null === (r = V.childMarketGroupIds) || void 0 === r ? void 0 : r.length) && c.length ? c.filter(function(e) {
                            var t;
                            return null == V || null === (t = V.childMarketGroupIds) || void 0 === t ? void 0 : t.includes(e.id)
                        }) : [],
                        U = f && L,
                        q = Boolean(F) && B === a.K.Search,
                        K = (0, o.useContext)(E.xu).onOddSelect,
                        Z = (0, o.useMemo)(function() {
                            return (0, d.zq)(u)
                        }, [u]),
                        Q = (0, o.useContext)(E.on).onResultsButtonClick;
                    return {
                        oddMap: $,
                        filteredChildMarketGroups: G,
                        showNote: U,
                        isSearchActive: q,
                        onOddSelect: function(e, t) {
                            var r = e.market,
                                n = e.odd,
                                o = (0, d.u8)(r.typeId),
                                a = r.typeId !== i.dE.BonusBall && u.some(function(e) {
                                    return e.typeId === i.dE.PickNWithBonusBall
                                }),
                                s = D(D({}, null == t ? void 0 : t.lotteryData), a && {
                                    includedBonusBall: !1,
                                    availableBalls: l
                                }),
                                c = D({
                                    odd: n,
                                    event: D(D({
                                        id: v,
                                        name: b,
                                        isParlay: p,
                                        extraInfo: h,
                                        rc: m,
                                        pitchers: y,
                                        startDate: g
                                    }, f && {
                                        liveTime: f
                                    }), {}, {
                                        code: w,
                                        et: x
                                    }),
                                    sport: k,
                                    competitors: S,
                                    championship: j,
                                    category: O,
                                    market: r,
                                    widgetInfo: z({
                                        tabIndex: H,
                                        tipsterId: N(P, n)
                                    })
                                }, o && s);
                            I.Bt.emit("onOddSelected", {
                                selection: c,
                                options: D(D({}, t), {}, {
                                    isLottery: o,
                                    isBB: W,
                                    replaceBB: !n.boostInfo
                                })
                            }), null == K || K(D(D({}, n), {}, {
                                eventId: v,
                                champId: null == j ? void 0 : j.id
                            }))
                        },
                        onResultsClick: function() {
                            null == Q || Q({
                                page: i.DR.EventResults,
                                sportId: k.id,
                                categoryIds: [O.id],
                                championshipIds: [j.id],
                                event: {
                                    id: v,
                                    name: b
                                },
                                championships: [j],
                                categories: [O],
                                sport: k
                            })
                        },
                        selectedMarketGroup: V,
                        isBB: W,
                        marketFilterMode: B,
                        switchMarketFilterMode: function() {
                            T(function(e) {
                                return e === a.K.Search ? a.K.Tabs : a.K.Search
                            })
                        },
                        marketsMap: Z
                    }
                };

            function R(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return L(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? L(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var F = function(e) {
                    var t = e.marketOdds,
                        r = e.variants,
                        n = e.marketId,
                        i = R((0, o.useState)(z(t, r)), 2),
                        a = i[0],
                        s = i[1],
                        l = R((0, o.useState)(null), 2),
                        c = l[0],
                        u = l[1],
                        d = (0, o.useMemo)(function() {
                            return V(t, r)
                        }, [t, r]);
                    return (0, o.useLayoutEffect)(function() {
                        if (null !== c && d.includes(c)) return s(c), void u(null);
                        d.includes(a) || (s(d[0]), u(a))
                    }, [d, a, c]), (0, o.useLayoutEffect)(function() {
                        s(z(t, r))
                    }, [n]), {
                        variant: a,
                        setVariant: s,
                        availableVariants: d
                    }
                },
                V = function(e, t) {
                    var r = new Set(e.flat().map(function(e) {
                            return e.sv
                        })),
                        n = new Set;
                    r.size < 5 && n.add(_.Q3O.Slider), r.size < 3 && n.add(_.Q3O.TableSelectionsAndSPOV);
                    var o = t.filter(function(e) {
                        return !n.has(e)
                    });
                    return o.length > 0 ? o : [_.Q3O.Default]
                },
                z = function(e, t) {
                    var r = V(e, t);
                    return 0 !== r.length ? r[0] : null === _.Q3O || void 0 === _.Q3O ? void 0 : _.Q3O.Default
                },
                $ = r(37842),
                W = r(62037),
                G = function(e) {
                    var t = (0, s.kk)().marketGroupsOrder;
                    return null != t && t.length ? (0, $.F)(e, (0, W.U)(function(e) {
                        var r, n = null !== (r = null == t ? void 0 : t.findIndex(function(t) {
                            return e.id === i.j3[i.dD[t]]
                        })) && void 0 !== r ? r : 0;
                        return n < 0 ? t.length : n
                    })) : e
                }
        },
        71051: (e, t, r) => {
            r.d(t, {
                g: () => s
            });
            var n = r(18118),
                o = r(31085),
                i = ["GridSquare", "Slider"],
                a = function(e) {
                    var t = e.index;
                    return (0, o.jsx)(n.DW, {
                        iconName: i[t]
                    })
                },
                s = function(e) {
                    var t = e.variants,
                        r = e.variant,
                        s = e.onChangeVariant,
                        l = t && (null == t ? void 0 : t.length) === i.length,
                        c = function(e) {
                            e.stopPropagation();
                            var n = null == t ? void 0 : t.find(function(e) {
                                return e !== r
                            });
                            void 0 !== n && (null == s || s(n))
                        };
                    return l ? (0, o.jsx)(n.hm, {
                        children: null == t ? void 0 : t.map(function(e, t) {
                            return (0, o.jsx)(n.nz, {
                                onClick: c,
                                selected: r === e,
                                children: (0, o.jsx)(a, {
                                    index: t
                                })
                            }, e)
                        })
                    }) : null
                }
        },
        90702: (e, t, r) => {
            r.d(t, {
                Cx: () => l,
                Nx: () => s,
                tR: () => a
            });
            var n = r(59349),
                o = r(24662),
                i = r(39303),
                a = o.Ay.div.withConfig({
                    displayName: "EventDetailsMarketsstyled__EventDetailsMarketsContainer",
                    componentId: "sc-qy9han-0"
                })(["display:grid;grid-template-columns:minmax(250px,auto);", ""], function(e) {
                    var t = e.theme.preset.EventDetailsMarkets;
                    return (0, o.AH)(["gap:8px;", " ", ""], n.se.getPaddingStyles(t), n.se.getBorderStyles(t))
                }),
                s = o.Ay.div.withConfig({
                    displayName: "EventDetailsMarketsstyled__EventDetailsMarketBoxContainer",
                    componentId: "sc-qy9han-1"
                })(["display:grid;", ""], function(e) {
                    var t, r = e.theme.preset.EventDetailsMarkets;
                    return (0, o.AH)(["gap:", ";"], (0, n.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 8))
                }),
                l = (0, o.Ay)(i.Fc).withConfig({
                    displayName: "EventDetailsMarketsstyled__ResultAlert",
                    componentId: "sc-qy9han-2"
                })(["min-height:unset;"])
        }
    }
]);