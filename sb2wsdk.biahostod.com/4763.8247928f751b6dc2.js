"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [4763], {
        34763: (t, e, r) => {
            r.r(e), r.d(e, {
                Highlights: () => bt,
                HighlightsTabs: () => J,
                WHighlights: () => Et,
                WHighlightsPropsSchema: () => C,
                default: () => At,
                highlightsPreset: () => Ot,
                highlightsTabsPreset: () => nt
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
                h = r(29265),
                g = r(14661),
                y = r(49935),
                b = r(83674),
                v = (0, d.vt)(function(t, e) {
                    return {
                        data: g.q0.create(),
                        sportId: 0,
                        eventCount: 0,
                        boostedBetsCounts: new b.Ht({
                            instanceKey: "HighlightEvents"
                        }),
                        service: new p.hd({
                            useValidation: !0,
                            path: f.T9.events.highlight,
                            pollingDelay: 3e4,
                            onResponse: function(r) {
                                g.q0.mapCommon(r, {
                                    sportId: e().sportId,
                                    onUpdate: function(e, r) {
                                        return t({
                                            data: e,
                                            sportId: r
                                        })
                                    },
                                    onFetch: function() {
                                        return e().fetch()
                                    }
                                }), e().boostedBetsCounts.fetch((0, i.pZ)(r))
                            }
                        }),
                        setSportId: function(r) {
                            var n = r.sportId;
                            t({
                                sportId: n
                            }), e().fetch()
                        },
                        setEventCount: function(e) {
                            var r = e.eventCount;
                            t({
                                eventCount: r
                            })
                        },
                        fetch: function(r) {
                            e().service.stop(), r && t({
                                sportId: r
                            }), e().service.fetch({
                                eventCount: e().eventCount,
                                sportId: e().sportId
                            })
                        },
                        stop: function() {
                            t({
                                sportId: 0
                            }), e().service.stop(), e().boostedBetsCounts.stop()
                        }
                    }
                }),
                m = (0, y.U)(v.getState(), ["setEventCount", "fetch", "stop", "boostedBetsCounts"]),
                w = function() {
                    return v((0, h.k)(function(t) {
                        return [t.sportId, t.setSportId]
                    }))
                },
                S = r(19694),
                j = r(46195),
                O = r(3105),
                H = r(73784),
                C = j.z.object({
                    eventCount: j.z.number(),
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
                })).merge(O.w3.pick({
                    showMoreButtonPosition: !0,
                    showMoreButton: !0,
                    showHeaderMarkets: !0,
                    stickyHeaderMarkets: !0,
                    showEventCode: !0,
                    showEventDetails: !0,
                    usePopoverDetails: !0,
                    showEventDetailsMarketSearch: !0,
                    showBets: !0,
                    showSelectionCount: !0,
                    eventContentCountMode: !0,
                    showMoreMarketsButton: !0,
                    showSpecialOddValue: !0,
                    showHeaderIcon: !0,
                    showBookedLiveIndicator: !0,
                    showInPopup: !0,
                    showEventChampionship: !0,
                    ignoreAmericanLayout: !0
                })).merge(H.FavouritesFeatureFlagsSchema.pick({
                    showFavouriteEventsIndicator: !0
                })).merge(S.Xn.pick({
                    onEventSelect: !0,
                    onOddSelect: !0,
                    onShowMoreSportEventsClick: !0,
                    onFavoriteEventSelect: !0
                })).merge(S.ze).merge(S.TJ.pick({
                    imageType: !0
                })),
                x = r(21282),
                P = r(90492),
                k = r(64968),
                I = r(53e3),
                T = r(58999),
                E = r(24662),
                A = r(131),
                D = r(33220),
                M = r(59349),
                B = E.Ay.button.withConfig({
                    displayName: "HighlightsTabsstyled__HighlightsTab",
                    componentId: "sc-14vvjqo-0"
                })(["cursor:pointer;touch-action:manipulation;display:flex;align-items:center;", ""], function(t) {
                    var e, r = t.theme,
                        n = t.selected,
                        o = r.preset,
                        i = o.HighlightsTab,
                        a = o.HighlightsTabSelected;
                    return (0, E.AH)(["gap:", ";", ";", "}"], (0, M.o$)(null !== (e = null == i ? void 0 : i.spacing) && void 0 !== e ? e : 4), (0, A.k5)({
                        common: i,
                        selected: a,
                        isSelected: n
                    }), n && (0, E.AH)(["", "{", "}"], W, (0, D.RX)(a)))
                }),
                N = (0, E.Ay)(A.tU).withConfig({
                    displayName: "HighlightsTabsstyled__HighlightsTabsContainer",
                    componentId: "sc-14vvjqo-1"
                })(["", ""], function(t) {
                    var e = t.theme.preset,
                        r = e.HighlightsTabs,
                        n = e.HighlightsTab,
                        o = e.HighlightsHeader,
                        i = e.HighlightsHeaderTitle;
                    return (0, E.AH)(["", " ", ""], (0, A.qE)({
                        tabsContainer: r,
                        tab: n
                    }), (0, A.rY)(i, o))
                }),
                W = (0, E.Ay)(D.Z$).withConfig({
                    displayName: "HighlightsTabsstyled__SportIconWrapper",
                    componentId: "sc-14vvjqo-2"
                })(["width:16px;height:16px;svg path{fill:currentColor;}", ""], function(t) {
                    var e = t.theme.preset.HighlightsTab;
                    return (0, E.AH)(["", ""], (0, D.D)(e))
                }),
                _ = r(31085);

            function F(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== e); l = !0);
                        } catch (t) {
                            u = !0, o = t
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return z(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? z(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function z(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
                return n
            }
            var K = function(t) {
                var e = t.sports,
                    r = F(w(), 2),
                    n = r[0],
                    o = r[1];
                return (0, _.jsx)(N, {
                    selectedTab: null == e ? void 0 : e.findIndex(function(t) {
                        return t.id === n
                    }),
                    children: null == e ? void 0 : e.map(function(t) {
                        return (0, _.jsx)(B, {
                            selected: t.id === n,
                            onClick: function() {
                                n !== t.id && o({
                                    sportId: t.id
                                })
                            },
                            children: (0, _.jsx)(k.K, {
                                messageKey: t.name
                            })
                        }, t.id)
                    })
                })
            };

            function R(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== e); l = !0);
                        } catch (t) {
                            u = !0, o = t
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return $(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? $(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
                return n
            }
            var L = function(t) {
                    var e = t.sports,
                        r = R(w(), 2),
                        n = r[0],
                        o = r[1];
                    return (0, _.jsx)(N, {
                        selectedTab: null == e ? void 0 : e.findIndex(function(t) {
                            return t.id === n
                        }),
                        children: null == e ? void 0 : e.map(function(t) {
                            return (0, _.jsxs)(B, {
                                selected: t.id === n,
                                onClick: function() {
                                    n !== t.id && o({
                                        sportId: t.id
                                    })
                                },
                                children: [(0, _.jsx)(V, {
                                    sport: t
                                }), (0, _.jsx)(k.K, {
                                    messageKey: t.name
                                })]
                            }, t.id)
                        })
                    })
                },
                V = function(t) {
                    var e = t.sport;
                    return e.id !== T.Ns.Others ? (0, _.jsx)(W, {
                        children: (0, _.jsx)(D.kT, {
                            iconName: e.iconName,
                            sportId: e.id
                        })
                    }) : null
                };

            function Q(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== e); l = !0);
                        } catch (t) {
                            u = !0, o = t
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return U(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? U(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
                return n
            }
            var q = function(t) {
                var e = t.sports,
                    r = Q(w(), 2),
                    n = r[0],
                    o = r[1];
                return (0, _.jsx)(N, {
                    selectedTab: null == e ? void 0 : e.findIndex(function(t) {
                        return t.id === n
                    }),
                    children: null == e ? void 0 : e.map(function(t) {
                        return (0, _.jsxs)(B, {
                            selected: t.id === n,
                            onClick: function() {
                                n !== t.id && o({
                                    sportId: t.id
                                })
                            },
                            children: [(0, _.jsx)(W, {
                                children: (0, _.jsx)(D.kT, {
                                    iconName: t.id === T.Ns.Others ? "different_sport" : t.iconName,
                                    sportId: t.id
                                })
                            }), n === t.id ? (0, _.jsx)(k.K, {
                                messageKey: t.name
                            }) : null]
                        }, t.id)
                    })
                })
            };

            function X(t) {
                return X = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, X(t)
            }

            function Z(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function G(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != X(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(t, e || "default");
                            if ("object" != X(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == X(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }
            var J = function(t) {
                var e = (0, n.useContext)(o.gI).variants,
                    r = (0, n.useMemo)(function() {
                        switch (null == e ? void 0 : e.SportTabs) {
                            case T.rc.WithSportIconCollapsed:
                                return q;
                            case T.rc.WithSportIcon:
                                return L;
                            case T.rc.Default:
                            default:
                                return K
                        }
                    }, [null == e ? void 0 : e.SportTabs]);
                return (0, _.jsx)(r, function(t) {
                    for (var e = 1; e < arguments.length; e++) {
                        var r = null != arguments[e] ? arguments[e] : {};
                        e % 2 ? Z(Object(r), !0).forEach(function(e) {
                            G(t, e, r[e])
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : Z(Object(r)).forEach(function(e) {
                            Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                        })
                    }
                    return t
                }({}, t))
            };

            function Y(t) {
                return Y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, Y(t)
            }

            function tt(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function et(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? tt(Object(r), !0).forEach(function(e) {
                        rt(t, e, r[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : tt(Object(r)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    })
                }
                return t
            }

            function rt(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != Y(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(t, e || "default");
                            if ("object" != Y(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == Y(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }
            var nt = function(t, e) {
                    return {
                        HighlightsTabs: et({
                            borderRadius: 0,
                            borderWidth: 0,
                            borderColor: "unset",
                            spacing: t.spacing(2),
                            paddingHorizontal: 0,
                            paddingVertical: 0,
                            background: t.palette.primary.main
                        }, e.HighlightsTabs),
                        HighlightsTab: et(et({}, M.TV), {}, {
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 0,
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightBold, "21px"],
                            background: "transparent",
                            color: t.palette.text.secondary,
                            textTransform: "capitalize",
                            paddingHorizontal: t.spacing(0),
                            paddingVertical: t.spacing(.75),
                            spacing: t.spacing(.5),
                            iconColor: t.palette.text.secondary,
                            iconBackground: "unset",
                            iconHeight: 16,
                            iconWidth: 16
                        }, e.HighlightsTab),
                        HighlightsTabSelected: et(et({}, M.ki), {}, {
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightBold, "21px"],
                            borderColor: t.palette.text.primary,
                            borderWidth: "0 0 2px 0",
                            color: t.palette.text.primary
                        }, e.HighlightsTabSelected)
                    }
                },
                ot = E.Ay.div.withConfig({
                    displayName: "Highlightsstyled__HighlightsContainer",
                    componentId: "sc-115xaft-0"
                })(["display:grid;", ""], function(t) {
                    var e = t.theme.preset.Highlights;
                    return (0, E.AH)(["overflow:", ";grid-gap:", ";background:", ";", " ", ""], null != e && e.borderRadius ? "hidden" : "", (0, M.o$)(null == e ? void 0 : e.spacing), null == e ? void 0 : e.background, M.se.getPaddingStyles(e), M.se.getBorderStyles(e))
                }),
                it = E.Ay.div.withConfig({
                    displayName: "Highlightsstyled__HighlightsHeaderWrapper",
                    componentId: "sc-115xaft-1"
                })(["overflow:hidden;display:grid;", ""], function(t) {
                    var e, r = t.theme.preset,
                        n = r.HighlightsHeader,
                        o = r.HighlightsHeaderWrapper,
                        i = r.HighlightsHeaderTitle;
                    return (0, E.AH)(["background:", ";box-shadow:", ";", ";gap:", ";"], null == n ? void 0 : n.background, null == n ? void 0 : n.boxShadow, M.se.getBorderStyles(null != o ? o : n), (0, M.o$)(null !== (e = null == o ? void 0 : o.spacing) && void 0 !== e ? e : null == i ? void 0 : i.spacingHeader))
                }),
                at = E.Ay.div.withConfig({
                    displayName: "Highlightsstyled__HighlightsHeader",
                    componentId: "sc-115xaft-2"
                })(["display:flex;gap:12px;align-items:center;", ""], function(t) {
                    var e = t.theme.preset,
                        r = e.HighlightsHeader,
                        n = e.HighlightsHeaderTitle,
                        o = null != n ? n : r;
                    return (0, E.AH)(["grid-gap:", ";color:", ";background:", ";text-transform:", ";text-shadow:", ";", ";", ";", ";", " ", "{", " ", "}"], (0, M.o$)(null == o ? void 0 : o.spacing), null == o ? void 0 : o.color, null == o ? void 0 : o.background, null == o ? void 0 : o.textTransform, null == o ? void 0 : o.textShadow, M.se.getPaddingStyles(o), M.se.getFontStyles(null == o ? void 0 : o.font), M.se.getBorderStyles(o), (0, M.uX)(n, r), D.Z$, M.se.getSizeStyles({
                        width: null == o ? void 0 : o.iconWidth,
                        height: null == o ? void 0 : o.iconHeight
                    }), (0, D.RX)(o))
                }),
                st = (0, E.Ay)(D.Z$).withConfig({
                    displayName: "Highlightsstyled__HighlightsHeaderIcon",
                    componentId: "sc-115xaft-3"
                })(["&[data-position-start=true]{order:-1;}"]),
                lt = E.Ay.span.withConfig({
                    displayName: "Highlightsstyled__HighlightsHeaderTitle",
                    componentId: "sc-115xaft-4"
                })(["flex:1;"]),
                ut = r(55367);

            function ct(t) {
                return ct = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, ct(t)
            }
            var dt = ["sport"];

            function pt(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function ft(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? pt(Object(r), !0).forEach(function(e) {
                        ht(t, e, r[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : pt(Object(r)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    })
                }
                return t
            }

            function ht(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != ct(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(t, e || "default");
                            if ("object" != ct(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == ct(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }

            function gt(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, s = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== e); l = !0);
                        } catch (t) {
                            u = !0, o = t
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return yt(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? yt(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function yt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
                return n
            }
            var bt = function(t) {
                    var e, r = t.data,
                        a = t.eventCount,
                        s = t.showSportTabs,
                        l = gt(w(), 1)[0],
                        u = (0, n.useContext)(o.xu).onShowMoreSportEventsClick,
                        c = r.headers,
                        d = r.events,
                        p = r.topSports,
                        f = r.sports,
                        h = p.map(function(t) {
                            return t.id
                        }),
                        g = l === T.Ns.Others && !f.every(function(t) {
                            return h.includes(t.id)
                        }),
                        y = (0, O.kk)(),
                        b = y.showMoreButtonPosition,
                        v = y.showHeaderIcon,
                        m = function() {
                            null == u || u(T.D$.Highlights, l, !1)
                        },
                        S = "header" === b,
                        j = d.length === a && S;
                    return (0, _.jsxs)(ot, {
                        children: [(0, _.jsxs)(it, {
                            children: [(0, _.jsxs)(at, {
                                children: [(0, _.jsx)(lt, {
                                    children: (0, _.jsx)(k.K, {
                                        messageKey: "Highlights"
                                    })
                                }), v ? (0, _.jsx)(vt, {
                                    "data-position-start": S,
                                    sport: (0, i.Hc)(p, l)
                                }) : null, (0, _.jsx)(ut.Ip, {
                                    variant: "HighlightsShowMoreHeaderButton",
                                    sportId: l,
                                    showButton: j,
                                    onClick: m
                                })]
                            }), (0, _.jsx)(J, {
                                sports: s ? p : []
                            })]
                        }), (0, _.jsx)(I.LD, {
                            headers: c,
                            variant: r.headerVariant,
                            children: (0, _.jsx)(x.l, {
                                events: d,
                                children: function(t) {
                                    var e = t.event,
                                        n = t.index;
                                    return (0, _.jsx)(P.sT, {
                                        index: n,
                                        variant: e.variant,
                                        event: e,
                                        data: r,
                                        showSportIcon: g
                                    }, e.id)
                                }
                            }, (null === (e = f[0]) || void 0 === e ? void 0 : e.id) || l)
                        }), (0, _.jsx)(ut.dy, {
                            sportId: l,
                            showButton: d.length === a && "footer" === b,
                            onClick: m
                        })]
                    })
                },
                vt = function(t) {
                    var e = t.sport,
                        r = function(t, e) {
                            if (null == t) return {};
                            var r, n, o = function(t, e) {
                                if (null == t) return {};
                                var r = {};
                                for (var n in t)
                                    if ({}.hasOwnProperty.call(t, n)) {
                                        if (-1 !== e.indexOf(n)) continue;
                                        r[n] = t[n]
                                    }
                                return r
                            }(t, e);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(t);
                                for (n = 0; n < i.length; n++) r = i[n], -1 === e.indexOf(r) && {}.propertyIsEnumerable.call(t, r) && (o[r] = t[r])
                            }
                            return o
                        }(t, dt),
                        n = (0, O.kk)().showHeaderIcon;
                    return (0, _.jsx)(st, ft(ft({}, r), {}, {
                        children: n && (null == e ? void 0 : e.id) !== T.Ns.Others ? (0, _.jsx)(D.kT, {
                            iconName: null == e ? void 0 : e.iconName,
                            sportId: null == e ? void 0 : e.id
                        }, null == e ? void 0 : e.iconName) : null
                    }))
                };

            function mt(t) {
                return mt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, mt(t)
            }

            function wt(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function St(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? wt(Object(r), !0).forEach(function(e) {
                        jt(t, e, r[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : wt(Object(r)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    })
                }
                return t
            }

            function jt(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != mt(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(t, e || "default");
                            if ("object" != mt(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == mt(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }
            var Ot = function(t, e) {
                    return {
                        Highlights: St({
                            borderColor: "unset",
                            borderRadius: 0,
                            borderWidth: 0,
                            background: "transparent",
                            paddingVertical: 0,
                            paddingHorizontal: 0,
                            spacing: t.spacing()
                        }, e.Highlights),
                        HighlightsHeader: St({
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: [2 * t.shape.borderRadius, 2 * t.shape.borderRadius, 0, 0],
                            paddingHorizontal: t.spacing(1.5),
                            paddingVertical: t.spacing(1.5),
                            spacing: 0,
                            spacingHeader: 0,
                            font: [t.typography.fontFamily, 18, t.typography.fontStyleNormal, t.typography.fontWeightBold, "19px"],
                            color: t.palette.primary.contrastText,
                            background: t.palette.primary.main,
                            iconColor: t.palette.text.primary,
                            iconBackground: t.palette.primary.main,
                            iconWidth: 24,
                            iconHeight: 24,
                            textTransform: void 0
                        }, e.HighlightsHeader),
                        HighlightsHeaderWrapper: St({
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: [2 * t.shape.borderRadius, 2 * t.shape.borderRadius, 0, 0],
                            spacing: 0
                        }, e.HighlightsHeaderWrapper)
                    }
                },
                Ht = r(69647),
                Ct = r(23798);

            function xt(t) {
                return xt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, xt(t)
            }

            function Pt(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function kt(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? Pt(Object(r), !0).forEach(function(e) {
                        It(t, e, r[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : Pt(Object(r)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    })
                }
                return t
            }

            function It(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != xt(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(t, e || "default");
                            if ("object" != xt(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == xt(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }
            var Tt = function(t) {
                    var e = t.eventCount,
                        r = t.sportId,
                        o = v(function(t) {
                            return t.data
                        });
                    return (0, n.useEffect)(function() {
                        return m.setEventCount({
                                eventCount: e
                            }), m.fetch(r),
                            function() {
                                return m.stop()
                            }
                    }, [e, r]), o.isLoading ? (0, _.jsx)(s.z0, {
                        eventCount: e
                    }) : !r || o.sports.some(function(t) {
                        return t.id === r
                    }) ? (0, _.jsx)(bt, {
                        data: o,
                        eventCount: e,
                        showSportTabs: !r
                    }) : null
                },
                Et = function(t) {
                    var e = C.safeParse(t);
                    if (!e.success) return (0, i.gT)(e.error.errors, "WHighlights"), null;
                    var r = e.data,
                        n = r.showBets,
                        s = r.onEventSelect,
                        d = r.onOddSelect,
                        p = r.onShowMoreSportEventsClick,
                        f = r.showFavouriteEventsIndicator,
                        h = r.showMoreButton,
                        g = r.showHeaderMarkets,
                        y = r.stickyHeaderMarkets,
                        v = r.eventContentCountMode,
                        w = r.showMoreMarketsButton,
                        S = r.scrollerControls,
                        j = r.showEventCode,
                        x = r.showEventDetails,
                        P = r.usePopoverDetails,
                        k = r.showEventDetailsMarketSearch,
                        I = r.showSelectionCount,
                        T = r.showSpecialOddValue,
                        E = r.iconOverride,
                        A = r.headerCountTablet,
                        D = r.headerCountDesktop,
                        M = r.imageType,
                        B = r.variants,
                        N = r.showHeaderIcon,
                        W = r.showBookedLiveIndicator,
                        F = r.showInPopup,
                        z = r.showEventChampionship,
                        K = r.showMoreButtonPosition,
                        R = r.ignoreAmericanLayout,
                        $ = [{
                            type: o.cp.HeaderCount,
                            value: {
                                headerCountDesktop: D,
                                headerCountTablet: A
                            }
                        }, {
                            type: o.cp.SportContentCallbacks,
                            value: {
                                onEventSelect: s,
                                onOddSelect: d,
                                onShowMoreSportEventsClick: p
                            }
                        }, {
                            type: o.cp.ScrollerOptions,
                            value: {
                                scrollerControls: S
                            }
                        }, {
                            type: o.cp.LogoParameters,
                            value: {
                                imageType: M
                            }
                        }, {
                            type: o.cp.Variants,
                            value: {
                                variants: B
                            }
                        }, (0, o.Qd)(H.FavouritesFeatureFlagsProvider, {
                            value: {
                                showFavouriteEventsIndicator: f
                            }
                        }), (0, o.Qd)(O.Gx, {
                            value: {
                                showMoreButtonPosition: K,
                                showMoreButton: h,
                                showHeaderMarkets: g,
                                stickyHeaderMarkets: y,
                                showEventCode: j,
                                showEventDetails: x,
                                usePopoverDetails: P,
                                showSelectionCount: I,
                                eventContentCountMode: v,
                                showMoreMarketsButton: w,
                                showSpecialOddValue: T,
                                showEventDetailsMarketSearch: k,
                                showBets: n,
                                showHeaderIcon: N,
                                showBookedLiveIndicator: W,
                                showInPopup: F,
                                showEventChampionship: z,
                                ignoreAmericanLayout: R
                            }
                        }), (0, o.Qd)(l.cW, {}), (0, o.Qd)(a.o_, {
                            instanceKey: "highlights"
                        }), (0, o.Qd)(c.dS, {
                            value: {
                                instanceKey: "highlights"
                            }
                        }), (0, o.Qd)(u.ov, {
                            instanceKey: "highlights"
                        }), (0, o.Qd)(Ct.w, {
                            instanceKey: "WHighlights"
                        }), (0, o.Qd)(b.kF, {
                            value: {
                                store: m.boostedBetsCounts
                            }
                        }), (0, o.Qd)(Ht.P, {
                            iconOverride: E
                        })];
                    return (0, _.jsx)(o.Lo, {
                        providers: $,
                        children: (0, _.jsx)(Tt, kt({}, e.data))
                    })
                };
            const At = Et
        }
    }
]);