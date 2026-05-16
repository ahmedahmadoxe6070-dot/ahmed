"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [3125], {
        23020: (e, o, t) => {
            t.d(o, {
                cE: () => io,
                CP: () => ro,
                VO: () => so,
                S7: () => to,
                WN: () => no,
                Td: () => y,
                XV: () => ko,
                TA: () => ne,
                Gx: () => oo,
                ai: () => De,
                xi: () => Me,
                WO: () => Re,
                j5: () => Qe,
                bR: () => Ye,
                Zs: () => eo,
                gd: () => qe,
                dx: () => Ve,
                Dd: () => We,
                pT: () => Ne,
                Q3: () => Xe,
                UC: () => Ge,
                rK: () => Ze,
                yO: () => Je,
                eH: () => Ue,
                hw: () => Ke,
                Jv: () => Ae,
                Jj: () => Ie,
                h_: () => C,
                $P: () => Te,
                Lk: () => No,
                Qw: () => lo,
                rS: () => Le,
                yB: () => h,
                wF: () => ae,
                kD: () => zo
            });
            var r = t(94135),
                n = t(64968),
                i = t(24662),
                d = t(59349),
                s = i.Ay.div.withConfig({
                    displayName: "BoostedLabelstyled__BoostedLabelBasic",
                    componentId: "sc-19h3f6j-0"
                })(["", ""], function(e) {
                    var o, t = e.theme.preset,
                        r = t.BoostedLabel,
                        n = t.BoostedLabelBasic;
                    return (0, i.AH)(["", ";", ";", ";", ";border-color:", ";background:", ";color:", ";text-transform:", ";"], d.se.getClippedTextStyles(), d.se.getPaddingStyles(r), d.se.getBorderStyles(r), d.se.getFontStyles(null == r ? void 0 : r.font), null !== (o = null == n ? void 0 : n.borderColor) && void 0 !== o ? o : null == n ? void 0 : n.background, null == n ? void 0 : n.background, null == n ? void 0 : n.color, null == r ? void 0 : r.textTransform)
                }),
                l = (0, i.Ay)(s).withConfig({
                    displayName: "BoostedLabelstyled__BoostedLabelGolden",
                    componentId: "sc-19h3f6j-1"
                })(["", ""], function(e) {
                    var o, t = e.theme.preset.BoostedLabelGold;
                    return (0, i.AH)(["border-color:", ";background:", ";color:", ";"], null !== (o = null == t ? void 0 : t.borderColor) && void 0 !== o ? o : null == t ? void 0 : t.background, null == t ? void 0 : t.background, null == t ? void 0 : t.color)
                }),
                a = (0, i.Ay)(s).withConfig({
                    displayName: "BoostedLabelstyled__BoostedLabelZero",
                    componentId: "sc-19h3f6j-2"
                })(["", ""], function(e) {
                    var o, t = e.theme.preset.BoostedLabelZero;
                    return (0, i.AH)(["border-color:", ";background:", ";color:", ";"], null !== (o = null == t ? void 0 : t.borderColor) && void 0 !== o ? o : null == t ? void 0 : t.background, null == t ? void 0 : t.background, null == t ? void 0 : t.color)
                }),
                c = (0, i.Ay)(s).withConfig({
                    displayName: "BoostedLabelstyled__BoostedLabelBOTD",
                    componentId: "sc-19h3f6j-3"
                })(["", ""], function(e) {
                    var o, t = e.theme.preset.BoostedLabelBOTD;
                    return (0, i.AH)(["border-color:", ";background:", ";color:", ";"], null !== (o = null == t ? void 0 : t.borderColor) && void 0 !== o ? o : null == t ? void 0 : t.background, null == t ? void 0 : t.background, null == t ? void 0 : t.color)
                }),
                u = (0, i.Ay)(c).withConfig({
                    displayName: "BoostedLabelstyled__BoostedLabelWelcome",
                    componentId: "sc-19h3f6j-4"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedLabelWelcome;
                    return (0, i.AH)(["", ";background:", ";color:", ";"], d.se.getBorderStyles(o), null == o ? void 0 : o.background, null == o ? void 0 : o.color)
                }),
                p = t(31085),
                y = function(e) {
                    var o = e.property,
                        t = e.isBetOfTheDay;
                    if (e.isWelcome) return (0, p.jsx)(u, {
                        children: (0, p.jsx)(n.K, {
                            messageKey: "welcomeBoost"
                        })
                    });
                    if (t) return (0, p.jsx)(c, {
                        children: (0, p.jsx)(n.K, {
                            messageKey: "betOfTheDay"
                        })
                    });
                    switch (o) {
                        case r.tdc.Basic:
                            return (0, p.jsx)(s, {
                                children: (0, p.jsx)(n.K, {
                                    messageKey: "basicBoost"
                                })
                            });
                        case r.tdc.ZeroPercent:
                            return (0, p.jsx)(a, {
                                children: (0, p.jsx)(n.K, {
                                    messageKey: "zeroBoost"
                                })
                            });
                        case r.tdc.Golden:
                            return (0, p.jsx)(l, {
                                children: (0, p.jsx)(n.K, {
                                    messageKey: "goldenBoost"
                                })
                            });
                        default:
                            return null
                    }
                };

            function f(e) {
                return f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, f(e)
            }

            function m(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function b(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? m(Object(t), !0).forEach(function(o) {
                        g(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : m(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function g(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != f(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != f(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == f(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var h = function(e, o) {
                    return {
                        BoostedLabel: b({
                            textTransform: "uppercase",
                            paddingVertical: e.spacing(.25),
                            paddingHorizontal: e.spacing(.5),
                            borderRadius: e.shape.borderRadius,
                            borderWidth: "1px",
                            font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"]
                        }, o.BoostedLabel),
                        BoostedLabelBasic: b({
                            borderColor: "#0000008A",
                            background: "transparent",
                            color: "#000000DE"
                        }, o.BoostedLabelBasic),
                        BoostedLabelGold: b({
                            background: "#F5B000",
                            color: "white",
                            borderColor: "#F5B000"
                        }, o.BoostedLabelGold),
                        BoostedLabelZero: b({
                            background: "transparent",
                            color: "#FB3F3F",
                            borderColor: "#FB3F3F"
                        }, o.BoostedLabelZero),
                        BoostedLabelBOTD: b({
                            background: "#FF6C86",
                            color: "white",
                            borderColor: "#FF6C86"
                        }, o.BoostedLabelBOTD),
                        BoostedLabelWelcome: b({
                            background: "transparent",
                            color: "#b500ff",
                            borderColor: "#b500ff",
                            borderWidth: 1
                        }, o.BoostedLabelBOTD)
                    }
                },
                B = t(52554),
                O = i.Ay.div.withConfig({
                    displayName: "BoostedOddsPriceIconstyled__BoostIconWrapper",
                    componentId: "sc-1c3bhta-0"
                })(["display:flex;align-items:center;", ""], function(e) {
                    var o, t = e.theme,
                        r = e.type,
                        n = e.isBetOfTheDay,
                        s = e.isWelcome,
                        l = t.preset,
                        a = l.BoostedOddsBoxGold,
                        c = l.BoostedOddsBoxBasic,
                        u = l.BoostedOddsBoxZero,
                        p = l.BoostedOddsBoxBOTD,
                        y = l.BoostedOddsBoxWelcome;
                    return s ? (0, i.AH)(["svg{color:", ";}"], null == y ? void 0 : y.iconColor) : n ? (0, i.AH)(["svg{color:", ";}"], null == p ? void 0 : p.iconColor) : (0, i.AH)(["svg{color:", ";}"], null === (o = (0, d.dF)({
                        tokens: {
                            gold: a,
                            basic: c,
                            zero: u
                        },
                        property: r
                    })) || void 0 === o ? void 0 : o.iconColor)
                }),
                v = (0, i.Ay)(B.Jg).withConfig({
                    displayName: "BoostedOddsPriceIconstyled__BoostIcon",
                    componentId: "sc-1c3bhta-1"
                })([":dir(rtl){transform:scaleX(-1);}", ";"], function(e) {
                    var o = e.theme.preset.BoostedOddsIcon;
                    return (0, i.AH)(["", ""], d.se.getSizeStyles({
                        width: null == o ? void 0 : o.iconWidth,
                        height: null == o ? void 0 : o.iconHeight
                    }))
                });

            function x(e) {
                return x = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, x(e)
            }

            function w(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function j(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? w(Object(t), !0).forEach(function(o) {
                        S(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : w(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function S(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != x(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != x(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == x(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var C = function(e) {
                    return (0, p.jsx)(O, j(j({}, e), {}, {
                        children: (0, p.jsx)(v, {
                            iconName: "BoostedOddsIcon"
                        })
                    }))
                },
                P = t(14041),
                k = t(58999),
                T = t(50127),
                I = t(17266),
                D = t(69046),
                A = t(8145),
                W = t(82498),
                N = t(51357),
                _ = t(1728),
                H = t(5240),
                F = function(e) {
                    return (0, i.AH)(["border-color:", ";background:", ";box-shadow:", ";color:", ";"], null == e ? void 0 : e.borderColor, null == e ? void 0 : e.background, null == e ? void 0 : e.boxShadow, null == e ? void 0 : e.color)
                },
                E = i.Ay.button.withConfig({
                    displayName: "OddBoxVariant7styled__OddBoxButton",
                    componentId: "sc-1xqfz45-0"
                })(["text-align:start;touch-action:manipulation;user-select:none;overflow:hidden;position:relative;padding:0;", ""], function(e) {
                    var o = e.theme,
                        t = e.selected,
                        r = e.priceDirection,
                        n = e.oddsChangeVariant,
                        s = o.preset,
                        l = s.OddBoxBoosted,
                        a = s.OddBoxBoostedSelected,
                        c = s.OddBoxPreBoostedLabelSelected;
                    return (0, i.AH)(["background:", ";color:", ";svg:not(", "){color:", ";}", ";", ";:not(:disabled){cursor:pointer;}", " ", " &[data-focus-visible='false']{&:focus{outline:none;}}"], null == l ? void 0 : l.background, null == l ? void 0 : l.color, v, null == l ? void 0 : l.color, d.se.getBorderStyles(l), t && (0, i.AH)(["", ";", "{", ";}", "{color:", ";text-shadow:", ";}"], F(a), R, d.se.getTextStyles(c), L, null == a ? void 0 : a.color, null == a ? void 0 : a.textShadow), !H.CN && (0, i.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", "{", ";}", "{color:", ";text-shadow:", ";}}}"], F(a), R, d.se.getTextStyles(c), L, null == a ? void 0 : a.color, null == a ? void 0 : a.textShadow), (0, _.f)({
                        variant: n,
                        priceDirection: r
                    }))
                }),
                z = i.Ay.div.withConfig({
                    displayName: "OddBoxVariant7styled__OddBoxContent",
                    componentId: "sc-1xqfz45-1"
                })(["display:flex;gap:8px;align-items:center;justify-content:center;", ""], function(e) {
                    var o = e.theme.preset.OddBoxBoosted;
                    return (0, i.AH)(["", ";"], d.se.getPaddingStyles(o))
                }),
                L = i.Ay.div.withConfig({
                    displayName: "OddBoxVariant7styled__OddValue",
                    componentId: "sc-1xqfz45-2"
                })(["width:max-content;", ";"], function(e) {
                    var o, t = e.theme,
                        r = t.preset.OddBoxBoosted;
                    return (0, i.AH)(["color:", ";", ";"], null == r ? void 0 : r.color, d.se.getFontStyles(null === (o = t.preset.OddBoxBoosted) || void 0 === o ? void 0 : o.font))
                }),
                R = i.Ay.div.withConfig({
                    displayName: "OddBoxVariant7styled__OddValuePreBoosted",
                    componentId: "sc-1xqfz45-3"
                })(["text-decoration:line-through;", ";"], function(e) {
                    var o = e.theme.preset.OddBoxPreBoostedLabel;
                    return (0, i.AH)(["", ";"], d.se.getTextStyles(o))
                }),
                V = (0, i.Ay)(B.Jg).withConfig({
                    displayName: "OddBoxVariant7styled__LockedValue",
                    componentId: "sc-1xqfz45-4"
                })(["flex-shrink:0;height:14px;width:14px;", ";"], function(e) {
                    var o, t = e.theme.preset.OddBoxBoosted,
                        r = (0, d.Bc)(null == t || null === (o = t.font) || void 0 === o ? void 0 : o[4]);
                    return (0, i.AH)(["min-height:", ";"], (0, d._u)(r))
                }),
                M = t(23798);

            function K(e) {
                return K = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, K(e)
            }

            function $(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function q(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? $(Object(t), !0).forEach(function(o) {
                        G(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : $(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function G(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != K(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != K(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == K(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }

            function Z(e, o) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, o) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var r, n, i, d, s = [],
                            l = !0,
                            a = !1;
                        try {
                            if (i = (t = t.call(e)).next, 0 === o) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(t)).done) && (s.push(r.value), s.length !== o); l = !0);
                        } catch (e) {
                            a = !0, n = e
                        } finally {
                            try {
                                if (!l && null != t.return && (d = t.return(), Object(d) !== d)) return
                            } finally {
                                if (a) throw n
                            }
                        }
                        return s
                    }
                }(e, o) || function(e, o) {
                    if (e) {
                        if ("string" == typeof e) return J(e, o);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? J(e, o) : void 0
                    }
                }(e, o) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function J(e, o) {
                (null == o || o > e.length) && (o = e.length);
                for (var t = 0, r = Array(o); t < o; t++) r[t] = e[t];
                return r
            }
            var U = function(e) {
                    var o = e.odd,
                        t = e.onOddSelect,
                        r = e.isLocked,
                        n = e.hasWon,
                        i = e.priceDirection,
                        d = e.setReference,
                        s = (0, P.useRef)(null),
                        l = (0, P.useContext)(A.gI).variants,
                        a = I.k.useFormatActions().formatOdd,
                        c = (0, W.Y0)().isFocusVisible,
                        u = (0, D.$)(),
                        y = (0, M.D)().useSnap().selection,
                        f = (null == y ? void 0 : y.odd.id) === o.id || u.includes(o.id),
                        m = "boostInfo" in o ? o.boostInfo : void 0,
                        b = m ? (0, N.VW)(m.endDate) : 0,
                        g = Z((0, P.useState)(b < 0), 2),
                        h = g[0],
                        B = g[1],
                        O = r || h,
                        v = (0, T.C)({
                            onOddSelect: function(e, o) {
                                !O && m && t(q(q({}, e), {}, {
                                    price: m.price,
                                    preBoostedPrice: e.price
                                }), o)
                            },
                            odd: o,
                            isDisabled: O,
                            setReference: d
                        }),
                        x = v.props,
                        w = v.setRef;
                    return (0, P.useEffect)(function() {
                        return b >= 0 && (s.current = window.setTimeout(function() {
                                B(!0)
                            }, b)),
                            function() {
                                s.current && window.clearTimeout(s.current)
                            }
                    }, [b]), m ? (0, p.jsx)(E, q(q({
                        ref: w,
                        oddsChangeVariant: null == l ? void 0 : l.OddChangeIndicator,
                        priceDirection: i,
                        "data-focus-visible": c,
                        hasWon: n,
                        disabled: O,
                        selected: f
                    }, x), {}, {
                        children: (0, p.jsx)(z, {
                            children: O ? (0, p.jsx)(V, {
                                iconName: "Lock"
                            }) : (0, p.jsxs)(P.Fragment, {
                                children: [(0, p.jsx)(R, {
                                    children: a(o.price)
                                }), (0, p.jsx)(C, {
                                    type: m.property,
                                    isBetOfTheDay: m.isBetOfTheDay,
                                    isWelcome: m.isWelcome
                                }), (0, p.jsx)(L, {
                                    children: a(m.price)
                                })]
                            })
                        })
                    })) : null
                },
                Q = t(77375),
                X = t(19100);

            function Y(e) {
                return Y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Y(e)
            }
            var ee = ["variant", "odd"];

            function oe(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function te(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? oe(Object(t), !0).forEach(function(o) {
                        re(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : oe(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function re(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != Y(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != Y(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Y(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var ne = function(e) {
                var o = e.variant,
                    t = e.odd,
                    n = function(e, o) {
                        if (null == e) return {};
                        var t, r, n = function(e, o) {
                            if (null == e) return {};
                            var t = {};
                            for (var r in e)
                                if ({}.hasOwnProperty.call(e, r)) {
                                    if (-1 !== o.indexOf(r)) continue;
                                    t[r] = e[r]
                                }
                            return t
                        }(e, o);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (r = 0; r < i.length; r++) t = i[r], -1 === o.indexOf(t) && {}.propertyIsEnumerable.call(e, t) && (n[t] = e[t])
                        }
                        return n
                    }(e, ee),
                    i = X.V.options.useOptions("animationOptions").oddBox,
                    d = (0, T.a)({
                        odd: t,
                        asOutright: !1
                    }),
                    s = d.priceDirection,
                    l = d.isLocked,
                    a = (0, P.useMemo)(function() {
                        return k.Pz.Boosted, U
                    }, [o]);
                return (0, p.jsx)(Q.lT, {
                    isBoosted: !0,
                    useAnimation: i,
                    children: (0, p.jsx)(a, te({
                        odd: t,
                        priceDirection: s,
                        isLocked: l,
                        hasWon: t.oddStatus === r.qG_.Win
                    }, n))
                })
            };

            function ie(e) {
                return ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ie(e)
            }

            function de(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function se(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? de(Object(t), !0).forEach(function(o) {
                        le(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : de(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function le(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != ie(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != ie(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ie(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var ae = function(e, o) {
                    return {
                        OddBoxBoosted: se({
                            spacing: e.spacing(.5),
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            borderColor: e.palette.grey.A100,
                            background: e.palette.grey.A100,
                            paddingVertical: e.spacing(),
                            paddingHorizontal: e.spacing(),
                            font: [e.typography.fontFamily, "16px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                            color: e.palette.text.primary
                        }, o.OddBoxBoosted),
                        OddBoxPreBoostedLabel: se({
                            color: e.palette.text.secondary,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                        }, o.OddBoxPreBoostedLabel),
                        OddBoxBoostedSelected: se({
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            borderColor: e.palette.grey.A100,
                            background: e.palette.primary.main,
                            oddColor: e.palette.primary.contrastText,
                            oddFont: [e.typography.fontFamily, "16px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "18px"]
                        }, o.OddBoxBoostedSelected),
                        OddBoxPreBoostedLabelSelected: se({
                            color: e.palette.primary.contrastText,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                        }, o.OddBoxPreBoostedLabelSelected)
                    }
                },
                ce = t(63518);

            function ue(e) {
                return ue = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ue(e)
            }
            var pe = ["useSplitBBBoostCarousel", "useCompactSimpleBoost"];

            function ye(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function fe(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? ye(Object(t), !0).forEach(function(o) {
                        me(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ye(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function me(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != ue(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != ue(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ue(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }

            function be(e, o) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, o) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var r, n, i, d, s = [],
                            l = !0,
                            a = !1;
                        try {
                            if (i = (t = t.call(e)).next, 0 === o) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(t)).done) && (s.push(r.value), s.length !== o); l = !0);
                        } catch (e) {
                            a = !0, n = e
                        } finally {
                            try {
                                if (!l && null != t.return && (d = t.return(), Object(d) !== d)) return
                            } finally {
                                if (a) throw n
                            }
                        }
                        return s
                    }
                }(e, o) || function(e, o) {
                    if (e) {
                        if ("string" == typeof e) return ge(e, o);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? ge(e, o) : void 0
                    }
                }(e, o) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ge(e, o) {
                (null == o || o > e.length) && (o = e.length);
                for (var t = 0, r = Array(o); t < o; t++) r[t] = e[t];
                return r
            }
            var he = function(e) {
                    var o = X.V.options.useOptions("boostedOddsOptions"),
                        t = o.useSplitBBBoostCarousel,
                        r = o.useCompactSimpleBoost,
                        n = fe(fe({}, function(e, o) {
                            if (null == e) return {};
                            var t, r, n = function(e, o) {
                                if (null == e) return {};
                                var t = {};
                                for (var r in e)
                                    if ({}.hasOwnProperty.call(e, r)) {
                                        if (-1 !== o.indexOf(r)) continue;
                                        t[r] = e[r]
                                    }
                                return t
                            }(e, o);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (r = 0; r < i.length; r++) t = i[r], -1 === o.indexOf(t) && {}.propertyIsEnumerable.call(e, t) && (n[t] = e[t])
                            }
                            return n
                        }(o, pe)), {}, {
                            useCompactSimpleBoost: !1,
                            boosted: [],
                            bbBoosted: []
                        }),
                        i = e.filter(function(e) {
                            return e.isBB
                        });
                    if (!t) return fe(fe({}, n), {}, {
                        boosted: e,
                        useCompactSimpleBoost: r && 0 === i.length
                    });
                    var d = null == e ? void 0 : e.filter(function(e) {
                        return !e.isBB
                    });
                    return fe(fe({}, n), {}, {
                        boosted: d,
                        bbBoosted: i,
                        useCompactSimpleBoost: !0
                    })
                },
                Be = function(e) {
                    var o = (0, P.useContext)(ce.BoostedPopularCounterContext),
                        t = o.popularityCounterThreshold,
                        r = o.popularityIconThreshold,
                        n = null != e ? e : 0,
                        i = null != t ? t : 0,
                        d = null != r ? r : 0,
                        s = d > 0,
                        l = i > 0;
                    return {
                        betCountValue: n,
                        showCounter: l && n > i,
                        showIcon: s && n > d,
                        isPopularityFeatureActive: s || l
                    }
                },
                Oe = t(131),
                ve = t(33220);

            function xe(e) {
                return xe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, xe(e)
            }

            function we(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function je(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != xe(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != xe(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == xe(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var Se = function(e) {
                    var o, t, r = e.data,
                        n = e.eventId,
                        i = r.odds,
                        d = r.price,
                        s = r.boostInfo,
                        l = r.id,
                        a = r.isBB,
                        c = function(e) {
                            for (var o = 1; o < arguments.length; o++) {
                                var t = null != arguments[o] ? arguments[o] : {};
                                o % 2 ? we(Object(t), !0).forEach(function(o) {
                                    je(e, o, t[o])
                                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : we(Object(t)).forEach(function(o) {
                                    Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                                })
                            }
                            return e
                        }({}, null === (o = i[0]) || void 0 === o ? void 0 : o.odd);
                    return a && (c.price = d, c.bbOdds = i, c.boostInfo = s, c.id = !s && n ? n : l), {
                        odd: c,
                        market: null === (t = i[0]) || void 0 === t ? void 0 : t.market,
                        variant: s ? void 0 : k.TF.OddValueOnly,
                        boostedVariant: s ? k.Pz.Boosted : void 0
                    }
                },
                Ce = t(33673),
                Pe = function(e) {
                    var o = e.className,
                        t = (0, Ce.Bp)().imageBucket,
                        r = X.V.icons.useSnap().boost;
                    return r ? (0, p.jsx)("img", {
                        className: o,
                        height: 16,
                        src: "".concat(t).concat(r),
                        loading: "lazy",
                        alt: "boosted odds"
                    }) : (0, p.jsx)(B.Jg, {
                        iconName: "BoostedOdds",
                        className: o
                    })
                },
                ke = t(90550),
                Te = (0, i.Ay)(Oe.HO).withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsScroller",
                    componentId: "sc-14jw0hs-0"
                })(["overflow:hidden;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var o = e.theme,
                        t = e.slideWidth,
                        r = e.maxSlideWidth,
                        n = o.preset,
                        s = n.BoostedOddsBox,
                        l = n.BoostedOddsList,
                        a = n.BoostedOddsCarouselControls,
                        c = n.BoostedOddsCarouselControlsHovered,
                        u = n.BoostedOddsCarouselControlsDot,
                        p = n.BoostedOddsCarouselControlsDotSelected;
                    return (0, i.AH)(["&[data-with-background='true']{", "{", " ", " background:", ";}}", "{grid-gap:", ";}", "{display:grid;align-items:stretch;align-self:stretch;", "}", "{", "}", "{background:", ";&[data-selected='true']{background:", ";}", "}"], Oe.ex, d.se.getPaddingStyles(l), d.se.getBorderStyles(l), null == l ? void 0 : l.background, Oe.sA, (0, d.o$)(null == l ? void 0 : l.spacing), Oe.UH, (0, d.J1)(t || (null == s ? void 0 : s.width) || 250, r), Oe.sb, (0, Oe.a8)(a, c), Oe.cL, null == u ? void 0 : u.background, null == p ? void 0 : p.background, d.se.getBorderRadiusStyle(null == u ? void 0 : u.borderRadius))
                }),
                Ie = (0, i.Ay)(Pe).withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsHeaderIcon",
                    componentId: "sc-14jw0hs-1"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsHeader;
                    return (0, i.AH)(["height:16px;color:", ";"], null == o ? void 0 : o.iconColor)
                }),
                De = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBox",
                    componentId: "sc-14jw0hs-2"
                })(["display:grid;overflow:hidden;gap:6px;", ""], function(e) {
                    var o, t, r, n, s = e.theme,
                        l = e.type,
                        a = e.withOverride,
                        c = e.$backgroundImage,
                        u = s.preset,
                        p = u.BoostedOddsBox,
                        y = u.BoostedOddsBoxGold,
                        f = u.BoostedOddsBoxZero,
                        m = u.BoostedOddsBoxBasic,
                        b = c ? "url(".concat(c, ")") : null == p ? void 0 : p.backgroundImage;
                    return (0, i.AH)(["box-shadow:", ";", ";", ";", ";"], null == p ? void 0 : p.boxShadow, d.se.getBorderStyles(p), d.se.getBackgroundImageStyles(b, null == p ? void 0 : p.background), !a && l && (r = (o = {
                        property: l,
                        tokens: {
                            gold: y,
                            zero: f,
                            basic: m
                        }
                    }).property, n = o.tokens, (0, i.AH)(["border-color:", ";"], null === (t = (0, d.dF)({
                        tokens: n,
                        property: r
                    })) || void 0 === t ? void 0 : t.borderColor)))
                }),
                Ae = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxWrapper",
                    componentId: "sc-14jw0hs-3"
                })(["display:grid;&[data-show-event='true']{grid-template-rows:max-content max-content max-content;}", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsBox;
                    return (0, i.AH)(["", ";gap:", ";&[data-show-tipster='true']{padding-top:0;}"], d.se.getPaddingStyles(o), (0, d.o$)(null == o ? void 0 : o.spacing))
                }),
                We = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxHeader",
                    componentId: "sc-14jw0hs-4"
                })(["display:grid;grid-auto-flow:column;justify-content:space-between;align-items:center;align-content:start;gap:8px;"]),
                Ne = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxHeaderStart",
                    componentId: "sc-14jw0hs-5"
                })(["display:grid;grid-auto-flow:column;align-items:center;gap:8px;"]),
                _e = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxHeaderCountContainer",
                    componentId: "sc-14jw0hs-6"
                })(["display:grid;grid-auto-flow:column;align-items:center;", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsCount;
                    return (0, i.AH)(["", ";grid-gap:", ";"], d.se.getPaddingStyles(o), (0, d.o$)(null == o ? void 0 : o.spacing))
                }),
                He = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxHeaderCount",
                    componentId: "sc-14jw0hs-7"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsCount;
                    return (0, i.AH)(["", ";", ""], d.se.getTextStyles(o), d.se.getClippedTextStyles())
                }),
                Fe = i.Ay.img.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxHeaderCountIcon",
                    componentId: "sc-14jw0hs-8"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsCount;
                    return (0, i.AH)(["", ""], d.se.getSizeStyles({
                        width: null == o ? void 0 : o.iconWidth,
                        height: null == o ? void 0 : o.iconHeight
                    }))
                }),
                Ee = (0, i.Ay)(B.Jg).withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxHeaderCountDefaultIcon",
                    componentId: "sc-14jw0hs-9"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsCount;
                    return (0, i.AH)(["", ";color:", ";"], d.se.getSizeStyles({
                        width: null == o ? void 0 : o.iconWidth,
                        height: null == o ? void 0 : o.iconHeight
                    }), null == o ? void 0 : o.iconColor)
                }),
                ze = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxTimer",
                    componentId: "sc-14jw0hs-10"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsTimer;
                    return (0, i.AH)(["", ";", ";", ";border-color:", ";background:", ";color:", ";"], d.se.getPaddingStyles(o), d.se.getBorderStyles(o), d.se.getFontStyles(null == o ? void 0 : o.font), null == o ? void 0 : o.borderColor, null == o ? void 0 : o.background, null == o ? void 0 : o.color)
                }),
                Le = (0, i.Ay)(ve.Z$).withConfig({
                    displayName: "BoostedOddsstyled__SportIconWrapper",
                    componentId: "sc-14jw0hs-11"
                })(["width:16px;height:16px;", ""], function(e) {
                    var o = e.theme.preset,
                        t = o.BoostedOddsBox,
                        r = o.BoostedOddsBoxSportIcon;
                    return (0, i.AH)(["", ""], (0, ve.RX)(null != r ? r : t))
                }),
                Re = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxChampionshipContainer",
                    componentId: "sc-14jw0hs-12"
                })(["display:grid;grid-template-columns:auto max-content;justify-content:space-between;align-items:center;"]),
                Ve = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxEventContainer",
                    componentId: "sc-14jw0hs-13"
                })(["display:grid;grid-template-columns:1fr max-content;justify-content:space-between;align-items:center;"]),
                Me = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxChampionship",
                    componentId: "sc-14jw0hs-14"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsBoxChampionship;
                    return (0, i.AH)(["", " ", ";"], d.se.getClippedTextStyles(), d.se.getTextStyles(o))
                }),
                Ke = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxTime",
                    componentId: "sc-14jw0hs-15"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsBoxDateTime;
                    return (0, i.AH)(["", ";"], d.se.getTextStyles(o))
                }),
                $e = function() {
                    return (0, i.AH)(["display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-overflow:ellipsis;"])
                },
                qe = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxEvent",
                    componentId: "sc-14jw0hs-16"
                })(["", " ", ""], $e(), function(e) {
                    var o = e.theme.preset.BoostedOddsBoxCompetitor;
                    return (0, i.AH)(["", ";"], d.se.getTextStyles(o))
                }),
                Ge = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxLive",
                    componentId: "sc-14jw0hs-17"
                })(["display:grid;grid-template-columns:max-content auto;grid-gap:8px;align-items:center;"]),
                Ze = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxLiveTime",
                    componentId: "sc-14jw0hs-18"
                })(["", ""], function(e) {
                    var o = e.theme.preset.EventBoxLiveTime;
                    return (0, i.AH)(["", " ", ""], d.se.getClippedTextStyles(), d.se.getTextStyles(o))
                }),
                Je = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxMarket",
                    componentId: "sc-14jw0hs-19"
                })(["", ";", ""], $e(), function(e) {
                    var o = e.theme.preset.BoostedOddsBoxMarket;
                    return (0, i.AH)(["", ";"], d.se.getTextStyles(o))
                }),
                Ue = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxSelection",
                    componentId: "sc-14jw0hs-20"
                })(["", " ", ""], $e(), function(e) {
                    var o = e.theme.preset.BoostedOddsBoxOdd;
                    return (0, i.AH)(["", ";"], d.se.getTextStyles(o))
                }),
                Qe = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxCompact",
                    componentId: "sc-14jw0hs-21"
                })(["display:grid;grid-gap:6px;align-content:space-between;"]),
                Xe = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxInfo",
                    componentId: "sc-14jw0hs-22"
                })(["display:grid;gap:8px;grid-template-columns:1fr max-content;align-items:center;"]),
                Ye = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxCompactMarket",
                    componentId: "sc-14jw0hs-23"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsBoxMarket;
                    return (0, i.AH)(["", ";", ";"], $e(), d.se.getTextStyles(o))
                }),
                eo = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddsBoxCompactSelection",
                    componentId: "sc-14jw0hs-24"
                })(["", ""], function(e) {
                    var o = e.theme.preset.BoostedOddsBoxOdd;
                    return (0, i.AH)(["", " ", ";"], d.se.getClippedTextStyles(), d.se.getTextStyles(o))
                }),
                oo = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BoostedOddBoxContainer",
                    componentId: "sc-14jw0hs-25"
                })(["display:grid;justify-items:stretch;align-self:end;"]),
                to = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BBBoostedOddsContainer",
                    componentId: "sc-14jw0hs-26"
                })(["display:grid;align-content:start;gap:4px;"]),
                ro = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BBBoostedOddInfo",
                    componentId: "sc-14jw0hs-27"
                })(["display:grid;grid-template-columns:1fr;align-items:center;position:relative;", ""], function(e) {
                    var o = e.theme.preset.BetSelectionBoxBetBuilder,
                        t = "8px";
                    return (0, i.AH)(["padding-inline-start:calc(", " + 6px);&::before{content:'';position:absolute;", " background:", ";border-radius:50%;}&:not(:last-child)::after{content:'';position:absolute;top:calc(100% / 2 + 5px);height:calc(100% - 6px);inset-inline-start:4px;border-radius:2px;width:2px;background:", ";", ";}"], t, d.se.getSizeStyles({
                        width: t,
                        height: t
                    }), null == o ? void 0 : o.borderColor, null == o ? void 0 : o.borderColor, "rtl" === ke.i.direction ? (0, i.AH)(["transform:translateX(50%);"]) : (0, i.AH)(["transform:translateX(-50%);"]))
                }),
                no = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BBBoostedOverflowContainer",
                    componentId: "sc-14jw0hs-28"
                })(["display:flex;align-items:center;", ";"], d.se.getFadedTextStyles("rtl" === ke.i.direction)),
                io = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BBBoostedMarketName",
                    componentId: "sc-14jw0hs-29"
                })(["", ""], function(e) {
                    var o = e.theme.preset,
                        t = o.BoostedOddsBBMarket,
                        r = o.BoostedOddsBoxMarket;
                    return t ? (0, i.AH)(["text-transform:", ";color:", ";", ";"], null == t ? void 0 : t.textTransform, null == t ? void 0 : t.color, d.se.getFontStyles(null == t ? void 0 : t.font)) : (0, i.AH)(["", ";"], d.se.getTextStyles(r))
                }),
                so = i.Ay.div.withConfig({
                    displayName: "BoostedOddsstyled__BBBoostedOddName",
                    componentId: "sc-14jw0hs-30"
                })(["", ""], function(e) {
                    var o = e.theme.preset,
                        t = o.BoostedOddsBBOdd,
                        r = o.BoostedOddsBoxMarket;
                    return t ? (0, i.AH)(["text-transform:", ";color:", ";", ";"], null == t ? void 0 : t.textTransform, null == t ? void 0 : t.color, d.se.getFontStyles(null == t ? void 0 : t.font)) : (0, i.AH)(["", ";"], d.se.getTextStyles(r))
                }),
                lo = function(e) {
                    var o = e.boostInfo,
                        t = function(e) {
                            var o = e.boostInfo,
                                t = be((0, P.useState)((0, N.DU)(null == o ? void 0 : o.endDate)), 2),
                                r = t[0],
                                n = t[1],
                                i = (0, P.useRef)(null);
                            return (0, P.useEffect)(function() {
                                return null != o && o.isLimitedTime && (0, N.VW)(o.endDate) > 0 && (i.current = window.setInterval(function() {
                                        (0, N.VW)(o.endDate) <= 0 && i.current && window.clearInterval(i.current), n((0, N.DU)(o.endDate))
                                    }, 1e3)),
                                    function() {
                                        i.current && window.clearInterval(i.current)
                                    }
                            }, [o]), {
                                time: r
                            }
                        }({
                            boostInfo: o
                        }),
                        r = t.time;
                    return o.isLimitedTime && (0, N.VW)(o.endDate) > 0 ? (0, p.jsx)(ze, {
                        children: r
                    }) : null
                },
                ao = t(13087),
                co = t(52256),
                uo = t(27322),
                po = t(29269);

            function yo(e) {
                return yo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, yo(e)
            }

            function fo(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function mo(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? fo(Object(t), !0).forEach(function(o) {
                        bo(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : fo(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function bo(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != yo(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != yo(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == yo(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var go = function(e) {
                    var o = e.isBetOfTheDay,
                        t = e.isWelcome,
                        r = e.isNonBoost,
                        n = e.children;
                    return t ? (0, p.jsx)(ho, {
                        type: "Welcome",
                        children: n
                    }) : o ? (0, p.jsx)(ho, {
                        type: "BOTD",
                        children: n
                    }) : r ? (0, p.jsx)(ho, {
                        type: "NonBoost",
                        children: n
                    }) : n
                },
                ho = function(e) {
                    var o = e.type,
                        t = e.children,
                        r = (0, P.useContext)(i.Dx),
                        n = function(e) {
                            var t = e.boostedOdds,
                                n = e.welcome,
                                i = e.botd;
                            return (0, po.YW)(o).with("Welcome", function() {
                                return mo(mo({}, r.preset[t]), r.preset[n])
                            }).with("BOTD", function() {
                                return mo(mo({}, r.preset[t]), r.preset[i])
                            }).otherwise(function() {
                                return r.preset[t]
                            })
                        },
                        d = mo(mo({}, r), {}, {
                            preset: mo(mo({}, r.preset), {}, {
                                BoostedOddsBox: n({
                                    boostedOdds: "BoostedOddsBox",
                                    welcome: "BoostedOddsWelcomeBox",
                                    botd: "BoostedOddsBOTDBox"
                                }),
                                BoostedOddsBoxChampionship: n({
                                    boostedOdds: "BoostedOddsBoxChampionship",
                                    welcome: "BoostedOddsWelcomeBoxChampionship",
                                    botd: "BoostedOddsBOTDBoxChampionship"
                                }),
                                BoostedOddsBoxDateTime: n({
                                    boostedOdds: "BoostedOddsBoxDateTime",
                                    welcome: "BoostedOddsWelcomeBoxDateTime",
                                    botd: "BoostedOddsBOTDBoxDateTime"
                                }),
                                BoostedOddsBoxCompetitor: n({
                                    boostedOdds: "BoostedOddsBoxCompetitor",
                                    welcome: "BoostedOddsWelcomeBoxCompetitor",
                                    botd: "BoostedOddsBOTDBoxCompetitor"
                                }),
                                BoostedOddsBoxMarket: n({
                                    boostedOdds: "BoostedOddsBoxMarket",
                                    welcome: "BoostedOddsWelcomeBoxMarket",
                                    botd: "BoostedOddsBOTDBoxMarket"
                                }),
                                BoostedOddsBoxOdd: n({
                                    boostedOdds: "BoostedOddsBoxOdd",
                                    welcome: "BoostedOddsWelcomeBoxOdd",
                                    botd: "BoostedOddsBOTDBoxOdd"
                                }),
                                BoostedOddsBoxSportIcon: n({
                                    boostedOdds: "BoostedOddsBoxSportIcon",
                                    welcome: "BoostedOddsWelcomeBoxSportIcon",
                                    botd: "BoostedOddsBOTDBoxSportIcon"
                                }),
                                BoostedOddsTimer: n({
                                    boostedOdds: "BoostedOddsTimer",
                                    welcome: "BoostedOddsWelcomeTimer",
                                    botd: "BoostedOddsBOTDTimer"
                                }),
                                OddBoxValueOnly: r.preset.OddBoxBoosted,
                                OddBoxValueOnlySelected: r.preset.OddBoxBoostedSelected
                            })
                        });
                    return (0, p.jsx)(i.NP, {
                        theme: d,
                        children: t
                    })
                };

            function Bo(e, o) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, o) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var r, n, i, d, s = [],
                            l = !0,
                            a = !1;
                        try {
                            if (i = (t = t.call(e)).next, 0 === o) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(t)).done) && (s.push(r.value), s.length !== o); l = !0);
                        } catch (e) {
                            a = !0, n = e
                        } finally {
                            try {
                                if (!l && null != t.return && (d = t.return(), Object(d) !== d)) return
                            } finally {
                                if (a) throw n
                            }
                        }
                        return s
                    }
                }(e, o) || function(e, o) {
                    if (e) {
                        if ("string" == typeof e) return Oo(e, o);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Oo(e, o) : void 0
                    }
                }(e, o) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Oo(e, o) {
                (null == o || o > e.length) && (o = e.length);
                for (var t = 0, r = Array(o); t < o; t++) r[t] = e[t];
                return r
            }
            var vo = function() {
                    var e = Bo((0, P.useState)(!1), 2),
                        o = e[0],
                        t = e[1],
                        r = X.V.options.useOptions("iconOverrideOptions");
                    return (null == r ? void 0 : r.iconName.boostedPopularIcon) && !o ? (0, p.jsx)(Fe, {
                        src: r.iconName.boostedPopularIcon,
                        loading: "lazy",
                        alt: "boostedPopular",
                        onError: function() {
                            return t(!0)
                        }
                    }) : (0, p.jsx)(Ee, {
                        iconName: "CampaignBonus"
                    })
                },
                xo = t(17209),
                wo = function(e) {
                    var o = e.betCount,
                        t = Be(o),
                        r = t.betCountValue,
                        n = t.showCounter,
                        i = t.showIcon,
                        d = (0, xo.WD)().translate,
                        s = i ? r : "".concat(r, " ").concat(d("BoostedOddsPopularityCounter"));
                    return n || i ? (0, p.jsxs)(_e, {
                        children: [i ? (0, p.jsx)(vo, {}) : null, n ? (0, p.jsx)(He, {
                            children: s
                        }) : null]
                    }) : null
                };

            function jo(e) {
                return jo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, jo(e)
            }

            function So(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function Co(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? So(Object(t), !0).forEach(function(o) {
                        Po(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : So(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function Po(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != jo(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != jo(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == jo(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var ko = function(e) {
                    var o, t, n, i = e.onSelect,
                        d = e.data,
                        s = e.event,
                        l = e.sport,
                        a = e.championship,
                        c = e.children,
                        u = e.isCompact,
                        f = e.showBBIndicator,
                        m = e.backgroundUrl,
                        b = e.eventId,
                        g = e.betCount,
                        h = d.tipster,
                        B = d.boostInfo,
                        O = d.isBB,
                        v = d.odds,
                        x = Be(null != g ? g : 0),
                        w = x.showIcon,
                        j = x.showCounter,
                        S = X.V.options.useOptions("offerOptions"),
                        C = (0, co.xQ)(null == h ? void 0 : h.background, k.bR.FullCard),
                        P = Se({
                            data: d,
                            eventId: null !== (o = null == s ? void 0 : s.id) && void 0 !== o ? o : b
                        }),
                        T = (null == B ? void 0 : B.isBetOfTheDay) || (null == B ? void 0 : B.isWelcome),
                        I = T && m,
                        D = O && f,
                        A = (l || D || B) && !h,
                        W = j || w;
                    return (0, p.jsx)(go, {
                        isWelcome: null == B ? void 0 : B.isWelcome,
                        isBetOfTheDay: null == B ? void 0 : B.isBetOfTheDay,
                        isNonBoost: !B,
                        children: (0, p.jsxs)(De, {
                            type: null == B ? void 0 : B.property,
                            $backgroundImage: I || C,
                            withOverride: Boolean(T),
                            onClick: i,
                            children: [h ? (0, p.jsx)(co.I0, Co({
                                showBackground: !I
                            }, h)) : null, (0, p.jsxs)(Ae, {
                                "data-show-tipster": Boolean(h),
                                "data-show-event": Boolean(s),
                                children: [A ? (0, p.jsxs)(We, {
                                    children: [(0, p.jsxs)(Ne, {
                                        children: [l ? (0, p.jsx)(Le, {
                                            children: (0, p.jsx)(ve.kT, {
                                                iconName: null == l ? void 0 : l.iconName,
                                                sportId: null == l ? void 0 : l.id
                                            })
                                        }) : null, D ? (0, p.jsx)(uo.Hp, {
                                            offer: {
                                                type: r.p4R.BetBuilder
                                            },
                                            showDescription: !0,
                                            offerOptions: S
                                        }) : null, B ? (0, p.jsx)(y, Co({}, B)) : null]
                                    }), !W && B ? (0, p.jsx)(lo, {
                                        boostInfo: B
                                    }) : null, g && W ? (0, p.jsx)(wo, {
                                        betCount: g
                                    }) : null]
                                }) : null, s ? (0, p.jsxs)(p.Fragment, {
                                    children: [(0, p.jsxs)(Re, {
                                        children: [(0, p.jsx)(Me, {
                                            children: null !== (t = null == a ? void 0 : a.name) && void 0 !== t ? t : ""
                                        }), (0, p.jsx)(Ke, {
                                            children: (0, N.po)(null !== (n = null == s ? void 0 : s.startDate) && void 0 !== n ? n : "", k.nY.DayMonthTime)
                                        })]
                                    }), (0, p.jsxs)(Ve, {
                                        children: [(0, p.jsx)(qe, {
                                            children: null == s ? void 0 : s.name
                                        }), s && "liveTime" in s ? (0, p.jsxs)(Ge, {
                                            children: [(0, p.jsx)(ao.mK, {}), (0, p.jsx)(Ze, {
                                                children: s.liveTime
                                            })]
                                        }) : null]
                                    })]
                                }) : null, (0, p.jsx)(To, {
                                    odds: v,
                                    isBB: O,
                                    isCompact: u,
                                    eventType: null == s ? void 0 : s.et,
                                    children: (0, p.jsx)(oo, {
                                        children: c(P)
                                    })
                                })]
                            })]
                        })
                    })
                },
                To = function(e) {
                    var o = e.odds,
                        t = e.isCompact,
                        n = e.isBB,
                        i = e.children,
                        d = e.eventType;
                    if (n) return (0, p.jsxs)(P.Fragment, {
                        children: [(0, p.jsx)(to, {
                            children: o.map(function(e) {
                                var o = e.odd,
                                    t = e.market;
                                return (0, p.jsx)(ro, {
                                    children: (0, p.jsxs)(no, {
                                        children: [(0, p.jsxs)(so, {
                                            children: [null == o ? void 0 : o.name, " -\xa0"]
                                        }), (0, p.jsx)(io, {
                                            children: null == t ? void 0 : t.name
                                        })]
                                    })
                                }, null == o ? void 0 : o.id)
                            })
                        }), i]
                    });
                    var s = o[0],
                        l = s.odd,
                        a = s.market;
                    return t ? (0, p.jsxs)(Qe, {
                        children: [d !== r.wfL.Outright ? (0, p.jsx)(Ye, {
                            children: a.name
                        }) : null, (0, p.jsxs)(Xe, {
                            children: [(0, p.jsx)(eo, {
                                children: l.name
                            }), i]
                        })]
                    }) : (0, p.jsxs)(P.Fragment, {
                        children: [d !== r.wfL.Outright ? (0, p.jsx)(Je, {
                            children: a.name
                        }) : null, (0, p.jsx)(Ue, {
                            children: l.name
                        }), i]
                    })
                };

            function Io(e) {
                return Io = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Io(e)
            }

            function Do(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function Ao(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? Do(Object(t), !0).forEach(function(o) {
                        Wo(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Do(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function Wo(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != Io(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != Io(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Io(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var No = function(e) {
                var o = e.onSelect,
                    t = e.betCards,
                    r = e.children,
                    n = e.withBackground,
                    i = e.eventId,
                    d = he(t),
                    s = d.boosted,
                    l = d.bbBoosted,
                    a = d.useCompactSimpleBoost,
                    c = d.scrollerCompactSlideWidth,
                    u = d.scrollerSlideWidth,
                    y = d.scrollerControls,
                    f = d.showBBIndicator,
                    m = d.scrollerMaxSlideWidth,
                    b = (0, P.useContext)(A.ws);
                return (0, p.jsxs)(A.ws.Provider, {
                    value: Ao(Ao({}, b), {}, {
                        scrollerControls: y
                    }),
                    children: [null != s && s.length ? (0, p.jsx)(Te, {
                        "data-with-background": n,
                        maxSlideWidth: m,
                        slideWidth: a ? c : u,
                        children: s.map(function(e) {
                            return (0, p.jsx)(ko, {
                                data: e,
                                showBBIndicator: f,
                                isCompact: a,
                                onSelect: o,
                                eventId: i,
                                children: r
                            }, e.id)
                        })
                    }) : null, null != l && l.length ? (0, p.jsx)(Te, {
                        "data-with-background": n,
                        slideWidth: u,
                        maxSlideWidth: m,
                        children: l.map(function(e) {
                            return (0, p.jsx)(ko, {
                                showBBIndicator: f,
                                onSelect: o,
                                data: e,
                                eventId: i,
                                children: r
                            }, e.id)
                        })
                    }) : null]
                })
            };

            function _o(e) {
                return _o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, _o(e)
            }

            function Ho(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function Fo(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? Ho(Object(t), !0).forEach(function(o) {
                        Eo(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Ho(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function Eo(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != _o(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != _o(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == _o(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var zo = function(e, o) {
                return {
                    BoostedOdds: Fo({
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: 2 * e.shape.borderRadius,
                        background: "unset",
                        spacing: e.spacing()
                    }, o.BoostedOdds),
                    BoostedOddsList: Fo({
                        borderRadius: 1.5 * e.shape.borderRadius,
                        spacing: e.spacing(),
                        borderWidth: 1,
                        borderColor: "rgba(0, 0, 0, 0.1)",
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(),
                        background: "unset"
                    }, o.BoostedOddsList),
                    BoostedOddsHeader: Fo({
                        font: [e.typography.fontFamily, "18px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "capitalize",
                        background: "#29B271",
                        color: e.palette.common.white,
                        iconColor: e.palette.common.white,
                        borderRadius: e.shape.borderRadius
                    }, o.BoostedOddsHeader),
                    BoostedOddsBox: Fo({
                        width: "320px",
                        spacing: e.spacing(1.25),
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: "0 0 0 2px",
                        borderColor: "unset",
                        background: e.palette.background.default,
                        boxShadow: "unset",
                        textTransform: "unset",
                        iconColor: "rgba(0, 0, 0, 0.87)"
                    }, o.BoostedOddsBox),
                    BoostedOddsBoxSportIcon: Fo({
                        iconColor: "rgba(0, 0, 0, 0.87)"
                    }, o.BoostedOddsBoxSportIcon),
                    BoostedOddsBoxOdd: Fo({
                        color: "rgba(0, 0, 0, 0.87)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBoxOdd),
                    BoostedOddsBoxMarket: Fo({
                        color: "rgba(0, 0, 0, 0.54)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBoxMarket),
                    BoostedOddsBoxCompetitor: Fo({
                        color: "rgba(0, 0, 0, 0.87)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBoxCompetitor),
                    BoostedOddsBoxDateTime: Fo({
                        color: "rgba(0, 0, 0, 0.87)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBoxDateTime),
                    BoostedOddsBoxChampionship: Fo({
                        color: "rgba(0, 0, 0, 0.54)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBoxChampionship),
                    BoostedOddsBoxZero: Fo({
                        borderColor: "#FB3F3F",
                        iconColor: "#FB3F3F"
                    }, o.BoostedOddsBoxZero),
                    BoostedOddsBoxBasic: Fo({
                        borderColor: "#2196F3",
                        iconColor: "#06AD49"
                    }, o.BoostedOddsBoxBasic),
                    BoostedOddsBoxGold: Fo({
                        borderColor: "#F5B000",
                        iconColor: "#F5B000"
                    }, o.BoostedOddsBoxGold),
                    BoostedOddsBoxBOTD: Fo({
                        borderColor: "#FB3F3F",
                        iconColor: "#FB3F3F"
                    }, o.BoostedOddsBoxBOTD),
                    BoostedOddsBoxWelcome: {
                        borderColor: "#ad0678",
                        iconColor: "#ad0678"
                    },
                    BoostedOddsBOTDBoxSportIcon: Fo({
                        iconColor: "rgba(0, 0, 0, 0.87)"
                    }, o.BoostedOddsBOTDBoxSportIcon),
                    BoostedOddsBOTDBox: Fo({
                        width: "320px",
                        spacing: e.spacing(),
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: "0 0 0 2px",
                        borderColor: "unset",
                        background: e.palette.background.paper,
                        boxShadow: "unset",
                        textTransform: "unset",
                        iconColor: "rgba(0, 0, 0, 0.87)"
                    }, o.BoostedOddsBOTDBox),
                    BoostedOddsBOTDBoxOdd: Fo({
                        color: "white",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBOTDBoxOdd),
                    BoostedOddsBOTDBoxMarket: Fo({
                        color: "white",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBOTDBoxMarket),
                    BoostedOddsBOTDBoxCompetitor: Fo({
                        color: "#67FBB3",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBOTDBoxCompetitor),
                    BoostedOddsBOTDBoxDateTime: Fo({
                        color: "#67FBB3",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBOTDBoxDateTime),
                    BoostedOddsBOTDBoxChampionship: Fo({
                        color: "#67FBB3",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsBOTDBoxChampionship),
                    BoostedOddsTimer: Fo({
                        paddingVertical: e.spacing(.25),
                        paddingHorizontal: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: "1px",
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        borderColor: "#2744A380",
                        background: "transparent",
                        color: "#2744A3"
                    }, o.BoostedOddsTimer),
                    BoostedOddsCount: Fo({
                        color: "#FB3434",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsCount),
                    BoostedOddsBOTDTimer: Fo({
                        paddingVertical: e.spacing(.25),
                        paddingHorizontal: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: "1px",
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        borderColor: "white",
                        background: "transparent",
                        color: "white"
                    }, o.BoostedOddsBOTDTimer),
                    BoostedOddsEventBoxTimer: Fo({
                        paddingVertical: e.spacing(.25),
                        paddingHorizontal: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: "1px",
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        borderColor: e.palette.info.main,
                        background: "transparent",
                        color: e.palette.text.hint
                    }, o.BoostedOddsEventBoxTimer),
                    BoostedOddsEventBoxTimerSelected: Fo({
                        paddingVertical: e.spacing(.25),
                        paddingHorizontal: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: "1px",
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        borderColor: e.palette.info.main,
                        background: e.palette.info.main,
                        color: e.palette.text.hint
                    }, o.BoostedOddsEventBoxTimer),
                    BoostedOddsCarouselControls: Fo({
                        borderRadius: "50%",
                        borderColor: "unset",
                        borderWidth: 0,
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        height: 32,
                        width: 32
                    }, o.BoostedOddsCarouselControls),
                    BoostedOddsCarouselControlsHovered: Fo({
                        background: e.palette.primary.main,
                        color: e.palette.text.primary
                    }, o.BoostedOddsCarouselControlsHovered),
                    BoostedOddsCarouselControlsDot: Fo({
                        background: e.palette.grey.A100,
                        borderRadius: 10
                    }, o.BoostedOddsCarouselControlsDot),
                    BoostedOddsCarouselControlsDotSelected: Fo({
                        background: e.palette.primary.main
                    }, o.BoostedOddsCarouselControlsDotSelected),
                    BoostedOddsBBMarket: Fo({
                        textTransform: "none",
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        color: "rgba(0, 0, 0, 0.54)"
                    }, o.BoostedOddsBBMarket),
                    BoostedOddsBBOdd: Fo({
                        textTransform: "none",
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        color: "rgba(0, 0, 0, 0.87)"
                    }, o.BoostedOddsBBOdd),
                    BoostedOddsWelcomeBox: Fo({
                        width: "320px",
                        spacing: e.spacing(),
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: "0 0 0 2px",
                        borderColor: "unset",
                        background: e.palette.background.paper,
                        boxShadow: "unset",
                        textTransform: "unset",
                        iconColor: "rgba(0, 0, 0, 0.87)"
                    }, o.BoostedOddsWelcomeBox),
                    BoostedOddsWelcomeBoxOdd: Fo({
                        color: "rgba(0, 0, 0, 0.77)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsWelcomeBoxOdd),
                    BoostedOddsWelcomeBoxMarket: Fo({
                        color: "rgba(0, 0, 0, 0.77)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsWelcomeBoxMarket),
                    BoostedOddsWelcomeBoxCompetitor: Fo({
                        color: "yellow",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsWelcomeBoxCompetitor),
                    BoostedOddsWelcomeBoxDateTime: Fo({
                        color: "rgba(0, 0, 0, 0.77)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsWelcomeBoxDateTime),
                    BoostedOddsWelcomeBoxChampionship: Fo({
                        color: "rgba(0, 0, 0, 0.77)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, o.BoostedOddsWelcomeBoxChampionship),
                    BoostedOddsWelcomeBoxSportIcon: Fo({
                        sportIcon: "rgba(0, 0, 0, 0.77)"
                    }, o.BoostedOddsWelcomeBoxSportIcon),
                    BoostedOddsWelcomeTimer: Fo({
                        paddingVertical: e.spacing(.25),
                        paddingHorizontal: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: "1px",
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        borderColor: "white",
                        background: "transparent",
                        color: "white"
                    }, o.BoostedOddsWelcomeTimer)
                }
            }
        },
        52256: (e, o, t) => {
            t.d(o, {
                I0: () => g,
                h4: () => l,
                Vg: () => h,
                dM: () => p,
                rP: () => w,
                xQ: () => m
            });
            var r = t(24662),
                n = t(59349),
                i = t(29269),
                d = t(58999),
                s = t(52554),
                l = r.Ay.div.withConfig({
                    displayName: "Tipsterstyled__TipsterContainer",
                    componentId: "sc-1c5gm3v-0"
                })(["display:grid;grid-template-columns:max-content 1fr;align-items:center;align-self:start;", ""], function(e) {
                    var o, t = e.theme,
                        s = e.url,
                        l = e.showBackground,
                        a = e.$placement,
                        c = t.preset.Tipster,
                        u = (0, i.YW)({
                            url: s,
                            showBackground: l,
                            $placement: a
                        }).with({
                            showBackground: !1,
                            $placement: d.bR.FullCard
                        }, function() {
                            return null
                        }).with({
                            url: i.P.string
                        }, function() {
                            return (0, r.AH)(["background-repeat:no-repeat;background-position:center;background-size:cover;background-image:", ";"], "url(".concat(s, ")"))
                        }).otherwise(function() {
                            return (0, r.AH)(["background:", ""], null == c ? void 0 : c.background)
                        });
                    return (0, r.AH)(["", ";", ";", ";gap:", ";"], u, n.se.getBorderStyles(c), n.se.getPaddingStyles(c), (0, n.o$)(null !== (o = null == c ? void 0 : c.spacing) && void 0 !== o ? o : 8))
                }),
                a = r.Ay.div.withConfig({
                    displayName: "Tipsterstyled__Logo",
                    componentId: "sc-1c5gm3v-1"
                })(["height:100%;width:100%;background-repeat:no-repeat;background-position:center;background-size:contain;background-image:", ";"], function(e) {
                    var o = e.url;
                    return "url(".concat(o, ")")
                }),
                c = r.Ay.div.withConfig({
                    displayName: "Tipsterstyled__TipsterLogoContainer",
                    componentId: "sc-1c5gm3v-2"
                })(["border-radius:50%;display:flex;justify-content:center;align-items:center;place-items:center;overflow:hidden;", ""], function(e) {
                    var o = e.theme.preset.TipsterLogo;
                    return (0, r.AH)(["", " background:", ";", ""], n.se.getBorderStyles(o), null == o ? void 0 : o.background, n.se.getSizeStyles({
                        height: null == o ? void 0 : o.iconHeight,
                        width: null == o ? void 0 : o.iconWidth
                    }))
                }),
                u = (0, r.Ay)(s.Jg).withConfig({
                    displayName: "Tipsterstyled__TipsterLogoPlaceholder",
                    componentId: "sc-1c5gm3v-3"
                })(["height:75%;width:75%;", ""], function(e) {
                    var o = e.theme.preset.TipsterLogo;
                    return (0, r.AH)(["color:", ";"], null == o ? void 0 : o.iconColor)
                }),
                p = r.Ay.div.withConfig({
                    displayName: "Tipsterstyled__TipsterName",
                    componentId: "sc-1c5gm3v-4"
                })(["", ""], function(e) {
                    var o = e.theme.preset.Tipster;
                    return (0, r.AH)(["", ""], n.se.getTextStyles(o))
                }),
                y = t(33673),
                f = t(19100),
                m = function(e, o) {
                    var t = (0, y.Bp)().imageBucket,
                        r = f.V.options.useOptions("boostedOddsOptions"),
                        n = r.tipsterBackground,
                        i = r.tipsterBackgroundPlacement;
                    return o !== (void 0 === i ? d.bR.Header : i) ? null : e && n === d.uv.Image ? "".concat(t).concat(e) : null
                },
                b = t(31085),
                g = function(e) {
                    var o = e.background,
                        t = e.name,
                        r = e.logo,
                        n = e.showBackground,
                        i = m(o, d.bR.Header),
                        s = f.V.options.useOptions("boostedOddsOptions").tipsterBackgroundPlacement;
                    return (0, b.jsxs)(l, {
                        url: i,
                        showBackground: n,
                        $placement: s,
                        children: [(0, b.jsx)(h, {
                            logo: r
                        }), (0, b.jsxs)(p, {
                            children: [" ", t, " "]
                        })]
                    })
                },
                h = function(e) {
                    var o = e.logo,
                        t = (0, y.Bp)().imageBucket,
                        r = o ? "".concat(t).concat(o) : null;
                    return r ? (0, b.jsx)(c, {
                        children: (0, b.jsx)(a, {
                            url: r
                        })
                    }) : (0, b.jsx)(c, {
                        children: (0, b.jsx)(u, {
                            iconName: "LogoPlaceholder"
                        })
                    })
                };

            function B(e) {
                return B = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, B(e)
            }

            function O(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function v(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? O(Object(t), !0).forEach(function(o) {
                        x(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : O(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function x(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != B(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != B(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == B(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var w = function(e, o) {
                return {
                    Tipster: v({
                        textShadow: "rgba(12.8, 12.8, 12.8, 0.8) 0px 0px 5px",
                        font: ["Roboto", 14, "normal", 500, "21px"],
                        color: "white",
                        borderRadius: 0,
                        borderWidth: 0,
                        borderColor: "unset",
                        background: "#2196F3",
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(.5),
                        spacing: e.spacing(1)
                    }, o.Tipster),
                    TipsterLogo: v({
                        background: "silver",
                        iconColor: "yellow",
                        borderColor: "yellow",
                        borderRadius: "50%",
                        borderWidth: 2,
                        iconHeight: 24,
                        iconWidth: 24
                    }, o.TipsterLogo)
                }
            }
        },
        63518: (e, o, t) => {
            t.r(o), t.d(o, {
                BoostedPopularCounterContext: () => ae,
                WBetCardsCarousel: () => le,
                WBetCardsCarouselPropsSchema: () => a,
                default: () => pe
            });
            var r = t(14041),
                n = t(8145),
                i = t(5240),
                d = t(31794),
                s = t(19694),
                l = t(46195),
                a = l.z.object({
                    showHeader: l.z.boolean().default(!0),
                    showTitleCustom: l.z.boolean().default(!1),
                    showBBIndicator: l.z.boolean().default(!0),
                    popularityCounterThreshold: l.z.number().default(0),
                    popularityIconThreshold: l.z.number().default(0),
                    listId: l.z.number().default(0),
                    botdBackground: l.z.string().optional(),
                    variants: s.$f.pick({
                        OddChangeIndicator: !0,
                        LiveIndicator: !0
                    }).optional()
                }).merge(s.lN.omit({
                    resetStrategy: !0
                })).merge(s.kz.pick({
                    scrollerControls: !0,
                    slideWidth: !0,
                    stepSize: !0,
                    snapTo: !0
                })).merge(s.Xn.pick({
                    onEventSelect: !0,
                    onOddSelect: !0
                })).merge(s.bT.pick({
                    sportId: !0
                }).partial()),
                c = t(96486),
                u = t(32808),
                p = t(74331),
                y = t(64968),
                f = t(23020),
                m = t(24662),
                b = t(59349),
                g = t(131),
                h = m.Ay.div.withConfig({
                    displayName: "BetCardsCarouselstyled__BoostedOddsWrapper",
                    componentId: "sc-139rq29-0"
                })(["display:grid;overflow:hidden;", ""], function(e) {
                    var o = e.theme.preset.BoostedOdds;
                    return (0, m.AH)(["grid-gap:", ";background:", ";box-shadow:", ";", ";"], (0, b.o$)(null == o ? void 0 : o.spacing), null == o ? void 0 : o.background, null == O ? void 0 : O.boxShadow, b.se.getBorderStyles(O))
                }),
                B = (0, m.Ay)(g.QE).withConfig({
                    displayName: "BetCardsCarouselstyled__BoostedOddsHeaderOpenIndicator",
                    componentId: "sc-139rq29-1"
                })([""]),
                O = m.Ay.div.withConfig({
                    displayName: "BetCardsCarouselstyled__BoostedOddsHeader",
                    componentId: "sc-139rq29-2"
                })(["display:flex;gap:8px;align-items:center;user-select:none;cursor:pointer;&[data-clickable='true']{cursor:pointer;pointer-events:auto;}", ""], function(e) {
                    var o, t = e.theme.preset.BoostedOddsHeader;
                    return (0, m.AH)(["svg{color:", ";}background:", ";box-shadow:", ";text-shadow:", ";color:", ";text-transform:", ";", ";", ";", ";"], null !== (o = null == t ? void 0 : t.iconColor) && void 0 !== o ? o : null == t ? void 0 : t.color, null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.textShadow, null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, b.se.getPaddingStyles(t), b.se.getFontStyles(null == t ? void 0 : t.font), b.se.getBorderStyles(t))
                }),
                v = m.Ay.div.withConfig({
                    displayName: "BetCardsCarouselstyled__BoostedOddsHeaderTitle",
                    componentId: "sc-139rq29-3"
                })(["flex:1;"]),
                x = t(19100),
                w = t(58999),
                j = t(13983),
                S = t(37498),
                C = t(41591),
                P = t(14661),
                k = t(64349),
                T = t(89168),
                I = t(94204),
                D = t(33673),
                A = t(96099),
                W = t(83674),
                N = t(17266);

            function _(e) {
                return _ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, _(e)
            }

            function H(e, o) {
                for (var t = 0; t < o.length; t++) {
                    var r = o[t];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, F(r.key), r)
                }
            }

            function F(e) {
                var o = function(e, o) {
                    if ("object" != _(e) || !e) return e;
                    var t = e[Symbol.toPrimitive];
                    if (void 0 !== t) {
                        var r = t.call(e, o || "default");
                        if ("object" != _(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === o ? String : Number)(e)
                }(e, "string");
                return "symbol" == _(o) ? o : o + ""
            }

            function E(e, o, t) {
                (function(e, o) {
                    if (o.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
                })(e, o), o.set(e, t)
            }

            function z(e, o) {
                return e.get(L(e, o))
            }

            function L(e, o, t) {
                if ("function" == typeof e ? e === o : e.has(o)) return arguments.length < 3 ? o : t;
                throw new TypeError("Private element is not present on this object")
            }
            var R = function() {
                    return "".concat((0, D.GN)().web, "BetCards/GetBetCards")
                },
                V = new WeakMap,
                M = new WeakMap,
                K = function() {
                    return e = function e(o) {
                        var t, r, n, d = this,
                            s = o.instanceKey;
                        ! function(e, o) {
                            if (!(e instanceof o)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), E(this, V, void 0), E(this, M, (0, T.BX)({
                                data: P.q0.create(),
                                listName: ""
                            })), t = this, r = "betCardsService", n = new k.hd({
                                useValidation: !0,
                                path: R,
                                method: "GET",
                                pollingDelay: 3e4,
                                onResponse: function(e) {
                                    z(M, d).listName = e.name, z(M, d).data = P.q0.mapBoosted(e), d.boostedBetsCounts.fetch((0, i.aE)(e))
                                }
                            }), (r = F(r)) in t ? Object.defineProperty(t, r, {
                                value: n,
                                enumerable: !0,
                                configurable: !0,
                                writable: !0
                            }) : t[r] = n,
                            function(e, o, t) {
                                e.set(L(e, o), t)
                            }(V, this, s), this.boostedBetsCounts = new W.Ht({
                                instanceKey: s
                            })
                    }, (o = [{
                        key: "fetch",
                        value: function(e) {
                            this.betCardsService.fetch(e)
                        }
                    }, {
                        key: "stop",
                        value: function() {
                            this.betCardsService.stop(), this.boostedBetsCounts.stop(), this.clear()
                        }
                    }, {
                        key: "clear",
                        value: function() {
                            z(M, this).data = P.q0.create()
                        }
                    }, {
                        key: "state",
                        get: function() {
                            return z(M, this)
                        }
                    }, {
                        key: "useSnap",
                        value: function() {
                            return (0, I.s)(z(M, this))
                        }
                    }, {
                        key: "useFilteredBoosts",
                        value: function() {
                            var e = this.useSnap().data,
                                o = this.boostedBetsCounts.useSnap().counts,
                                t = N.k.auth.useRegDate();
                            return (0, i.Fy)(e.cards, {
                                regDate: t,
                                counts: o
                            })
                        }
                    }]) && H(e.prototype, o), t && H(e, t), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, o, t
                }(),
                $ = (0, A.r)(K, "BetCardsCarouselStoreContext"),
                q = $.useContextStore,
                G = $.Provider,
                Z = ($.instances, t(83633)),
                J = t(31085);

            function U(e) {
                return U = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, U(e)
            }

            function Q(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function X(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? Q(Object(t), !0).forEach(function(o) {
                        Y(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Q(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function Y(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != U(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != U(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == U(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var ee = function(e) {
                    var o = e.data,
                        t = e.betCard,
                        d = e.botdBackground,
                        s = e.showBBIndicator,
                        l = (0, r.useContext)(n.xu),
                        a = l.onOddSelect,
                        c = l.onEventSelect,
                        u = Array.from(o.events.values()).find(function(e) {
                            return e.marketIds.includes(t.odds[0].market.id)
                        }),
                        p = (0, j.MV)();
                    if (!u) return null;
                    var y = (0, i.Hc)(o.championships, u.champId),
                        m = (0, i.Hc)(o.sports, u.sportId),
                        b = (0, i.Hc)(o.categories, u.catId),
                        g = (0, i.Hc)(o.competitors, u.competitorIds),
                        h = function(e, o) {
                            var r, n = e.odd,
                                i = e.market;
                            if (!u) return null;
                            if (!m) return null;
                            var d = {
                                odd: n,
                                event: u,
                                sport: m,
                                category: b,
                                competitors: g,
                                championship: y,
                                market: i,
                                widgetInfo: p({
                                    tipsterId: null === (r = t.tipster) || void 0 === r ? void 0 : r.id
                                })
                            };
                            Z.Bt.emit("onOddSelected", {
                                selection: d,
                                options: X(X({}, o), {}, {
                                    replaceBB: !n.boostInfo
                                })
                            }), null == a || a(X(X({}, n), {}, {
                                eventId: u.id,
                                champId: null == y ? void 0 : y.id
                            }))
                        },
                        B = q().boostedBetsCounts.useSnap().counts,
                        O = null == B ? void 0 : B[t.id];
                    return m ? (0, J.jsx)(S.w, {
                        value: m,
                        children: (0, J.jsx)(f.XV, {
                            data: t,
                            event: u,
                            sport: m,
                            championship: y,
                            backgroundUrl: d,
                            showBBIndicator: s,
                            onSelect: function() {
                                return u && m && b && y ? void(null == c || c(X(X({}, u), {}, {
                                    event: u,
                                    championships: y && [y],
                                    categories: b && [b],
                                    sport: m
                                }))) : null
                            },
                            betCount: O,
                            children: function(e) {
                                var o = e.market,
                                    r = e.odd;
                                return t.boostInfo ? (0, J.jsx)(f.TA, {
                                    variant: w.Pz.Boosted,
                                    odd: r,
                                    onOddSelect: function(e, t) {
                                        return h({
                                            odd: e,
                                            market: o
                                        }, t)
                                    }
                                }, r.id) : (0, J.jsx)(C.Z9, {
                                    variant: w.TF.OddValueOnly,
                                    odd: r,
                                    onOddSelect: function(e, t) {
                                        return h({
                                            odd: e,
                                            market: o
                                        }, t)
                                    }
                                }, r.id)
                            }
                        })
                    }) : null
                },
                oe = function(e) {
                    var o = e.data,
                        t = e.botdBackground,
                        i = e.showHeader,
                        d = e.showBBIndicator,
                        s = e.title,
                        l = (0, r.useContext)(n.ws).slideWidth,
                        a = x.V.options.useOptions("boostedOddsOptions"),
                        c = a.showHeaderIcon,
                        p = a.scrollerMaxSlideWidth,
                        m = (0, u.fv)(u.qz.BoostedOdds),
                        b = m.isEnabled,
                        g = m.isOpen,
                        w = m.toggle,
                        j = q().useFilteredBoosts();
                    return (0, J.jsxs)(h, {
                        children: [i ? (0, J.jsxs)(O, {
                            "data-clickable": b,
                            onClick: function() {
                                return w(!g)
                            },
                            children: [c ? (0, J.jsx)(f.Jj, {}) : null, (0, J.jsx)(v, {
                                children: s || (0, J.jsx)(y.K, {
                                    messageKey: "boostedOdds"
                                })
                            }), b && (0, J.jsx)(B, {
                                isOpen: g
                            })]
                        }) : null, i && !g && b ? null : (0, J.jsx)(f.$P, {
                            "data-with-background": !0,
                            maxSlideWidth: p,
                            slideWidth: l,
                            children: j.map(function(e) {
                                return (0, J.jsx)(ee, {
                                    data: o,
                                    betCard: e,
                                    botdBackground: t,
                                    showBBIndicator: d
                                }, e.id)
                            })
                        })]
                    })
                },
                te = t(23798);

            function re(e) {
                return re = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, re(e)
            }

            function ne(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    o && (r = r.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function ie(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? ne(Object(t), !0).forEach(function(o) {
                        de(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ne(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function de(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != re(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var r = t.call(e, o || "default");
                            if ("object" != re(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == re(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var se = function(e) {
                    var o = e.sportId,
                        t = e.botdBackground,
                        n = e.showHeader,
                        i = e.showBBIndicator,
                        s = e.expand,
                        l = e.enableExpansion,
                        a = e.listId,
                        c = e.showTitleCustom,
                        p = q(),
                        y = p.useSnap(),
                        f = y.data,
                        m = y.listName;
                    return (0, r.useEffect)(function() {
                        (0, u.KV)(u.qz.BoostedOdds, {
                            expand: s,
                            enableExpansion: l
                        })
                    }, [l, s]), (0, r.useEffect)(function() {
                        return p.fetch({
                                betCardListId: a,
                                sportId: o || 0
                            }),
                            function() {
                                return p.stop()
                            }
                    }, [o, a, p.fetch, p.stop]), (0, r.useEffect)(function() {
                        return function() {
                            return p.stop()
                        }
                    }, [p.stop]), f.cards ? 0 !== f.cards.length ? (0, J.jsx)(oe, {
                        title: c ? m : null,
                        showBBIndicator: i,
                        showHeader: n,
                        data: f,
                        botdBackground: t
                    }) : null : (0, J.jsx)(d.wJ, {})
                },
                le = function(e) {
                    var o = a.safeParse(e);
                    if (!o.success) return (0, i.gT)(o.error.errors, "WBoostedOdds"), null;
                    var t = o.data,
                        r = t.variants,
                        d = t.onEventSelect,
                        s = t.onOddSelect,
                        l = t.scrollerControls,
                        u = t.slideWidth,
                        y = t.stepSize,
                        f = t.snapTo,
                        m = t.listId,
                        b = t.popularityIconThreshold,
                        g = t.popularityCounterThreshold,
                        h = [{
                            type: n.cp.ScrollerOptions,
                            value: {
                                scrollerControls: l,
                                slideWidth: u,
                                stepSize: y,
                                snapTo: f
                            }
                        }, {
                            type: n.cp.SportContentCallbacks,
                            value: {
                                onEventSelect: d,
                                onOddSelect: s
                            }
                        }, {
                            type: n.cp.Variants,
                            value: {
                                variants: r
                            }
                        }, (0, n.Qd)(c.ov, {
                            instanceKey: "BoostedOdds"
                        }), (0, n.Qd)(te.w, {
                            instanceKey: "WBetCardsCarousel"
                        }), (0, n.Qd)(G, {
                            value: {
                                instanceKey: (0, p.Ak)() + m
                            }
                        })];
                    return (0, J.jsx)(n.Lo, {
                        providers: h,
                        children: (0, J.jsx)(ce, {
                            value: {
                                popularityCounterThreshold: g,
                                popularityIconThreshold: b
                            },
                            children: (0, J.jsx)(ue, {
                                children: (0, J.jsx)(se, ie({}, o.data))
                            })
                        })
                    })
                },
                ae = (0, r.createContext)({}),
                ce = ae.Provider,
                ue = function(e) {
                    var o = e.children,
                        t = q();
                    return (0, J.jsx)(W.kF, {
                        value: {
                            store: t.boostedBetsCounts
                        },
                        children: o
                    })
                };
            const pe = le
        }
    }
]);