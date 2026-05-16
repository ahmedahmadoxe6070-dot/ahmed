"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [6457], {
        56457: (t, e, o) => {
            o.r(e), o.d(e, {
                TopSportBar: () => kt,
                TopSportBarItem: () => gt,
                WTopSportBar: () => Zt,
                WTopSportBarPropsSchema: () => p,
                default: () => qt,
                topSportBarPreset: () => Nt
            });
            var r = o(14041),
                n = o(19694),
                i = o(46195),
                a = o(58999),
                l = o(73784),
                p = i.z.object({
                    useAllSportsPopover: i.z.boolean().optional(),
                    showSportName: i.z.boolean().default(!0),
                    externalResultsURL: i.z.string().optional(),
                    page: i.z.nativeEnum(a.DR).optional(),
                    showHeader: i.z.boolean().default(!1),
                    variants: n.$f.pick({
                        EventBox: !0,
                        EventSearch: !0,
                        EventBoxCompetitors: !0,
                        LiveIndicator: !0,
                        TopSportBarItem: !0
                    }).optional()
                }).merge(n.FA.pick({
                    linkOrder: !0,
                    externalLinks: !0,
                    showVirtual: !0,
                    showEventsByPeriod: !0,
                    showToto: !0,
                    showSearch: !0,
                    showStreaming: !0,
                    showBetHistory: !0,
                    showResults: !0,
                    showAllSports: !0,
                    showOverview: !0,
                    showLive: !0,
                    showSettings: !0,
                    showCustom1: !0,
                    showCustom2: !0,
                    showCustom3: !0,
                    showCustom4: !0,
                    customButtons: !0
                })).merge(n.kz.pick({
                    scrollerControls: !0,
                    slideWidth: !0,
                    stepSize: !0
                })).merge(n.Xn.pick({
                    onTopSportClick: !0,
                    onDateSelect: !0
                })).merge(n._j.pick({
                    onNavigationButtonClick: !0
                })).merge(n.qF).merge(n.ze).merge(n.bT.pick({
                    sportId: !0
                }).partial()).merge(n.lN.omit({
                    resetStrategy: !0
                })).merge(n.m).merge(l.FavouritesFeatureFlagsSchema.pick({
                    showFavouriteEventsIndicator: !0
                })),
                s = o(8145),
                c = o(5240),
                u = o(64968),
                d = o(24662),
                m = o(131),
                f = o(59349),
                y = o(52554),
                v = d.Ay.div.withConfig({
                    displayName: "TopSportBarstyled__TopSportBarContainer",
                    componentId: "sc-1jwdz1u-0"
                })(["display:grid;", ""], function(t) {
                    var e = t.theme.preset.TopSportBarContainer;
                    return (0, d.AH)(["gap:", ";"], (0, f.o$)(null == e ? void 0 : e.spacing))
                }),
                g = d.Ay.div.withConfig({
                    displayName: "TopSportBarstyled__TopSportBarScrollerContainer",
                    componentId: "sc-1jwdz1u-1"
                })(["display:grid;gap:8px;overflow:hidden;"]),
                b = (0, d.Ay)(m.HO).withConfig({
                    displayName: "TopSportBarstyled__TopSportBarScroller",
                    componentId: "sc-1jwdz1u-2"
                })(["", ""], function(t) {
                    var e, o = t.theme,
                        r = t.sameWidth,
                        n = o.preset,
                        i = n.TopSportBar,
                        a = n.TopSportBarControls,
                        l = n.TopSportBarControlsHovered,
                        p = n.TopSportBarScrollButton,
                        s = n.TopSportBarScrollButtonHovered,
                        c = n.TopSportBarControlsDot,
                        u = n.TopSportBarControlsDotSelected,
                        y = null != a ? a : p,
                        v = null != l ? l : s;
                    return (0, d.AH)(["", "{background:", ";", ";", ";}", "{grid-gap:", ";}", "{width:", ";}", "{", " & > svg{color:", ";}&:first-child{margin-right:", ";}&:last-child{margin-left:", ";}&:disabled{width:0;margin:0;border:0;}}", "{background:", ";&[data-selected='true']{background:", ";}", "}"], m.ex, null == i ? void 0 : i.background, f.se.getPaddingStyles(i), f.se.getBorderStyles(i), m.sA, (0, f.o$)(null == i ? void 0 : i.spacing), m.UH, !r && "max-content", m.sb, f.se.getButtonStyles({
                        common: y,
                        hovered: v
                    }), null !== (e = null == a ? void 0 : a.color) && void 0 !== e ? e : null == p ? void 0 : p.iconColor, (0, f.o$)(null == i ? void 0 : i.spacing), (0, f.o$)(null == i ? void 0 : i.spacing), m.cL, null == c ? void 0 : c.background, null == u ? void 0 : u.background, f.se.getBorderRadiusStyle(null == c ? void 0 : c.borderRadius))
                }),
                S = d.Ay.div.withConfig({
                    displayName: "TopSportBarstyled__TopSportBarHeaderTitle",
                    componentId: "sc-1jwdz1u-3"
                })(["display:flex;align-items:center;", ""], function(t) {
                    var e = t.theme.preset.TopSportBarHeader;
                    return (0, d.AH)(["gap:", ";"], (0, f.o$)(null == e ? void 0 : e.spacing))
                }),
                h = d.Ay.div.withConfig({
                    displayName: "TopSportBarstyled__TopSportBarHeader",
                    componentId: "sc-1jwdz1u-4"
                })(["display:grid;grid-template-columns:auto max-content;align-items:center;cursor:auto;pointer-events:none;&[data-clickable='true']{cursor:pointer;pointer-events:auto;}", ""], function(t) {
                    var e = t.theme.preset.TopSportBarHeader;
                    return (0, d.AH)(["background:", ";box-shadow:", ";text-shadow:", ";color:", ";text-transform:", ";", ";", " ", ";"], null == e ? void 0 : e.background, null == e ? void 0 : e.boxShadow, null == e ? void 0 : e.textShadow, null == e ? void 0 : e.color, null == e ? void 0 : e.textTransform, f.se.getPaddingStyles(e), f.se.getFontStyles(null == e ? void 0 : e.font), f.se.getBorderStyles(e))
                }),
                w = (0, d.Ay)(m.QE).withConfig({
                    displayName: "TopSportBarstyled__TopSportBarOpenIndicator",
                    componentId: "sc-1jwdz1u-5"
                })([""]),
                O = (0, d.Ay)(y.Jg).withConfig({
                    displayName: "TopSportBarstyled__TopSportBarHeaderIcon",
                    componentId: "sc-1jwdz1u-6"
                })(["", ""], function(t) {
                    var e = t.theme.preset.TopSportBarHeader;
                    return (0, d.AH)(["", " color:", ";"], f.se.getSizeStyles({
                        width: null == e ? void 0 : e.iconWidth,
                        height: null == e ? void 0 : e.iconHeight
                    }), null == e ? void 0 : e.iconColor)
                }),
                j = o(8671),
                B = o(41540),
                C = o(17712),
                T = o(38089),
                x = o(64349),
                P = o(33673),
                k = o(49935),
                D = (0, T.vt)(function(t, e) {
                    return {
                        data: void 0,
                        service: new x.hd({
                            useValidation: !0,
                            onResponse: function(e) {
                                t({
                                    data: e
                                })
                            },
                            path: P.T9.topSports.getAllSports
                        }),
                        fetch: function() {
                            e().service.fetch()
                        },
                        stop: function() {
                            e().service.stop()
                        }
                    }
                }),
                A = (0, k.U)(D.getState(), ["fetch", "stop"]),
                R = o(33220),
                I = o(13087),
                N = d.Ay.div.withConfig({
                    displayName: "AllSportsPopoverstyled__AllSportsPopoverContainer",
                    componentId: "sc-glt914-0"
                })(["display:grid;overflow:auto;box-sizing:border-box;z-index:2;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));max-height:260px;&[data-mobile='true']{max-height:500px;}", ""], function(t) {
                    var e = t.theme.preset.TopSportBarPopoverSports;
                    return (0, d.AH)(["column-gap:", ";row-gap:", ";box-shadow:", ";background:", ";", ";", ";"], (0, f.o$)(null == e ? void 0 : e.columnSpacing), (0, f.o$)(null == e ? void 0 : e.rowSpacing), null == e ? void 0 : e.boxShadow, null == e ? void 0 : e.background, f.se.getBorderStyles(e), f.se.getPaddingStyles(e))
                }),
                H = d.Ay.span.withConfig({
                    displayName: "AllSportsPopoverstyled__AllSportsEventsCountContainer",
                    componentId: "sc-glt914-1"
                })(["grid-column-end:-2;text-align:center;width:30px;", ""], function(t) {
                    var e = t.theme.preset.TopSportBarPopoverSportCount;
                    return (0, d.AH)(["", ";"], f.se.getTextStyles(e))
                }),
                E = (0, d.Ay)(R.Z$).withConfig({
                    displayName: "AllSportsPopoverstyled__AllSportsSportIconWrapper",
                    componentId: "sc-glt914-2"
                })(["", ""], function(t) {
                    var e = t.theme.preset.TopSportBarPopoverSport;
                    return (0, R.D)(e)
                }),
                L = d.Ay.span.withConfig({
                    displayName: "AllSportsPopoverstyled__AllSportsSportMenuSportName",
                    componentId: "sc-glt914-3"
                })(["", " ", ""], f.se.getClippedTextStyles(), function(t) {
                    var e = t.theme.preset.TopSportBarPopoverSport;
                    return (0, d.AH)(["text-transform:", ";"], null == e ? void 0 : e.textTransform)
                }),
                _ = d.Ay.div.withConfig({
                    displayName: "AllSportsPopoverstyled__AllSportsSportContainer",
                    componentId: "sc-glt914-4"
                })(["display:grid;align-items:center;grid-column-gap:12px;user-select:none;cursor:pointer;-webkit-tap-highlight-color:transparent;grid-template-columns:max-content auto repeat(3,max-content);", ""], function(t) {
                    var e = t.theme.preset,
                        o = e.TopSportBarPopoverSport,
                        r = e.TopSportBarPopoverSportHovered,
                        n = e.TopSportBarPopoverSportCountHovered;
                    return (0, d.AH)(["", " color:", ";background:", ";box-shadow:", ";text-shadow:", ";", ";", ";", ";", ""], f.se.getPaddingStyles(o), null == o ? void 0 : o.color, null == o ? void 0 : o.background, null == o ? void 0 : o.boxShadow, null == o ? void 0 : o.textShadow, f.se.getClippedTextStyles(), f.se.getFontStyles(null == o ? void 0 : o.font), f.se.getBorderRadiusStyle(null == o ? void 0 : o.borderRadius), !c.CN && (0, d.AH)(["@media (hover:hover) and (pointer:fine){:hover{text-shadow:", ";box-shadow:", ";color:", ";background:", ";", "{color:", ";}", "{", "}}}"], null == r ? void 0 : r.textShadow, null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.color, null == r ? void 0 : r.background, H, null == n ? void 0 : n.color, E, (0, R.RX)(r)))
                }),
                K = o(91878),
                z = o(31085);

            function W(t) {
                return W = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, W(t)
            }

            function F(t, e) {
                var o = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), o.push.apply(o, r)
                }
                return o
            }

            function U(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var o = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? F(Object(o), !0).forEach(function(e) {
                        V(t, e, o[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : F(Object(o)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(o, e))
                    })
                }
                return t
            }

            function V(t, e, o) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != W(t) || !t) return t;
                        var o = t[Symbol.toPrimitive];
                        if (void 0 !== o) {
                            var r = o.call(t, e || "default");
                            if ("object" != W(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == W(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: o,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = o, t
            }
            var $ = function(t) {
                    var e, o = t.setIsOpen,
                        n = t.type,
                        i = (0, r.useContext)(s.xu).onTopSportClick,
                        l = D(function(t) {
                            return t.data
                        }),
                        p = (0, j.we)({
                            placement: "bottom",
                            middleware: [(0, B.cY)(12)],
                            whileElementsMounted: B.ll
                        }),
                        c = p.x,
                        u = p.y,
                        d = p.refs,
                        f = p.strategy;
                    (0, C.Ls)([d.floating], function() {
                        o(!1), A.stop()
                    });
                    var y = ((null === (e = d.reference.current) || void 0 === e ? void 0 : e.getBoundingClientRect()) || {}).width;
                    return null != l && l.sports ? (0, z.jsxs)(z.Fragment, {
                        children: [(0, z.jsx)("div", {
                            ref: d.setReference
                        }), (0, z.jsx)(m.ZL, {
                            portalRef: d.reference.current,
                            children: (0, z.jsx)(N, {
                                ref: d.setFloating,
                                "data-mobile": n === a.Hw.Mobile,
                                style: {
                                    width: y,
                                    top: u || "",
                                    left: c || "",
                                    position: f
                                },
                                onClick: function(t) {
                                    return t.stopPropagation()
                                },
                                children: null == l ? void 0 : l.sports.map(function(t) {
                                    return (0, z.jsxs)(_, {
                                        onClick: function() {
                                            o(!1), null == i || i(U(U({}, t), {}, {
                                                sport: t
                                            }))
                                        },
                                        children: [(0, z.jsx)(E, {
                                            children: (0, z.jsx)(R.kT, {
                                                iconName: t.iconName,
                                                sportId: t.id
                                            })
                                        }), (0, z.jsx)(L, {
                                            children: t.name
                                        }), t.hasLiveEvents ? (0, z.jsx)(I.mK, {}) : null, (0, z.jsx)(H, {
                                            children: t.count && t.count > K.XI ? "".concat(K.XI, "+") : t.count
                                        })]
                                    }, t.id)
                                })
                            })
                        })]
                    }) : null
                },
                M = o(32808),
                Z = o(75434),
                q = d.Ay.button.withConfig({
                    displayName: "TopSportBarItemVariant0styled__TopSportBarButton",
                    componentId: "sc-1htgx9l-0"
                })(["display:grid;justify-items:center;justify-content:space-around;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;width:100%;", ""], function(t) {
                    var e = t.theme,
                        o = t.isActive,
                        r = e.preset,
                        n = r.TopSportBarButton,
                        i = r.TopSportBarButtonHovered;
                    return (0, d.AH)(["", ";", ";", ""], f.se.getButtonStyles({
                        isActive: o,
                        common: n,
                        hovered: i
                    }), o && (0, d.AH)(["", "{", "}"], J, (0, R.D)(i)), !c.CN && (0, d.AH)(["@media (hover:hover) and (pointer:fine){:hover{", "}}"], (0, R.D)(i)))
                }),
                Q = d.Ay.div.withConfig({
                    displayName: "TopSportBarItemVariant0styled__TopSportBarButtonLabel",
                    componentId: "sc-1htgx9l-1"
                })(["width:100%;", ";"], f.se.getClippedTextStyles()),
                J = (0, d.Ay)(R.Z$).withConfig({
                    displayName: "TopSportBarItemVariant0styled__TopSportBarIconWrapper",
                    componentId: "sc-1htgx9l-2"
                })(["", ""], function(t) {
                    var e = t.theme.preset.TopSportBarButton;
                    return (0, R.D)(e)
                }),
                X = function(t) {
                    var e = t.iconName,
                        o = t.iconURL,
                        r = t.sportId;
                    return o ? (0, z.jsx)(R.vE, {
                        src: o,
                        alt: e
                    }) : (0, z.jsx)(R.kT, {
                        iconName: e,
                        sportId: r
                    })
                };

            function G(t) {
                return G = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, G(t)
            }
            var Y = ["onClick", "messageKey", "sportId", "isActive", "showSportName"];

            function tt(t, e) {
                var o = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), o.push.apply(o, r)
                }
                return o
            }

            function et(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var o = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? tt(Object(o), !0).forEach(function(e) {
                        ot(t, e, o[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : tt(Object(o)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(o, e))
                    })
                }
                return t
            }

            function ot(t, e, o) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != G(t) || !t) return t;
                        var o = t[Symbol.toPrimitive];
                        if (void 0 !== o) {
                            var r = o.call(t, e || "default");
                            if ("object" != G(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == G(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: o,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = o, t
            }
            var rt = d.Ay.button.withConfig({
                    displayName: "TopSportBarItemVariant1styled__TopSportBarButton",
                    componentId: "sc-6ad96i-0"
                })(["display:grid;grid-auto-flow:column;align-items:center;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;width:100%;", ""], function(t) {
                    var e = t.theme,
                        o = t.isActive,
                        r = e.preset,
                        n = r.TopSportBarButton,
                        i = r.TopSportBarButtonHovered;
                    return (0, d.AH)(["", ";", ";", ""], f.se.getButtonStyles({
                        isActive: o,
                        common: n,
                        hovered: i
                    }), o && (0, d.AH)(["", "{", "}"], it, (0, R.D)(i)), !c.CN && (0, d.AH)(["@media (hover:hover) and (pointer:fine){:hover{", "}}"], (0, R.D)(i)))
                }),
                nt = d.Ay.div.withConfig({
                    displayName: "TopSportBarItemVariant1styled__TopSportBarButtonLabel",
                    componentId: "sc-6ad96i-1"
                })(["width:100%;", ";"], f.se.getClippedTextStyles()),
                it = (0, d.Ay)(R.Z$).withConfig({
                    displayName: "TopSportBarItemVariant1styled__TopSportBarIconWrapper",
                    componentId: "sc-6ad96i-2"
                })(["", ""], function(t) {
                    var e = t.theme.preset.TopSportBarButton;
                    return (0, R.D)(e)
                });

            function at(t) {
                return at = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, at(t)
            }
            var lt = ["onClick", "messageKey", "sportId", "isActive", "showSportName"];

            function pt(t, e) {
                var o = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), o.push.apply(o, r)
                }
                return o
            }

            function st(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var o = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? pt(Object(o), !0).forEach(function(e) {
                        ct(t, e, o[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : pt(Object(o)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(o, e))
                    })
                }
                return t
            }

            function ct(t, e, o) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != at(t) || !t) return t;
                        var o = t[Symbol.toPrimitive];
                        if (void 0 !== o) {
                            var r = o.call(t, e || "default");
                            if ("object" != at(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == at(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: o,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = o, t
            }

            function ut(t) {
                return ut = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, ut(t)
            }

            function dt(t, e, o) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != ut(t) || !t) return t;
                        var o = t[Symbol.toPrimitive];
                        if (void 0 !== o) {
                            var r = o.call(t, e || "default");
                            if ("object" != ut(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == ut(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: o,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = o, t
            }
            var mt = dt(dt({}, a.qJ.Default, function(t) {
                var e = t.onClick,
                    o = t.messageKey,
                    r = t.sportId,
                    n = t.isActive,
                    i = t.showSportName,
                    a = function(t, e) {
                        if (null == t) return {};
                        var o, r, n = function(t, e) {
                            if (null == t) return {};
                            var o = {};
                            for (var r in t)
                                if ({}.hasOwnProperty.call(t, r)) {
                                    if (-1 !== e.indexOf(r)) continue;
                                    o[r] = t[r]
                                }
                            return o
                        }(t, e);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(t);
                            for (r = 0; r < i.length; r++) o = i[r], -1 === e.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (n[o] = t[o])
                        }
                        return n
                    }(t, Y);
                return (0, z.jsxs)(q, {
                    isActive: n,
                    onClick: e,
                    children: [(0, z.jsx)(J, {
                        children: (0, z.jsx)(X, et({
                            sportId: r
                        }, a))
                    }), i ? (0, z.jsx)(Q, {
                        children: r ? o : (0, z.jsx)(u.K, {
                            messageKey: o
                        })
                    }) : null]
                })
            }), a.qJ.Inline, function(t) {
                var e = t.onClick,
                    o = t.messageKey,
                    r = t.sportId,
                    n = t.isActive,
                    i = t.showSportName,
                    a = function(t, e) {
                        if (null == t) return {};
                        var o, r, n = function(t, e) {
                            if (null == t) return {};
                            var o = {};
                            for (var r in t)
                                if ({}.hasOwnProperty.call(t, r)) {
                                    if (-1 !== e.indexOf(r)) continue;
                                    o[r] = t[r]
                                }
                            return o
                        }(t, e);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(t);
                            for (r = 0; r < i.length; r++) o = i[r], -1 === e.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (n[o] = t[o])
                        }
                        return n
                    }(t, lt);
                return (0, z.jsxs)(rt, {
                    isActive: n,
                    onClick: e,
                    children: [(0, z.jsx)(it, {
                        children: (0, z.jsx)(X, st({
                            sportId: r
                        }, a))
                    }), i ? (0, z.jsx)(nt, {
                        children: r ? o : (0, z.jsx)(u.K, {
                            messageKey: o
                        })
                    }) : null]
                })
            });

            function ft(t) {
                return ft = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, ft(t)
            }

            function yt(t, e) {
                var o = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), o.push.apply(o, r)
                }
                return o
            }

            function vt(t, e, o) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != ft(t) || !t) return t;
                        var o = t[Symbol.toPrimitive];
                        if (void 0 !== o) {
                            var r = o.call(t, e || "default");
                            if ("object" != ft(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == ft(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: o,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = o, t
            }
            var gt = function(t) {
                    var e = (0, r.useContext)(s.gI).variants,
                        o = (0, r.useMemo)(function() {
                            var t;
                            return mt[null !== (t = null == e ? void 0 : e.TopSportBarItem) && void 0 !== t ? t : a.qJ.Default]
                        }, [null == e ? void 0 : e.TopSportBarItem]);
                    return (0, z.jsx)(o, function(t) {
                        for (var e = 1; e < arguments.length; e++) {
                            var o = null != arguments[e] ? arguments[e] : {};
                            e % 2 ? yt(Object(o), !0).forEach(function(e) {
                                vt(t, e, o[e])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : yt(Object(o)).forEach(function(e) {
                                Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(o, e))
                            })
                        }
                        return t
                    }({}, t))
                },
                bt = o(17266),
                St = o(83633);

            function ht(t) {
                return ht = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, ht(t)
            }

            function wt(t, e) {
                var o = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), o.push.apply(o, r)
                }
                return o
            }

            function Ot(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var o = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? wt(Object(o), !0).forEach(function(e) {
                        jt(t, e, o[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : wt(Object(o)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(o, e))
                    })
                }
                return t
            }

            function jt(t, e, o) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != ht(t) || !t) return t;
                        var o = t[Symbol.toPrimitive];
                        if (void 0 !== o) {
                            var r = o.call(t, e || "default");
                            if ("object" != ht(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == ht(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: o,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = o, t
            }

            function Bt(t) {
                return function(t) {
                    if (Array.isArray(t)) return xt(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || Tt(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ct(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var o = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != o) {
                        var r, n, i, a, l = [],
                            p = !0,
                            s = !1;
                        try {
                            if (i = (o = o.call(t)).next, 0 === e) {
                                if (Object(o) !== o) return;
                                p = !1
                            } else
                                for (; !(p = (r = i.call(o)).done) && (l.push(r.value), l.length !== e); p = !0);
                        } catch (t) {
                            s = !0, n = t
                        } finally {
                            try {
                                if (!p && null != o.return && (a = o.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || Tt(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Tt(t, e) {
                if (t) {
                    if ("string" == typeof t) return xt(t, e);
                    var o = {}.toString.call(t).slice(8, -1);
                    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? xt(t, e) : void 0
                }
            }

            function xt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var o = 0, r = Array(e); o < e; o++) r[o] = t[o];
                return r
            }
            var Pt = "search",
                kt = function(t) {
                    var e = t.data,
                        o = t.sameWidth,
                        n = t.sportId,
                        i = t.page,
                        l = t.linkOrder,
                        p = t.externalLinks,
                        d = t.customButtons,
                        m = t.showVirtual,
                        f = t.showToto,
                        y = t.showStreaming,
                        j = t.showOverview,
                        B = t.showCustom1,
                        T = t.showCustom2,
                        x = t.showCustom3,
                        P = t.showCustom4,
                        k = t.showBetHistory,
                        D = t.showLive,
                        R = t.showEventsByPeriod,
                        I = t.showAllSports,
                        N = t.showSettings,
                        H = t.showSearch,
                        E = t.showResults,
                        L = t.externalResultsURL,
                        _ = t.useAllSportsPopover,
                        K = t.showHeader,
                        W = t.showSportName,
                        F = bt.k.systemParameters.useData().enableStreaming,
                        U = (0, C.sg)(),
                        V = U.type,
                        q = U.ref,
                        Q = (0, r.useContext)(s.xu),
                        J = Q.onTopSportClick,
                        X = Q.onDateSelect,
                        G = Ct((0, r.useState)(!1), 2),
                        Y = G[0],
                        tt = G[1],
                        et = (0, r.useContext)(s.on).onNavigationButtonClick,
                        ot = (0, r.useContext)(s.ws).slideWidth,
                        rt = e.topSports,
                        nt = o ? null != ot ? ot : 80 : void 0,
                        it = Ct((0, r.useState)(!1), 2),
                        at = it[0],
                        lt = it[1],
                        pt = (0, M.fv)(M.qz.TopSportBar),
                        st = pt.isOpen,
                        ct = pt.toggle,
                        ut = pt.isEnabled,
                        dt = [].concat(Bt(d.map(function(t) {
                            return {
                                onClick: function() {
                                    St.Bt.emit("onCustomButtonClick", {
                                        id: t.id,
                                        label: t.label
                                    })
                                },
                                messageKey: t.label,
                                iconURL: t.iconURL,
                                name: null == t ? void 0 : t.name,
                                show: !0
                            }
                        })), [Ot(Ot({}, H), {}, {
                            name: Pt,
                            iconName: "search",
                            messageKey: "Search",
                            onClick: function() {
                                tt(!Y)
                            }
                        }), Ot(Ot({}, N), {}, {
                            name: a.DR.Settings,
                            iconName: "settings",
                            messageKey: "Settings",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.Settings
                                })
                            }
                        }), Ot(Ot({}, j), {}, {
                            name: a.DR.Overview,
                            iconName: "home",
                            messageKey: "Home",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.Overview
                                })
                            }
                        }), Ot(Ot({}, R), {}, {
                            name: a.DR.EventsByPeriod,
                            iconName: "coming-soon",
                            messageKey: "comingSoon",
                            onClick: function() {
                                var t = new Date;
                                t.setHours(0, 0, 0, 0), null == X || X({
                                    date: t.toISOString()
                                })
                            }
                        }), Ot(Ot({}, D), {}, {
                            name: a.DR.LiveOverview,
                            iconName: "live",
                            messageKey: "Live",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.LiveOverview
                                })
                            }
                        }), Ot(Ot({}, k), {}, {
                            name: a.DR.BetHistory,
                            iconName: "bet-history",
                            messageKey: "Bet history",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.BetHistory
                                })
                            }
                        }), Ot(Ot({}, m), {}, {
                            name: a.DR.VirtualSports,
                            iconName: "vfb",
                            messageKey: "VirtualSport",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.VirtualSports
                                })
                            }
                        }), Ot(Ot({}, f), {}, {
                            name: a.DR.Toto,
                            iconName: "toto",
                            messageKey: "Toto",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.Toto
                                })
                            }
                        }), Ot(Ot({}, y), {}, {
                            show: F && (null == y ? void 0 : y.show),
                            name: a.DR.Streaming,
                            iconName: "streaming",
                            messageKey: "Streaming",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.Streaming
                                })
                            }
                        }), Ot(Ot({}, I), {}, {
                            name: a.DR.AllSports,
                            iconName: "all-sports-list",
                            messageKey: "All sports",
                            isActive: at,
                            onClick: function() {
                                if (_) return lt(!at), void A.fetch();
                                null == et || et({
                                    page: a.DR.AllSports
                                })
                            }
                        }), Ot(Ot({}, E), {}, {
                            name: a.DR.EventResults,
                            iconName: "results",
                            messageKey: "Results",
                            onClick: function() {
                                L ? window.open(L, "_blank") : null == et || et({
                                    page: a.DR.EventResults
                                })
                            }
                        })], Bt(rt.map(function(t) {
                            var e;
                            return {
                                sportId: t.id,
                                name: "sport",
                                show: !0,
                                iconName: null !== (e = t.iconName) && void 0 !== e ? e : "",
                                messageKey: t.name,
                                onClick: function() {
                                    return null == J ? void 0 : J(Ot(Ot({}, t), {}, {
                                        sport: t
                                    }))
                                }
                            }
                        })), Bt(null != B && B.iconURL ? [{
                            show: !0,
                            name: a.DR.Custom1,
                            iconURL: B.iconURL,
                            messageKey: "customLinkLabel1",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.Custom1
                                })
                            }
                        }] : []), Bt(null != T && T.iconURL ? [{
                            show: !0,
                            name: a.DR.Custom2,
                            iconURL: T.iconURL,
                            messageKey: "customLinkLabel2",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.Custom2
                                })
                            }
                        }] : []), Bt(null != x && x.iconURL ? [{
                            show: !0,
                            name: a.DR.Custom3,
                            iconURL: x.iconURL,
                            messageKey: "customLinkLabel3",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.Custom3
                                })
                            }
                        }] : []), Bt(null != P && P.iconURL ? [{
                            show: !0,
                            name: a.DR.Custom4,
                            iconURL: P.iconURL,
                            messageKey: "customLinkLabel4",
                            onClick: function() {
                                return null == et ? void 0 : et({
                                    page: a.DR.Custom4
                                })
                            }
                        }] : []), Bt(p.map(function(t) {
                            return {
                                onClick: function() {
                                    return window.open((0, c.Tj)(t), t.target)
                                },
                                messageKey: t.label,
                                iconURL: t.iconURL,
                                target: t.target,
                                name: null == t ? void 0 : t.name,
                                show: !0
                            }
                        }))),
                        mt = (0, c.Ep)(dt, l),
                        ft = function() {
                            tt(!1)
                        };
                    return (0, z.jsxs)(v, {
                        children: [K ? (0, z.jsxs)(h, {
                            "data-clickable": ut,
                            onClick: function() {
                                return ct(!st)
                            },
                            children: [(0, z.jsxs)(S, {
                                children: [(0, z.jsx)(O, {
                                    iconName: "Sports"
                                }), (0, z.jsx)(u.K, {
                                    messageKey: "topSportBar"
                                })]
                            }), ut && (0, z.jsx)(w, {
                                isOpen: st
                            })]
                        }) : null, K && !st && ut ? null : (0, z.jsxs)(g, {
                            ref: q,
                            children: [(0, z.jsx)(b, {
                                sameWidth: o,
                                slideWidth: nt,
                                children: mt.map(function(t) {
                                    return t.show ? (0, z.jsx)(gt, Ot({
                                        showSportName: W,
                                        isActive: (e = t, e.sportId ? e.sportId === n : e.name === i)
                                    }, t), t.messageKey) : null;
                                    var e
                                })
                            }), Y ? (0, z.jsx)(Z.bs, {
                                variant: a.Lr.WithPopup,
                                autoFocus: !0,
                                onSelect: ft,
                                onClose: ft
                            }) : null, at ? (0, z.jsx)($, {
                                type: V,
                                setIsOpen: function(t) {
                                    return lt(t)
                                }
                            }) : null]
                        })]
                    })
                };

            function Dt(t) {
                return Dt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, Dt(t)
            }

            function At(t, e) {
                var o = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), o.push.apply(o, r)
                }
                return o
            }

            function Rt(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var o = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? At(Object(o), !0).forEach(function(e) {
                        It(t, e, o[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : At(Object(o)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(o, e))
                    })
                }
                return t
            }

            function It(t, e, o) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != Dt(t) || !t) return t;
                        var o = t[Symbol.toPrimitive];
                        if (void 0 !== o) {
                            var r = o.call(t, e || "default");
                            if ("object" != Dt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == Dt(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: o,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = o, t
            }
            var Nt = function(t, e) {
                    return {
                        TopSportBar: Rt({
                            borderColor: "unset",
                            borderWidth: 0,
                            background: "transparent",
                            spacing: 1,
                            paddingVertical: 0,
                            paddingHorizontal: 0,
                            borderRadius: 2 * t.shape.borderRadius
                        }, e.TopSportBar),
                        TopSportBarContainer: Rt({
                            spacing: t.spacing()
                        }, e.TopSportBarContainer),
                        TopSportBarHeader: Rt({
                            borderColor: "unset",
                            borderWidth: 0,
                            borderRadius: 2 * t.shape.borderRadius,
                            background: t.palette.primary.main,
                            font: [t.typography.fontFamily, 16, t.typography.fontStyleNormal, t.typography.fontWeightBold, "normal"],
                            color: t.palette.primary.contrastText,
                            paddingVertical: t.spacing(2),
                            paddingHorizontal: t.spacing(2),
                            textTransform: void 0,
                            iconWidth: 16,
                            iconHeight: 16,
                            iconColor: t.palette.text.primary,
                            spacing: t.spacing()
                        }, e.TopSportBarHeader),
                        TopSportBarButton: Rt(Rt({}, f.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            spacing: t.spacing(1),
                            borderRadius: 2 * t.shape.borderRadius,
                            iconWidth: 20,
                            iconHeight: 20,
                            iconBackground: t.palette.primary.main,
                            iconColor: t.palette.text.primary,
                            paddingVertical: t.spacing(1.5),
                            paddingHorizontal: t.spacing(1.5),
                            background: t.palette.common.white,
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "16px"],
                            color: t.palette.text.primary
                        }, e.TopSportBarButton),
                        TopSportBarButtonHovered: Rt(Rt({}, f.HR), {}, {
                            background: t.palette.grey[50],
                            color: t.palette.text.secondary
                        }, e.TopSportBarButtonHovered),
                        TopSportBarControls: Rt({
                            borderRadius: "50%",
                            borderColor: "unset",
                            borderWidth: 0,
                            background: t.palette.grey.A100,
                            color: t.palette.text.primary,
                            height: 24,
                            width: 24
                        }, e.TopSportBarControls),
                        TopSportBarControlsHovered: Rt({
                            background: t.palette.primary.main,
                            color: t.palette.text.primary
                        }, e.TopSportBarControlsHovered),
                        TopSportBarControlsDot: Rt({
                            background: t.palette.grey.A100,
                            borderRadius: 10
                        }, e.TopSportBarControlsDot),
                        TopSportBarControlsDotSelected: Rt({
                            background: t.palette.primary.main
                        }, e.TopSportBarControlsDotSelected),
                        TopSportBarPopoverSports: Rt({
                            boxShadow: "0 15px 80px rgba(0, 0, 0, 0.18), 0 1.88px 10px rgba(0, 0, 0, 0.09);",
                            paddingVertical: t.spacing(),
                            paddingHorizontal: t.spacing(),
                            background: t.palette.background.paper,
                            borderRadius: 1.5 * t.shape.borderRadius,
                            rowSpacing: 1,
                            columnSpacing: t.spacing(),
                            borderWidth: 0,
                            borderColor: t.palette.background.paper
                        }, e.TopSportBarPopoverSports),
                        TopSportBarPopoverSport: Rt({
                            iconHeight: 20,
                            iconWidth: 20,
                            iconBackground: t.palette.primary.main,
                            iconColor: t.palette.text.primary,
                            font: [t.typography.fontFamily, 14, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"],
                            paddingVertical: t.spacing(),
                            paddingHorizontal: t.spacing(),
                            background: t.palette.background.paper,
                            color: t.palette.text.primary,
                            borderRadius: 0
                        }, e.TopSportBarPopoverSport),
                        TopSportBarPopoverSportCount: Rt({
                            color: t.palette.text.secondary,
                            font: [t.typography.fontFamily, 14, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"]
                        }, e.TopSportBarPopoverSportCount),
                        TopSportBarPopoverSportHovered: Rt({
                            background: t.palette.grey[50],
                            color: t.palette.text.primary,
                            iconBackground: t.palette.primary.main,
                            iconColor: "blue"
                        }, e.TopSportBarPopoverSportHovered),
                        TopSportBarPopoverSportCountHovered: Rt({
                            color: t.palette.text.secondary
                        }, e.TopSportBarPopoverSportCountHovered)
                    }
                },
                Ht = o(31794),
                Et = o(60102),
                Lt = o(75380),
                _t = o(5634),
                Kt = o(3105),
                zt = o(69647);

            function Wt(t) {
                return Wt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, Wt(t)
            }
            var Ft = ["showBetHistory", "showSettings", "enableExpansion", "expand"];

            function Ut(t, e) {
                var o = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    })), o.push.apply(o, r)
                }
                return o
            }

            function Vt(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var o = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? Ut(Object(o), !0).forEach(function(e) {
                        $t(t, e, o[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : Ut(Object(o)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(o, e))
                    })
                }
                return t
            }

            function $t(t, e, o) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != Wt(t) || !t) return t;
                        var o = t[Symbol.toPrimitive];
                        if (void 0 !== o) {
                            var r = o.call(t, e || "default");
                            if ("object" != Wt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == Wt(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: o,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = o, t
            }
            var Mt = function(t) {
                    var e = t.showBetHistory,
                        o = t.showSettings,
                        n = t.enableExpansion,
                        i = t.expand,
                        a = function(t, e) {
                            if (null == t) return {};
                            var o, r, n = function(t, e) {
                                if (null == t) return {};
                                var o = {};
                                for (var r in t)
                                    if ({}.hasOwnProperty.call(t, r)) {
                                        if (-1 !== e.indexOf(r)) continue;
                                        o[r] = t[r]
                                    }
                                return o
                            }(t, e);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(t);
                                for (r = 0; r < i.length; r++) o = i[r], -1 === e.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (n[o] = t[o])
                            }
                            return n
                        }(t, Ft),
                        l = Et.Z.hooks.useData(),
                        p = bt.k.auth.useAccessToken();
                    return (0, r.useEffect)(function() {
                        return Et.Z.methods.fetchTopSports(),
                            function() {
                                return Et.Z.methods.stopTopSports()
                            }
                    }, []), (0, r.useEffect)(function() {
                        (0, M.KV)(M.qz.TopSportBar, {
                            enableExpansion: n,
                            expand: i
                        })
                    }, [n, i]), l ? (0, z.jsx)(kt, Vt({
                        data: l,
                        showBetHistory: p ? e : void 0,
                        showSettings: p ? o : void 0
                    }, a)) : (0, z.jsx)(Ht.Kk, {})
                },
                Zt = function(t) {
                    var e = p.safeParse(t);
                    if (!e.success) return (0, c.gT)(e.error.errors, "WTopSportBar"), null;
                    var o = e.data,
                        r = o.scrollerControls,
                        n = o.onTopSportClick,
                        i = o.onNavigationButtonClick,
                        a = o.onDateSelect,
                        u = o.iconOverride,
                        d = o.slideWidth,
                        m = o.stepSize,
                        f = o.clearOnSelect,
                        y = o.onEventSelect,
                        v = o.onChampionshipSelect,
                        g = o.onFavoriteEventSelect,
                        b = o.showFavouriteEventsIndicator,
                        S = o.showBookedLiveIndicator,
                        h = o.showLiveIndicator,
                        w = o.showEventChampionship,
                        O = o.showEventTimer,
                        j = o.imageType,
                        B = o.virtualKeyboard,
                        C = o.variants,
                        T = [{
                            type: s.cp.Variants,
                            value: {
                                variants: C
                            }
                        }, {
                            type: s.cp.ScrollerOptions,
                            value: {
                                scrollerControls: r,
                                slideWidth: d,
                                stepSize: m
                            }
                        }, {
                            type: s.cp.NavigationCallBacks,
                            value: {
                                onNavigationButtonClick: i
                            }
                        }, {
                            type: s.cp.SportContentCallbacks,
                            value: {
                                onTopSportClick: n,
                                onDateSelect: a,
                                onFavoriteEventSelect: g,
                                onEventSelect: y,
                                onChampionshipSelect: v
                            }
                        }, {
                            type: s.cp.LogoParameters,
                            value: {
                                imageType: j
                            }
                        }, {
                            type: s.cp.VirtualKeyboard,
                            value: B
                        }, (0, s.Qd)(l.FavouritesFeatureFlagsProvider, {
                            value: {
                                showFavouriteEventsIndicator: b
                            }
                        }), (0, s.Qd)(Kt.Gx, {
                            value: {
                                showEventTimer: O,
                                showBookedLiveIndicator: S,
                                showLiveIndicator: h,
                                showEventChampionship: w
                            }
                        }), (0, s.Qd)(_t.o_, {
                            instanceKey: "topSportBar"
                        }), (0, s.Qd)(Lt.DR, {
                            instanceKey: "topSportBar",
                            clearOnSelect: f
                        }), (0, s.Qd)(zt.P, {
                            iconOverride: u
                        })];
                    return (0, z.jsx)(s.Lo, {
                        providers: T,
                        children: (0, z.jsx)(Mt, Vt({}, e.data))
                    })
                };
            const qt = Zt
        },
        60102: (t, e, o) => {
            o.d(e, {
                Z: () => p
            });
            var r = o(38089),
                n = o(64349),
                i = o(33673),
                a = o(56493),
                l = (0, r.vt)(function(t, e) {
                    return {
                        data: null,
                        topSportsService: new n.hd({
                            useValidation: !0,
                            path: i.T9.top.sports,
                            pollingDelay: 6e4,
                            onResponse: function(e) {
                                return t({
                                    data: e
                                })
                            }
                        }),
                        fetchTopSports: function() {
                            e().topSportsService.stop(), e().topSportsService.fetch()
                        },
                        stopTopSports: function() {
                            e().topSportsService.stop()
                        }
                    }
                }),
                p = (0, a.y6)(l, {
                    methods: ["fetchTopSports", "stopTopSports"],
                    hooks: ["data"]
                })
        }
    }
]);