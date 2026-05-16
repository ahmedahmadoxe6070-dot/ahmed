"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [3784], {
        32217: (e, t, n) => {
            function r(e) {
                return r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, r(e)
            }

            function o(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function i(e, t, n) {
                return (t = s(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function a(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!n) {
                    if (Array.isArray(e) || (n = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return u(e, t);
                                var n = {}.toString.call(e).slice(8, -1);
                                return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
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
                    c = !1;
                return {
                    s: function() {
                        n = n.call(e)
                    },
                    n: function() {
                        var e = n.next();
                        return a = e.done, e
                    },
                    e: function(e) {
                        c = !0, i = e
                    },
                    f: function() {
                        try {
                            a || null == n.return || n.return()
                        } finally {
                            if (c) throw i
                        }
                    }
                }
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function c(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, s(r.key), r)
                }
            }

            function s(e) {
                var t = function(e, t) {
                    if ("object" != r(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var o = n.call(e, t || "default");
                        if ("object" != r(o)) return o;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == r(t) ? t : t + ""
            }
            n.d(t, {
                o: () => l
            });
            var l = new(function() {
                return e = function e() {
                    ! function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, e)
                }, t = [{
                    key: "create",
                    value: function() {
                        return {
                            topLeagues: [],
                            isLoading: !0
                        }
                    }
                }, {
                    key: "map",
                    value: function(e, t) {
                        var n, r = this.create(),
                            u = a(e.champs);
                        try {
                            var c = function() {
                                var t = n.value,
                                    a = function(e) {
                                        for (var t = 1; t < arguments.length; t++) {
                                            var n = null != arguments[t] ? arguments[t] : {};
                                            t % 2 ? o(Object(n), !0).forEach(function(t) {
                                                i(e, t, n[t])
                                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach(function(t) {
                                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                                            })
                                        }
                                        return e
                                    }({}, t),
                                    u = e.categories.find(function(e) {
                                        return e.champIds.includes(t.id)
                                    });
                                if (u) {
                                    a.category = u;
                                    var c = e.sports.find(function(e) {
                                        return e.catIds.includes(u.id)
                                    });
                                    c && (a.sport = c)
                                }
                                r.topLeagues.push(a)
                            };
                            for (u.s(); !(n = u.n()).done;) c()
                        } catch (s) {
                            u.e(s)
                        } finally {
                            u.f()
                        }
                        return void 0 !== t.sportId && t.filterBySport && (r.topLeagues = r.topLeagues.filter(function(e) {
                            var n;
                            return (null === (n = e.sport) || void 0 === n ? void 0 : n.id) === t.sportId
                        })), r.isLoading = !1, r
                    }
                }], t && c(e.prototype, t), n && c(e, n), Object.defineProperty(e, "prototype", {
                    writable: !1
                }), e;
                var e, t, n
            }())
        },
        73784: (e, t, n) => {
            n.r(t), n.d(t, {
                FavouriteIndicator: () => R,
                FavouriteIndicatorType: () => o,
                FavouritesFeatureFlagsProvider: () => M,
                FavouritesFeatureFlagsSchema: () => Z,
                favouriteChampsPath: () => g,
                favouriteEventsPath: () => b,
                favouriteIndicatorTokenSet: () => J,
                favourites: () => S,
                useFavouritesFeatureFlags: () => x
            });
            var r = n(14041),
                o = function(e) {
                    return e[e.Market = 0] = "Market", e[e.Event = 1] = "Event", e[e.Championship = 2] = "Championship", e[e.MarketBundle = 3] = "MarketBundle", e
                }({}),
                i = n(83633),
                a = n(38089),
                u = n(98267),
                c = n(90550),
                s = n(64349),
                l = n(14661),
                f = n(21668),
                p = n(33673),
                d = n(56493),
                v = n(32217);

            function m(e) {
                return function(e) {
                    if (Array.isArray(e)) return y(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || h(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, t) {
                if (e) {
                    if ("string" == typeof e) return y(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
                }
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var b = function() {
                    return "".concat((0, p.GN)().web, "widget/GetFavouriteEvents")
                },
                g = function() {
                    return "".concat((0, p.GN)().web, "widget/GetUserChamps")
                },
                I = (0, a.vt)()((0, u.Zr)((0, f.D)(function(e, t) {
                    return {
                        data: l.q0.create(),
                        champsData: v.o.create(),
                        events: [],
                        markets: [],
                        marketBundles: [],
                        championships: [],
                        eventsService: new s.hd({
                            useValidation: !0,
                            path: b,
                            pollingDelay: 3e4,
                            onResponse: function(n) {
                                e({
                                    data: l.q0.mapFavourite(n),
                                    events: n.events.map(function(e) {
                                        return e.id
                                    })
                                }), 0 === t().data.events.length && t().eventsService.stop()
                            }
                        }),
                        champsService: new s.hd({
                            useValidation: !0,
                            path: g,
                            pollingDelay: 3e4,
                            onResponse: function(n) {
                                e({
                                    champsData: v.o.map(n, {
                                        sportId: void 0,
                                        filterBySport: !1
                                    })
                                }), t().championships.length !== n.champs.length && e(function(e) {
                                    return {
                                        championships: e.championships.filter(function(e) {
                                            var t = e.champId;
                                            return n.champs.map(function(e) {
                                                return e.id
                                            }).includes(t)
                                        })
                                    }
                                }), 0 === t().data.champs.length && t().champsService.stop()
                            }
                        }),
                        fetchEvents: function() {
                            var n = t().events;
                            if (t().eventsService.stop(), n.length > 50) {
                                var r = n.slice(Math.max(n.length - 50, 0));
                                e({
                                    events: r
                                })
                            }
                            0 !== n.length ? t().eventsService.fetch({
                                eventIds: t().events
                            }) : e(function(e) {
                                e.data = l.q0.create(), e.data.isLoading = !1
                            })
                        },
                        stopEvents: function() {
                            t().eventsService.stop()
                        },
                        fetchChamps: function() {
                            var n = t().championships;
                            if (t().champsService.stop(), n.length > 30) {
                                var r = n.slice(Math.max(n.length - 50, 0));
                                e({
                                    championships: r
                                })
                            }
                            0 !== n.length ? t().champsService.fetch({
                                champIds: t().championships.map(function(e) {
                                    return e.champId
                                })
                            }) : e(function(e) {
                                e.champsData = v.o.create(), e.champsData.isLoading = !1
                            })
                        },
                        stopChamps: function() {
                            t().champsService.stop()
                        },
                        toggleMarket: function(n) {
                            var r = n.typeId,
                                o = t(),
                                a = o.markets,
                                u = o.marketBundles,
                                c = a.findIndex(function(e) {
                                    return e.typeId === r
                                }),
                                s = m(a);
                            c > -1 ? s.splice(c, 1) : s.push({
                                typeId: r
                            }), e({
                                markets: s
                            }), i.Bt.emit("onFavouriteMarketsChange", {
                                marketBundles: u,
                                markets: s
                            })
                        },
                        toggleMarketBundle: function(n) {
                            var r = n.typeId,
                                o = t(),
                                a = o.marketBundles,
                                u = o.markets,
                                c = a.findIndex(function(e) {
                                    return e.typeId === r
                                }),
                                s = m(a);
                            c > -1 ? s.splice(c, 1) : s.push({
                                typeId: r
                            }), e({
                                marketBundles: s
                            }), i.Bt.emit("onFavouriteMarketsChange", {
                                markets: u,
                                marketBundles: s
                            })
                        },
                        toggleEvents: function(n) {
                            var r = n.eventIds;
                            n.clearEvents && e({
                                events: []
                            });
                            var o, a = t().events,
                                u = m(a),
                                c = function(e, t) {
                                    var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                                    if (!n) {
                                        if (Array.isArray(e) || (n = h(e)) || t && e && "number" == typeof e.length) {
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
                                        u = !1;
                                    return {
                                        s: function() {
                                            n = n.call(e)
                                        },
                                        n: function() {
                                            var e = n.next();
                                            return a = e.done, e
                                        },
                                        e: function(e) {
                                            u = !0, i = e
                                        },
                                        f: function() {
                                            try {
                                                a || null == n.return || n.return()
                                            } finally {
                                                if (u) throw i
                                            }
                                        }
                                    }
                                }(r);
                            try {
                                for (c.s(); !(o = c.n()).done;) {
                                    var s = o.value,
                                        l = a.indexOf(s);
                                    l > -1 ? u.splice(l, 1) : u.push(s)
                                }
                            } catch (f) {
                                c.e(f)
                            } finally {
                                c.f()
                            }
                            e({
                                events: u
                            }), t().fetchEvents(), i.Bt.emit("onFavoriteEventSelect", {
                                eventIds: u,
                                eventId: r.length > 1 ? 0 : r[0]
                            })
                        },
                        clearEvents: function() {
                            e({
                                events: []
                            }), t().fetchEvents(), i.Bt.emit("onFavoriteEventSelect", {
                                eventIds: [],
                                eventId: 0
                            })
                        },
                        toggleChampionship: function(n) {
                            var r = n.champId,
                                o = n.sportId,
                                i = t().championships,
                                a = i.findIndex(function(e) {
                                    return e.champId === r
                                }),
                                u = m(i);
                            a > -1 ? u.splice(a, 1) : u.push({
                                champId: r,
                                sportId: o
                            }), e({
                                championships: u
                            }), t().fetchChamps()
                        },
                        getFavourites: function() {
                            return {
                                events: t().events,
                                markets: t().markets,
                                championships: t().championships,
                                marketBundles: t().marketBundles
                            }
                        }
                    }
                }), {
                    name: "WSDK_".concat(c.i.integration, "_favourites"),
                    partialize: function(e) {
                        return {
                            events: e.events,
                            markets: e.markets,
                            championships: e.championships,
                            marketBundles: e.marketBundles
                        }
                    }
                })),
                S = (0, d.y6)(I, {
                    hooks: ["data", "events", "markets", "championships", "marketBundles", "champsData"],
                    methods: ["fetchEvents", "stopEvents", "fetchChamps", "stopChamps", "getFavourites", "toggleChampionship", "toggleMarket", "toggleMarketBundle", "toggleEvents", "clearEvents"],
                    customHooks: {
                        useIsEventLimitReached: function() {
                            return I(function(e) {
                                return e.events.length >= 50
                            })
                        },
                        useSortedChampionships: function(e) {
                            var t = I(function(e) {
                                return e.championships
                            });
                            return (0, r.useMemo)(function() {
                                var n = t.map(function(e) {
                                    return e.champId
                                });
                                return e.slice().sort(function(e, t) {
                                    return Number(n.includes(t.id)) - Number(n.includes(e.id))
                                })
                            }, [e, t])
                        }
                    }
                }),
                k = n(24662),
                O = n(59349),
                w = n(52554),
                j = (0, k.Ay)(w.Jg).withConfig({
                    displayName: "FavouriteIndicatorstyled__FavouriteIndicatorIconOutlined",
                    componentId: "sc-667cje-0"
                })(['cursor:pointer;flex-shrink:0;&[data-limit-reached="true"]{path{opacity:0.3;}}', ""], function(e) {
                    var t = e.theme.preset.FavouriteIndicator;
                    return (0, k.AH)(["color:", ";", ""], null == t ? void 0 : t.color, O.se.getSizeStyles({
                        height: null == t ? void 0 : t.iconHeight,
                        width: null == t ? void 0 : t.iconWidth
                    }))
                }),
                E = (0, k.i7)(["0%{transform:scale(1.0);opacity:0.2;}50%{transform:scale(1.5);opacity:0.5;}100%{transform:scale(1.0);opacity:1;}"]),
                P = (0, k.Ay)(w.Jg).withConfig({
                    displayName: "FavouriteIndicatorstyled__FavouriteIndicatorIconFilled",
                    componentId: "sc-667cje-1"
                })(["cursor:pointer;flex-shrink:0;", ""], function(e) {
                    var t = e.theme,
                        n = e.$isAnimated,
                        r = t.preset.FavouriteIndicator;
                    return (0, k.AH)(["color:", ";", " ", ""], null == r ? void 0 : r.color, O.se.getSizeStyles({
                        height: null == r ? void 0 : r.iconHeight,
                        width: null == r ? void 0 : r.iconWidth
                    }), n && (0, k.AH)(["animation:", " 0.5s ease-in-out;"], E))
                }),
                C = k.Ay.img.attrs({
                    draggable: !1
                }).withConfig({
                    displayName: "FavouriteIndicatorstyled__FavouriteIndicatorImage",
                    componentId: "sc-667cje-2"
                })(['cursor:pointer;flex-shrink:0;&[data-limit-reached="true"]{opacity:0.3;}', ""], function(e) {
                    var t, n, r = e.theme.preset.FavouriteIndicator;
                    return (0, k.AH)(["", ""], O.se.getSizeStyles({
                        height: null !== (t = null == r ? void 0 : r.iconHeight) && void 0 !== t ? t : 16,
                        width: null !== (n = null == r ? void 0 : r.iconWidth) && void 0 !== n ? n : 16
                    }))
                }),
                F = n(131),
                A = n(19100),
                B = (0, r.createContext)({}),
                M = B.Provider,
                x = function() {
                    return (0, r.useContext)(B)
                },
                D = n(31085);

            function N(e) {
                return N = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, N(e)
            }

            function L(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function H(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? L(Object(n), !0).forEach(function(t) {
                        T(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : L(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function T(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != N(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != N(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == N(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, u = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!c && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var R = function(e) {
                    var t = S.hooks.useMarkets(),
                        n = S.hooks.useMarketBundles(),
                        i = S.hooks.useEvents(),
                        a = S.hooks.useChampionships(),
                        u = S.customHooks.useIsEventLimitReached(),
                        c = x(),
                        s = c.showFavouriteEventsIndicator,
                        l = c.showFavouriteChampsIndicator,
                        f = (0, r.useRef)(),
                        p = (0, r.useMemo)(function() {
                            switch (e.type) {
                                case o.Market:
                                    return t.map(function(e) {
                                        return e.typeId
                                    }).includes(e.typeId);
                                case o.Event:
                                    return s ? i.includes(e.eventId) : void 0;
                                case o.Championship:
                                    return l ? a.map(function(e) {
                                        return e.champId
                                    }).includes(e.champId) : void 0;
                                case o.MarketBundle:
                                    return n.map(function(e) {
                                        return e.typeId
                                    }).includes(e.typeId)
                            }
                        }, [e, t, s, i, l, a, n]),
                        d = function(t) {
                            var n;
                            switch (t.stopPropagation(), e.type) {
                                case o.Market:
                                    S.methods.toggleMarket({
                                        typeId: e.typeId
                                    });
                                    break;
                                case o.Event:
                                    S.methods.toggleEvents({
                                        eventIds: [e.eventId]
                                    });
                                    break;
                                case o.Championship:
                                    S.methods.toggleChampionship({
                                        champId: e.champId,
                                        sportId: null !== (n = e.sportId) && void 0 !== n ? n : 0
                                    });
                                    break;
                                case o.MarketBundle:
                                    S.methods.toggleMarketBundle({
                                        typeId: e.typeId
                                    })
                            }
                        };
                    (0, r.useEffect)(function() {
                        f.current = p
                    }, [p]);
                    var v = void 0 !== f.current && f.current !== p;
                    return void 0 === p ? null : p ? (0, D.jsx)(W, {
                        isAnimated: v,
                        onClick: d
                    }) : u && e.type === o.Event ? (0, D.jsx)(F.wV, {
                        title: "favEventsLimitReached",
                        children: (0, D.jsx)(V, {
                            "data-limit-reached": u
                        })
                    }) : (0, D.jsx)(V, {
                        onClick: d
                    })
                },
                V = (0, r.forwardRef)(function(e, t) {
                    var n = A.V.options.useOptions("iconOverrideOptions"),
                        o = z((0, r.useState)(!1), 2),
                        i = o[0],
                        a = o[1],
                        u = null == n ? void 0 : n.iconName.favourite;
                    return !i && u ? (0, D.jsx)(C, H({
                        ref: t,
                        src: u,
                        loading: "lazy",
                        alt: "favourite outlined",
                        onError: function() {
                            return a(!0)
                        }
                    }, e)) : (0, D.jsx)(j, H({
                        ref: t,
                        iconName: "StarOutline"
                    }, e))
                }),
                W = function(e) {
                    var t = e.onClick,
                        n = e.isAnimated,
                        o = A.V.options.useOptions("iconOverrideOptions"),
                        i = z((0, r.useState)(!1), 2),
                        a = i[0],
                        u = i[1],
                        c = null == o ? void 0 : o.iconName.favouriteFilled;
                    return !a && c ? (0, D.jsx)(C, {
                        src: c,
                        loading: "lazy",
                        alt: "favourite filled",
                        onClick: t,
                        onError: function() {
                            return u(!0)
                        }
                    }) : (0, D.jsx)(P, {
                        iconName: "Star",
                        onClick: t,
                        $isAnimated: n
                    })
                };

            function $(e) {
                return $ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, $(e)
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

            function U(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? G(Object(n), !0).forEach(function(t) {
                        q(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : G(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function q(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != $(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != $(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == $(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var J = function(e, t) {
                    return {
                        FavouriteIndicator: U({
                            iconHeight: 16,
                            iconWidth: 16,
                            color: e.palette.primary.main
                        }, t.FavouriteIndicator)
                    }
                },
                K = n(46195),
                Z = K.z.object({
                    showFavouriteEventsIndicator: K.z.boolean().default(!1),
                    showFavouriteChampsIndicator: K.z.boolean().default(!1)
                })
        }
    }
]);