"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [3545, 3648, 6099, 8480], {
        45572: (e, r, t) => {
            t.r(r), t.d(r, {
                WSportMenu: () => O,
                WSportMenuPropsSchema: () => y,
                default: () => j
            });
            var n = t(14041),
                o = t(8145),
                i = t(59528),
                a = t(31794),
                u = t(5240),
                c = t(89776),
                s = t(32808),
                l = t(19694),
                f = t(46195),
                p = t(3105),
                v = t(73784),
                y = f.z.object({
                    filterBySport: f.z.boolean().default(!1),
                    showPeriodFilter: f.z.boolean().optional(),
                    variants: l.$f.pick({
                        LiveIndicator: !0
                    }).optional()
                }).merge(l.Xn.pick({
                    onCategorySelect: !0,
                    onChampionshipSelect: !0
                })).merge(l.ze).merge(l.lN.omit({
                    resetStrategy: !0
                })).merge(p.w3.pick({
                    showLiveIndicator: !0,
                    showMenuCheckbox: !0,
                    showEventsButton: !0
                })).merge(v.FavouritesFeatureFlagsSchema.pick({
                    showFavouriteChampsIndicator: !0
                })).merge(l.bT.pick({
                    sportId: !0,
                    categoryIds: !0,
                    championshipIds: !0
                }).partial()),
                b = t(69647),
                d = t(31085);

            function h(e) {
                return h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, h(e)
            }

            function m(e, r) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    r && (n = n.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(e, r).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function S(e) {
                for (var r = 1; r < arguments.length; r++) {
                    var t = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? m(Object(t), !0).forEach(function(r) {
                        g(e, r, t[r])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : m(Object(t)).forEach(function(r) {
                        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                    })
                }
                return e
            }

            function g(e, r, t) {
                return (r = function(e) {
                    var r = function(e, r) {
                        if ("object" != h(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, r || "default");
                            if ("object" != h(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == h(r) ? r : r + ""
                }(r)) in e ? Object.defineProperty(e, r, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[r] = t, e
            }
            var w = function(e) {
                    var r = e.showPeriodFilter,
                        t = e.enableExpansion,
                        o = e.expand,
                        u = e.sportId,
                        l = e.categoryIds,
                        f = e.championshipIds,
                        p = e.filterBySport,
                        v = (0, c.Gj)(),
                        y = p && Boolean(u),
                        b = v.useSportMenu(u, y),
                        h = Boolean(b),
                        m = {
                            categoryIds: l,
                            championshipIds: f
                        },
                        S = JSON.stringify(m);
                    return (0, n.useEffect)(function() {
                        return v.fetch(),
                            function() {
                                return v.stop()
                            }
                    }, [v.fetch, v.stop]), (0, n.useEffect)(function() {
                        (0, s.KV)(s.qz.SportMenu, {
                            enableExpansion: t,
                            expand: o
                        })
                    }, [t, o]), (0, n.useEffect)(function() {
                        h && y && v.setInitialSelectedItems(JSON.parse(S))
                    }, [S, h, v.setInitialSelectedItems, y]), b ? (0, d.jsx)(i.iv, {
                        data: b,
                        useExpandable: !0,
                        showPeriodFilter: r,
                        filterBySport: y,
                        children: (0, d.jsx)(i.F7, {})
                    }) : (0, d.jsx)(a.TH, {})
                },
                O = function(e) {
                    var r = y.safeParse(e);
                    if (!r.success) return (0, u.gT)(r.error.errors, "WSportMenu"), null;
                    var t = r.data,
                        n = t.onCategorySelect,
                        i = t.onChampionshipSelect,
                        a = t.iconOverride,
                        s = t.variants,
                        l = t.showLiveIndicator,
                        f = t.showMenuCheckbox,
                        h = t.showEventsButton,
                        m = t.showFavouriteChampsIndicator,
                        g = [{
                            type: o.cp.SportContentCallbacks,
                            value: {
                                onCategorySelect: n,
                                onChampionshipSelect: i
                            }
                        }, {
                            type: o.cp.Variants,
                            value: {
                                variants: s
                            }
                        }, (0, o.Qd)(v.FavouritesFeatureFlagsProvider, {
                            value: {
                                showFavouriteChampsIndicator: m
                            }
                        }), (0, o.Qd)(p.Gx, {
                            value: {
                                showLiveIndicator: l,
                                showMenuCheckbox: f,
                                showEventsButton: h
                            }
                        }), (0, o.Qd)(b.P, {
                            iconOverride: a
                        }), (0, o.Qd)(c.J3, {
                            value: {
                                instanceKey: "sportMenu"
                            }
                        })];
                    return (0, d.jsx)(o.Lo, {
                        providers: g,
                        children: (0, d.jsx)(w, S({}, r.data))
                    })
                };
            const j = O
        },
        93545: (e, r, t) => {
            function n(e, r, t) {
                void 0 === t && (t = !1);
                for (var n = [], o = 0; o < e.length; o++) {
                    var i = e[o],
                        a = t ? r(i, o, e) : r(i);
                    if (!0 === a.hasMany ? n.push.apply(n, a.next) : a.hasNext && n.push(a.next), a.done) break
                }
                return n
            }
            t.d(r, {
                Q: () => n
            })
        },
        96099: (e, r, t) => {
            t.d(r, {
                r: () => l,
                g: () => v
            });
            var n = t(14041),
                o = t(31085);

            function i(e) {
                return i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, i(e)
            }

            function a(e, r) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    r && (n = n.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(e, r).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function u(e, r, t) {
                return (r = function(e) {
                    var r = function(e, r) {
                        if ("object" != i(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, r || "default");
                            if ("object" != i(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(r) ? r : r + ""
                }(r)) in e ? Object.defineProperty(e, r, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[r] = t, e
            }

            function c(e, r) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, r) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, o, i, a, u = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (t = t.call(e)).next, 0 === r) {
                                if (Object(t) !== t) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(t)).done) && (u.push(n.value), u.length !== r); c = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!c && null != t.return && (a = t.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return u
                    }
                }(e, r) || function(e, r) {
                    if (e) {
                        if ("string" == typeof e) return s(e, r);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? s(e, r) : void 0
                    }
                }(e, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(e, r) {
                (null == r || r > e.length) && (r = e.length);
                for (var t = 0, n = Array(r); t < r; t++) n[t] = e[t];
                return n
            }

            function l(e, r) {
                var t = {},
                    i = (0, n.createContext)(null);
                return {
                    Provider: function(r) {
                        var s = r.value,
                            l = r.children,
                            f = (0, n.useState)(function() {
                                return t[s.instanceKey] || (t[s.instanceKey] = new e(function(e) {
                                    for (var r = 1; r < arguments.length; r++) {
                                        var t = null != arguments[r] ? arguments[r] : {};
                                        r % 2 ? a(Object(t), !0).forEach(function(r) {
                                            u(e, r, t[r])
                                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : a(Object(t)).forEach(function(r) {
                                            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                                        })
                                    }
                                    return e
                                }({
                                    instanceKey: s.instanceKey
                                }, s))), t[s.instanceKey]
                            }),
                            p = c(f, 1)[0];
                        return (0, o.jsx)(i.Provider, {
                            value: p,
                            children: l
                        })
                    },
                    ValueProvider: function(e) {
                        var r = e.value,
                            t = e.children;
                        return (0, o.jsx)(i.Provider, {
                            value: r.store,
                            children: t
                        })
                    },
                    StatelessProvider: function(r) {
                        var t = r.value,
                            n = r.children,
                            a = new e(t);
                        return (0, o.jsx)(i.Provider, {
                            value: a,
                            children: n
                        })
                    },
                    useContextStore: function() {
                        var e = (0, n.useContext)(i);
                        if (!e) throw new Error("Missing ".concat(r, ".Provider in the tree"));
                        return e
                    },
                    useSafeContextStore: function() {
                        var e = (0, n.useContext)(i);
                        return e || null
                    },
                    instances: t
                }
            }
            var f = t(89168),
                p = t(75337),
                v = function(e, r) {
                    var t = r.name;
                    (0, f.B1)(e, function() {
                        try {
                            p.t.save(t, {
                                version: r.version,
                                state: (0, f.P9)(e)
                            })
                        } catch (n) {
                            console.warn("LocalStorage save error:", n)
                        }
                    });
                    var n = p.t.restore(t);
                    if (!n) return e;
                    if (r.version && n.version !== r.version) return p.t.save(t, {
                        version: r.version,
                        state: (0, f.P9)(e)
                    }), e;
                    for (var o in n.state) e[o] = n.state[o];
                    return e
                }
        }
    }
]);