"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [6501], {
        46501: (e, t, r) => {
            r.r(t), r.d(t, {
                WUpcoming: () => Se,
                WUpcomingPropsSchema: () => P,
                default: () => Oe,
                upcomingPreset: () => ke,
                upcomingTabsPreset: () => He
            });
            var n = r(14041),
                o = r(8145),
                i = r(5240),
                a = r(5634),
                c = r(31794),
                u = r(2912),
                s = r(96486),
                l = r(4626),
                p = r(38089),
                d = r(64349),
                f = r(33673),
                y = r(29265),
                m = r(14661),
                b = r(49935),
                v = r(83674),
                g = (0, p.vt)(function(e, t) {
                    return {
                        data: m.q0.create(),
                        sportId: 0,
                        eventCount: 0,
                        boostedBetsCounts: new v.Ht({
                            instanceKey: "upcoming"
                        }),
                        service: new d.hd({
                            useValidation: !0,
                            path: f.T9.events.upcoming,
                            pollingDelay: 3e4,
                            onResponse: function(r) {
                                m.q0.mapCommon(r, {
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
                h = (0, b.U)(g.getState(), ["setEventCount", "fetch", "stop", "boostedBetsCounts"]),
                w = function() {
                    return g((0, y.k)(function(e) {
                        return [e.sportId, e.setSportId]
                    }))
                },
                S = r(19694),
                O = r(46195),
                j = r(3105),
                C = r(73784),
                P = O.z.object({
                    eventCount: O.z.number(),
                    variants: S.$f.pick({
                        EventBox: !0,
                        OddBox: !0,
                        EventList: !0,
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
                    showHeaderMarkets: !0,
                    stickyHeaderMarkets: !0,
                    showEventCode: !0,
                    showEventDetails: !0,
                    usePopoverDetails: !0,
                    showSelectionCount: !0,
                    eventContentCountMode: !0,
                    showMoreMarketsButton: !0,
                    showSpecialOddValue: !0,
                    showEventDetailsMarketSearch: !0,
                    showBets: !0,
                    showHeaderIcon: !0,
                    showBookedLiveIndicator: !0,
                    showInPopup: !0,
                    showEventChampionship: !0,
                    ignoreAmericanLayout: !0
                })).merge(C.FavouritesFeatureFlagsSchema.pick({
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
                k = r(90492),
                I = r(64968),
                T = r(53e3),
                U = r(33220),
                E = r(58999),
                H = r(24662),
                A = r(131),
                B = r(59349),
                D = H.Ay.button.withConfig({
                    displayName: "UpcomingTabsstyled__UpcomingTab",
                    componentId: "sc-7wqlgu-0"
                })(["cursor:pointer;touch-action:manipulation;display:flex;align-items:center;", ""], function(e) {
                    var t, r = e.theme,
                        n = e.selected,
                        o = r.preset,
                        i = o.UpcomingTab,
                        a = o.UpcomingTabSelected;
                    return (0, H.AH)(["gap:", ";", ";", "}"], (0, B.o$)(null !== (t = null == i ? void 0 : i.spacing) && void 0 !== t ? t : 4), (0, A.k5)({
                        common: i,
                        selected: a,
                        isSelected: n
                    }), n && (0, H.AH)(["", "{", "}"], N, (0, U.RX)(a)))
                }),
                M = (0, H.Ay)(A.tU).withConfig({
                    displayName: "UpcomingTabsstyled__UpcomingTabsContainer",
                    componentId: "sc-7wqlgu-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.UpcomingTabs,
                        n = t.UpcomingTab,
                        o = t.UpcomingHeader,
                        i = t.UpcomingHeaderTitle;
                    return (0, H.AH)(["", " ", ""], (0, A.qE)({
                        tabsContainer: r,
                        tab: n
                    }), (0, A.rY)(i, o))
                }),
                N = (0, H.Ay)(U.Z$).withConfig({
                    displayName: "UpcomingTabsstyled__SportIconWrapper",
                    componentId: "sc-7wqlgu-2"
                })(["width:16px;height:16px;svg path{fill:currentColor;}", ""], function(e) {
                    var t = e.theme.preset.UpcomingTab;
                    return (0, H.AH)(["", ""], (0, U.D)(t))
                }),
                W = r(31085);

            function F(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = i.call(r)).done) && (c.push(n.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!u && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? _(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var z = function(e) {
                var t = e.sports,
                    r = F(w(), 2),
                    n = r[0],
                    o = r[1];
                return (0, W.jsx)(M, {
                    selectedTab: null == t ? void 0 : t.findIndex(function(e) {
                        return e.id === n
                    }),
                    children: null == t ? void 0 : t.map(function(e) {
                        return (0, W.jsx)(D, {
                            selected: e.id === n,
                            onClick: function() {
                                n !== e.id && o({
                                    sportId: e.id
                                })
                            },
                            children: (0, W.jsx)(I.K, {
                                messageKey: e.name
                            })
                        }, e.id)
                    })
                })
            };

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = i.call(r)).done) && (c.push(n.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!u && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return R(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? R(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function R(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var $ = function(e) {
                    var t = e.sports,
                        r = K(w(), 2),
                        n = r[0],
                        o = r[1];
                    return (0, W.jsx)(M, {
                        selectedTab: null == t ? void 0 : t.findIndex(function(e) {
                            return e.id === n
                        }),
                        children: null == t ? void 0 : t.map(function(e) {
                            return (0, W.jsxs)(D, {
                                selected: e.id === n,
                                onClick: function() {
                                    n !== e.id && o({
                                        sportId: e.id
                                    })
                                },
                                children: [(0, W.jsx)(L, {
                                    sport: e
                                }), (0, W.jsx)(I.K, {
                                    messageKey: e.name
                                })]
                            }, e.id)
                        })
                    })
                },
                L = function(e) {
                    var t = e.sport;
                    return t.id !== E.Ns.Others ? (0, W.jsx)(N, {
                        children: (0, W.jsx)(U.kT, {
                            iconName: t.iconName,
                            sportId: t.id
                        })
                    }) : null
                };

            function V(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = i.call(r)).done) && (c.push(n.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!u && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return c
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
            var q = function(e) {
                var t = e.sports,
                    r = V(w(), 2),
                    n = r[0],
                    o = r[1];
                return (0, W.jsx)(M, {
                    selectedTab: null == t ? void 0 : t.findIndex(function(e) {
                        return e.id === n
                    }),
                    children: null == t ? void 0 : t.map(function(e) {
                        return (0, W.jsxs)(D, {
                            selected: e.id === n,
                            onClick: function() {
                                n !== e.id && o({
                                    sportId: e.id
                                })
                            },
                            children: [(0, W.jsx)(N, {
                                children: (0, W.jsx)(U.kT, {
                                    iconName: e.id === E.Ns.Others ? "different_sport" : e.iconName,
                                    sportId: e.id
                                })
                            }), n === e.id ? (0, W.jsx)(I.K, {
                                messageKey: e.name
                            }) : null]
                        }, e.id)
                    })
                })
            };

            function X(e) {
                return X = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, X(e)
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

            function G(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != X(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != X(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == X(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var J = function(e) {
                    var t = (0, n.useContext)(o.gI).variants,
                        r = (0, n.useMemo)(function() {
                            switch (null == t ? void 0 : t.SportTabs) {
                                case E.rc.WithSportIconCollapsed:
                                    return q;
                                case E.rc.WithSportIcon:
                                    return $;
                                case E.rc.Default:
                                default:
                                    return z
                            }
                        }, [null == t ? void 0 : t.SportTabs]);
                    return (0, W.jsx)(r, function(e) {
                        for (var t = 1; t < arguments.length; t++) {
                            var r = null != arguments[t] ? arguments[t] : {};
                            t % 2 ? Z(Object(r), !0).forEach(function(t) {
                                G(e, t, r[t])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Z(Object(r)).forEach(function(t) {
                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                            })
                        }
                        return e
                    }({}, e))
                },
                Y = H.Ay.div.withConfig({
                    displayName: "Upcomingstyled__UpcomingContainer",
                    componentId: "sc-mnkh1p-0"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.Upcoming;
                    return (0, H.AH)(["overflow:", ";grid-gap:", ";background:", ";", " ", ""], null != t && t.borderRadius ? "hidden" : "", (0, B.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, B.se.getPaddingStyles(t), B.se.getBorderStyles(t))
                }),
                ee = H.Ay.div.withConfig({
                    displayName: "Upcomingstyled__UpcomingHeaderWrapper",
                    componentId: "sc-mnkh1p-1"
                })(["overflow:hidden;display:grid;", ""], function(e) {
                    var t, r = e.theme.preset,
                        n = r.UpcomingHeader,
                        o = r.UpcomingHeaderWrapper,
                        i = r.UpcomingHeaderTitle;
                    return (0, H.AH)(["background:", ";box-shadow:", ";", ";gap:", ";"], null == n ? void 0 : n.background, null == n ? void 0 : n.boxShadow, B.se.getBorderStyles(null != o ? o : n), (0, B.o$)(null !== (t = null == o ? void 0 : o.spacing) && void 0 !== t ? t : null == i ? void 0 : i.spacingHeader))
                }),
                te = H.Ay.div.withConfig({
                    displayName: "Upcomingstyled__UpcomingHeader",
                    componentId: "sc-mnkh1p-2"
                })(["display:flex;gap:12px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.UpcomingHeader,
                        n = t.UpcomingHeaderTitle,
                        o = null != n ? n : r;
                    return (0, H.AH)(["grid-gap:", ";color:", ";background:", ";box-shadow:", ";text-shadow:", ";text-transform:", ";", ";", ";", ";", " ", "{", " ", "}"], (0, B.o$)(null == o ? void 0 : o.spacing), null == o ? void 0 : o.color, null == o ? void 0 : o.background, null == o ? void 0 : o.boxShadow, null == o ? void 0 : o.textShadow, null == o ? void 0 : o.textTransform, B.se.getFontStyles(null == o ? void 0 : o.font), B.se.getBorderStyles(o), B.se.getPaddingStyles(o), (0, B.uX)(n, r), U.Z$, B.se.getSizeStyles({
                        width: null == o ? void 0 : o.iconWidth,
                        height: null == o ? void 0 : o.iconHeight
                    }), (0, U.RX)(o))
                }),
                re = H.Ay.span.withConfig({
                    displayName: "Upcomingstyled__UpcomingHeaderTitle",
                    componentId: "sc-mnkh1p-3"
                })(["flex:1;"]),
                ne = (0, H.Ay)(U.Z$).withConfig({
                    displayName: "Upcomingstyled__UpcomingHeaderIcon",
                    componentId: "sc-mnkh1p-4"
                })(["&[data-position-start=true]{order:-1;}"]),
                oe = r(55367);

            function ie(e) {
                return ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ie(e)
            }
            var ae = ["sport"];

            function ce(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ue(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ce(Object(r), !0).forEach(function(t) {
                        se(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ce(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function se(e, t, r) {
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

            function le(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = i.call(r)).done) && (c.push(n.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!u && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return pe(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? pe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var de = function(e) {
                    var t, r = e.data,
                        a = e.eventCount,
                        c = e.showSportTabs,
                        u = le(w(), 1)[0],
                        s = (0, n.useContext)(o.xu).onShowMoreSportEventsClick,
                        l = r.headers,
                        p = r.events,
                        d = r.topSports,
                        f = r.sports,
                        y = d.map(function(e) {
                            return e.id
                        }),
                        m = u === E.Ns.Others && !f.every(function(e) {
                            return y.includes(e.id)
                        }),
                        b = (0, j.kk)(),
                        v = b.showMoreButtonPosition,
                        g = b.showHeaderIcon,
                        h = function() {
                            null == s || s(E.D$.Upcoming, u, !1)
                        },
                        S = "header" === v,
                        O = Boolean(p.length === a && S);
                    return (0, W.jsxs)(Y, {
                        children: [(0, W.jsxs)(ee, {
                            children: [(0, W.jsxs)(te, {
                                children: [(0, W.jsx)(re, {
                                    children: (0, W.jsx)(I.K, {
                                        messageKey: "Upcoming"
                                    })
                                }), g ? (0, W.jsx)(fe, {
                                    "data-position-start": S,
                                    sport: (0, i.Hc)(d, u)
                                }) : null, (0, W.jsx)(oe.Ip, {
                                    variant: "UpcomingShowMoreHeaderButton",
                                    sportId: u,
                                    showButton: O,
                                    onClick: h
                                })]
                            }), (0, W.jsx)(J, {
                                sports: c ? d : []
                            })]
                        }), (0, W.jsx)(T.LD, {
                            headers: l,
                            variant: r.headerVariant,
                            children: (0, W.jsx)(x.l, {
                                events: p,
                                children: function(e) {
                                    var t = e.event,
                                        n = e.index;
                                    return (0, W.jsx)(k.sT, {
                                        index: n,
                                        variant: t.variant,
                                        event: t,
                                        data: r,
                                        showSportIcon: m
                                    }, t.id)
                                }
                            }, (null === (t = f[0]) || void 0 === t ? void 0 : t.id) || u)
                        }), (0, W.jsx)(oe.dy, {
                            sportId: u,
                            showButton: p.length === a && "footer" === v,
                            onClick: h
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
                        }(e, ae);
                    return (0, W.jsx)(ne, ue(ue({}, r), {}, {
                        children: (null == t ? void 0 : t.id) !== E.Ns.Others ? (0, W.jsx)(U.kT, {
                            iconName: null == t ? void 0 : t.iconName,
                            sportId: null == t ? void 0 : t.id
                        }, null == t ? void 0 : t.iconName) : null
                    }))
                },
                ye = r(69647),
                me = r(23798);

            function be(e) {
                return be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, be(e)
            }

            function ve(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ge(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ve(Object(r), !0).forEach(function(t) {
                        he(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ve(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function he(e, t, r) {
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
            var we = function(e) {
                    var t = e.eventCount,
                        r = e.sportId,
                        o = g(function(e) {
                            return e.data
                        });
                    return (0, n.useEffect)(function() {
                        return h.setEventCount({
                                eventCount: t
                            }), h.fetch(r),
                            function() {
                                return h.stop()
                            }
                    }, [t, r]), o.isLoading ? (0, W.jsx)(c.z0, {
                        eventCount: t
                    }) : !r || o.sports.some(function(e) {
                        return e.id === r
                    }) ? (0, W.jsx)(de, {
                        data: o,
                        eventCount: t,
                        showSportTabs: !r
                    }) : null
                },
                Se = function(e) {
                    var t = P.safeParse(e);
                    if (!t.success) return (0, i.gT)(t.error.errors, "WUpcoming"), null;
                    var r = t.data,
                        n = r.showBets,
                        c = r.onEventSelect,
                        p = r.onOddSelect,
                        d = r.onShowMoreSportEventsClick,
                        f = r.showFavouriteEventsIndicator,
                        y = r.showMoreButton,
                        m = r.showHeaderMarkets,
                        b = r.stickyHeaderMarkets,
                        g = r.showEventDetailsMarketSearch,
                        w = r.showMoreMarketsButton,
                        S = r.scrollerControls,
                        O = r.showEventCode,
                        x = r.showEventDetails,
                        k = r.usePopoverDetails,
                        I = r.showSelectionCount,
                        T = r.showSpecialOddValue,
                        U = r.showBookedLiveIndicator,
                        E = r.iconOverride,
                        H = r.headerCountTablet,
                        A = r.headerCountDesktop,
                        B = r.imageType,
                        D = r.variants,
                        M = r.showHeaderIcon,
                        N = r.showInPopup,
                        F = r.showEventChampionship,
                        _ = r.showMoreButtonPosition,
                        z = r.eventContentCountMode,
                        K = r.ignoreAmericanLayout,
                        R = [{
                            type: o.cp.HeaderCount,
                            value: {
                                headerCountDesktop: A,
                                headerCountTablet: H
                            }
                        }, {
                            type: o.cp.SportContentCallbacks,
                            value: {
                                onEventSelect: c,
                                onOddSelect: p,
                                onShowMoreSportEventsClick: d
                            }
                        }, {
                            type: o.cp.ScrollerOptions,
                            value: {
                                scrollerControls: S
                            }
                        }, {
                            type: o.cp.LogoParameters,
                            value: {
                                imageType: B
                            }
                        }, {
                            type: o.cp.Variants,
                            value: {
                                variants: D
                            }
                        }, (0, o.Qd)(C.FavouritesFeatureFlagsProvider, {
                            value: {
                                showFavouriteEventsIndicator: f
                            }
                        }), (0, o.Qd)(C.FavouritesFeatureFlagsProvider, {
                            value: {
                                showFavouriteEventsIndicator: f
                            }
                        }), (0, o.Qd)(j.Gx, {
                            value: {
                                showBets: n,
                                showMoreButton: y,
                                showHeaderMarkets: m,
                                stickyHeaderMarkets: b,
                                showEventCode: O,
                                showEventDetails: x,
                                usePopoverDetails: k,
                                showSelectionCount: I,
                                showMoreMarketsButton: w,
                                eventContentCountMode: z,
                                showSpecialOddValue: T,
                                showEventDetailsMarketSearch: g,
                                showHeaderIcon: M,
                                showBookedLiveIndicator: U,
                                showInPopup: N,
                                showEventChampionship: F,
                                showMoreButtonPosition: _,
                                ignoreAmericanLayout: K
                            }
                        }), (0, o.Qd)(u.cW, {}), (0, o.Qd)(a.o_, {
                            instanceKey: "upcoming"
                        }), (0, o.Qd)(l.dS, {
                            value: {
                                instanceKey: "upcoming"
                            }
                        }), (0, o.Qd)(s.ov, {
                            instanceKey: "upcoming"
                        }), (0, o.Qd)(me.w, {
                            instanceKey: "WUpcoming"
                        }), (0, o.Qd)(v.kF, {
                            value: {
                                store: h.boostedBetsCounts
                            }
                        }), (0, o.Qd)(ye.P, {
                            iconOverride: E
                        })];
                    return (0, W.jsx)(o.Lo, {
                        providers: R,
                        children: (0, W.jsx)(we, ge({}, t.data))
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

            function Ce(e, t) {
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
                    t % 2 ? Ce(Object(r), !0).forEach(function(t) {
                        xe(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ce(Object(r)).forEach(function(t) {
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
            var ke = function(e, t) {
                return {
                    Upcoming: Pe({
                        borderColor: "unset",
                        borderRadius: 0,
                        borderWidth: 0,
                        background: "transparent",
                        paddingVertical: 0,
                        paddingHorizontal: 0,
                        spacing: e.spacing()
                    }, t.Upcoming),
                    UpcomingHeader: Pe({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: [2 * e.shape.borderRadius, 2 * e.shape.borderRadius, 0, 0],
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing(1.5),
                        font: [e.typography.fontFamily, 18, e.typography.fontStyleNormal, e.typography.fontWeightBold, "19px"],
                        spacing: e.spacing(),
                        spacingHeader: 0,
                        color: e.palette.primary.contrastText,
                        background: e.palette.primary.main,
                        iconColor: e.palette.text.primary,
                        iconBackground: e.palette.primary.main,
                        iconWidth: 24,
                        iconHeight: 24,
                        textTransform: void 0
                    }, t.UpcomingHeader),
                    UpcomingHeaderWrapper: Pe({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: [2 * e.shape.borderRadius, 2 * e.shape.borderRadius, 0, 0],
                        spacing: 0
                    }, t.UpcomingHeaderWrapper)
                }
            };

            function Ie(e) {
                return Ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ie(e)
            }

            function Te(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function Ue(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Te(Object(r), !0).forEach(function(t) {
                        Ee(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Te(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Ee(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ie(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != Ie(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ie(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var He = function(e, t) {
                return {
                    UpcomingTabs: Ue({
                        borderRadius: 0,
                        borderWidth: 0,
                        borderColor: "unset",
                        spacing: e.spacing(2),
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing(1.5),
                        background: e.palette.primary.main
                    }, t.UpcomingTabs),
                    UpcomingTab: Ue(Ue({}, B.TV), {}, {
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
                    }, t.UpcomingTab),
                    UpcomingTabSelected: Ue(Ue({}, B.ki), {}, {
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        borderColor: e.palette.text.primary,
                        borderWidth: "0 0 2px 0",
                        color: e.palette.text.primary
                    }, t.UpcomingTabSelected)
                }
            }
        }
    }
]);