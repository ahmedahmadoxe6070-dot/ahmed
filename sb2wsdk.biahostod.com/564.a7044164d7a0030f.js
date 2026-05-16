"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [564, 839, 3220], {
        10564: (t, n, r) => {
            r.d(n, {
                iF: () => b,
                xm: () => l,
                fV: () => w
            });
            var e = r(33220),
                o = r(24662),
                i = r(59349),
                c = r(33673),
                a = r(58999),
                u = function(t, n) {
                    var r = function(t) {
                            return t === a.tW.Rounded ? "rounded" : "default"
                        }(n),
                        e = "../../assets/flag-icons-svg/".concat(r),
                        o = (0, c.GN)().static || "..";
                    return "url(".concat(o, "/").concat(e, "/").concat(t, ".svg)")
                },
                l = o.Ay.div.withConfig({
                    displayName: "FlagIconstyled__FlagIconContainer",
                    componentId: "sc-10v8zjc-0"
                })(["flex-shrink:0;", ""], function(t) {
                    var n = t.theme,
                        r = t.iso,
                        e = n.preset.FlagIcon,
                        c = null == e ? void 0 : e.variant;
                    return (0, o.AH)(["background-image:", ";background-size:cover;background-position:50%;box-shadow:", ";", " ", " ", ""], r ? "".concat(u(r.toLowerCase(), c), ", ").concat(u("international", c)) : "".concat(u("international", c)), null == e ? void 0 : e.boxShadow, i.se.getSizeStyles({
                        width: null == e ? void 0 : e.iconWidth,
                        height: null == e ? void 0 : e.iconHeight
                    }), "string" == typeof(null == e ? void 0 : e.borderRadius) && (null == e ? void 0 : e.borderRadius.includes("%")) && (0, o.AH)(["border:1px solid transparent;"]), i.se.getBorderStyles(e))
                }),
                s = o.Ay.div.withConfig({
                    displayName: "FlagIconstyled__CustomFlagIconContainer",
                    componentId: "sc-10v8zjc-1"
                })(["background-repeat:no-repeat;background-size:contain;background-position:50%;aspect-ratio:1;", ""], function(t) {
                    var n = t.theme,
                        r = t.url,
                        e = n.preset.FlagIcon;
                    return (0, o.AH)(["background-image:", ";", ""], "url(".concat(r, ")"), i.se.getSizeStyles({
                        width: null == e ? void 0 : e.iconWidth
                    }))
                }),
                p = (0, o.Ay)(e.Z$).withConfig({
                    displayName: "FlagIconstyled__SportIconWrapper",
                    componentId: "sc-10v8zjc-2"
                })(["display:grid;", ""], function(t) {
                    var n = t.theme.preset,
                        r = n.FlagIcon,
                        c = n.SportIcon;
                    return (0, o.AH)(["", " ", ""], (0, e.RX)(c), i.se.getSizeStyles({
                        width: null == r ? void 0 : r.iconHeight
                    }))
                }),
                f = r(69647),
                d = r(31085),
                y = {
                    e01: "call-of-duty",
                    e04: "crossfire",
                    e03: "esport-counter-strike",
                    e05: "esport-dota",
                    e08: "e-sports-fifa",
                    e11: "halo",
                    e14: "kings-of-glory",
                    e15: "league-of-legends",
                    e18: "nba2k",
                    e19: "e-sports",
                    e20: "overwatch",
                    e22: "pubg",
                    e23: "rocket-league",
                    e33: "rocket-league",
                    e24: "rainbow-six",
                    e26: "starcraft",
                    e30: "warcraft-3",
                    e32: "world-of-warcraft",
                    e37: "valorant",
                    e38: "arena-of-valor",
                    e39: "age-of-empires",
                    e40: "mobile-legengs",
                    e41: "wild-rift",
                    e42: "fortnite",
                    e43: "apex-legends",
                    e44: "brawl-stars",
                    e45: "deadlock",
                    e46: "osu",
                    e47: "mortal-kombat",
                    e48: "cod-warzone",
                    e49: "freefire"
                },
                b = function(t) {
                    var n = t.category,
                        r = t.championship,
                        o = t.country,
                        i = t.iso,
                        c = t.sport,
                        a = t.className,
                        u = (0, f.T)(),
                        b = function(t) {
                            var n = t.category,
                                r = t.country;
                            return r ? r.iso : null != n && n.iso ? n.iso : void 0
                        };
                    if (c) return (0, d.jsx)(p, {
                        className: a,
                        children: (0, d.jsx)(e.kT, {
                            iconName: c.iconName,
                            sportId: c.id
                        })
                    });
                    var g = function(t) {
                        var n, r = t.category,
                            e = t.championship,
                            o = t.country,
                            c = i || (null === (n = b({
                                category: r,
                                championship: e,
                                country: o
                            })) || void 0 === n ? void 0 : n.toLowerCase()),
                            a = e && "champId" in e ? null == e ? void 0 : e.champId : null == e ? void 0 : e.id;
                        return c && u.iso[c] ? u.iso[c] : a && u.championship[a] ? u.championship[a] : o && u.category[o.id] ? u.category[o.id] : r && u.category[r.id] ? u.category[r.id] : void 0
                    }({
                        category: n,
                        championship: r,
                        country: o
                    });
                    return g ? (0, d.jsx)(s, {
                        className: a,
                        url: g
                    }) : null != n && n.iso && y[null == n ? void 0 : n.iso] ? (0, d.jsx)(p, {
                        className: a,
                        children: (0, d.jsx)(e.kT, {
                            iconName: y[null == n ? void 0 : n.iso],
                            sportId: void 0
                        })
                    }) : (0, d.jsx)(l, {
                        className: a,
                        iso: i || b({
                            category: n,
                            championship: r,
                            country: o
                        })
                    })
                };

            function g(t) {
                return g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, g(t)
            }

            function v(t, n) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var e = Object.getOwnPropertySymbols(t);
                    n && (e = e.filter(function(n) {
                        return Object.getOwnPropertyDescriptor(t, n).enumerable
                    })), r.push.apply(r, e)
                }
                return r
            }

            function h(t) {
                for (var n = 1; n < arguments.length; n++) {
                    var r = null != arguments[n] ? arguments[n] : {};
                    n % 2 ? v(Object(r), !0).forEach(function(n) {
                        m(t, n, r[n])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : v(Object(r)).forEach(function(n) {
                        Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(r, n))
                    })
                }
                return t
            }

            function m(t, n, r) {
                return (n = function(t) {
                    var n = function(t, n) {
                        if ("object" != g(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var e = r.call(t, n || "default");
                            if ("object" != g(e)) return e;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == g(n) ? n : n + ""
                }(n)) in t ? Object.defineProperty(t, n, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[n] = r, t
            }
            var w = function(t, n) {
                return {
                    FlagIcon: h({
                        iconWidth: 20,
                        iconHeight: 15,
                        borderRadius: 2,
                        variant: a.tW.Default
                    }, n.FlagIcon)
                }
            }
        },
        33220: (t, n, r) => {
            r.d(n, {
                kT: () => W,
                Z$: () => s,
                vE: () => d,
                RX: () => y,
                D: () => b,
                lN: () => x
            });
            var e = r(58999),
                o = r(14041),
                i = r(24662),
                c = r(29269),
                a = r(33673),
                u = r(31794),
                l = r(59349),
                s = i.Ay.div.withConfig({
                    displayName: "SportIconstyled__SportIconContainer",
                    componentId: "sc-135wma2-0"
                })(["svg{width:100%;height:100%;}"]),
                p = (0, i.Ay)(u.EA).withConfig({
                    displayName: "SportIconstyled__SportIconSkeleton",
                    componentId: "sc-135wma2-1"
                })(["width:100%;height:100%;border-radius:50%;"]),
                f = i.Ay.img.attrs(function() {
                    return {
                        draggable: !1
                    }
                }).withConfig({
                    displayName: "SportIconstyled__SportIconFilled",
                    componentId: "sc-135wma2-2"
                })(["min-width:0;min-height:0;height:100%;aspect-ratio:1 / 1;object-fit:contain;"]),
                d = (0, i.Ay)(f).withConfig({
                    displayName: "SportIconstyled__SportIconCustom",
                    componentId: "sc-135wma2-3"
                })([""]),
                y = function(t) {
                    return (0, i.AH)(["", ""], function(n) {
                        var r, o = n.theme,
                            a = o.preset.SportIcon;
                        return (0, c.YW)(null === (r = o.preset.SportIcon) || void 0 === r ? void 0 : r.variant).with(e.Wt.AltenarOutlined, e.Wt.AltenarFilled, e.Rw.Outlined, function() {
                            return (0, i.AH)(["svg{path:not(#flag > path,#flag){fill:", ";}}"], null == t ? void 0 : t.iconColor)
                        }).with(e.Wt.AltenarOutlinedWithBackground, e.Rw.Filled, function() {
                            var n;
                            return (0, i.AH)(["svg{path:not(#flag > path,#bg,#flag){fill:", ";}#bg,#bg path:not(#flag > path,#flag){fill:", ";}}"], null == t ? void 0 : t.iconColor, null !== (n = null == a ? void 0 : a.iconBackground) && void 0 !== n ? n : null == t ? void 0 : t.iconBackground)
                        }).otherwise(function() {
                            return null
                        })
                    })
                },
                b = function(t) {
                    return (0, i.AH)(["", " ", ""], l.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }), y(t))
                };

            function g(t) {
                return g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, g(t)
            }

            function v(t, n, r) {
                return (n = function(t) {
                    var n = function(t, n) {
                        if ("object" != g(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var e = r.call(t, n || "default");
                            if ("object" != g(e)) return e;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == g(n) ? n : n + ""
                }(n)) in t ? Object.defineProperty(t, n, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[n] = r, t
            }
            var h = v(v(v({}, e.Wt.AltenarOutlined, (0, o.lazy)(function() {
                    return r.e(9196).then(r.bind(r, 29196))
                })), e.Wt.AltenarOutlinedWithBackground, (0, o.lazy)(function() {
                    return r.e(4597).then(r.bind(r, 84597))
                })), e.Wt.AltenarFilled, (0, o.lazy)(function() {
                    return r.e(8100).then(r.bind(r, 98100))
                })),
                m = r(31085),
                w = function(t) {
                    var n, r, u, l = t.iconName,
                        s = void 0 === l ? "gaa" : l,
                        d = (0, o.useContext)(i.Dx).preset,
                        y = (u = null === (n = d.SportIcon) || void 0 === n ? void 0 : n.variant, (0, c.YW)(u).with(e.Wt.AltenarOutlined, function() {
                            return "sport-icons-pack-1.1"
                        }).with(e.Wt.AltenarOutlinedWithBackground, function() {
                            return "sport-icons-pack-1.2"
                        }).with(e.Wt.AltenarFilled, function() {
                            return "sport-icons-pack-1.3"
                        }).with(e.Wt.AltenarPainted, function() {
                            return "sport-icons-pack-1.4"
                        }).with(e.Wt.NoviBet, function() {
                            return "sport-icons-pack-4"
                        }).with(e.Wt.Bet99, function() {
                            return "sport-icons-pack-5"
                        }).with(e.Wt.SevenBet, function() {
                            return "sport-icons-pack-6"
                        }).with(e.Wt.CashWin, function() {
                            return "sport-icons-pack-7"
                        }).with(e.Wt.Alphawin, function() {
                            return "sport-icons-pack-9"
                        }).with(e.Wt.Wildz, function() {
                            return "sport-icons-pack-11"
                        }).with(e.Wt.JackpotBet, function() {
                            return "sport-icons-pack-12"
                        }).with(e.Wt.ImperiaBet, function() {
                            return "sport-icons-pack-13"
                        }).with(e.Wt.Unionbet, function() {
                            return "sport-icons-pack-14"
                        }).with(e.Wt.MCBetting, function() {
                            return "sport-icons-pack-15"
                        }).with(e.Wt.MegasoftFilled, function() {
                            return "sport-icons-pack-16"
                        }).with(e.Wt.MegasoftPainted, function() {
                            return "sport-icons-pack-17"
                        }).with(e.Wt.Stake, function() {
                            return "sport-icons-pack-18"
                        }).with(e.Wt.Playdoit, function() {
                            return "sport-icons-pack-19"
                        }).with(e.Wt.PlaybrosLight, function() {
                            return "sport-icons-pack-20"
                        }).with(e.Wt.Biggg, function() {
                            return "sport-icons-pack-21"
                        }).with(e.Wt.Beton, function() {
                            return "sport-icons-pack-22"
                        }).with(e.Rw.Outlined, function() {
                            return "sport-icons-pack-1.1"
                        }).with(e.Rw.Filled, function() {
                            return "sport-icons-pack-1.3"
                        }).with(e.Rw.Painted, function() {
                            return "sport-icons-pack-1.4"
                        }).with(e.Rw.NoviBet, function() {
                            return "sport-icons-pack-4"
                        }).otherwise(function() {
                            return "sport-icons-pack-1.4"
                        })),
                        b = (0, o.useMemo)(function() {
                            var t;
                            return (0, c.YW)(null === (t = d.SportIcon) || void 0 === t ? void 0 : t.variant).with(e.Wt.AltenarOutlined, function() {
                                return h[e.Wt.AltenarOutlined]
                            }).with(e.Wt.AltenarOutlinedWithBackground, function() {
                                return h[e.Wt.AltenarOutlinedWithBackground]
                            }).with(e.Wt.AltenarFilled, function() {
                                return h[e.Wt.AltenarFilled]
                            }).otherwise(function() {
                                return function() {
                                    return null
                                }
                            })
                        }, [null == d ? void 0 : d.SportIcon]),
                        g = [e.Wt.AltenarOutlined, e.Wt.AltenarOutlinedWithBackground, e.Wt.AltenarFilled].includes(Number(null === (r = d.SportIcon) || void 0 === r ? void 0 : r.variant)),
                        v = (0, a.GN)().static || "..",
                        w = "".concat(v, "/assets/sprites/").concat(y, "/stack/sprite.svg#").concat(s);
                    return g ? (0, m.jsx)(o.Suspense, {
                        fallback: (0, m.jsx)(p, {}),
                        children: (0, m.jsx)(b, {
                            iconName: s
                        })
                    }) : (0, m.jsx)(f, {
                        src: w,
                        alt: s
                    })
                },
                O = r(69647);

            function k(t) {
                return k = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, k(t)
            }

            function j(t, n) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var e = Object.getOwnPropertySymbols(t);
                    n && (e = e.filter(function(n) {
                        return Object.getOwnPropertyDescriptor(t, n).enumerable
                    })), r.push.apply(r, e)
                }
                return r
            }

            function S(t, n, r) {
                return (n = function(t) {
                    var n = function(t, n) {
                        if ("object" != k(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var e = r.call(t, n || "default");
                            if ("object" != k(e)) return e;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == k(n) ? n : n + ""
                }(n)) in t ? Object.defineProperty(t, n, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[n] = r, t
            }
            var W = function(t) {
                var n = (0, O.T)(),
                    r = t.sportId ? n.sport[t.sportId] : "";
                return r ? (0, m.jsx)(d, {
                    src: r,
                    alt: t.iconName
                }) : (0, m.jsx)(w, function(t) {
                    for (var n = 1; n < arguments.length; n++) {
                        var r = null != arguments[n] ? arguments[n] : {};
                        n % 2 ? j(Object(r), !0).forEach(function(n) {
                            S(t, n, r[n])
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : j(Object(r)).forEach(function(n) {
                            Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(r, n))
                        })
                    }
                    return t
                }({}, t))
            };

            function P(t) {
                return P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, P(t)
            }

            function I(t, n) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var e = Object.getOwnPropertySymbols(t);
                    n && (e = e.filter(function(n) {
                        return Object.getOwnPropertyDescriptor(t, n).enumerable
                    })), r.push.apply(r, e)
                }
                return r
            }

            function A(t) {
                for (var n = 1; n < arguments.length; n++) {
                    var r = null != arguments[n] ? arguments[n] : {};
                    n % 2 ? I(Object(r), !0).forEach(function(n) {
                        N(t, n, r[n])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : I(Object(r)).forEach(function(n) {
                        Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(r, n))
                    })
                }
                return t
            }

            function N(t, n, r) {
                return (n = function(t) {
                    var n = function(t, n) {
                        if ("object" != P(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var e = r.call(t, n || "default");
                            if ("object" != P(e)) return e;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == P(n) ? n : n + ""
                }(n)) in t ? Object.defineProperty(t, n, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[n] = r, t
            }
            var x = function(t, n) {
                return {
                    SportIcon: A({
                        iconBackground: t.palette.primary.main,
                        iconColor: t.palette.primary.contrastText,
                        variant: e.Wt.AltenarOutlinedWithBackground
                    }, n.SportIcon)
                }
            }
        },
        69647: (t, n, r) => {
            r.d(n, {
                P: () => l,
                T: () => s
            });
            var e = r(14041),
                o = r(19100),
                i = r(40138),
                c = r(78970),
                a = r(31085),
                u = (0, e.createContext)({
                    category: {},
                    sport: {},
                    championship: {},
                    iso: {}
                }),
                l = function(t) {
                    var n, r = t.children,
                        e = t.iconOverride,
                        l = o.V.options.useOptions("iconOverrideOptions"),
                        s = null !== (n = (0, i.o)(l)) && void 0 !== n ? n : {},
                        p = (0, c.D)(s, e);
                    return (0, a.jsx)(u.Provider, {
                        value: p,
                        children: r
                    })
                },
                s = function() {
                    return (0, e.useContext)(u)
                }
        },
        78970: (t, n, r) => {
            r.d(n, {
                D: () => i
            });
            var e = r(69364),
                o = function() {
                    return o = Object.assign || function(t) {
                        for (var n, r = 1, e = arguments.length; r < e; r++)
                            for (var o in n = arguments[r]) Object.prototype.hasOwnProperty.call(n, o) && (t[o] = n[o]);
                        return t
                    }, o.apply(this, arguments)
                };

            function i() {
                return (0, e.T)(c, arguments)
            }

            function c(t, n) {
                var r = o(o({}, t), n);
                for (var e in n)
                    if (e in t) {
                        var i = t[e];
                        if (a(i)) {
                            var u = n[e];
                            a(u) && (r[e] = c(i, u))
                        }
                    }
                return r
            }

            function a(t) {
                return "object" == typeof t && null !== t && Object.getPrototypeOf(t) === Object.prototype
            }
        }
    }
]);