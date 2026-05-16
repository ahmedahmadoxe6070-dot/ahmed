"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [669], {
        80669: (e, t, n) => {
            n.r(t), n.d(t, {
                CustomIcon: () => B,
                NavigationButton: () => A,
                NavigationButtonList: () => R,
                NavigationMenu: () => F,
                NavigationMenuContainer: () => C,
                WNavigationMenu: () => ne,
                WNavigationMenuSchema: () => p,
                default: () => re,
                navigationMenuPreset: () => Q
            });
            var r = n(8145),
                o = n(5240),
                i = n(17266),
                a = n(5634),
                u = n(19694),
                s = n(46195),
                l = n(58999),
                c = n(3105),
                f = n(73784),
                p = s.z.object({
                    variants: u.$f.pick({
                        LiveIndicator: !0,
                        EventBox: !0,
                        EventSearch: !0,
                        EventBoxCompetitors: !0
                    }).optional(),
                    externalResultsURL: s.z.string().optional(),
                    showMenuWhileSearch: s.z.boolean().default(!0),
                    page: s.z.nativeEnum(l.DR).optional()
                }).merge(u.FA.pick({
                    showOverview: !0,
                    showLive: !0,
                    showBetHistory: !0,
                    showAllSports: !0,
                    showResults: !0,
                    showSettings: !0,
                    linkOrder: !0,
                    showSearch: !0
                })).merge(c.w3.pick({
                    showInPopup: !0
                })).merge(u._j.pick({
                    onNavigationButtonClick: !0
                })).merge(u.m).merge(f.FavouritesFeatureFlagsSchema.pick({
                    showFavouriteEventsIndicator: !0
                })),
                v = n(14041),
                d = n(13087),
                g = n(17209),
                y = n(75434),
                m = n(131),
                h = n(19100),
                b = n(17712),
                w = n(24662),
                O = n(59349),
                S = w.Ay.div.withConfig({
                    displayName: "ResultsPopupstyled__PortalWrapper",
                    componentId: "sc-1kqg7as-0"
                })(["z-index:12;display:flex;justify-content:center;position:fixed;flex-direction:column;align-items:center;transition:all 0.3s ease-in-out;overflow:hidden;", ""], function(e) {
                    var t, n, r = e.theme,
                        o = e.offset,
                        i = r.preset.Overlay;
                    return (0, w.AH)(["background:rgba(0,0,0,0.6);inset:", " 0 0 0;"], (0, O.o$)(null !== (t = null !== (n = null == o ? void 0 : o[0]) && void 0 !== n ? n : null == i ? void 0 : i.insetTop) && void 0 !== t ? t : 0))
                }),
                j = w.Ay.div.withConfig({
                    displayName: "ResultsPopupstyled__PortalContainer",
                    componentId: "sc-1kqg7as-1"
                })(["position:absolute;top:5vh;width:60vw;height:80vh;display:flex;flex-direction:column;overflow:hidden;& > iframe{border:0;height:100%;}", ""], function(e) {
                    var t = e.theme.preset.BannerBox;
                    return (0, w.AH)(["", ";"], O.se.getBorderStyles(t))
                }),
                k = n(31085);

            function x(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, u = [],
                            s = !0,
                            l = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (r = i.call(n)).done) && (u.push(r.value), u.length !== t); s = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!s && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return P(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? P(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function P(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var N = function(e) {
                    var t, n = e.triggerKey,
                        r = e.trigger,
                        o = e.content,
                        i = e.disabled,
                        a = void 0 !== i && i,
                        u = h.V.overlay.useSnap().overlayOffset,
                        s = (0, v.useRef)(null),
                        l = (0, v.useRef)(null),
                        f = x((0, v.useState)(!1), 2),
                        p = f[0],
                        d = f[1],
                        g = null === (t = (0, c.kk)().showInPopup) || void 0 === t ? void 0 : t.includes(n);
                    return (0, b.Ls)([l], function(e) {
                        e.preventDefault(), d(!1)
                    }), !g || a ? r : (0, k.jsxs)(v.Fragment, {
                        children: [(0, v.cloneElement)(r, {
                            ref: s,
                            onClick: function(e) {
                                e.stopPropagation(), d(!0)
                            }
                        }), p ? (0, k.jsx)(m.ZL, {
                            portalRef: s.current,
                            children: (0, k.jsx)(S, {
                                offset: u,
                                children: (0, k.jsx)(j, {
                                    ref: l,
                                    children: o
                                })
                            })
                        }) : null]
                    })
                },
                C = w.Ay.div.withConfig({
                    displayName: "NavigationMenustyled__NavigationMenuContainer",
                    componentId: "sc-1f2dtwx-0"
                })(["display:grid;grid-gap:8px;"]),
                R = w.Ay.div.withConfig({
                    displayName: "NavigationMenustyled__NavigationButtonList",
                    componentId: "sc-1f2dtwx-1"
                })(["display:grid;grid-auto-flow:column;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.NavigationMenu;
                    return (0, w.AH)(["", " background:", ";box-shadow:", ";grid-gap:", ";", ""], O.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow, (0, O.o$)(null == t ? void 0 : t.spacing), O.se.getBorderStyles(t))
                }),
                A = w.Ay.button.withConfig({
                    displayName: "NavigationMenustyled__NavigationButton",
                    componentId: "sc-1f2dtwx-2"
                })(["cursor:pointer;display:flex;justify-content:center;align-items:center;user-select:none;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme,
                        n = e.$isActive,
                        r = t.preset,
                        o = r.NavigationButton,
                        i = r.NavigationButtonHovered;
                    return (0, w.AH)(["", ";"], O.se.getButtonStyles({
                        common: o,
                        hovered: i,
                        isActive: n
                    }))
                }),
                B = w.Ay.img.withConfig({
                    displayName: "NavigationMenustyled__CustomIcon",
                    componentId: "sc-1f2dtwx-3"
                })(["", ""], function(e) {
                    var t, n = e.theme.preset.NavigationButton;
                    return (0, w.AH)(["height:", ";"], (0, O.o$)(null !== (t = null == n ? void 0 : n.height) && void 0 !== t ? t : 16))
                }),
                E = n(52554);

            function D(e) {
                return D = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, D(e)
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

            function L(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? I(Object(n), !0).forEach(function(t) {
                        H(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : I(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function H(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != D(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != D(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == D(t) ? t : t + ""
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
                        var r, o, i, a, u = [],
                            s = !0,
                            l = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (r = i.call(n)).done) && (u.push(r.value), u.length !== t); s = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!s && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return K(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? K(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var _ = function(e) {
                    return e.Search = "search", e
                }(_ || {}),
                F = function(e) {
                    var t = e.showOverview,
                        n = void 0 === t ? {
                            show: !0
                        } : t,
                        i = e.showLive,
                        a = void 0 === i ? {
                            show: !0
                        } : i,
                        u = e.showBetHistory,
                        s = e.showAllSports,
                        c = e.showResults,
                        f = e.showSettings,
                        p = e.showSearch,
                        m = e.externalResultsURL,
                        h = e.page,
                        b = e.linkOrder,
                        w = e.showMenuWhileSearch,
                        O = (0, v.useContext)(r.on).onNavigationButtonClick,
                        S = (0, g.WD)().translate,
                        j = M((0, v.useState)(h), 2),
                        x = j[0],
                        P = j[1];
                    (0, v.useEffect)(function() {
                        P(h)
                    }, [h]);
                    var N = [L({
                            name: l.DR.Overview,
                            messageKey: "Home",
                            icon: (0, k.jsx)(E.Jg, {
                                iconName: "Home"
                            }),
                            onClick: function() {
                                return null == O ? void 0 : O({
                                    page: l.DR.Overview
                                })
                            }
                        }, n), L({
                            name: _.Search,
                            messageKey: "Search",
                            icon: (0, k.jsx)(E.Jg, {
                                iconName: "Search"
                            }),
                            onClick: function() {}
                        }, p), L({
                            name: l.DR.LiveOverview,
                            messageKey: "Live",
                            icon: (0, k.jsx)(d.mK, {}),
                            onClick: function() {
                                return null == O ? void 0 : O({
                                    page: l.DR.LiveOverview
                                })
                            }
                        }, a), L({
                            name: l.DR.BetHistory,
                            messageKey: "Bet history",
                            icon: (0, k.jsx)(E.Jg, {
                                iconName: "History"
                            }),
                            onClick: function() {
                                return null == O ? void 0 : O({
                                    page: l.DR.BetHistory
                                })
                            }
                        }, u), L({
                            name: l.DR.Settings,
                            messageKey: "Settings",
                            icon: (0, k.jsx)(E.Jg, {
                                iconName: "Settings"
                            }),
                            onClick: function() {
                                return null == O ? void 0 : O({
                                    page: l.DR.Settings
                                })
                            }
                        }, f), L({
                            name: l.DR.AllSports,
                            icon: (0, k.jsx)(E.Jg, {
                                iconName: "AllSports"
                            }),
                            messageKey: "All sports",
                            onClick: function() {
                                return null == O ? void 0 : O({
                                    page: l.DR.AllSports
                                })
                            }
                        }, s), L({
                            name: l.DR.EventResults,
                            icon: (0, k.jsx)(E.Jg, {
                                iconName: "Results"
                            }),
                            messageKey: "Results",
                            onClick: function() {
                                m ? window.open(m, "_blank") : null == O || O({
                                    page: l.DR.EventResults
                                })
                            }
                        }, c)],
                        D = (0, o.Ep)(N, b),
                        I = x === _.Search;
                    return (0, k.jsxs)(C, {
                        children: [!I || w ? (0, k.jsx)(R, {
                            children: D.filter(function(e) {
                                return e.show
                            }).map(function(e) {
                                return (0, k.jsx)(W, {
                                    name: e.name,
                                    externalResultsURL: m,
                                    children: (0, k.jsx)(A, {
                                        title: S(e.messageKey),
                                        $isActive: x === e.name,
                                        onClick: function() {
                                            P(e.name), e.onClick()
                                        },
                                        children: e.iconURL ? (0, k.jsx)(B, {
                                            src: e.iconURL
                                        }) : e.icon
                                    })
                                }, e.messageKey)
                            })
                        }) : null, I ? (0, k.jsx)(y.bs, {
                            variant: l.Lr.WithPopup,
                            onClose: function() {
                                P(h)
                            },
                            autoFocus: !0
                        }) : null]
                    })
                },
                T = [l.DR.EventResults],
                W = function(e) {
                    var t = e.children,
                        n = e.externalResultsURL,
                        r = e.name;
                    return T.includes(r) ? (0, k.jsx)(N, {
                        triggerKey: "Results",
                        disabled: !n,
                        trigger: t,
                        content: (0, k.jsx)("iframe", {
                            src: n,
                            title: n
                        })
                    }) : (0, k.jsx)(v.Fragment, {
                        children: t
                    })
                };

            function U(e) {
                return U = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, U(e)
            }

            function $(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function z(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? $(Object(n), !0).forEach(function(t) {
                        J(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function J(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != U(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != U(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == U(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Q = function(e, t) {
                    return {
                        NavigationMenu: z({
                            borderWidth: 0,
                            borderColor: "unset",
                            background: e.palette.background.paper,
                            paddingHorizontal: e.spacing(.5),
                            paddingVertical: e.spacing(.5),
                            borderRadius: 2 * e.shape.borderRadius,
                            spacing: e.spacing(.5)
                        }, t.NavigationMenu),
                        NavigationButton: z(z({}, O.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            textAlign: "start",
                            textTransform: "unset",
                            background: e.palette.background.paper,
                            borderRadius: e.shape.borderRadius,
                            paddingHorizontal: e.spacing(1.5),
                            paddingVertical: e.spacing(1.5)
                        }, t.NavigationButton),
                        NavigationButtonHovered: z({
                            background: e.palette.common.white
                        }, t.NavigationButtonHovered)
                    }
                },
                V = n(75380),
                q = n(69647);

            function G(e) {
                return G = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, G(e)
            }
            var Z = ["onNavigationButtonClick", "variants", "showBetHistory", "showSettings"];

            function X(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function Y(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? X(Object(n), !0).forEach(function(t) {
                        ee(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : X(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ee(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != G(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != G(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == G(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var te = function(e) {
                    e.onNavigationButtonClick, e.variants;
                    var t = e.showBetHistory,
                        n = e.showSettings,
                        r = function(e, t) {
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
                        }(e, Z),
                        o = i.k.auth.useAccessToken();
                    return (0, k.jsx)(F, Y({
                        showBetHistory: o ? t : void 0,
                        showSettings: o ? n : void 0
                    }, r))
                },
                ne = function(e) {
                    var t = p.safeParse(e);
                    if (!t.success) return (0, o.gT)(t.error.errors, "WNavigationMenu"), null;
                    var n = t.data,
                        i = n.onNavigationButtonClick,
                        u = n.variants,
                        s = n.showInPopup,
                        l = n.showEventTimer,
                        v = n.onEventSelect,
                        d = n.onChampionshipSelect,
                        g = n.showFavouriteEventsIndicator,
                        y = n.imageType,
                        m = n.virtualKeyboard,
                        h = n.showBookedLiveIndicator,
                        b = n.showLiveIndicator,
                        w = n.iconOverride,
                        O = n.showEventChampionship,
                        S = n.clearOnSelect,
                        j = [{
                            type: r.cp.NavigationCallBacks,
                            value: {
                                onNavigationButtonClick: i
                            }
                        }, {
                            type: r.cp.Variants,
                            value: {
                                variants: u
                            }
                        }, {
                            type: r.cp.SportContentCallbacks,
                            value: {
                                onEventSelect: v,
                                onChampionshipSelect: d
                            }
                        }, {
                            type: r.cp.LogoParameters,
                            value: {
                                imageType: y
                            }
                        }, {
                            type: r.cp.VirtualKeyboard,
                            value: m
                        }, (0, r.Qd)(f.FavouritesFeatureFlagsProvider, {
                            value: {
                                showFavouriteEventsIndicator: g
                            }
                        }), (0, r.Qd)(c.Gx, {
                            value: {
                                showEventTimer: l,
                                showBookedLiveIndicator: h,
                                showLiveIndicator: b,
                                showEventChampionship: O,
                                showInPopup: s
                            }
                        }), (0, r.Qd)(a.o_, {
                            instanceKey: "navigationMenu"
                        }), (0, r.Qd)(V.DR, {
                            instanceKey: "navigationMenu",
                            clearOnSelect: S
                        }), (0, r.Qd)(q.P, {
                            iconOverride: w
                        })];
                    return (0, k.jsx)(r.Lo, {
                        providers: j,
                        children: (0, k.jsx)(te, Y({}, t.data))
                    })
                };
            const re = ne
        }
    }
]);