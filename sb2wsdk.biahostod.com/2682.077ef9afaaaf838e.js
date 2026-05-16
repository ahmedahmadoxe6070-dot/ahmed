"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [2682], {
        72682: (e, t, r) => {
            r.r(t), r.d(t, {
                WFavouriteEvents: () => D,
                WFavouriteEventsPropsSchema: () => y,
                default: () => A,
                favouriteEventsPreset: () => z
            });
            var o = r(14041),
                n = r(8145),
                i = r(5240),
                a = r(32808),
                s = r(73784),
                u = r(5634),
                c = r(96486),
                l = r(4626),
                v = r(19694),
                p = r(46195),
                d = r(3105),
                y = p.z.object({
                    showEmpty: p.z.boolean().default(!0),
                    variants: v.$f.pick({
                        LiveIndicator: !0,
                        EventBox: !0,
                        EventBoxCompetitors: !0,
                        EventList: !0
                    }).optional()
                }).merge(v.Xn.pick({
                    onEventSelect: !0,
                    onFavoriteEventSelect: !0
                })).merge(d.w3.pick({
                    showScorePreview: !0,
                    showEventCode: !0,
                    showBookedLiveIndicator: !0,
                    showLiveIndicator: !0,
                    showEventChampionship: !0,
                    showEventTimer: !0
                })).merge(s.FavouritesFeatureFlagsSchema.pick({
                    showFavouriteEventsIndicator: !0
                })).merge(v.lN.omit({
                    resetStrategy: !0
                })).merge(v.TJ.pick({
                    imageType: !0
                })),
                f = r(64968),
                m = r(90492),
                g = r(53e3),
                h = r(21282),
                b = r(59349),
                w = r(24662),
                E = r(131),
                j = r(52554),
                S = w.Ay.div.withConfig({
                    displayName: "FavouriteEventsstyled__FavouriteEventsContainer",
                    componentId: "sc-12j8j76-0"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.FavouriteEvents;
                    return (0, w.AH)(["grid-row-gap:", ";", " background:", ";", ";"], (0, b.o$)(null == t ? void 0 : t.spacing), b.se.getPaddingStyles(t), null == t ? void 0 : t.background, b.se.getBorderStyles(t))
                }),
                F = w.Ay.span.withConfig({
                    displayName: "FavouriteEventsstyled__FavouriteEventsHelper",
                    componentId: "sc-12j8j76-1"
                })(["text-align:center;", ""], function(e) {
                    var t = e.theme.preset.FavouriteEventsHelper;
                    return (0, w.AH)(["color:", ";", ""], null == t ? void 0 : t.color, b.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                O = w.Ay.div.withConfig({
                    displayName: "FavouriteEventsstyled__FavouriteEventsHeader",
                    componentId: "sc-12j8j76-2"
                })(["display:grid;grid-template-columns:max-content auto max-content;align-items:center;grid-auto-flow:column;grid-column-gap:8px;user-select:none;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme,
                        r = e.clickable,
                        o = t.preset.FavouriteEventsHeader;
                    return (0, w.AH)(["cursor:", ";pointer-events:", ";background:", ";color:", ";text-shadow:", ";box-shadow:", ";text-transform:", ";", ";", ";", ""], r ? "pointer" : "auto", r ? "auto" : "none", null == o ? void 0 : o.background, null == o ? void 0 : o.color, null == o ? void 0 : o.textShadow, null == o ? void 0 : o.boxShadow, null == o ? void 0 : o.textTransform, b.se.getPaddingStyles(o), b.se.getFontStyles(null == o ? void 0 : o.font), b.se.getBorderStyles(o))
                }),
                x = (0, w.Ay)(E.QE).withConfig({
                    displayName: "FavouriteEventsstyled__FavouriteEventsOpenIndicator",
                    componentId: "sc-12j8j76-3"
                })([""]),
                P = (0, w.Ay)(j.Jg).withConfig({
                    displayName: "FavouriteEventsstyled__FavouriteIcon",
                    componentId: "sc-12j8j76-4"
                })(["width:16px;height:16px;", ""], function(e) {
                    var t = e.theme.preset.FavouriteEventsHeader;
                    return (0, w.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                k = r(31085),
                C = function(e) {
                    var t = e.showEmpty,
                        r = (0, a.fv)(a.qz.FavouriteEvents),
                        o = r.isOpen,
                        n = r.toggle,
                        i = r.isEnabled,
                        u = s.favourites.hooks.useData(),
                        c = u.events;
                    return t || 0 !== c.length ? (0, k.jsxs)(S, {
                        children: [(0, k.jsxs)(O, {
                            clickable: i,
                            onClick: function() {
                                return n(!o)
                            },
                            children: [(0, k.jsx)(P, {
                                iconName: "StarOutline"
                            }), (0, k.jsx)(f.K, {
                                messageKey: "Favorites"
                            }), i && (0, k.jsx)(x, {
                                isOpen: o
                            })]
                        }), o || !i ? c.length ? (0, k.jsx)(g.LD, {
                            headers: [],
                            children: (0, k.jsx)(h.l, {
                                events: c,
                                children: function(e) {
                                    var t = e.event,
                                        r = e.index;
                                    return (0, k.jsx)(m.sT, {
                                        index: r,
                                        variant: t.variant,
                                        event: t,
                                        data: u,
                                        showMarketsPlaceholder: !1
                                    }, t.id)
                                }
                            })
                        }) : (0, k.jsx)(F, {
                            children: (0, k.jsx)(f.K, {
                                messageKey: "Click on the to add your favorite games",
                                values: ["\u2606"]
                            })
                        }) : null]
                    }) : null
                },
                I = r(23798);

            function H(e) {
                return H = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, H(e)
            }

            function T(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, o)
                }
                return r
            }

            function L(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? T(Object(r), !0).forEach(function(t) {
                        N(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : T(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function N(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != H(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var o = r.call(e, t || "default");
                            if ("object" != H(o)) return o;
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
            var _ = function(e) {
                    var t = e.expand,
                        r = e.enableExpansion,
                        n = e.showEmpty;
                    return (0, o.useEffect)(function() {
                        return s.favourites.methods.fetchEvents(),
                            function() {
                                return s.favourites.methods.stopEvents()
                            }
                    }, []), (0, o.useEffect)(function() {
                        (0, a.KV)(a.qz.FavouriteEvents, {
                            enableExpansion: r,
                            expand: t
                        })
                    }, [r, t]), (0, k.jsx)(C, {
                        showEmpty: n
                    })
                },
                D = function(e) {
                    var t = y.safeParse(e);
                    if (!t.success) return (0, i.gT)(t.error.errors, "WFavouriteEvents"), null;
                    var r = t.data,
                        o = r.onEventSelect,
                        a = r.showFavouriteEventsIndicator,
                        v = r.showScorePreview,
                        p = r.showEventCode,
                        f = r.showBookedLiveIndicator,
                        m = r.showLiveIndicator,
                        g = r.imageType,
                        h = r.variants,
                        b = r.showEventChampionship,
                        w = r.showEventTimer,
                        E = [{
                            type: n.cp.SportContentCallbacks,
                            value: {
                                onEventSelect: o
                            }
                        }, {
                            type: n.cp.LogoParameters,
                            value: {
                                imageType: g
                            }
                        }, {
                            type: n.cp.Variants,
                            value: {
                                variants: h
                            }
                        }, (0, n.Qd)(s.FavouritesFeatureFlagsProvider, {
                            value: {
                                showFavouriteEventsIndicator: a
                            }
                        }), (0, n.Qd)(d.Gx, {
                            value: {
                                showEventTimer: w,
                                showScorePreview: v,
                                showEventCode: p,
                                showBookedLiveIndicator: f,
                                showLiveIndicator: m,
                                showEventChampionship: b
                            }
                        }), (0, n.Qd)(u.o_, {
                            instanceKey: "favouriteEvents"
                        }), (0, n.Qd)(l.dS, {
                            value: {
                                instanceKey: "favouriteEvents"
                            }
                        }), (0, n.Qd)(c.ov, {
                            instanceKey: "favouriteEvents"
                        }), (0, n.Qd)(I.w, {
                            instanceKey: "WFavouriteEvents"
                        })];
                    return (0, k.jsx)(n.Lo, {
                        providers: E,
                        children: (0, k.jsx)(_, L({}, t.data))
                    })
                };
            const A = D;

            function K(e) {
                return K = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, K(e)
            }

            function B(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, o)
                }
                return r
            }

            function Q(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? B(Object(r), !0).forEach(function(t) {
                        W(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : B(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function W(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != K(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var o = r.call(e, t || "default");
                            if ("object" != K(o)) return o;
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
            var z = function(e, t) {
                return {
                    FavouriteEvents: Q({
                        spacing: e.spacing(1)
                    }, t.FavouriteEvents),
                    FavouriteEventsHelper: Q({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                        color: e.palette.text.primary
                    }, t.FavouriteEventsHelper),
                    FavouriteEventsHeader: Q({
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing(1.5),
                        font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        color: e.palette.text.primary,
                        background: e.palette.background.paper,
                        borderRadius: 2 * e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.grey[300]
                    }, t.FavouriteEventsHeader)
                }
            }
        }
    }
]);