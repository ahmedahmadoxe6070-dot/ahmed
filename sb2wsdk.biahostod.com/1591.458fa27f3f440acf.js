"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [1591], {
        31348: (e, o, t) => {
            t.d(o, {
                e: () => i,
                W: () => l
            });
            var n = t(38089),
                r = t(56493),
                i = {
                    oddBox: .3,
                    betSlip: .3,
                    betSlipEnter: .2
                },
                d = (0, n.vt)(function(e, o) {
                    return {
                        betSlipHeaderRef: null,
                        setBetSlipHeaderRef: function(o) {
                            e({
                                betSlipHeaderRef: o
                            })
                        },
                        getBetSlipHeaderRef: function() {
                            return o().betSlipHeaderRef
                        }
                    }
                }),
                l = (0, r.y6)(d, {
                    methods: ["setBetSlipHeaderRef", "getBetSlipHeaderRef"]
                })
        },
        41591: (e, o, t) => {
            t.d(o, {
                Z9: () => lo,
                te: () => b,
                Oz: () => w,
                FW: () => S,
                g9: () => po,
                TP: () => v
            });
            var n = t(14041),
                r = t(94135),
                i = t(58999),
                d = t(8145),
                l = t(50127),
                a = t(77375),
                c = t(19100),
                s = t(17266),
                u = t(5240),
                p = t(69046),
                f = t(59349),
                y = t(23798),
                h = t(83674),
                b = function(e, o) {
                    var t = e.preset,
                        n = t.OddBox,
                        r = t.OddBoxNameOnTop,
                        d = t.OddBoxValueOnTop,
                        l = t.OddBoxValueOnly,
                        a = t.OddBoxLabel,
                        c = t.OddBoxNameOnTopLabel,
                        s = t.OddBoxValueOnTopLabel,
                        u = t.OddBoxValueOnlyLabel;
                    switch (o) {
                        case i.TF.OddNameOnTop:
                            return {
                                OddBox: null != r ? r : n,
                                OddBoxLabel: null != c ? c : a
                            };
                        case i.TF.OddValueOnTop:
                            return {
                                OddBox: null != d ? d : n,
                                OddBoxLabel: null != s ? s : a
                            };
                        case i.TF.OddValueOnly:
                            return {
                                OddBox: null != l ? l : n,
                                OddBoxLabel: null != u ? u : a
                            };
                        default:
                            return {
                                OddBox: n,
                                OddBoxLabel: a
                            }
                    }
                },
                v = function(e) {
                    var o = (0, y.D)(),
                        t = (0, h.XI)(),
                        n = o.useSnap().selection,
                        r = (0, p.j5)(),
                        i = (0, p.$)(),
                        d = s.k.systemParameters.useData().boostedOddsDenmarkView,
                        l = "boostInfo" in e && e.boostInfo,
                        a = s.k.auth.useRegDate(),
                        c = null == t ? void 0 : t.useSnap(),
                        f = (0, u._$)(e, {
                            boostedOddsDenmarkView: d,
                            regDate: a,
                            betCounts: null == c ? void 0 : c.counts
                        }),
                        b = f && l ? l.price : e.price,
                        v = f ? i.includes(e.id) : r.includes(e.id);
                    return {
                        selected: (null == n ? void 0 : n.odd.id) === e.id || v,
                        price: b
                    }
                },
                O = t(82498),
                x = t(24662),
                g = t(1728),
                m = t(29269),
                w = function(e) {
                    return (0, x.AH)(["border-color:", ";background:", ";box-shadow:", ";color:", ";"], null == e ? void 0 : e.borderColor, null == e ? void 0 : e.background, null == e ? void 0 : e.boxShadow, null == e ? void 0 : e.color)
                },
                S = function(e) {
                    var o = e.OddBoxWon,
                        t = e.OddBoxLabelWon;
                    return (0, x.AH)(["border-color:", ";background:", ";box-shadow:", ";color:", ";svg{filter:drop-shadow(", ");color:", ";}"], null == o ? void 0 : o.borderColor, null == o ? void 0 : o.background, null == o ? void 0 : o.boxShadow, null == o ? void 0 : o.color, null == t ? void 0 : t.textShadow, null == o ? void 0 : o.color)
                },
                B = function(e) {
                    switch (e) {
                        case "right":
                            return (0, x.AH)(["justify-self:end;"]);
                        case "left":
                            return (0, x.AH)(["justify-self:start;"]);
                        default:
                            return (0, x.AH)(["justify-self:center;"])
                    }
                },
                j = t(52554),
                C = t(90550),
                P = x.Ay.div.withConfig({
                    displayName: "OddBoxLabelstyled__OddLabelContent",
                    componentId: "sc-1ewvn4f-0"
                })(["display:flex;gap:4px;flex-grow:1;min-width:0;"]),
                V = x.Ay.span.withConfig({
                    displayName: "OddBoxLabelstyled__OddLabel",
                    componentId: "sc-1ewvn4f-1"
                })(["", ""], function(e) {
                    var o = e.theme,
                        t = e.clipText,
                        n = e.fadeText,
                        r = o.preset.OddBoxLabel;
                    return (0, x.AH)(["color:", ";text-shadow:", ";", " ", ";"], null == r ? void 0 : r.color, null == r ? void 0 : r.textShadow, f.se.getFontStyles(null == r ? void 0 : r.font), function(e) {
                        var o = e.fadeText,
                            t = e.clipText,
                            n = e.isRTL;
                        return t ? o ? f.se.getFadedTextStyles(n) : f.se.getClippedTextStyles() : ""
                    }({
                        clipText: t,
                        fadeText: n,
                        isRTL: "rtl" === C.i.direction
                    }))
                }),
                L = x.Ay.span.withConfig({
                    displayName: "OddBoxLabelstyled__OddSpecialValue",
                    componentId: "sc-1ewvn4f-2"
                })(["flex-grow:1;", ""], function(e) {
                    var o = e.theme.preset.OddBoxLabel;
                    return (0, x.AH)(["color:", ";", ""], null == o ? void 0 : o.color, f.se.getFontStyles(null == o ? void 0 : o.font))
                }),
                A = t(31085),
                k = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant0styled__OddBoxIconContainer",
                    componentId: "sc-1ypym0p-1"
                })(["", ""], function(e) {
                    var o, t = e.theme.preset.OddBox;
                    return (0, x.AH)(["svg{color:", ";", ";}"], null !== (o = null == t ? void 0 : t.iconColor) && void 0 !== o ? o : null == t ? void 0 : t.color, f.se.getSizeStyles({
                        height: null == t ? void 0 : t.iconHeight,
                        width: null == t ? void 0 : t.iconWidth
                    }))
                }),
                I = function(e) {
                    var o = e.iconName,
                        t = (0, m.YW)(o).with("booking", function() {
                            return (0, A.jsx)(j.Jg, {
                                iconName: "Booking"
                            })
                        }).with("goal", function() {
                            return (0, A.jsx)(j.Jg, {
                                iconName: "Goal"
                            })
                        }).with("corner", function() {
                            return (0, A.jsx)(j.Jg, {
                                iconName: "Corner"
                            })
                        }).with("offside", function() {
                            return (0, A.jsx)(j.Jg, {
                                iconName: "Offside"
                            })
                        }).with("penalty", function() {
                            return (0, A.jsx)(j.Jg, {
                                iconName: "Penalty"
                            })
                        }).otherwise(function() {
                            return null
                        });
                    return t || null
                },
                W = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant0styled__OddBoxButton",
                    componentId: "sc-1ypym0p-2"
                })(["text-align:start;touch-action:manipulation;user-select:none;overflow:hidden;position:relative;padding:0;", ""], function(e) {
                    var o, t, n = e.theme,
                        r = e.selected,
                        i = e.priceDirection,
                        d = e.hasWon,
                        l = e.oddsChangeVariant,
                        a = n.preset,
                        c = a.OddBox,
                        s = a.OddBoxSelected,
                        p = a.OddBoxWon,
                        y = a.OddBoxLabelSelected,
                        h = a.OddBoxLabelWon;
                    return (0, x.AH)(["box-shadow:", ";background:", ";color:", ";", ";", ";", ":not(:disabled){cursor:pointer;}", " ", " &[data-focus-visible='false']{&:focus{outline:none;}}"], null == c ? void 0 : c.boxShadow, null == c ? void 0 : c.background, null == c ? void 0 : c.color, f.se.getBorderStyles(c), r && (0, x.AH)(["", " ", ",", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}", "{svg{color:", ";}}"], w(s), V, L, null == y ? void 0 : y.color, null == y ? void 0 : y.textShadow, H, null == y ? void 0 : y.textShadow, k, null !== (o = null == s ? void 0 : s.iconColor) && void 0 !== o ? o : null == s ? void 0 : s.color), d && (0, x.AH)(["", " ", ",", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}"], S({
                        OddBoxWon: p,
                        OddBoxLabelWon: h
                    }), V, L, null == h ? void 0 : h.color, null == h ? void 0 : h.textShadow, H, null == h ? void 0 : h.textShadow), !u.CN && (0, x.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", ",", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}", "{svg{color:", ";}}}}"], w(s), V, L, null == y ? void 0 : y.color, null == y ? void 0 : y.textShadow, H, null == y ? void 0 : y.textShadow, k, null !== (t = null == s ? void 0 : s.iconColor) && void 0 !== t ? t : null == s ? void 0 : s.color), (0, g.f)({
                        variant: l,
                        priceDirection: i
                    }))
                }),
                T = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant0styled__OddBoxContent",
                    componentId: "sc-1ypym0p-3"
                })(["display:flex;gap:8px;align-items:center;", ""], function(e) {
                    var o = e.theme.preset.OddBox;
                    return (0, x.AH)(["", ";"], f.se.getPaddingStyles(o))
                }),
                H = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant0styled__OddValue",
                    componentId: "sc-1ypym0p-4"
                })(["width:max-content;", ""], function(e) {
                    var o, t = e.theme,
                        n = t.preset.OddBoxLabel;
                    return (0, x.AH)(["text-shadow:", ";", ""], null == n ? void 0 : n.textShadow, f.se.getFontStyles(null === (o = t.preset.OddBox) || void 0 === o ? void 0 : o.font))
                }),
                N = (0, x.Ay)(j.Jg).withConfig({
                    displayName: "OddBoxVariant0styled__LockedValue",
                    componentId: "sc-1ypym0p-5"
                })(["flex-shrink:0;height:14px;width:14px;"]),
                D = function(e) {
                    var o = e.asOutright,
                        t = e.odd,
                        n = e.market,
                        r = e.highlightSpecialValue,
                        d = e.showSV,
                        l = function(e, o) {
                            if ([i.ol.FirstCompetitorHandicap, i.ol.SecondCompetitorHandicap].includes(e.typeId)) {
                                var t = (0, u.Ml)(e.name);
                                return {
                                    sv: t,
                                    name: e.name.replace("(".concat(t, ")"), "")
                                }
                            }
                            if ((null == o ? void 0 : o.typeId) === i.dE.Handicap1x2) {
                                var n = (0, u.NY)(e.name),
                                    r = n.sv,
                                    d = n.match;
                                return {
                                    sv: r,
                                    name: d ? e.name.replace(d, "") : e.name
                                }
                            }
                            return {
                                sv: "",
                                name: e.name
                            }
                        }(t, n),
                        a = l.sv,
                        c = l.name,
                        s = Boolean(a && d && r),
                        p = function(e) {
                            var o = e.name,
                                t = e.odd,
                                n = e.showSV;
                            return e.highlightSV ? o : n ? t.name : o
                        }({
                            odd: t,
                            name: c,
                            showSV: d,
                            highlightSV: s
                        });
                    return (0, A.jsxs)(P, {
                        children: [(0, A.jsx)(V, {
                            clipText: !o,
                            fadeText: !s,
                            style: {
                                flexGrow: s ? 0 : 1
                            },
                            children: p
                        }), s ? (0, A.jsx)(L, {
                            children: a
                        }) : null]
                    })
                };

            function _(e) {
                return _ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, _(e)
            }

            function R(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function F(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? R(Object(t), !0).forEach(function(o) {
                        E(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : R(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function E(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != _(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != _(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == _(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var z = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant1styled__OddLabel",
                    componentId: "sc-1bch619-0"
                })(["max-width:100%;width:100%;", ""], function(e) {
                    var o = e.theme.preset,
                        t = o.OddBoxLabel,
                        n = o.OddBoxNameOnTopLabel,
                        r = null != n ? n : t;
                    return (0, x.AH)(["", " ", ""], f.se.getTextStyles(r), f.se.getFadedTextStyles("rtl" === C.i.direction))
                }),
                Z = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant1styled__OddBoxButton",
                    componentId: "sc-1bch619-1"
                })(["touch-action:manipulation;user-select:none;overflow:hidden;position:relative;padding:0;", ""], function(e) {
                    var o = e.theme,
                        t = e.selected,
                        n = e.priceDirection,
                        r = e.oddsChangeVariant,
                        i = e.hasWon,
                        d = o.preset,
                        l = d.OddBox,
                        a = d.OddBoxSelected,
                        c = d.OddBoxWon,
                        s = d.OddBoxNameOnTop,
                        p = d.OddBoxNameOnTopSelected,
                        y = d.OddBoxNameOnTopWon,
                        h = d.OddBoxLabelSelected,
                        b = d.OddBoxLabelWon,
                        v = d.OddBoxNameOnTopLabelSelected,
                        O = d.OddBoxNameOnTopLabelWon,
                        m = null != s ? s : l,
                        B = null != p ? p : a,
                        j = null != y ? y : c,
                        C = null != v ? v : h,
                        P = null != O ? O : b;
                    return (0, x.AH)(["color:", ";box-shadow:", ";background:", ";", ";", ";", ":not(:disabled){cursor:pointer;}", " ", " &[data-focus-visible='false']{&:focus{outline:none;}}"], null == m ? void 0 : m.color, null == m ? void 0 : m.boxShadow, null == m ? void 0 : m.background, f.se.getBorderStyles(m), t && (0, x.AH)(["", " ", "{color:", ";text-shadow:", ";}", "{color:", ";text-shadow:", ";}"], w(B), z, null == C ? void 0 : C.color, null == C ? void 0 : C.textShadow, J, null == B ? void 0 : B.color, null == C ? void 0 : C.textShadow), i && (0, x.AH)(["", " ", "{color:", ";text-shadow:", ";}", "{color:", ";text-shadow:", ";}"], S({
                        OddBoxWon: j,
                        OddBoxLabelWon: P
                    }), z, null == P ? void 0 : P.color, null == P ? void 0 : P.textShadow, J, null == j ? void 0 : j.color, null == P ? void 0 : P.textShadow), !u.CN && (0, x.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", "{color:", ";text-shadow:", ";}", "{color:", ";text-shadow:", ";}}}"], w(B), z, null == C ? void 0 : C.color, null == C ? void 0 : C.textShadow, J, null == B ? void 0 : B.color, null == C ? void 0 : C.textShadow), (0, g.f)({
                        variant: r,
                        priceDirection: n
                    }))
                }),
                U = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant1styled__OddBoxContent",
                    componentId: "sc-1bch619-2"
                })(["display:grid;text-align:center;", ""], function(e) {
                    var o, t = e.theme,
                        n = null !== (o = t.preset.OddBoxNameOnTop) && void 0 !== o ? o : t.preset.OddBox;
                    return (0, x.AH)(["grid-gap:", ";", ";"], (0, f.o$)(null == n ? void 0 : n.spacing), f.se.getPaddingStyles(n))
                }),
                J = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant1styled__OddValue",
                    componentId: "sc-1bch619-3"
                })(["", "}"], function(e) {
                    var o, t, n = e.theme,
                        r = null !== (o = n.preset.OddBoxNameOnTop) && void 0 !== o ? o : n.preset.OddBox,
                        i = null !== (t = n.preset.OddBoxNameOnTopLabel) && void 0 !== t ? t : n.preset.OddBoxLabel;
                    return (0, x.AH)(["text-shadow:", ";", ";"], null == i ? void 0 : i.textShadow, f.se.getTextStyles(r))
                }),
                $ = (0, x.Ay)(j.Jg).withConfig({
                    displayName: "OddBoxVariant1styled__LockedValue",
                    componentId: "sc-1bch619-4"
                })(["height:14px;width:14px;padding:2px;", ""], function(e) {
                    var o, t = e.theme,
                        n = null !== (o = t.preset.OddBoxNameOnTop) && void 0 !== o ? o : t.preset.OddBox;
                    return B(null == n ? void 0 : n.textAlign)
                });

            function Y(e) {
                return Y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Y(e)
            }

            function M(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function G(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? M(Object(t), !0).forEach(function(o) {
                        K(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : M(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function K(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != Y(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != Y(n)) return n;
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
            var q = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant2styled__OddLabel",
                    componentId: "sc-9pzo4l-0"
                })(["max-width:100%;width:100%;", ""], function(e) {
                    var o, t = e.theme,
                        n = null !== (o = t.preset.OddBoxValueOnTopLabel) && void 0 !== o ? o : t.preset.OddBoxLabel;
                    return (0, x.AH)(["", " ", ""], f.se.getTextStyles(n), f.se.getFadedTextStyles("rtl" === C.i.direction))
                }),
                X = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant2styled__OddBoxButton",
                    componentId: "sc-9pzo4l-1"
                })(["position:relative;touch-action:manipulation;user-select:none;overflow:hidden;padding:0;", ""], function(e) {
                    var o = e.theme,
                        t = e.selected,
                        n = e.priceDirection,
                        r = e.oddsChangeVariant,
                        i = e.hasWon,
                        d = o.preset,
                        l = d.OddBox,
                        a = d.OddBoxSelected,
                        c = d.OddBoxWon,
                        s = d.OddBoxValueOnTop,
                        p = d.OddBoxValueOnTopSelected,
                        y = d.OddBoxValueOnTopWon,
                        h = d.OddBoxLabelSelected,
                        b = d.OddBoxLabelWon,
                        v = d.OddBoxValueOnTopLabelSelected,
                        O = d.OddBoxValueOnTopLabelWon,
                        m = null != s ? s : l,
                        B = null != p ? p : a,
                        j = null != y ? y : c,
                        C = null != v ? v : h,
                        P = null != O ? O : b;
                    return (0, x.AH)(["box-shadow:", ";background:", ";color:", ";", ";", ";", ":not(:disabled){cursor:pointer;}", " ", " &[data-focus-visible='false']{&:focus{outline:none;}}"], null == m ? void 0 : m.boxShadow, null == m ? void 0 : m.background, null == m ? void 0 : m.color, f.se.getBorderStyles(m), t && (0, x.AH)(["", " ", "{color:", ";text-shadow:", ";}", "{color:", ";text-shadow:", ";}"], w(B), q, null == C ? void 0 : C.color, null == C ? void 0 : C.textShadow, ee, null == B ? void 0 : B.color, null == C ? void 0 : C.textShadow), i && (0, x.AH)(["", " ", "{color:", ";text-shadow:", ";}", "{color:", ";text-shadow:", ";}"], S({
                        OddBoxWon: j,
                        OddBoxLabelWon: P
                    }), q, null == P ? void 0 : P.color, null == P ? void 0 : P.textShadow, ee, null == j ? void 0 : j.color, null == P ? void 0 : P.textShadow), !u.CN && (0, x.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", "{color:", ";text-shadow:", ";}", "{color:", ";text-shadow:", ";}}}"], w(B), q, null == C ? void 0 : C.color, null == C ? void 0 : C.textShadow, ee, null == B ? void 0 : B.color, null == C ? void 0 : C.textShadow), (0, g.f)({
                        variant: r,
                        priceDirection: n
                    }))
                }),
                Q = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant2styled__OddBoxContent",
                    componentId: "sc-9pzo4l-2"
                })(["display:grid;text-align:center;", ""], function(e) {
                    var o, t = e.theme,
                        n = null !== (o = t.preset.OddBoxValueOnTop) && void 0 !== o ? o : t.preset.OddBox;
                    return (0, x.AH)(["", ";grid-gap:", ";"], f.se.getPaddingStyles(n), (0, f.o$)(null == n ? void 0 : n.spacing))
                }),
                ee = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant2styled__OddValue",
                    componentId: "sc-9pzo4l-3"
                })(["", "}"], function(e) {
                    var o, t, n = e.theme,
                        r = null !== (o = n.preset.OddBoxValueOnTop) && void 0 !== o ? o : n.preset.OddBox,
                        i = null !== (t = n.preset.OddBoxValueOnTopLabel) && void 0 !== t ? t : n.preset.OddBoxLabel;
                    return (0, x.AH)(["text-shadow:", ";", ";"], null == i ? void 0 : i.textShadow, f.se.getTextStyles(r))
                }),
                oe = (0, x.Ay)(j.Jg).withConfig({
                    displayName: "OddBoxVariant2styled__LockedValue",
                    componentId: "sc-9pzo4l-4"
                })(["height:14px;width:14px;padding:2px;", ""], function(e) {
                    var o, t = e.theme,
                        n = null !== (o = t.preset.OddBoxValueOnTopLabel) && void 0 !== o ? o : t.preset.OddBox;
                    return B(null == n ? void 0 : n.textAlign)
                });

            function te(e) {
                return te = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, te(e)
            }

            function ne(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function re(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? ne(Object(t), !0).forEach(function(o) {
                        ie(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ne(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function ie(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != te(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != te(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == te(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var de = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant3styled__OddBoxButton",
                    componentId: "sc-b8reb7-0"
                })(["text-align:start;flex-basis:100%;touch-action:manipulation;user-select:none;overflow:hidden;", ""], function(e) {
                    var o = e.theme,
                        t = e.selected,
                        n = o.preset,
                        r = n.OddBox,
                        i = n.OddBoxSelected,
                        d = n.OddBoxLabelSelected;
                    return (0, x.AH)(["", " box-shadow:", ";background:", ";color:", ";", ";", ";:not(:disabled){cursor:pointer;}", " &[data-focus-visible='false']{&:focus{outline:none;}}:disabled{filter:opacity(0.5);}"], f.se.getPaddingStyles(r), null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.background, null == r ? void 0 : r.color, f.se.getBorderStyles(r), t && (0, x.AH)(["", " ", ",", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}"], w(i), V, L, null == d ? void 0 : d.color, null == d ? void 0 : d.textShadow, ae, null == d ? void 0 : d.textShadow), !u.CN && (0, x.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", ",", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}}}"], w(i), V, L, null == d ? void 0 : d.color, null == d ? void 0 : d.textShadow, ae, null == d ? void 0 : d.textShadow))
                }),
                le = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant3styled__OddBoxContent",
                    componentId: "sc-b8reb7-1"
                })(["display:grid;grid-gap:4px;grid-template-columns:1fr;justify-items:center;&[data-show-label='true']{grid-template-columns:auto max-content;justify-items:unset;height:unset;}", ""], function(e) {
                    var o, t = e.theme.preset.OddBox;
                    return (0, x.AH)(["height:", ";"], (0, f.a0)(null == t || null === (o = t.font) || void 0 === o ? void 0 : o[4]))
                }),
                ae = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant3styled__OddValue",
                    componentId: "sc-b8reb7-2"
                })(["width:max-content;", ""], function(e) {
                    var o, t = e.theme,
                        n = t.preset.OddBoxLabel;
                    return (0, x.AH)(["text-shadow:", ";", ""], null == n ? void 0 : n.textShadow, f.se.getFontStyles(null === (o = t.preset.OddBox) || void 0 === o ? void 0 : o.font))
                }),
                ce = (0, x.Ay)(j.Jg).withConfig({
                    displayName: "OddBoxVariant3styled__LockedValue",
                    componentId: "sc-b8reb7-3"
                })(["flex-shrink:0;height:14px;width:14px;"]),
                se = function(e) {
                    var o = e.selected,
                        t = e.disabled,
                        n = e.disabledByPrice,
                        r = e.disabledByPresence,
                        i = e.calculatedOdd,
                        d = e.price,
                        l = e.activePrice,
                        a = e.showSingleOdds,
                        c = e.calculateOdds,
                        u = s.k.useFormatActions().formatOdd;
                    return o || r || t && !n || !c && !a ? null : a && !c ? (0, A.jsx)(ae, {
                        children: u(d)
                    }) : l && n ? (0, A.jsx)(ae, {
                        children: u(l)
                    }) : i ? (0, A.jsx)(ae, {
                        children: u(i)
                    }) : (0, A.jsx)(ae, {
                        children: u(d)
                    })
                },
                ue = x.Ay.span.withConfig({
                    displayName: "OddBoxVariant4styled__OddLabel",
                    componentId: "sc-qrzkk0-0"
                })(["max-width:100%;", ""], function(e) {
                    var o = e.theme.preset,
                        t = o.OddBoxLabel,
                        n = o.OddBoxNameOnTopLabel,
                        r = null != n ? n : t;
                    return (0, x.AH)(["", ";font-size:12px;"], f.se.getTextStyles(r))
                }),
                pe = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant4styled__OddBoxButton",
                    componentId: "sc-qrzkk0-1"
                })(["touch-action:manipulation;user-select:none;overflow:hidden;position:relative;padding:0;min-height:45px;", ""], function(e) {
                    var o = e.theme,
                        t = e.selected,
                        n = e.priceDirection,
                        r = e.oddsChangeVariant,
                        i = e.hasWon,
                        d = o.preset,
                        l = d.OddBox,
                        a = d.OddBoxLabelSelected,
                        c = d.OddBoxSelected,
                        s = d.OddBoxNameOnTop,
                        p = d.OddBoxNameOnTopSelected,
                        y = d.OddBoxWon,
                        h = d.OddBoxNameOnTopLabelSelected,
                        b = d.OddBoxLabelWon,
                        v = null != s ? s : l,
                        O = null != p ? p : c,
                        m = null != h ? h : a;
                    return (0, x.AH)(["box-shadow:", ";background:", ";color:", ";", ";", ";", ":not(:disabled){cursor:pointer;}", " ", " &[data-focus-visible='false']{&:focus{outline:none;}}"], null == v ? void 0 : v.boxShadow, null == v ? void 0 : v.background, null == v ? void 0 : v.color, f.se.getBorderStyles(v), t && (0, x.AH)(["", " ", "{color:", ";text-shadow:", ";}", "{color:", ";text-shadow:", ";}"], w(O), ue, null == m ? void 0 : m.color, null == m ? void 0 : m.textShadow, ye, null == O ? void 0 : O.color, null == m ? void 0 : m.textShadow), i && (0, x.AH)(["", " ", "{color:", ";text-shadow:", ";}", "{color:", ";text-shadow:", ";}"], S({
                        OddBoxWon: y,
                        OddBoxLabelWon: b
                    }), ue, null == b ? void 0 : b.color, null == b ? void 0 : b.textShadow, ye, null == y ? void 0 : y.color, null == b ? void 0 : b.textShadow), !u.CN && (0, x.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", "{color:", ";text-shadow:", ";}", "{color:", ";text-shadow:", ";}}}"], w(O), ue, null == m ? void 0 : m.color, null == m ? void 0 : m.textShadow, ye, null == O ? void 0 : O.color, null == m ? void 0 : m.textShadow), (0, g.f)({
                        variant: r,
                        priceDirection: n
                    }))
                }),
                fe = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant4styled__OddBoxContent",
                    componentId: "sc-qrzkk0-2"
                })(["display:grid;grid-auto-flow:row;padding:4px;text-align:center;"]),
                ye = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant4styled__OddValue",
                    componentId: "sc-qrzkk0-3"
                })(["", ""], function(e) {
                    var o = e.theme.preset,
                        t = o.OddBoxLabel,
                        n = o.OddBox,
                        r = o.OddBoxNameOnTop,
                        i = null != r ? r : n;
                    return (0, x.AH)(["text-shadow:", ";", ""], null == t ? void 0 : t.textShadow, f.se.getTextStyles(i))
                }),
                he = (0, x.Ay)(j.Jg).withConfig({
                    displayName: "OddBoxVariant4styled__LockedValue",
                    componentId: "sc-qrzkk0-4"
                })(["height:14px;width:14px;padding:2px;", ""], function(e) {
                    var o = e.theme.preset,
                        t = o.OddBoxNameOnTop,
                        n = o.OddBox,
                        r = null != t ? t : n;
                    return B(null == r ? void 0 : r.textAlign)
                });

            function be(e) {
                return be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, be(e)
            }

            function ve(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function Oe(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? ve(Object(t), !0).forEach(function(o) {
                        xe(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ve(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function xe(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != be(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != be(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == be(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var ge = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant5styled__OddBoxButton",
                    componentId: "sc-g5mfoh-0"
                })(["text-align:start;touch-action:manipulation;user-select:none;overflow:hidden;position:relative;padding:0;", ""], function(e) {
                    var o = e.theme,
                        t = e.selected,
                        n = e.oddsChangeVariant,
                        r = e.priceDirection,
                        i = e.hasWon,
                        d = o.preset,
                        l = d.OddBox,
                        a = d.OddBoxSelected,
                        c = d.OddBoxWon,
                        s = d.OddBoxLabelWon,
                        p = d.OddBoxLabelSelected,
                        y = d.OddBoxValueOnly,
                        h = d.OddBoxValueOnlySelected,
                        b = d.OddBoxValueOnlyLabelSelected,
                        v = d.OddBoxValueOnlyWon,
                        O = d.OddBoxValueOnlyLabelWon,
                        m = null != y ? y : l,
                        B = null != h ? h : a,
                        j = null != b ? b : p,
                        C = null != v ? v : c,
                        P = null != O ? O : s;
                    return (0, x.AH)(["box-shadow:", ";background:", ";", ";", ";", ";", ":not(:disabled){cursor:pointer;}", " ", " &[data-focus-visible='false']{&:focus{outline:none;}}"], null == m ? void 0 : m.boxShadow, null == m ? void 0 : m.background, f.se.getTextStyles(m), f.se.getBorderStyles(m), t && (0, x.AH)(["", " ", "{text-shadow:", ";}"], w(B), we, null == j ? void 0 : j.textShadow), i && (0, x.AH)(["", " ", "{text-shadow:", ";}"], S({
                        OddBoxWon: C,
                        OddBoxLabelWon: P
                    }), we, null == P ? void 0 : P.textShadow), !u.CN && (0, x.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", "{text-shadow:", ";}}}"], w(B), we, null == j ? void 0 : j.textShadow), (0, g.f)({
                        variant: n,
                        priceDirection: r
                    }))
                }),
                me = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant5styled__OddBoxContent",
                    componentId: "sc-g5mfoh-1"
                })(["display:grid;align-items:center;text-align:center;", ""], function(e) {
                    var o, t = e.theme,
                        n = null !== (o = t.preset.OddBoxValueOnly) && void 0 !== o ? o : t.preset.OddBox;
                    return (0, x.AH)(["", ";"], f.se.getPaddingStyles(n))
                }),
                we = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant5styled__OddValue",
                    componentId: "sc-g5mfoh-2"
                })(["", "}"], function(e) {
                    var o, t = e.theme,
                        n = null !== (o = t.preset.OddBoxValueOnlyLabel) && void 0 !== o ? o : t.preset.OddBoxLabel;
                    return (0, x.AH)(["text-shadow:", ";"], null == n ? void 0 : n.textShadow)
                }),
                Se = (0, x.Ay)(j.Jg).withConfig({
                    displayName: "OddBoxVariant5styled__LockedValue",
                    componentId: "sc-g5mfoh-3"
                })(["height:14px;width:14px;", ""], function(e) {
                    var o, t = e.theme,
                        n = null !== (o = t.preset.OddBoxValueOnly) && void 0 !== o ? o : t.preset.OddBox;
                    return B(null == n ? void 0 : n.textAlign)
                });

            function Be(e) {
                return Be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Be(e)
            }

            function je(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function Ce(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? je(Object(t), !0).forEach(function(o) {
                        Pe(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : je(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function Pe(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != Be(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != Be(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Be(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var Ve = t(44706),
                Le = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant6styled__OddBoxButton",
                    componentId: "sc-pn02uh-0"
                })(["text-align:start;touch-action:manipulation;user-select:none;overflow:hidden;position:relative;padding:0;", ""], function(e) {
                    var o = e.theme,
                        t = e.selected,
                        n = o.preset,
                        r = n.OddBox,
                        i = n.OddBoxSelected,
                        d = n.OddBoxLabelSelected;
                    return (0, x.AH)(["box-shadow:", ";background:", ";color:", ";", ";", ";:not(:disabled){cursor:pointer;}&[data-focus-visible='false']{&:focus{outline:none;}}", ""], null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.background, null == r ? void 0 : r.color, f.se.getBorderStyles(r), t && (0, x.AH)(["", ";", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}"], w(i), ke, null == d ? void 0 : d.color, null == d ? void 0 : d.textShadow, Ie, null == d ? void 0 : d.textShadow), !u.CN && (0, x.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}}}"], w(i), ke, null == d ? void 0 : d.color, null == d ? void 0 : d.textShadow, Ie, null == d ? void 0 : d.textShadow))
                }),
                Ae = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant6styled__OddBoxContent",
                    componentId: "sc-pn02uh-1"
                })(["display:flex;gap:8px;align-items:center;justify-content:space-between;", ""], function(e) {
                    var o = e.theme.preset.OddBox;
                    return (0, x.AH)(["", ";"], f.se.getPaddingStyles(o))
                }),
                ke = x.Ay.span.withConfig({
                    displayName: "OddBoxVariant6styled__OddLabel",
                    componentId: "sc-pn02uh-2"
                })(["flex-grow:1;", ""], function(e) {
                    var o = e.theme.preset.OddBoxLabel;
                    return (0, x.AH)(["color:", ";text-shadow:", ";", " ", ""], null == o ? void 0 : o.color, null == o ? void 0 : o.textShadow, f.se.getFontStyles(null == o ? void 0 : o.font), f.se.getFadedTextStyles("rtl" === C.i.direction))
                }),
                Ie = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant6styled__OddValue",
                    componentId: "sc-pn02uh-3"
                })(["", ""], function(e) {
                    var o, t = e.theme,
                        n = t.preset.OddBoxLabel;
                    return (0, x.AH)(["text-shadow:", ";", ""], null == n ? void 0 : n.textShadow, f.se.getFontStyles(null === (o = t.preset.OddBox) || void 0 === o ? void 0 : o.font))
                }),
                We = x.Ay.span.withConfig({
                    displayName: "OddBoxVariant7styled__OddSpecialValue",
                    componentId: "sc-1r0i649-0"
                })(["flex-grow:1;", ""], function(e) {
                    var o = e.theme.preset.OddBoxLabel;
                    return (0, x.AH)(["color:", ";", " ", ""], null == o ? void 0 : o.color, f.se.getFontStyles(null == o ? void 0 : o.font), f.se.getFadedTextStyles("rtl" === C.i.direction))
                }),
                Te = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant7styled__OddBoxButton",
                    componentId: "sc-1r0i649-1"
                })(["text-align:start;touch-action:manipulation;user-select:none;overflow:hidden;position:relative;padding:0;", ""], function(e) {
                    var o = e.theme,
                        t = e.selected,
                        n = e.oddsChangeVariant,
                        r = e.priceDirection,
                        i = e.hasWon,
                        d = o.preset,
                        l = d.OddBox,
                        a = d.OddBoxSelected,
                        c = d.OddBoxWon,
                        s = d.OddBoxLabelSelected,
                        p = d.OddBoxLabelWon;
                    return (0, x.AH)(["box-shadow:", ";background:", ";color:", ";", ";", ";", ":not(:disabled){cursor:pointer;}", " ", " &[data-focus-visible='false']{&:focus{outline:none;}}"], null == l ? void 0 : l.boxShadow, null == l ? void 0 : l.background, null == l ? void 0 : l.color, f.se.getBorderStyles(l), t && (0, x.AH)(["", " ", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}"], w(a), We, null == s ? void 0 : s.color, null == s ? void 0 : s.textShadow, Ne, null == s ? void 0 : s.textShadow), i && (0, x.AH)(["", " ", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}"], S({
                        OddBoxWon: c,
                        OddBoxLabelWon: p
                    }), We, null == p ? void 0 : p.color, null == p ? void 0 : p.textShadow, Ne, null == p ? void 0 : p.textShadow), !u.CN && (0, x.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", "{color:", ";text-shadow:", ";}", "{text-shadow:", ";}}}"], w(a), We, null == s ? void 0 : s.color, null == s ? void 0 : s.textShadow, Ne, null == s ? void 0 : s.textShadow), (0, g.f)({
                        variant: n,
                        priceDirection: r
                    }))
                }),
                He = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant7styled__OddBoxContent",
                    componentId: "sc-1r0i649-2"
                })(["display:flex;align-items:center;justify-content:space-between;gap:8px;", ""], function(e) {
                    var o, t = e.theme,
                        n = null !== (o = t.preset.OddBoxValueOnly) && void 0 !== o ? o : t.preset.OddBox;
                    return (0, x.AH)(["", ";"], f.se.getPaddingStyles(n))
                }),
                Ne = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant7styled__OddValue",
                    componentId: "sc-1r0i649-3"
                })(["", "}"], function(e) {
                    var o, t, n = e.theme,
                        r = null !== (o = n.preset.OddBoxValueOnly) && void 0 !== o ? o : n.preset.OddBox,
                        i = null !== (t = n.preset.OddBoxValueOnlyLabel) && void 0 !== t ? t : n.preset.OddBoxLabel;
                    return (0, x.AH)(["text-shadow:", ";", ";"], null == i ? void 0 : i.textShadow, f.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                De = (0, x.Ay)(j.Jg).withConfig({
                    displayName: "OddBoxVariant7styled__LockedValue",
                    componentId: "sc-1r0i649-4"
                })(["height:14px;width:14px;"]);

            function _e(e) {
                return _e = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, _e(e)
            }

            function Re(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function Fe(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? Re(Object(t), !0).forEach(function(o) {
                        Ee(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Re(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function Ee(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != _e(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != _e(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == _e(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var ze = t(17209),
                Ze = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant8styled__OddBoxButton",
                    componentId: "sc-ssrwgd-0"
                })(["text-align:center;touch-action:manipulation;user-select:none;cursor:pointer;overflow:hidden;position:relative;padding:0;display:grid;justify-items:stretch;align-items:center;", ""], function(e) {
                    var o = e.theme,
                        t = e.selected,
                        n = o.preset,
                        r = n.OddBox,
                        i = n.OddBoxValueOnly,
                        d = n.OddBoxSelected,
                        l = n.OddBoxValueOnlySelected,
                        a = n.OddBoxLabelSelected,
                        c = null != i ? i : r,
                        s = null != l ? l : d;
                    return (0, x.AH)(["box-shadow:", ";background:", ";color:", ";", ";", ";", ";&[data-focus-visible='false']{&:focus{outline:none;}}", ""], null == c ? void 0 : c.boxShadow, null == c ? void 0 : c.background, null == c ? void 0 : c.color, f.se.getBorderStyles(c), f.se.getPaddingStyles(c), t && (0, x.AH)(["", " ", "{color:", "}"], w(s), Ue, null == a ? void 0 : a.color), !u.CN && (0, x.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){", " ", "{color:", "}}}"], w(s), Ue, null == a ? void 0 : a.color))
                }),
                Ue = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant8styled__OddBoxLabel",
                    componentId: "sc-ssrwgd-1"
                })(["", ""], function(e) {
                    var o = e.theme.preset,
                        t = o.OddBoxLabel,
                        n = o.OddBoxValueOnlyLabel,
                        r = null != n ? n : t;
                    return (0, x.AH)(["", ";"], f.se.getTextStyles(r))
                }),
                Je = t(45088),
                $e = function(e, o) {
                    var t = function(e) {
                            var o, t, n, r, i, d, l, a, c, s, u, p, f, y, h, b, v, O = e.preset,
                                x = O.OddBoxWon,
                                g = O.OddBoxWin,
                                m = O.OddBox,
                                w = O.OddBoxWinOdd,
                                S = O.OddBoxWinLabel,
                                B = O.OddBoxLabel,
                                j = O.OddBoxLabelWon;
                            return {
                                box: {
                                    spacing: null !== (o = null == g ? void 0 : g.spacing) && void 0 !== o ? o : null == m ? void 0 : m.spacing,
                                    background: null !== (t = null == g ? void 0 : g.background) && void 0 !== t ? t : null == x ? void 0 : x.background,
                                    boxShadow: null !== (n = null == g ? void 0 : g.boxShadow) && void 0 !== n ? n : null == x ? void 0 : x.boxShadow,
                                    paddingVertical: null !== (r = null == g ? void 0 : g.paddingVertical) && void 0 !== r ? r : null == m ? void 0 : m.paddingVertical,
                                    paddingHorizontal: null !== (i = null == g ? void 0 : g.paddingHorizontal) && void 0 !== i ? i : null == m ? void 0 : m.paddingHorizontal,
                                    borderRadius: null !== (d = null == g ? void 0 : g.borderRadius) && void 0 !== d ? d : null == m ? void 0 : m.borderRadius,
                                    borderColor: null !== (l = null == g ? void 0 : g.borderColor) && void 0 !== l ? l : null == x ? void 0 : x.borderColor,
                                    borderWidth: null !== (a = null == g ? void 0 : g.borderWidth) && void 0 !== a ? a : null == m ? void 0 : m.borderWidth,
                                    iconColor: null !== (c = null == g ? void 0 : g.iconColor) && void 0 !== c ? c : null == m ? void 0 : m.iconColor,
                                    iconHeight: null !== (s = null == g ? void 0 : g.iconHeight) && void 0 !== s ? s : null == m ? void 0 : m.iconHeight,
                                    iconWidth: null !== (u = null == g ? void 0 : g.iconWidth) && void 0 !== u ? u : null == m ? void 0 : m.iconWidth
                                },
                                odd: {
                                    font: null !== (p = null == w ? void 0 : w.font) && void 0 !== p ? p : null == m ? void 0 : m.font,
                                    color: null !== (f = null == w ? void 0 : w.color) && void 0 !== f ? f : null == x ? void 0 : x.color,
                                    textShadow: null !== (y = null == w ? void 0 : w.textShadow) && void 0 !== y ? y : null == j ? void 0 : j.textShadow
                                },
                                label: {
                                    font: null !== (h = null == S ? void 0 : S.font) && void 0 !== h ? h : null == B ? void 0 : B.font,
                                    color: null !== (b = null == S ? void 0 : S.color) && void 0 !== b ? b : null == j ? void 0 : j.color,
                                    textShadow: null !== (v = null == S ? void 0 : S.textShadow) && void 0 !== v ? v : null == j ? void 0 : j.textShadow
                                }
                            }
                        }(o),
                        n = t.box,
                        r = t.odd,
                        i = t.label;
                    switch (e) {
                        case Je.TZ.Win:
                            return {
                                box: n,
                                odd: r,
                                label: i
                            };
                        case Je.TZ.Lost:
                            return {
                                box: o.preset.OddBoxLost,
                                odd: o.preset.OddBoxLostOdd,
                                label: o.preset.OddBoxLostLabel
                            };
                        case Je.TZ.Opened:
                        case Je.TZ.Suspended:
                        case Je.TZ.Disabled:
                        case Je.TZ.EachWay:
                        case Je.TZ.Void:
                        case Je.TZ.Deleted:
                            return {
                                box: o.preset.OddBoxVoid,
                                odd: o.preset.OddBoxVoidOdd,
                                label: o.preset.OddBoxVoidLabel
                            };
                        case Je.TZ.HalfLost:
                            return {
                                box: o.preset.OddBoxHalfLost,
                                odd: o.preset.OddBoxHalfLostOdd,
                                label: o.preset.OddBoxHalfLostLabel
                            };
                        case Je.TZ.HalfWin:
                            return {
                                box: o.preset.OddBoxHalfWin,
                                odd: o.preset.OddBoxHalfWinOdd,
                                label: o.preset.OddBoxHalfWinLabel
                            }
                    }
                },
                Ye = x.Ay.button.withConfig({
                    displayName: "OddBoxVariant9styled__OddBoxButton",
                    componentId: "sc-1avf4ye-0"
                })(["align-items:center;justify-content:center;text-align:start;touch-action:manipulation;user-select:none;overflow:hidden;position:relative;padding:0;display:flex;", ""], function(e) {
                    var o = e.theme,
                        t = e.result,
                        n = $e(t, o).box;
                    return (0, x.AH)(["gap:", ";box-shadow:", ";background:", ";", ";", ";"], (0, f.o$)(null == n ? void 0 : n.spacing), null == n ? void 0 : n.boxShadow, null == n ? void 0 : n.background, f.se.getPaddingStyles(n), f.se.getBorderStyles(n))
                }),
                Me = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant9styled__OddBoxValue",
                    componentId: "sc-1avf4ye-1"
                })(["", ""], function(e) {
                    var o = e.theme,
                        t = e.result,
                        n = $e(t, o).odd;
                    return (0, x.AH)(["text-shadow:", ";color:", ";", ";"], null == n ? void 0 : n.textShadow, null == n ? void 0 : n.color, f.se.getFontStyles(null == n ? void 0 : n.font))
                }),
                Ge = x.Ay.div.withConfig({
                    displayName: "OddBoxVariant9styled__OddBoxLabel",
                    componentId: "sc-1avf4ye-2"
                })(["flex-grow:1;", ""], function(e) {
                    var o = e.theme,
                        t = e.result,
                        n = $e(t, o).label;
                    return (0, x.AH)(["text-shadow:", ";color:", ";", ";"], null == n ? void 0 : n.textShadow, null == n ? void 0 : n.color, f.se.getFontStyles(null == n ? void 0 : n.font))
                }),
                Ke = t(64968),
                qe = function(e) {
                    switch (e) {
                        case r.TZU.Opened:
                            return "Open";
                        case r.TZU.Win:
                            return "Win";
                        case r.TZU.Lost:
                            return "LostSingular";
                        case r.TZU.Void:
                            return "Void";
                        case r.TZU.Deleted:
                            return "Deleted";
                        case r.TZU.HalfLost:
                            return "HalfLost";
                        case r.TZU.HalfWin:
                            return "HalfWin";
                        case r.TZU.Suspended:
                            return "Suspended";
                        case r.TZU.Disabled:
                            return "Disabled";
                        case r.TZU.EachWay:
                            return "eW"
                    }
                };

            function Xe(e) {
                return Xe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Xe(e)
            }

            function Qe(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != Xe(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != Xe(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Xe(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var eo = Qe(Qe(Qe(Qe(Qe(Qe(Qe(Qe(Qe(Qe({}, i.TF.Default, function(e) {
                var o = e.odd,
                    t = e.onOddSelect,
                    r = e.isLocked,
                    i = e.priceDirection,
                    a = e.hasWon,
                    c = e.asOutright,
                    u = e.highlightSpecialValue,
                    p = e.market,
                    f = e.setReference,
                    y = e.showSV,
                    h = void 0 === y || y,
                    b = (0, n.useContext)(d.gI).variants,
                    x = s.k.useFormatActions().formatOdd,
                    g = (0, O.Y0)().isFocusVisible,
                    m = v(o),
                    w = m.selected,
                    S = m.price,
                    B = (0, l.C)({
                        odd: o,
                        onOddSelect: t,
                        setReference: f,
                        isDisabled: Boolean(r || a)
                    }),
                    j = B.props,
                    C = B.setRef;
                return (0, A.jsx)(W, F(F({
                    ref: C,
                    hasWon: a,
                    selected: w,
                    oddsChangeVariant: null == b ? void 0 : b.OddChangeIndicator,
                    priceDirection: i,
                    "data-focus-visible": g
                }, j), {}, {
                    children: (0, A.jsxs)(T, {
                        children: ["iconName" in o && o.iconName ? (0, A.jsx)(k, {
                            children: (0, A.jsx)(I, {
                                iconName: o.iconName
                            })
                        }) : null, (0, A.jsx)(D, {
                            odd: o,
                            showSV: h,
                            market: p,
                            highlightSpecialValue: u,
                            asOutright: c
                        }), r ? (0, A.jsx)(N, {
                            iconName: "Lock"
                        }) : (0, A.jsx)(H, {
                            children: x(S)
                        })]
                    })
                }))
            }), i.TF.OddNameOnTop, function(e) {
                var o = e.odd,
                    t = e.onOddSelect,
                    r = e.isLocked,
                    i = e.priceDirection,
                    a = e.hasWon,
                    c = e.setReference,
                    u = (0, n.useContext)(d.gI).variants,
                    p = s.k.useFormatActions().formatOdd,
                    f = (0, O.Y0)().isFocusVisible,
                    y = v(o),
                    h = y.selected,
                    b = y.price,
                    x = (0, l.C)({
                        onOddSelect: t,
                        odd: o,
                        isDisabled: Boolean(r || a),
                        setReference: c
                    }),
                    g = x.props,
                    m = x.setRef;
                return (0, A.jsx)(Z, G(G({
                    ref: m,
                    hasWon: a,
                    selected: h,
                    oddsChangeVariant: null == u ? void 0 : u.OddChangeIndicator,
                    priceDirection: i,
                    "data-focus-visible": f
                }, g), {}, {
                    children: (0, A.jsxs)(U, {
                        children: [(0, A.jsx)(z, {
                            children: o.name
                        }), r ? (0, A.jsx)($, {
                            iconName: "Lock"
                        }) : (0, A.jsx)(J, {
                            children: p(b)
                        })]
                    })
                }))
            }), i.TF.OddValueOnTop, function(e) {
                var o = e.odd,
                    t = e.onOddSelect,
                    r = e.isLocked,
                    i = e.priceDirection,
                    a = e.hasWon,
                    c = e.setReference,
                    u = (0, n.useContext)(d.gI).variants,
                    p = s.k.useFormatActions().formatOdd,
                    f = (0, O.Y0)().isFocusVisible,
                    y = v(o),
                    h = y.selected,
                    b = y.price,
                    x = (0, l.C)({
                        onOddSelect: t,
                        odd: o,
                        isDisabled: Boolean(r || a),
                        setReference: c
                    }),
                    g = x.props,
                    m = x.setRef;
                return (0, A.jsx)(X, re(re({
                    ref: m,
                    hasWon: a,
                    selected: h,
                    oddsChangeVariant: null == u ? void 0 : u.OddChangeIndicator,
                    priceDirection: i,
                    "data-focus-visible": f
                }, g), {}, {
                    children: (0, A.jsxs)(Q, {
                        children: [r ? (0, A.jsx)(oe, {
                            iconName: "Lock"
                        }) : (0, A.jsx)(ee, {
                            children: p(b)
                        }), (0, A.jsx)(q, {
                            children: o.name
                        })]
                    })
                }))
            }), i.TF.BetBuilder, function(e) {
                var o = e.odd,
                    t = e.onOddSelect,
                    n = e.isLocked,
                    r = e.showLabel,
                    i = void 0 === r || r,
                    d = e.eventId,
                    l = void 0 === d ? 0 : d,
                    a = e.asOutright,
                    s = e.sportTypeId,
                    u = void 0 === s ? 0 : s,
                    f = e.setReference,
                    y = e.highlightSpecialValue,
                    h = e.market,
                    b = e.showSV,
                    v = void 0 === b || b,
                    x = (0, p.Rr)(),
                    g = c.V.options.useOptions("betBuilderOptions"),
                    m = (0, p.iC)(l),
                    w = (0, p.F0)(l),
                    S = (0, p.iw)(l),
                    B = null == w ? void 0 : w[o.id],
                    j = x.includes(o.id),
                    C = Boolean(S && B && S.odd.price >= B),
                    P = (0, O.Y0)().isFocusVisible,
                    V = Boolean(null == m ? void 0 : m.includes(o.id)),
                    L = !x.includes(o.id) && !V && Boolean(w && !Object.keys(w).includes(o.id.toString()));
                return (0, A.jsx)(de, {
                    ref: f,
                    onClick: function(e) {
                        e.stopPropagation(), n || t(o)
                    },
                    disabled: C || V || L,
                    selected: x.includes(o.id),
                    "data-focus-visible": P,
                    children: (0, A.jsxs)(le, {
                        "data-show-label": i,
                        children: [i ? (0, A.jsx)(D, {
                            odd: o,
                            showSV: v,
                            market: h,
                            highlightSpecialValue: y,
                            asOutright: a
                        }) : null, n ? (0, A.jsx)(ce, {
                            iconName: "Lock"
                        }) : (0, A.jsx)(se, {
                            selected: j,
                            price: o.price,
                            activePrice: null == S ? void 0 : S.odd.price,
                            disabled: V,
                            disabledByPrice: C,
                            disabledByPresence: L,
                            calculatedOdd: B,
                            showSingleOdds: g.showSingleOdds,
                            calculateOdds: g.calculateOdds.includes(u)
                        })]
                    })
                })
            }), i.TF.American, function(e) {
                var o = e.odd,
                    t = e.isLocked,
                    r = e.priceDirection,
                    a = e.hasWon,
                    c = e.onOddSelect,
                    p = e.setReference,
                    f = s.k.useFormatActions().formatOdd,
                    y = (0, n.useContext)(d.gI).variants,
                    h = (0, O.Y0)().isFocusVisible,
                    b = ![i.ol.FirstCompetitorWin, i.ol.SecondCompetitorWin].includes(o.typeId),
                    x = v(o),
                    g = x.selected,
                    m = x.price,
                    w = (0, l.C)({
                        odd: o,
                        onOddSelect: c,
                        setReference: p,
                        isDisabled: Boolean(t || a)
                    }),
                    S = w.props,
                    B = w.setRef;
                return (0, A.jsx)(pe, Oe(Oe({
                    ref: B,
                    "data-focus-visible": h,
                    onClick: function(e) {
                        e.stopPropagation(), c(o)
                    },
                    disabled: t || a,
                    hasWon: a,
                    selected: g,
                    oddsChangeVariant: null == y ? void 0 : y.OddChangeIndicator,
                    priceDirection: r
                }, S), {}, {
                    children: (0, A.jsxs)(fe, {
                        children: [b ? (0, A.jsx)(ue, {
                            children: (0, u.nA)(o)
                        }) : null, t ? (0, A.jsx)(he, {
                            iconName: "Lock"
                        }) : (0, A.jsx)(ye, {
                            children: f(m)
                        })]
                    })
                }))
            }), i.TF.OddValueOnly, function(e) {
                var o = e.odd,
                    t = e.onOddSelect,
                    r = e.isLocked,
                    i = e.priceDirection,
                    a = e.hasWon,
                    c = e.setReference,
                    u = (0, n.useContext)(d.gI).variants,
                    f = s.k.useFormatActions().formatOdd,
                    y = (0, O.Y0)().isFocusVisible,
                    h = v(o),
                    b = h.selected,
                    x = h.price,
                    g = (0, p.Hw)(o),
                    m = "bbOdds" in o && o.bbOdds,
                    w = (0, l.C)({
                        onOddSelect: t,
                        odd: o,
                        isDisabled: Boolean(r || a),
                        setReference: c
                    }),
                    S = w.props,
                    B = w.setRef;
                return (0, A.jsx)(ge, Ce(Ce({
                    ref: B,
                    hasWon: a,
                    disabled: r || a,
                    onClick: function(e) {
                        e.stopPropagation(), t(o)
                    },
                    selected: m ? g : b,
                    oddsChangeVariant: null == u ? void 0 : u.OddChangeIndicator,
                    priceDirection: i,
                    "data-focus-visible": y
                }, S), {}, {
                    children: (0, A.jsx)(me, {
                        children: r ? (0, A.jsx)(Se, {
                            iconName: "Lock"
                        }) : (0, A.jsx)(we, {
                            children: f(x)
                        })
                    })
                }))
            }), i.TF.OddTotoMatchBet, function(e) {
                var o = e.odd,
                    t = e.onOddSelect,
                    n = e.isLocked,
                    r = e.hasWon,
                    i = e.setReference,
                    d = e.totoId,
                    l = void 0 === d ? 0 : d,
                    a = e.eventId,
                    c = void 0 === a ? 0 : a,
                    s = Ve.l.customHooks.useOddIds({
                        eventId: c,
                        totoId: l
                    }),
                    u = (0, O.Y0)().isFocusVisible;
                return (0, A.jsx)(Le, {
                    ref: i,
                    disabled: n || r,
                    onClick: function(e) {
                        e.stopPropagation(), t(o)
                    },
                    selected: s.includes(o.id),
                    hasWon: r,
                    "data-focus-visible": u,
                    children: (0, A.jsxs)(Ae, {
                        children: [(0, A.jsx)(ke, {
                            children: o.name
                        }), "chance" in o && o.chance ? (0, A.jsxs)(Ie, {
                            children: [o.chance.toFixed(), "%"]
                        }) : null]
                    })
                })
            }), i.TF.OddValueAndSPOV, function(e) {
                var o = e.odd,
                    t = e.onOddSelect,
                    r = e.isLocked,
                    i = e.priceDirection,
                    a = e.hasWon,
                    c = e.setReference,
                    u = (0, n.useContext)(d.gI).variants,
                    p = s.k.useFormatActions().formatOdd,
                    f = (0, O.Y0)().isFocusVisible,
                    y = "sv" in o && o.sv,
                    h = v(o),
                    b = h.selected,
                    x = h.price,
                    g = (0, l.C)({
                        onOddSelect: t,
                        odd: o,
                        isDisabled: Boolean(r || a),
                        setReference: c
                    }),
                    m = g.props,
                    w = g.setRef;
                return (0, A.jsx)(Te, Fe(Fe({
                    ref: w,
                    hasWon: a,
                    disabled: r || a,
                    onClick: function(e) {
                        e.stopPropagation(), t(o)
                    },
                    selected: b,
                    oddsChangeVariant: null == u ? void 0 : u.OddChangeIndicator,
                    priceDirection: i,
                    "data-focus-visible": f
                }, m), {}, {
                    children: (0, A.jsxs)(He, {
                        children: [y ? (0, A.jsx)(We, {
                            children: o.sv
                        }) : null, r ? (0, A.jsx)(De, {
                            iconName: "Lock"
                        }) : (0, A.jsx)(Ne, {
                            children: p(x)
                        })]
                    })
                }))
            }), i.TF.OddRacingSP, function(e) {
                var o = e.odd,
                    t = e.onOddSelect,
                    n = e.setReference,
                    r = (0, ze.WD)().translate,
                    i = (0, p.j5)(),
                    d = (0, O.Y0)().isFocusVisible;
                return (0, A.jsx)(Ze, {
                    ref: n,
                    onClick: function(e) {
                        e.stopPropagation(), t(o)
                    },
                    selected: i.includes(o.id),
                    "data-focus-visible": d,
                    children: (0, A.jsx)(Ue, {
                        children: r("hrSP")
                    })
                })
            }), i.TF.Result, function(e) {
                var o, t = e.odd,
                    n = e.showLabel;
                if (!("result" in t)) return null;
                var i = null !== (o = t.result) && void 0 !== o ? o : r.TZU.Void;
                return (0, A.jsxs)(Ye, {
                    result: i,
                    children: [n ? (0, A.jsx)(Ge, {
                        result: i,
                        children: t.name
                    }) : null, (0, A.jsx)(Me, {
                        result: i,
                        children: (0, A.jsx)(Ke.K, {
                            messageKey: qe(i)
                        })
                    })]
                })
            });

            function oo(e) {
                return oo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, oo(e)
            }
            var to = ["variant", "odd", "asOutright", "onOddSelect"];

            function no(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function ro(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? no(Object(t), !0).forEach(function(o) {
                        io(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : no(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function io(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != oo(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != oo(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == oo(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var lo = function(e) {
                var o = e.variant,
                    t = e.odd,
                    p = e.asOutright,
                    f = e.onOddSelect,
                    y = function(e, o) {
                        if (null == e) return {};
                        var t, n, r = function(e, o) {
                            if (null == e) return {};
                            var t = {};
                            for (var n in e)
                                if ({}.hasOwnProperty.call(e, n)) {
                                    if (-1 !== o.indexOf(n)) continue;
                                    t[n] = e[n]
                                }
                            return t
                        }(e, o);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < i.length; n++) t = i[n], -1 === o.indexOf(t) && {}.propertyIsEnumerable.call(e, t) && (r[t] = e[t])
                        }
                        return r
                    }(e, to),
                    b = s.k.systemParameters.useData().boostedOddsDenmarkView,
                    v = (0, h.XI)(),
                    O = s.k.auth.useRegDate(),
                    x = c.V.options.useOptions("animationOptions").oddBox,
                    g = (0, n.useContext)(d.gI).variants,
                    m = (0, l.a)({
                        odd: t,
                        asOutright: p
                    }),
                    w = m.priceDirection,
                    S = m.isLocked,
                    B = null == v ? void 0 : v.useSnap(),
                    j = (0, n.useMemo)(function() {
                        var e;
                        return eo[null !== (e = null != o ? o : null == g ? void 0 : g.OddBox) && void 0 !== e ? e : i.TF.Default]
                    }, [o, null == g ? void 0 : g.OddBox]),
                    C = (0, u._$)(t, {
                        boostedOddsDenmarkView: b,
                        regDate: O,
                        betCounts: null == B ? void 0 : B.counts
                    });
                return (0, A.jsx)(a.lT, {
                    isBetBuilder: o === i.TF.BetBuilder,
                    useAnimation: x,
                    children: (0, A.jsx)(j, ro({
                        odd: t,
                        priceDirection: w,
                        isLocked: S,
                        hasWon: t.oddStatus === r.qG_.Win,
                        asOutright: p,
                        onOddSelect: function(e, o) {
                            var t, n;
                            C ? f(ro(ro({}, e), {}, {
                                price: null !== (t = null === (n = e.boostInfo) || void 0 === n ? void 0 : n.price) && void 0 !== t ? t : 0,
                                preBoostedPrice: e.price
                            }), o) : f(e, o)
                        }
                    }, y))
                })
            };

            function ao(e) {
                return ao = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ao(e)
            }

            function co(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function so(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? co(Object(t), !0).forEach(function(o) {
                        uo(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : co(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function uo(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != ao(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != ao(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ao(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var po = function(e, o) {
                return {
                    OddBox: so({
                        boxShadow: void 0,
                        spacing: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.grey.A100,
                        background: e.palette.grey.A100,
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(2),
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "15px"],
                        color: e.palette.text.primary,
                        iconColor: e.palette.text.primary,
                        iconHeight: 22,
                        iconWidth: 22
                    }, o.OddBox),
                    OddBoxLabel: so({
                        textShadow: void 0,
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxLabel),
                    OddBoxSelected: so({
                        borderColor: e.palette.primary.main,
                        background: e.palette.primary.main,
                        color: e.palette.primary.contrastText,
                        iconColor: e.palette.primary.contrastText
                    }, o.OddBoxSelected),
                    OddBoxLabelSelected: so({
                        color: e.palette.primary.contrastText
                    }, o.OddBoxLabelSelected),
                    OddBoxWon: so({
                        borderColor: "rgba(76, 175, 80, 1)",
                        background: "rgba(76, 175, 80, 1)",
                        color: "rgba(255, 255, 255, 1)"
                    }, o.OddBoxWon),
                    OddBoxLabelWon: so({
                        color: "rgba(255, 255, 255, 1)"
                    }, o.OddBoxLabelWon),
                    OddBoxEventDetails: so({
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(2)
                    }, o.OddBoxEventDetails),
                    OddBoxWin: so({
                        textShadow: void 0,
                        boxShadow: void 0,
                        spacing: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: "rgba(76, 175, 80, 1)",
                        background: "rgba(76, 175, 80, 1)",
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(2),
                        iconHeight: 22,
                        iconWidth: 22
                    }, o.OddBoxEventDetails),
                    OddBoxWinOdd: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxWinOdd),
                    OddBoxWinLabel: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxWinLabel),
                    OddBoxHalfWin: so({
                        textShadow: void 0,
                        boxShadow: void 0,
                        spacing: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: "rgba(33, 150, 243, 1)",
                        background: "rgba(33, 150, 243, 1)",
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(2),
                        iconHeight: 22,
                        iconWidth: 22
                    }, o.OddBoxHalfWin),
                    OddBoxHalfWinOdd: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxHalfWinOdd),
                    OddBoxHalfWinLabel: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxHalfWinLabel),
                    OddBoxHalfLost: so({
                        textShadow: void 0,
                        boxShadow: void 0,
                        spacing: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: "rgba(255, 152, 0, 1)",
                        background: "rgba(255, 152, 0, 1)",
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(2),
                        iconHeight: 22,
                        iconWidth: 22
                    }, o.OddBoxHalfLost),
                    OddBoxHalfLostOdd: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxHalfLostOdd),
                    OddBoxHalfLostLabel: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxHalfLostLabel),
                    OddBoxVoid: so({
                        textShadow: void 0,
                        boxShadow: void 0,
                        spacing: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: "rgba(66, 66, 66, 1)",
                        background: "rgba(66, 66, 66, 1)",
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(2),
                        iconHeight: 22,
                        iconWidth: 22
                    }, o.OddBoxVoid),
                    OddBoxVoidOdd: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxVoidOdd),
                    OddBoxVoidLabel: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxVoidLabel),
                    OddBoxLost: so({
                        textShadow: void 0,
                        boxShadow: void 0,
                        spacing: e.spacing(.5),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: "rgba(251, 52, 52, 1)",
                        background: "rgba(251, 52, 52, 1)",
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(2),
                        iconHeight: 22,
                        iconWidth: 22
                    }, o.OddBoxLost),
                    OddBoxLostOdd: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxLostOdd),
                    OddBoxLostLabel: so({
                        textShadow: void 0,
                        color: "rgba(255, 255, 255, 1)",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, o.OddBoxLostLabel)
                }
            }
        },
        44706: (e, o, t) => {
            t.d(o, {
                l: () => a
            });
            var n = t(38089),
                r = t(21668),
                i = t(5240),
                d = t(56493),
                l = (0, n.vt)()((0, r.D)(function(e, o) {
                    return {
                        oddIds: {},
                        correctScorePicks: {},
                        getOddIdsByToto: function(e) {
                            var t;
                            return null !== (t = o().oddIds[e]) && void 0 !== t ? t : {}
                        },
                        toggle: function(o) {
                            var t = o.odd,
                                n = o.eventId,
                                r = o.totoId;
                            e(function(e) {
                                e.oddIds[r] || (e.oddIds[r] = {}), e.oddIds[r][n] || (e.oddIds[r][n] = []);
                                var o = e.oddIds[r][n].findIndex(function(e) {
                                    return e === t.id
                                });
                                o < 0 ? e.oddIds[r][n].push(t.id) : e.oddIds[r][n].splice(o, 1)
                            })
                        },
                        togglePick: function(o) {
                            var t = o.pick,
                                n = o.eventId,
                                r = o.totoId,
                                i = o.odds;
                            if (e(function(e) {
                                    e.oddIds[r] || (e.oddIds[r] = {}), e.oddIds[r][n] || (e.oddIds[r][n] = [null]), e.correctScorePicks[r] || (e.correctScorePicks[r] = {}), e.correctScorePicks[r][n] = t
                                }), t.every(Boolean)) {
                                var d = i.find(function(e) {
                                    return e.name === t.join(":")
                                });
                                d && e(function(e) {
                                    var o = e.oddIds[r][n].length;
                                    e.oddIds[r][n][o - 1] = d.id
                                })
                            }
                        },
                        clearOdds: function(o) {
                            e(function(e) {
                                e.oddIds[o] = {}, e.correctScorePicks[o] = {}
                            })
                        },
                        addCorrectScore: function(o) {
                            var t = o.eventId,
                                n = o.totoId;
                            e(function(e) {
                                e.oddIds[n][t].push(null), delete e.correctScorePicks[n][t]
                            })
                        },
                        removeCorrectScore: function(o) {
                            var t = o.eventId,
                                n = o.oddId,
                                r = o.totoId;
                            e(function(e) {
                                e.oddIds[r] || (e.oddIds[r] = {}), e.oddIds[r][t] || (e.oddIds[r][t] = []);
                                var o = e.oddIds[r][t].findIndex(function(e) {
                                    return e === n
                                });
                                e.oddIds[r][t].splice(o, 1)
                            })
                        },
                        clearCorrectScore: function(o) {
                            var t = o.eventId,
                                n = o.totoId;
                            e(function(e) {
                                delete e.oddIds[n][t]
                            })
                        }
                    }
                })),
                a = (0, d.y6)(l, {
                    methods: ["getOddIdsByToto", "toggle", "addCorrectScore", "togglePick", "removeCorrectScore", "clearCorrectScore", "clearOdds"],
                    customHooks: {
                        useOddIds: function(e) {
                            var o = e.eventId,
                                t = e.totoId,
                                n = a.customHooks.useOddIdsByToto(t);
                            if (!n) return [];
                            var r = n[o];
                            return null != r ? r : []
                        },
                        useOddIdsByToto: function(e) {
                            return l(function(o) {
                                var t;
                                return null !== (t = o.oddIds[e]) && void 0 !== t ? t : {}
                            })
                        },
                        useSelectedCorrectScoreIds: function(e) {
                            var o = a.customHooks.useOddIds(e);
                            return o.slice(0, o.length - 1).filter(i.gC)
                        },
                        useCorrectScorePicks: function(e) {
                            var o, t = e.eventId,
                                n = e.totoId,
                                r = l(function(e) {
                                    return e.correctScorePicks[n]
                                });
                            return r && null !== (o = r[t]) && void 0 !== o ? o : []
                        }
                    }
                })
        },
        77375: (e, o, t) => {
            t.d(o, {
                rO: () => x,
                lT: () => j
            });
            var n = t(14041),
                r = t(83633),
                i = t(69046),
                d = t(31348),
                l = t(59349);

            function a(e) {
                return a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, a(e)
            }

            function c(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function s(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? c(Object(t), !0).forEach(function(o) {
                        u(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : c(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function u(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != a(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != a(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == a(o) ? o : o + ""
                }(o)) in e ? Object.defineProperty(e, o, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[o] = t, e
            }
            var p = t(31085);

            function f(e) {
                return f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, f(e)
            }

            function y(e, o) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    o && (n = n.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(e, o).enumerable
                    })), t.push.apply(t, n)
                }
                return t
            }

            function h(e) {
                for (var o = 1; o < arguments.length; o++) {
                    var t = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? y(Object(t), !0).forEach(function(o) {
                        b(e, o, t[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : y(Object(t)).forEach(function(o) {
                        Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o))
                    })
                }
                return e
            }

            function b(e, o, t) {
                return (o = function(e) {
                    var o = function(e, o) {
                        if ("object" != f(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, o || "default");
                            if ("object" != f(n)) return n;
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

            function v(e, o) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, o) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, i, d, l = [],
                            a = !0,
                            c = !1;
                        try {
                            if (i = (t = t.call(e)).next, 0 === o) {
                                if (Object(t) !== t) return;
                                a = !1
                            } else
                                for (; !(a = (n = i.call(t)).done) && (l.push(n.value), l.length !== o); a = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!a && null != t.return && (d = t.return(), Object(d) !== d)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return l
                    }
                }(e, o) || function(e, o) {
                    if (e) {
                        if ("string" == typeof e) return O(e, o);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? O(e, o) : void 0
                    }
                }(e, o) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e, o) {
                (null == o || o > e.length) && (o = e.length);
                for (var t = 0, n = Array(o); t < o; t++) n[t] = e[t];
                return n
            }
            var x = function(e) {
                    var o = e.useAnimation,
                        t = e.animationType,
                        n = e.children;
                    return o ? (0, p.jsx)(g, {
                        animationType: t,
                        children: n
                    }) : n
                },
                g = function(e) {
                    var o = e.animationType,
                        t = e.children,
                        i = v((0, n.useState)(!1), 2),
                        l = i[0],
                        a = i[1],
                        c = v((0, n.useState)(!0), 2),
                        s = c[0],
                        u = c[1],
                        p = function(e) {
                            var o = {
                                    initial: {
                                        opacity: 0,
                                        y: 200
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        duration: d.e.betSlipEnter,
                                        y: {
                                            type: "spring",
                                            visualDuration: d.e.betSlipEnter,
                                            bounce: .7
                                        }
                                    }
                                },
                                t = {
                                    scale: 1,
                                    boxShadow: "0 0 0 rgba(0, 0, 0, 0)"
                                },
                                n = {
                                    initial: t,
                                    transition: {
                                        duration: d.e.betSlip,
                                        ease: "easeOut",
                                        times: [0, .3, .6, 1]
                                    },
                                    animate: {
                                        scale: [1, 1.2, .95, 1],
                                        boxShadow: ["0 0 0 rgba(0, 0, 0, 0)", "0 10px 20px rgba(0, 0, 0, 0.3)", "0 0 0 rgba(0, 0, 0, 0)", "0 0 0 rgba(0, 0, 0, 0)"]
                                    }
                                },
                                r = {
                                    initial: t,
                                    transition: {
                                        duration: d.e.betSlip,
                                        ease: "easeOut",
                                        times: [0, .5, 1]
                                    },
                                    animate: {
                                        scale: [1, .8, 1],
                                        boxShadow: ["0 0 0 rgba(0,0,0,0)", "0 5px 10px rgba(0,0,0,0.3)", "0 0 0 rgba(0,0,0,0)"]
                                    }
                                };
                            switch (e) {
                                case "bubble":
                                    return n;
                                case "shrink":
                                    return r;
                                case "enter":
                                    return o
                            }
                        }(l ? o : "enter");
                    (0, r.iX)("onSelectionToggle", function() {
                        return u(!0)
                    });
                    return (0, n.cloneElement)(t, h(h({}, s ? p : {
                        initial: {
                            boxShadow: "",
                            opacity: ""
                        }
                    }), {}, {
                        onAnimationComplete: function() {
                            l || a(!0), u(!1)
                        }
                    }))
                };
            var m = t(40858),
                w = (0, t(24662).Ay)(m.P.div).withConfig({
                    displayName: "OddBoxstyled__OddBoxContainer",
                    componentId: "sc-1l2dnao-0"
                })(["overflow:hidden;position:fixed;z-index:1000;pointer-events:none;& > button{height:100%;width:100%;}"]);

            function S(e, o) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, o) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, i, d, l = [],
                            a = !0,
                            c = !1;
                        try {
                            if (i = (t = t.call(e)).next, 0 === o) {
                                if (Object(t) !== t) return;
                                a = !1
                            } else
                                for (; !(a = (n = i.call(t)).done) && (l.push(n.value), l.length !== o); a = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!a && null != t.return && (d = t.return(), Object(d) !== d)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return l
                    }
                }(e, o) || function(e, o) {
                    if (e) {
                        if ("string" == typeof e) return B(e, o);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? B(e, o) : void 0
                    }
                }(e, o) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function B(e, o) {
                (null == o || o > e.length) && (o = e.length);
                for (var t = 0, n = Array(o); t < o; t++) n[t] = e[t];
                return n
            }
            var j = function(e) {
                    var o = e.useAnimation,
                        t = e.isBoosted,
                        n = e.isBetBuilder,
                        r = e.children;
                    return o ? (0, p.jsx)(C, {
                        isBetBuilder: n,
                        isBoosted: t,
                        children: r
                    }) : r
                },
                C = function(e) {
                    var o = e.children,
                        t = e.isBoosted,
                        r = e.isBetBuilder,
                        i = S((0, n.useState)(!1), 2),
                        l = i[0],
                        a = i[1],
                        c = (0, n.useRef)(null),
                        s = (0, n.cloneElement)(o, {
                            setReference: function(e) {
                                c.current = e
                            },
                            onOddSelect: function(e, t) {
                                var n, r;
                                null === (n = (r = o.props).onOddSelect) || void 0 === n || n.call(r, e, t), d.W.methods.getBetSlipHeaderRef() && (null != t && t.isLongPress || a(!0))
                            }
                        });
                    return (0, p.jsxs)(n.Fragment, {
                        children: [s, l ? (0, p.jsx)(P, {
                            isBetBuilder: r,
                            isBoosted: t,
                            onComplete: function() {
                                return a(!1)
                            },
                            reference: c,
                            children: o
                        }) : null]
                    })
                },
                P = function(e) {
                    var o, t, r = e.children,
                        a = e.reference,
                        c = e.onComplete,
                        u = e.isBoosted,
                        f = e.isBetBuilder,
                        y = {
                            duration: d.e.oddBox,
                            delay: 0,
                            ease: "easeOut",
                            times: [0, .3, .6, 1]
                        },
                        h = function(e) {
                            var o = e.id,
                                t = e.animatedElement,
                                n = e.isBoosted,
                                r = e.isBetBuilder,
                                a = (0, i.a)({
                                    id: o,
                                    isBoosted: n,
                                    isBetBuilder: r
                                }),
                                c = d.W.methods.getBetSlipHeaderRef();
                            if (!t || !c) return null;
                            var u = t.getBoundingClientRect(),
                                p = u.x,
                                f = u.y,
                                y = u.width,
                                h = c.getBoundingClientRect(),
                                b = {
                                    left: (0, l.o$)(h.x + .2 * h.width),
                                    top: (0, l.o$)(h.y)
                                },
                                v = {
                                    left: (0, l.o$)(p),
                                    top: (0, l.o$)(f)
                                },
                                O = {
                                    opacity: .7
                                },
                                x = {
                                    opacity: .7
                                };
                            return a ? {
                                from: s(s(s({}, v), O), {}, {
                                    width: y,
                                    borderRadius: 100
                                }),
                                to: s(s(s({}, b), x), {}, {
                                    width: 24,
                                    borderRadius: 4
                                })
                            } : {
                                from: s(s(s({}, b), O), {}, {
                                    width: 24,
                                    borderRadius: 100
                                }),
                                to: s(s(s({}, v), x), {}, {
                                    width: y,
                                    borderRadius: 4
                                })
                            }
                        }({
                            id: r.props.odd.id,
                            animatedElement: a.current,
                            isBoosted: u,
                            isBetBuilder: f
                        });
                    return (0, p.jsx)(w, {
                        style: {
                            width: "".concat(null === (o = a.current) || void 0 === o ? void 0 : o.getBoundingClientRect().width, "px"),
                            height: "".concat(null === (t = a.current) || void 0 === t ? void 0 : t.getBoundingClientRect().height, "px")
                        },
                        onAnimationComplete: c,
                        initial: null == h ? void 0 : h.from,
                        animate: null == h ? void 0 : h.to,
                        transition: y,
                        children: (0, n.cloneElement)(r)
                    })
                }
        },
        83674: (e, o, t) => {
            t.d(o, {
                kF: () => T,
                Ht: () => C,
                XI: () => W
            });
            var n = t(33673),
                r = t(64349),
                i = t(94204),
                d = t(89168),
                l = t(17266),
                a = t(83633),
                c = t(96099);

            function s(e) {
                return s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, s(e)
            }

            function u(e, o) {
                for (var t = 0; t < o.length; t++) {
                    var n = o[t];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, p(n.key), n)
                }
            }

            function p(e) {
                var o = function(e, o) {
                    if ("object" != s(e) || !e) return e;
                    var t = e[Symbol.toPrimitive];
                    if (void 0 !== t) {
                        var n = t.call(e, o || "default");
                        if ("object" != s(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === o ? String : Number)(e)
                }(e, "string");
                return "symbol" == s(o) ? o : o + ""
            }

            function f(e, o, t) {
                y(e, o), o.set(e, t)
            }

            function y(e, o) {
                if (o.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object")
            }

            function h(e, o) {
                return e.get(v(e, o))
            }

            function b(e, o, t) {
                return e.set(v(e, o), t), t
            }

            function v(e, o, t) {
                if ("function" == typeof e ? e === o : e.has(o)) return arguments.length < 3 ? o : t;
                throw new TypeError("Private element is not present on this object")
            }
            var O = function() {
                    return "".concat((0, n.GN)().commonGateway, "BoostedBets/GetCounts")
                },
                x = function() {
                    return "".concat((0, n.GN)().commonGateway, "BoostedBets/GetCountsByIntegration")
                },
                g = new WeakMap,
                m = new WeakMap,
                w = new WeakMap,
                S = new WeakMap,
                B = new WeakMap,
                j = new WeakSet,
                C = function() {
                    return e = function e(o) {
                        var t, n;
                        ! function(e, o) {
                            if (!(e instanceof o)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), y(t = this, n = j), n.add(t), f(this, g, void 0), f(this, m, null), f(this, w, (0, d.BX)({
                            counts: null
                        })), f(this, S, new r.i9({
                            method: "POST",
                            path: O,
                            useAuthorizationHeader: !0
                        })), f(this, B, new r.i9({
                            method: "POST",
                            path: x
                        })), b(g, this, o)
                    }, (o = [{
                        key: "counts",
                        get: function() {
                            return h(w, this).counts
                        }
                    }, {
                        key: "fetch",
                        value: function(e, o) {
                            var t;
                            if (null !== (t = h(g, this)) && void 0 !== t && t.instanceKey && (null != o && o.passSubscribe || v(j, this, P).call(this), 0 !== e.length)) {
                                var n = Boolean(l.k.auth.getAccessToken()),
                                    r = {
                                        itemIds: e
                                    };
                                return b(m, this, r), n ? v(j, this, L).call(this, r) : v(j, this, A).call(this, r)
                            }
                        }
                    }, {
                        key: "refresh",
                        value: function() {
                            var e, o;
                            null !== (e = h(m, this)) && void 0 !== e && e.itemIds && this.fetch(null === (o = h(m, this)) || void 0 === o ? void 0 : o.itemIds, {
                                passSubscribe: !0
                            })
                        }
                    }, {
                        key: "stop",
                        value: function() {
                            h(S, this).stop(), h(B, this).stop(), v(j, this, V).call(this)
                        }
                    }, {
                        key: "useSnap",
                        value: function() {
                            return (0, i.s)(h(w, this))
                        }
                    }]) && u(e.prototype, o), t && u(e, t), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), e;
                    var e, o, t
                }();

            function P() {
                var e, o, t = this;
                null !== (e = h(g, this)) && void 0 !== e && e.instanceKey && (k[null === (o = h(g, this)) || void 0 === o ? void 0 : o.instanceKey] && v(j, this, V).call(this), k[h(g, this).instanceKey] = a.Bt.subEach(["onUserSignIn", "onUserSignOut", "onCashOut", "onBetCancel", "onBetPlacement"], function() {
                    t.refresh()
                }))
            }

            function V() {
                var e, o, t, n = null !== (e = null === (o = h(g, this)) || void 0 === o ? void 0 : o.instanceKey) && void 0 !== e ? e : "";
                n && (null === (t = k[n]) || void 0 === t || t.forEach(function(e) {
                    return e()
                }), delete k[n])
            }

            function L(e) {
                var o = this;
                h(S, this).fetch(e).then(function(e) {
                    var t, n, r = e.data;
                    r && (h(w, o).counts = r.itemCounts, null === (t = h(g, o)) || void 0 === t || null === (n = t.onAfterFetch) || void 0 === n || n.call(t, r.itemCounts))
                })
            }

            function A(e) {
                var o = this;
                h(B, this).fetch(e).then(function(e) {
                    var t, n, r = e.data;
                    r && (h(w, o).counts = r.itemCounts, null === (t = h(g, o)) || void 0 === t || null === (n = t.onAfterFetch) || void 0 === n || n.call(t, r.itemCounts))
                })
            }
            var k = {},
                I = (0, c.r)(C, "BoostedBetsCounts"),
                W = I.useSafeContextStore,
                T = I.ValueProvider
        }
    }
]);