"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [2702], {
        22702: (e, t, r) => {
            r.r(t), r.d(t, {
                WLiveNow: () => Se,
                WLiveNowPropsSchema: () => P,
                default: () => Oe,
                liveNowPreset: () => Ce,
                liveNowTabsPreset: () => Te
            });
            var n = r(14041),
                o = r(8145),
                i = r(5240),
                a = r(5634),
                s = r(31794),
                l = r(2912),
                u = r(96486),
                c = r(4626),
                d = r(38089),
                p = r(64349),
                f = r(33673),
                v = r(29265),
                y = r(14661),
                b = r(49935),
                h = r(83674),
                m = (0, d.vt)(function(e, t) {
                    return {
                        data: y.q0.create(),
                        sportId: 0,
                        eventCount: 0,
                        service: new p.hd({
                            useValidation: !0,
                            path: f.T9.events.liveNow,
                            pollingDelay: 5e3,
                            onResponse: function(r) {
                                y.q0.mapCommon(r, {
                                    sportId: t().sportId,
                                    onUpdate: function(t, r) {
                                        return e({
                                            data: t,
                                            sportId: r
                                        })
                                    },
                                    onFetch: function() {
                                        return t().fetch()
                                    }
                                }), t().boostedBetsCounts.fetch((0, i.pZ)(r))
                            }
                        }),
                        boostedBetsCounts: new h.Ht({
                            instanceKey: "liveNow"
                        }),
                        setSportId: function(r) {
                            var n = r.sportId;
                            e({
                                sportId: n
                            }), t().fetch()
                        },
                        setEventCount: function(t) {
                            var r = t.eventCount;
                            e({
                                eventCount: r
                            })
                        },
                        fetch: function(r) {
                            t().service.stop(), r && e({
                                sportId: r
                            }), t().service.fetch({
                                eventCount: t().eventCount,
                                sportId: t().sportId
                            })
                        },
                        stop: function() {
                            e({
                                sportId: 0
                            }), t().service.stop(), t().boostedBetsCounts.stop()
                        }
                    }
                }),
                w = (0, b.U)(m.getState(), ["setEventCount", "fetch", "stop", "boostedBetsCounts"]),
                g = function() {
                    return m((0, v.k)(function(e) {
                        return [e.sportId, e.setSportId]
                    }))
                },
                S = r(19694),
                O = r(46195),
                j = r(3105),
                N = r(73784),
                P = O.z.object({
                    eventCount: O.z.number(),
                    variants: S.$f.pick({
                        EventBox: !0,
                        OddBox: !0,
                        EventList: !0,
                        LiveIndicator: !0,
                        EventBoxCompetitors: !0,
                        OddChangeIndicator: !0,
                        HeaderMarkets: !0,
                        SportTabs: !0
                    }).optional()
                }).merge(S.bT.pick({
                    sportId: !0
                }).partial()).merge(S.SU).merge(S.kz.pick({
                    scrollerControls: !0
                })).merge(j.w3.pick({
                    showMoreButton: !0,
                    showMoreButtonPosition: !0,
                    showScorePreview: !0,
                    showHeaderMarkets: !0,
                    stickyHeaderMarkets: !0,
                    showLiveIndicator: !0,
                    showEventCode: !0,
                    showEventDetails: !0,
                    usePopoverDetails: !0,
                    showMoreMarketsButton: !0,
                    showSpecialOddValue: !0,
                    showEventDetailsMarketSearch: !0,
                    showBets: !0,
                    showHeaderIcon: !0,
                    isEventDetailsNoteOpen: !0,
                    showEventDetailsNote: !0,
                    showEventChampionship: !0,
                    showEventTimer: !0,
                    ignoreAmericanLayout: !0
                })).merge(N.FavouritesFeatureFlagsSchema.pick({
                    showFavouriteEventsIndicator: !0
                })).merge(S.Xn.pick({
                    onFavoriteEventSelect: !0,
                    onEventSelect: !0,
                    onOddSelect: !0,
                    onShowMoreSportEventsClick: !0
                })).merge(S.ze).merge(S.TJ.pick({
                    imageType: !0
                })),
                x = r(21282),
                C = r(90492),
                k = r(64968),
                I = r(53e3),
                E = r(58999),
                L = r(55367),
                T = r(24662),
                H = r(131),
                A = r(33220),
                D = r(59349),
                M = T.Ay.button.withConfig({
                    displayName: "LiveNowTabsstyled__LiveNowTab",
                    componentId: "sc-1m4y2uy-0"
                })(["cursor:pointer;touch-action:manipulation;display:flex;align-items:center;", ""], function(e) {
                    var t, r = e.theme,
                        n = e.selected,
                        o = r.preset,
                        i = o.LiveNowTab,
                        a = o.LiveNowTabSelected;
                    return (0, T.AH)(["gap:", ";", ";", "}"], (0, D.o$)(null !== (t = null == i ? void 0 : i.spacing) && void 0 !== t ? t : 4), (0, H.k5)({
                        common: i,
                        selected: a,
                        isSelected: n
                    }), n && (0, T.AH)(["", "{", "}"], W, (0, A.RX)(a)))
                }),
                B = (0, T.Ay)(H.tU).withConfig({
                    displayName: "LiveNowTabsstyled__LiveNowTabsContainer",
                    componentId: "sc-1m4y2uy-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.LiveNowTabs,
                        n = t.LiveNowTab,
                        o = t.LiveNowHeader,
                        i = t.LiveNowHeaderTitle;
                    return (0, T.AH)(["", " ", ""], (0, H.qE)({
                        tabsContainer: r,
                        tab: n
                    }), (0, H.rY)(i, o))
                }),
                W = (0, T.Ay)(A.Z$).withConfig({
                    displayName: "LiveNowTabsstyled__SportIconWrapper",
                    componentId: "sc-1m4y2uy-2"
                })(["width:16px;height:16px;svg path{fill:currentColor;}", ""], function(e) {
                    var t = e.theme.preset.LiveNowTab;
                    return (0, T.AH)(["", ""], (0, A.D)(t))
                }),
                _ = r(31085);

            function F(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return z(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? z(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var K = function(e) {
                var t = e.sports,
                    r = F(g(), 2),
                    n = r[0],
                    o = r[1];
                return (0, _.jsx)(B, {
                    selectedTab: null == t ? void 0 : t.findIndex(function(e) {
                        return e.id === n
                    }),
                    children: null == t ? void 0 : t.map(function(e) {
                        return (0, _.jsx)(M, {
                            selected: e.id === n,
                            onClick: function() {
                                n !== e.id && o({
                                    sportId: e.id
                                })
                            },
                            children: (0, _.jsx)(k.K, {
                                messageKey: e.name
                            })
                        }, e.id)
                    })
                })
            };

            function R(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return $(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? $(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var V = function(e) {
                    var t = e.sports,
                        r = R(g(), 2),
                        n = r[0],
                        o = r[1];
                    return (0, _.jsx)(B, {
                        selectedTab: null == t ? void 0 : t.findIndex(function(e) {
                            return e.id === n
                        }),
                        children: null == t ? void 0 : t.map(function(e) {
                            return (0, _.jsxs)(M, {
                                selected: e.id === n,
                                onClick: function() {
                                    n !== e.id && o({
                                        sportId: e.id
                                    })
                                },
                                children: [(0, _.jsx)(Q, {
                                    sport: e
                                }), (0, _.jsx)(k.K, {
                                    messageKey: e.name
                                })]
                            }, e.id)
                        })
                    })
                },
                Q = function(e) {
                    var t = e.sport;
                    return t.id !== E.Ns.Others ? (0, _.jsx)(W, {
                        children: (0, _.jsx)(A.kT, {
                            iconName: t.iconName,
                            sportId: t.id
                        })
                    }) : null
                };

            function U(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return X(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? X(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var Z = function(e) {
                var t = e.sports,
                    r = U(g(), 2),
                    n = r[0],
                    o = r[1];
                return (0, _.jsx)(B, {
                    selectedTab: null == t ? void 0 : t.findIndex(function(e) {
                        return e.id === n
                    }),
                    children: null == t ? void 0 : t.map(function(e) {
                        return (0, _.jsxs)(M, {
                            selected: e.id === n,
                            onClick: function() {
                                n !== e.id && o({
                                    sportId: e.id
                                })
                            },
                            children: [(0, _.jsx)(W, {
                                children: (0, _.jsx)(A.kT, {
                                    iconName: e.id === E.Ns.Others ? "different_sport" : e.iconName,
                                    sportId: e.id
                                })
                            }), n === e.id ? (0, _.jsx)(k.K, {
                                messageKey: e.name
                            }) : null]
                        }, e.id)
                    })
                })
            };

            function q(e) {
                return q = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, q(e)
            }

            function G(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function J(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != q(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != q(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == q(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var Y = function(e) {
                    var t = (0, n.useContext)(o.gI).variants,
                        r = (0, n.useMemo)(function() {
                            switch (null == t ? void 0 : t.SportTabs) {
                                case E.rc.WithSportIconCollapsed:
                                    return Z;
                                case E.rc.WithSportIcon:
                                    return V;
                                case E.rc.Default:
                                default:
                                    return K
                            }
                        }, [null == t ? void 0 : t.SportTabs]);
                    return (0, _.jsx)(r, function(e) {
                        for (var t = 1; t < arguments.length; t++) {
                            var r = null != arguments[t] ? arguments[t] : {};
                            t % 2 ? G(Object(r), !0).forEach(function(t) {
                                J(e, t, r[t])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : G(Object(r)).forEach(function(t) {
                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                            })
                        }
                        return e
                    }({}, e))
                },
                ee = T.Ay.div.withConfig({
                    displayName: "LiveNowstyled__LiveNowContainer",
                    componentId: "sc-1w0920h-0"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.LiveNow;
                    return (0, T.AH)(["overflow:", ";grid-gap:", ";background:", ";", " ", ""], null != t && t.borderRadius ? "hidden" : "", (0, D.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, D.se.getPaddingStyles(t), D.se.getBorderStyles(t))
                }),
                te = T.Ay.div.withConfig({
                    displayName: "LiveNowstyled__LiveNowHeaderWrapper",
                    componentId: "sc-1w0920h-1"
                })(["overflow:hidden;display:grid;", ""], function(e) {
                    var t, r = e.theme.preset,
                        n = r.LiveNowHeader,
                        o = r.LiveNowHeaderWrapper,
                        i = r.LiveNowHeaderTitle;
                    return (0, T.AH)(["background:", ";box-shadow:", ";", ";gap:", ";"], null == n ? void 0 : n.background, null == n ? void 0 : n.boxShadow, D.se.getBorderStyles(null != o ? o : n), (0, D.o$)(null !== (t = null == o ? void 0 : o.spacing) && void 0 !== t ? t : null == i ? void 0 : i.spacingHeader))
                }),
                re = T.Ay.div.withConfig({
                    displayName: "LiveNowstyled__LiveNowHeader",
                    componentId: "sc-1w0920h-2"
                })(["display:flex;gap:12px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.LiveNowHeader,
                        n = t.LiveNowHeaderTitle,
                        o = null != n ? n : r;
                    return (0, T.AH)(["grid-gap:", ";color:", ";background:", ";text-transform:", ";text-shadow:", ";", ";", ";", ";", " ", "{", " ", "}"], (0, D.o$)(null == o ? void 0 : o.spacing), null == o ? void 0 : o.color, null == o ? void 0 : o.background, null == o ? void 0 : o.textTransform, null == o ? void 0 : o.textShadow, D.se.getPaddingStyles(o), D.se.getFontStyles(null == o ? void 0 : o.font), D.se.getBorderStyles(o), (0, D.uX)(n, r), A.Z$, D.se.getSizeStyles({
                        width: null == o ? void 0 : o.iconWidth,
                        height: null == o ? void 0 : o.iconHeight
                    }), (0, A.RX)(o))
                }),
                ne = T.Ay.span.withConfig({
                    displayName: "LiveNowstyled__LiveNowHeaderTitle",
                    componentId: "sc-1w0920h-3"
                })(["flex:1;"]),
                oe = (0, T.Ay)(A.Z$).withConfig({
                    displayName: "LiveNowstyled__LiveNowHeaderIcon",
                    componentId: "sc-1w0920h-4"
                })(["&[data-position-start=true]{order:-1;}"]);

            function ie(e) {
                return ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ie(e)
            }
            var ae = ["sport"];

            function se(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function le(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? se(Object(r), !0).forEach(function(t) {
                        ue(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : se(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ue(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ie(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != ie(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ie(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function ce(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return de(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? de(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function de(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var pe = function(e) {
                    var t, r = e.data,
                        a = e.eventCount,
                        s = e.showSportTabs,
                        l = ce(g(), 1)[0],
                        u = (0, j.kk)(),
                        c = u.showMoreButtonPosition,
                        d = u.showHeaderIcon,
                        p = (0, n.useContext)(o.xu).onShowMoreSportEventsClick,
                        f = r.headers,
                        v = r.events,
                        y = r.topSports,
                        b = r.sports,
                        h = y.map(function(e) {
                            return e.id
                        }),
                        m = l === E.Ns.Others && !b.every(function(e) {
                            return h.includes(e.id)
                        }),
                        w = function() {
                            null == p || p(E.D$.LiveNow, l, !1)
                        },
                        S = "header" === c,
                        O = v.length === a && S;
                    return (0, _.jsxs)(ee, {
                        children: [(0, _.jsxs)(te, {
                            children: [(0, _.jsxs)(re, {
                                children: [(0, _.jsx)(ne, {
                                    children: (0, _.jsx)(k.K, {
                                        messageKey: "Livenow"
                                    })
                                }), d ? (0, _.jsx)(fe, {
                                    "data-position-start": S,
                                    sport: (0, i.Hc)(y, l)
                                }) : null, (0, _.jsx)(L.Ip, {
                                    variant: "LiveNowShowMoreHeaderButton",
                                    sportId: l,
                                    showButton: O,
                                    onClick: w
                                })]
                            }), (0, _.jsx)(Y, {
                                sports: s ? y : []
                            })]
                        }), (0, _.jsx)(I.LD, {
                            headers: f,
                            variant: r.headerVariant,
                            children: (0, _.jsx)(x.l, {
                                events: v,
                                children: function(e) {
                                    var t = e.event,
                                        n = e.index;
                                    return (0, _.jsx)(C.sT, {
                                        index: n,
                                        variant: t.variant,
                                        event: t,
                                        data: r,
                                        showSportIcon: m
                                    }, t.id)
                                }
                            }, (null === (t = b[0]) || void 0 === t ? void 0 : t.id) || l)
                        }), (0, _.jsx)(L.dy, {
                            sportId: l,
                            showButton: v.length === a && "footer" === c,
                            onClick: w
                        })]
                    })
                },
                fe = function(e) {
                    var t = e.sport,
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
                        }(e, ae),
                        n = (0, j.kk)().showHeaderIcon;
                    return (0, _.jsx)(oe, le(le({}, r), {}, {
                        children: n && (null == t ? void 0 : t.id) !== E.Ns.Others ? (0, _.jsx)(A.kT, {
                            iconName: null == t ? void 0 : t.iconName,
                            sportId: null == t ? void 0 : t.id
                        }, null == t ? void 0 : t.iconName) : null
                    }))
                },
                ve = r(69647),
                ye = r(23798);

            function be(e) {
                return be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, be(e)
            }

            function he(e, t) {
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
                    t % 2 ? he(Object(r), !0).forEach(function(t) {
                        we(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : he(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function we(e, t, r) {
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
            var ge = function(e) {
                    var t = e.eventCount,
                        r = e.sportId,
                        o = m(function(e) {
                            return e.data
                        });
                    return (0, n.useEffect)(function() {
                        return w.setEventCount({
                                eventCount: t
                            }), w.fetch(r),
                            function() {
                                return w.stop()
                            }
                    }, [t, r]), o.isLoading ? (0, _.jsx)(s.z0, {
                        eventCount: t
                    }) : !r || o.sports.some(function(e) {
                        return e.id === r
                    }) ? (0, _.jsx)(pe, {
                        data: o,
                        eventCount: t,
                        showSportTabs: !r
                    }) : null
                },
                Se = function(e) {
                    var t = P.safeParse(e);
                    if (!t.success) return (0, i.gT)(t.error.errors, "WLiveNow"), null;
                    var r = t.data,
                        n = r.showEventTimer,
                        s = r.showBets,
                        d = r.onEventSelect,
                        p = r.onOddSelect,
                        f = r.onShowMoreSportEventsClick,
                        v = r.showFavouriteEventsIndicator,
                        y = r.showMoreButton,
                        b = r.showScorePreview,
                        h = r.showHeaderMarkets,
                        m = r.stickyHeaderMarkets,
                        w = r.showLiveIndicator,
                        g = r.showMoreMarketsButton,
                        S = r.scrollerControls,
                        O = r.showEventCode,
                        x = r.showEventDetails,
                        C = r.usePopoverDetails,
                        k = r.showEventDetailsMarketSearch,
                        I = r.showSpecialOddValue,
                        E = r.iconOverride,
                        L = r.headerCountTablet,
                        T = r.headerCountDesktop,
                        H = r.imageType,
                        A = r.variants,
                        D = r.showHeaderIcon,
                        M = r.isEventDetailsNoteOpen,
                        B = r.showEventDetailsNote,
                        W = r.showEventChampionship,
                        F = r.showMoreButtonPosition,
                        z = r.ignoreAmericanLayout,
                        K = [{
                            type: o.cp.HeaderCount,
                            value: {
                                headerCountDesktop: T,
                                headerCountTablet: L
                            }
                        }, {
                            type: o.cp.SportContentCallbacks,
                            value: {
                                onEventSelect: d,
                                onOddSelect: p,
                                onShowMoreSportEventsClick: f
                            }
                        }, {
                            type: o.cp.ScrollerOptions,
                            value: {
                                scrollerControls: S
                            }
                        }, {
                            type: o.cp.LogoParameters,
                            value: {
                                imageType: H
                            }
                        }, {
                            type: o.cp.Variants,
                            value: {
                                variants: A
                            }
                        }, (0, o.Qd)(N.FavouritesFeatureFlagsProvider, {
                            value: {
                                showFavouriteEventsIndicator: v
                            }
                        }), (0, o.Qd)(j.Gx, {
                            value: {
                                showEventTimer: n,
                                showBets: s,
                                showMoreButton: y,
                                showScorePreview: b,
                                showHeaderMarkets: h,
                                stickyHeaderMarkets: m,
                                showLiveIndicator: w,
                                showEventCode: O,
                                showEventDetails: x,
                                usePopoverDetails: C,
                                showMoreMarketsButton: g,
                                showSpecialOddValue: I,
                                showEventDetailsMarketSearch: k,
                                showHeaderIcon: D,
                                isEventDetailsNoteOpen: M,
                                showEventDetailsNote: B,
                                showEventChampionship: W,
                                showMoreButtonPosition: F,
                                ignoreAmericanLayout: z
                            }
                        }), (0, o.Qd)(l.cW, {}), (0, o.Qd)(a.o_, {
                            instanceKey: "liveNow"
                        }), (0, o.Qd)(c.dS, {
                            value: {
                                instanceKey: "liveNow"
                            }
                        }), (0, o.Qd)(u.ov, {
                            instanceKey: "liveNow"
                        }), (0, o.Qd)(ve.P, {
                            iconOverride: E
                        }), (0, o.Qd)(ye.w, {
                            instanceKey: "WLiveNow"
                        })];
                    return (0, _.jsx)(o.Lo, {
                        providers: K,
                        children: (0, _.jsx)(ge, me({}, t.data))
                    })
                };
            const Oe = Se;

            function je(e) {
                return je = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, je(e)
            }

            function Ne(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Pe(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ne(Object(r), !0).forEach(function(t) {
                        xe(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ne(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function xe(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != je(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != je(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == je(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var Ce = function(e, t) {
                return {
                    LiveNow: Pe({
                        borderColor: "unset",
                        borderRadius: 0,
                        borderWidth: 0,
                        background: "transparent",
                        paddingVertical: 0,
                        paddingHorizontal: 0,
                        spacing: e.spacing()
                    }, t.LiveNow),
                    LiveNowHeader: Pe({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: [2 * e.shape.borderRadius, 2 * e.shape.borderRadius, 0, 0],
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing(1.5),
                        spacing: 0,
                        spacingHeader: 0,
                        font: [e.typography.fontFamily, 18, e.typography.fontStyleNormal, e.typography.fontWeightBold, "19px"],
                        color: e.palette.primary.contrastText,
                        background: e.palette.primary.main,
                        iconColor: e.palette.text.primary,
                        iconBackground: e.palette.primary.main,
                        iconWidth: 24,
                        iconHeight: 24,
                        textTransform: void 0
                    }, t.LiveNowHeader),
                    LiveNowHeaderWrapper: Pe({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: [2 * e.shape.borderRadius, 2 * e.shape.borderRadius, 0, 0],
                        spacing: 0
                    }, t.LiveNowHeaderWrapper)
                }
            };

            function ke(e) {
                return ke = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ke(e)
            }

            function Ie(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Ee(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ie(Object(r), !0).forEach(function(t) {
                        Le(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ie(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Le(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ke(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != ke(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ke(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var Te = function(e, t) {
                return {
                    LiveNowTabs: Ee({
                        borderRadius: 0,
                        borderWidth: 0,
                        borderColor: "unset",
                        spacing: e.spacing(2),
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing(1.5),
                        background: e.palette.primary.main
                    }, t.LiveNowTabs),
                    LiveNowTab: Ee(Ee({}, D.TV), {}, {
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: 0,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        background: "transparent",
                        color: e.palette.text.secondary,
                        textTransform: "capitalize",
                        paddingHorizontal: e.spacing(0),
                        paddingVertical: e.spacing(.75),
                        spacing: e.spacing(.5),
                        iconColor: e.palette.text.secondary,
                        iconBackground: "unset",
                        iconHeight: 16,
                        iconWidth: 16
                    }, t.LiveNowTab),
                    LiveNowTabSelected: Ee(Ee({}, D.ki), {}, {
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        borderColor: e.palette.text.primary,
                        borderWidth: "0 0 2px 0",
                        color: e.palette.text.primary
                    }, t.LiveNowTabSelected)
                }
            }
        }
    }
]);