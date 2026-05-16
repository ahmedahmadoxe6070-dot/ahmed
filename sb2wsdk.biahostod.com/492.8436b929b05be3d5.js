"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [492], {
        6224: (e, t, n) => {
            n.d(t, {
                P: () => v,
                S: () => g
            });
            var o = n(19100),
                r = n(131),
                i = n(24662),
                a = n(59349),
                l = i.Ay.div.withConfig({
                    displayName: "BlitzBetLabelstyled__BlitzBetLabelContainer",
                    componentId: "sc-1fbs3wo-0"
                })(["display:flex;justify-content:center;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.BlitzBetLabel;
                    return (0, i.AH)(["background:", ";", ";", ";"], null == t ? void 0 : t.background, a.se.getPaddingStyles(t), a.se.getBorderStyles(t))
                }),
                d = i.Ay.img.withConfig({
                    displayName: "BlitzBetLabelstyled__BlitzBetLabelImage",
                    componentId: "sc-1fbs3wo-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BlitzBetLabel;
                    return (0, i.AH)(["", ""], a.se.getSizeStyles({
                        height: null == t ? void 0 : t.iconHeight
                    }))
                }),
                s = n(14041),
                c = n(31085);

            function u(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (o = i.call(n)).done) && (l.push(o.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var v = function(e) {
                var t = e.tooltipStrategy,
                    n = e.tooltipPlacement,
                    i = o.V.options.useOptions("iconOverrideOptions"),
                    a = u((0, s.useState)(!1), 2),
                    p = a[0],
                    v = a[1];
                return null == i || !i.iconName.blitzBet || p ? null : (0, c.jsx)(r.wV, {
                    title: "blitzBetLabelMessage",
                    strategy: t,
                    placement: n,
                    children: (0, c.jsx)(l, {
                        children: (0, c.jsx)(d, {
                            src: i.iconName.blitzBet,
                            loading: "lazy",
                            alt: "insights",
                            onError: function() {
                                return v(!0)
                            }
                        })
                    })
                })
            };

            function m(e) {
                return m = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, m(e)
            }

            function y(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function f(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? y(Object(n), !0).forEach(function(t) {
                        h(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : y(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function h(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != m(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != m(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == m(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var g = function(e, t) {
                return {
                    BlitzBetLabel: f({
                        iconWidth: 12,
                        iconHeight: 12,
                        borderColor: "unset",
                        borderRadius: 2,
                        borderWidth: 0,
                        background: e.palette.primary.main,
                        paddingVertical: 2,
                        paddingHorizontal: 2
                    }, t.BlitzBetLabel)
                }
            }
        },
        90492: (e, t, n) => {
            n.d(t, {
                EF: () => md,
                sT: () => Fa,
                rO: () => wt,
                i$: () => kl,
                A: () => xd,
                o5: () => Ot,
                TG: () => Ya,
                hC: () => _l,
                om: () => Bd
            });
            var o = n(14041),
                r = n(58999),
                i = n(8145),
                a = n(5240),
                l = n(53e3),
                d = n(17712),
                s = n(10564),
                c = n(24662),
                u = n(21913),
                p = n(131),
                v = n(33220),
                m = n(59349),
                y = n(41591),
                f = n(67527),
                h = n(35475),
                g = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxRoot",
                    componentId: "sc-ksk2ut-0"
                })([""]),
                x = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxWrapper",
                    componentId: "sc-ksk2ut-1"
                })(["display:grid;row-gap:12px;"]),
                b = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__IconsWrapper",
                    componentId: "sc-ksk2ut-2"
                })(["display:grid;gap:8px;grid-auto-flow:column;align-items:center;justify-items:end;"]),
                w = (0, c.Ay)(f.eF).withConfig({
                    displayName: "EventBoxstyled__EventBoxStreamingIcon",
                    componentId: "sc-ksk2ut-3"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxStreamingIcon;
                    return (0, c.AH)(["", " color:", ";"], m.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }), null == t ? void 0 : t.iconColor)
                }),
                S = (0, c.Ay)(u.Tt).withConfig({
                    displayName: "EventBoxstyled__ZeroMargin",
                    componentId: "sc-ksk2ut-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxZeroMargin;
                    return (0, c.AH)(["", " ", ""], m.se.getPaddingStyles(t), m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                j = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__LabelContainer",
                    componentId: "sc-ksk2ut-5"
                })(["display:flex;", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.EventBoxLabelIcon,
                        r = n.EventBoxZeroMargin,
                        i = (0, m._h)(r).normalized;
                    return null != o && o.iconHeight ? (0, c.AH)(["img{", "}"], m.se.getSizeStyles({
                        height: null == o ? void 0 : o.iconHeight
                    })) : (0, c.AH)(["", " img{height:calc( ", " + ", " + ", " );}"], m.se.getFontStyles(null == r ? void 0 : r.font), (0, m.a0)(null == r || null === (t = r.font) || void 0 === t ? void 0 : t[4]), i.top, i.bottom)
                }),
                B = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__CategoryChampionship",
                    componentId: "sc-ksk2ut-6"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxCategoryChampionship;
                    return (0, c.AH)(["", " ", ""], m.se.getClippedTextStyles(), m.se.getTextStyles(t))
                }),
                E = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__CategoryChampionshipWrapper",
                    componentId: "sc-ksk2ut-7"
                })(["display:grid;grid-auto-flow:column;grid-gap:8px;align-items:center;grid-template-columns:max-content auto;", "{", "}"], v.Z$, function(e) {
                    var t = e.theme.preset.EventBoxSportIcon;
                    return (0, v.D)(t)
                }),
                O = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__DateTime",
                    componentId: "sc-ksk2ut-8"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxDateTime;
                    return (0, c.AH)(["", " ", ""], m.se.getTextStyles(t), m.se.getClippedTextStyles())
                }),
                C = (0, c.Ay)(h.d5).withConfig({
                    displayName: "EventBoxstyled__LiveTime",
                    componentId: "sc-ksk2ut-9"
                })([""]),
                k = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__DefaultWrapperStyles",
                    componentId: "sc-ksk2ut-10"
                })(["display:grid;grid-auto-flow:column;grid-gap:8px;align-items:center;"]),
                I = (0, c.Ay)(k).withConfig({
                    displayName: "EventBoxstyled__LiveTimeWrapper",
                    componentId: "sc-ksk2ut-11"
                })(["grid-template-columns:max-content auto;"]),
                A = (0, c.Ay)(k).withConfig({
                    displayName: "EventBoxstyled__TimeWrapper",
                    componentId: "sc-ksk2ut-12"
                })(["display:flex;flex-grow:1;justify-content:space-between;"]),
                H = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__OfferWrapper",
                    componentId: "sc-ksk2ut-13"
                })(["display:flex;gap:8px;align-items:center;justify-content:center;"]),
                P = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__MarketBoxAllMarketsWrapper",
                    componentId: "sc-ksk2ut-14"
                })(["display:grid;align-items:end;align-self:center;column-gap:16px;row-gap:16px;height:100%;grid-auto-flow:row;"]),
                _ = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__MarketBoxWrapper",
                    componentId: "sc-ksk2ut-15"
                })(["display:grid;align-items:end;align-self:center;height:100%;", ""], function(e) {
                    var t = e.theme,
                        n = e.marketCount,
                        o = e.showEventDetails,
                        r = t.preset,
                        i = r.EventBoxDetailsButton,
                        a = r.MarketBoxWrapper;
                    return (0, c.AH)(["column-gap:", ";grid-template-columns:repeat(", ",1fr) ", ";"], (0, m.o$)(null == a ? void 0 : a.spacing), n, o ? " ".concat((0, m.o$)(null == i ? void 0 : i.width)) : "")
                }),
                L = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__MarketBoxPlaceholderContainer",
                    componentId: "sc-ksk2ut-16"
                })(["display:grid;"]),
                N = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__MarketBoxPlaceholder",
                    componentId: "sc-ksk2ut-17"
                })(["display:flex;justify-content:center;align-items:center;text-align:center;", ""], function(e) {
                    var t, n, o = e.theme.preset,
                        r = o.EventBoxPlaceholder,
                        i = o.EventBoxCompetitor;
                    return (0, c.AH)(["color:", ";", ";background:", ";", " ", ""], null !== (t = null == r ? void 0 : r.color) && void 0 !== t ? t : null == i ? void 0 : i.color, m.se.getFontStyles(null !== (n = null == r ? void 0 : r.font) && void 0 !== n ? n : null == i ? void 0 : i.font), null == r ? void 0 : r.background, m.se.getPaddingStyles(r), m.se.getBorderStyles(r))
                }),
                W = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxChampionshipWrapperBase",
                    componentId: "sc-ksk2ut-18"
                })(["display:grid;grid-template-columns:auto max-content;align-items:center;gap:8px;"]),
                D = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxChampionshipIconsContainer",
                    componentId: "sc-ksk2ut-19"
                })(["display:grid;grid-auto-flow:column;align-items:center;grid-gap:8px;"]),
                T = c.Ay.button.withConfig({
                    displayName: "EventBoxstyled__EventBoxDetailsButtonBase",
                    componentId: "sc-ksk2ut-20"
                })(["", ""], function(e) {
                    var t, n, o, i, a, l, d, s = e.theme,
                        u = e.oddBoxVariant,
                        p = (0, y.te)(s, u),
                        v = p.OddBox,
                        f = p.OddBoxLabel,
                        h = (0, m.Bc)(null == f || null === (t = f.font) || void 0 === t ? void 0 : t[4]),
                        g = (0, m.Bc)(null == v || null === (n = v.font) || void 0 === n ? void 0 : n[4]),
                        x = (0, m.o$)(null !== (o = null == v ? void 0 : v.spacing) && void 0 !== o ? o : 0),
                        b = (0, m._h)(v),
                        w = (0, m.o$)(b.top + b.bottom);
                    switch (u) {
                        case r.TF.OddNameOnTop:
                        case r.TF.OddValueOnTop:
                            return (0, c.AH)(["min-height:calc( ", " + ", " + ", " + ", " + calc(", " * 2) );"], h, g, x, w, (0, m.o$)(null !== (i = null == v ? void 0 : v.borderWidth) && void 0 !== i ? i : 0));
                        case r.TF.OddValueOnly:
                            return (0, c.AH)(["min-height:calc( ", " + ", " + calc(", " * 2) );"], g, w, (0, m.o$)(null !== (a = null == v ? void 0 : v.borderWidth) && void 0 !== a ? a : 0));
                        case r.TF.American:
                            return (0, c.AH)(["min-height:max( 45px,calc( ", " + ", " + 8px + calc(", " * 2) ) );"], h, g, (0, m.o$)(null !== (l = null == v ? void 0 : v.borderWidth) && void 0 !== l ? l : 0));
                        default:
                            return (0, c.AH)(["min-height:calc( max(", ",", ") + ", " + calc(", " * 2) );"], h, g, w, (0, m.o$)(null !== (d = null == v ? void 0 : v.borderWidth) && void 0 !== d ? d : 0))
                    }
                }),
                V = (0, c.Ay)(T).withConfig({
                    displayName: "EventBoxstyled__EventDetailsButton",
                    componentId: "sc-ksk2ut-21"
                })(["cursor:pointer;display:grid;gap:4px;place-items:center;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.EventBoxDetailsButton,
                        o = t.EventBoxDetailsButtonHovered;
                    return (0, c.AH)(["", ";"], m.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                M = (0, c.Ay)(p.QE).withConfig({
                    displayName: "EventBoxstyled__EventDetailsOpenIndicator",
                    componentId: "sc-ksk2ut-22"
                })([""]),
                F = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxInfoBase",
                    componentId: "sc-ksk2ut-23"
                })(["display:flex;align-items:center;gap:8px;"]),
                z = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxDroppedStatusContainer",
                    componentId: "sc-ksk2ut-24"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxCompetitor;
                    return (0, c.AH)(["height:100%;color:", ";", ""], null == t ? void 0 : t.color, m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                R = (0, c.Ay)(p.a).withConfig({
                    displayName: "EventBoxstyled__DetailsRadioButton",
                    componentId: "sc-ksk2ut-25"
                })(["justify-self:center;align-self:center;> input{cursor:pointer;width:20px;height:20px;}"]),
                $ = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxTotoChampionshipWrapperBase",
                    componentId: "sc-ksk2ut-26"
                })(["display:grid;grid-template-columns:auto max-content;align-items:center;gap:8px;"]),
                K = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxTotoInfoBase",
                    componentId: "sc-ksk2ut-27"
                })(["display:flex;align-items:center;gap:8px;"]),
                Y = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__TotoEventBoxWrapper",
                    componentId: "sc-ksk2ut-28"
                })(["display:flex;gap:4px;"]),
                Z = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxNumber",
                    componentId: "sc-ksk2ut-29"
                })(["", ""], function(e) {
                    var t, n, o = e.theme.preset,
                        r = o.EventBoxNumber,
                        i = o.EventBoxDateTime;
                    return (0, c.AH)(["color:", ";background:", ";", " ", " ", ""], null !== (t = null == r ? void 0 : r.color) && void 0 !== t ? t : null == i ? void 0 : i.color, null == r ? void 0 : r.background, m.se.getPaddingStyles(r), m.se.getBorderStyles(r), m.se.getFontStyles(null !== (n = null == r ? void 0 : r.font) && void 0 !== n ? n : null == i ? void 0 : i.font))
                }),
                J = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxHeaderRow",
                    componentId: "sc-ksk2ut-30"
                })(["display:flex;gap:6px;align-items:center;"]),
                U = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxHeaderContainer",
                    componentId: "sc-ksk2ut-31"
                })(["display:grid;gap:6px;grid-template-columns:max-content auto max-content;", ""], function(e) {
                    var t = e.theme.preset.EventBox;
                    return (0, c.AH)(["", ";padding-bottom:0;"], m.se.getPaddingStyles(t))
                }),
                G = (0, c.Ay)(v.Z$).withConfig({
                    displayName: "EventBoxstyled__SportIconWrapper",
                    componentId: "sc-ksk2ut-32"
                })(["flex-shrink:0;", ""], function(e) {
                    var t = e.theme.preset.EventBoxSportIcon;
                    return (0, v.D)(t)
                }),
                q = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__PopoverContainer",
                    componentId: "sc-ksk2ut-33"
                })(["overflow:hidden;display:grid;box-sizing:border-box;z-index:2;box-shadow:rgba(0,0,0,0.18) 0 15px 80px,rgba(0,0,0,0.09) 0 1.87823px 10.0172px;", ""], function(e) {
                    var t = e.theme.preset.EventBox;
                    return (0, c.AH)(["background:", ";", ";", "{border:none;}"], null == t ? void 0 : t.background, m.se.getBorderStyles(t), Q)
                }),
                Q = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxContainerBase",
                    componentId: "sc-ksk2ut-34"
                })([""]),
                X = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__DetailsContainer",
                    componentId: "sc-ksk2ut-35"
                })(["max-height:300px;overflow:auto;", ""], function(e) {
                    var t = e.theme.preset.EventBox;
                    return (0, c.AH)(["background:", ";", ";"], null == t ? void 0 : t.background, m.se.getPaddingStyles(t))
                }),
                ee = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxExpandableContainer",
                    componentId: "sc-ksk2ut-36"
                })(["overflow:hidden;position:relative;display:grid;height:100%;grid-template-rows:max-content 1fr max-content;box-sizing:border-box;", ""], function(e) {
                    var t = e.theme.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", ";", " ", "{border:none;}"], null == t ? void 0 : t.boxShadow, m.se.getBorderStyles(t), m.se.getBackgroundImageStyles(null == t ? void 0 : t.backgroundImage, null == t ? void 0 : t.background), Q)
                }),
                te = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__MarketName",
                    componentId: "sc-ksk2ut-37"
                })(["", ";"], function(e) {
                    var t, n = e.theme.preset.AlternativeMarket;
                    return (0, c.AH)(["text-align:", ";text-transform:", ";background:", ";color:", ";", ";", ";", ";"], null !== (t = null == n ? void 0 : n.textAlign) && void 0 !== t ? t : "center", null == n ? void 0 : n.textTransform, null == n ? void 0 : n.background, null == n ? void 0 : n.color, m.se.getFontStyles(null == n ? void 0 : n.font), m.se.getPaddingStyles(n), m.se.getBorderStyles(n))
                }),
                ne = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__MarketNamePlaceholder",
                    componentId: "sc-ksk2ut-38"
                })(["", ""], function(e) {
                    var t, n, o, r = e.theme.preset,
                        i = r.MarketBox,
                        a = r.AlternativeMarket,
                        l = (0, m._h)(a).normalized,
                        d = (0, m._u)((0, m.Bc)(null == a || null === (t = a.font) || void 0 === t ? void 0 : t[4], null == a || null === (n = a.font) || void 0 === n ? void 0 : n[1]), l.top, l.bottom, (0, m.o$)(null == i ? void 0 : i.spacing)),
                        s = (0, m.o$)(null !== (o = null == a ? void 0 : a.borderWidth) && void 0 !== o ? o : 0);
                    return (0, c.AH)(["height:calc(", " + ", ");"], d, s)
                }),
                oe = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__Divider",
                    componentId: "sc-ksk2ut-39"
                })(["height:100%;width:1px;", ""], function(e) {
                    var t = e.theme.preset.EventBoxDivider;
                    return (0, c.AH)(["background:", ";"], null == t ? void 0 : t.background)
                }),
                re = c.Ay.div.withConfig({
                    displayName: "EventBoxstyled__EventBoxSportIconContainer",
                    componentId: "sc-ksk2ut-40"
                })(["display:grid;grid-auto-flow:column;align-items:center;gap:8px;"]),
                ie = (0, c.Ay)(v.Z$).withConfig({
                    displayName: "EventBoxstyled__AdditionalSportIconWrapper",
                    componentId: "sc-ksk2ut-41"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.EventBoxSportIcon,
                        o = t.EventBoxCompetitor;
                    return (0, c.AH)(["", ";color:", ";"], m.se.getSizeStyles({
                        width: null == n ? void 0 : n.iconWidth,
                        height: null == n ? void 0 : n.iconHeight
                    }), null == o ? void 0 : o.color)
                }),
                ae = (0, c.Ay)(f.wp).withConfig({
                    displayName: "EventBoxstyled__EventBoxCompetitorImage",
                    componentId: "sc-ksk2ut-42"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxCompetitorLogo;
                    return (0, c.AH)(["overflow:hidden;background:", ";", " ", ""], null == t ? void 0 : t.background, m.se.getBorderStyles(t), m.se.getSizeStyles(t))
                }),
                le = n(31085),
                de = function(e) {
                    var t = e.category,
                        n = e.championship,
                        o = e.extraInfo;
                    return (0, le.jsxs)(E, {
                        children: [(0, le.jsx)(s.iF, {
                            category: t,
                            championship: n
                        }), (0, le.jsx)(se, {
                            championship: n,
                            category: t,
                            extraInfo: o
                        })]
                    })
                },
                se = function(e) {
                    var t = e.category,
                        n = e.championship,
                        o = e.extraInfo,
                        r = (0, d.a5)({
                            championship: n,
                            category: t
                        });
                    return (0, le.jsxs)(B, {
                        children: [r, o && " \u2022 ".concat(o)]
                    })
                },
                ce = n(13087),
                ue = n(51357),
                pe = n(73784),
                ve = n(94135),
                me = n(19100),
                ye = n(52045),
                fe = n(27322),
                he = n(3105),
                ge = function(e) {
                    var t, n = e.event,
                        o = e.children,
                        i = e.hideOffers,
                        a = (0, he.kk)().showLiveIndicator,
                        l = void 0 === a || a,
                        d = me.V.options.useOptions("offerOptions"),
                        s = null === (t = n.offers) || void 0 === t ? void 0 : t.find(function(e) {
                            return e.type === ve.p4R.BetBuilder
                        }),
                        c = i || (null == d ? void 0 : d.hideOffers.includes(ve.p4R.BetBuilder));
                    return (0, le.jsxs)(A, {
                        children: [(0, le.jsxs)(H, {
                            children: [s && !c ? (0, le.jsx)(fe.Hp, {
                                offer: s,
                                showDescription: !0,
                                offerOptions: d
                            }) : null, "liveTime" in n ? (0, le.jsxs)(I, {
                                children: [l ? (0, le.jsx)(ce.mK, {}) : null, (0, le.jsx)(C, {
                                    lst: n.lst,
                                    liveTime: n.liveTime,
                                    ls: n.ls,
                                    rtp: n.rtp,
                                    rt: n.rt
                                })]
                            }) : (0, le.jsx)(O, {
                                children: (0, ue.po)(n.startDate, r.nY.DayMonthTime)
                            })]
                        }), o]
                    })
                },
                xe = function(e) {
                    var t, n, o = e.event,
                        r = e.showFavourites,
                        i = void 0 === r || r,
                        a = me.V.options.useOptions("offerOptions"),
                        l = (0, pe.useFavouritesFeatureFlags)().showFavouriteEventsIndicator,
                        d = Boolean(null === (t = o.offers) || void 0 === t ? void 0 : t.find(function(e) {
                            return e.type === ve.p4R.EnhancedOdds
                        })) && !(null != a && a.hideOffers.includes(ve.p4R.EnhancedOdds)),
                        s = Boolean(null === (n = o.offers) || void 0 === n ? void 0 : n.find(function(e) {
                            return e.type === ve.p4R.ZeroMargin
                        })) && !(null != a && a.hideOffers.includes(ve.p4R.ZeroMargin)),
                        c = "hasStream" in o && o.hasStream;
                    return l || s || c || d ? (0, le.jsxs)(b, {
                        children: [s ? (0, le.jsx)(j, {
                            children: (0, le.jsx)(u.h4, {
                                children: function(e) {
                                    return (0, le.jsx)(S, {
                                        children: e
                                    })
                                }
                            })
                        }) : null, d ? (0, le.jsx)(j, {
                            children: (0, le.jsx)(ye.r, {})
                        }) : null, c ? (0, le.jsx)(w, {}) : null, i ? (0, le.jsx)(pe.FavouriteIndicator, {
                            type: pe.FavouriteIndicatorType.Event,
                            eventId: o.id
                        }) : null]
                    }) : null
                },
                be = n(74331),
                we = n(64968),
                Se = n(31453);

            function je(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (o = i.call(n)).done) && (l.push(o.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Be(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Be(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Be(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var Ee = function(e) {
                    var t = e.markets,
                        n = e.odds,
                        r = e.onOddSelect,
                        i = e.event,
                        a = e.children,
                        d = e.showMarketsPlaceholder,
                        s = e.showMarketName,
                        c = (0, he.kk)(),
                        u = c.showEventDetails,
                        p = c.showSelectionCount,
                        v = c.useSplitDetails,
                        m = je((0, l.VC)(), 1)[0],
                        y = (0, l.Az)(),
                        f = (0, l.vh)(),
                        h = (0, o.useMemo)(function() {
                            return f({
                                markets: t,
                                marketIds: i.marketIds,
                                selectedHeaders: y
                            })
                        }, [i.marketIds, f, t, y]),
                        g = h.some(function(e) {
                            return 0 !== e.oddIds.length
                        }),
                        x = Boolean(u || p || v);
                    return m && g ? (0, le.jsx)(P, {
                        children: h.filter(function(e) {
                            return e.id
                        }).map(function(e, t) {
                            var o, l;
                            return (0, le.jsxs)(_, {
                                marketCount: 1,
                                showEventDetails: x && 0 === t,
                                children: [(0, le.jsx)(Se.o6, {
                                    market: e,
                                    eventId: i.id,
                                    variant: null !== (o = e.variant) && void 0 !== o ? o : ve.T39.Default,
                                    onOddSelect: r,
                                    odds: n,
                                    marketName: (null !== (l = null != s ? s : e.isAlt) && void 0 !== l ? l : t) ? (0, le.jsx)(Se.sv, {
                                        children: e.name
                                    }) : null
                                }, e.id), x && 0 === t ? a : null]
                            }, e.id)
                        })
                    }) : g ? (0, le.jsxs)(_, {
                        marketCount: h.length,
                        showEventDetails: x,
                        children: [h.map(function(e) {
                            var t;
                            return (0, le.jsx)(Se.o6, {
                                market: e,
                                eventId: i.id,
                                variant: null !== (t = e.variant) && void 0 !== t ? t : ve.T39.Default,
                                onOddSelect: r,
                                odds: n,
                                marketName: (null != s ? s : e.isAlt) ? (0, le.jsx)(Se.sv, {
                                    children: e.name
                                }) : null
                            }, 0 !== e.id ? e.id : (0, be.Ak)())
                        }), x ? a : null]
                    }) : d || u ? (0, le.jsxs)(_, {
                        marketCount: 1,
                        showEventDetails: x,
                        children: [(0, le.jsx)(L, {
                            children: d ? (0, le.jsx)(N, {
                                children: (0, le.jsx)(we.K, {
                                    messageKey: "noMarketsByHeaders"
                                })
                            }) : null
                        }), x ? a : null]
                    }) : null
                },
                Oe = n(31626),
                Ce = n(62925),
                ke = n(37556),
                Ie = n(6224),
                Ae = function(e) {
                    var t, n, o = e.event,
                        r = me.V.options.useOptions("offerOptions"),
                        i = (0, he.kk)().showBookedLiveIndicator,
                        a = void 0 === i || i,
                        l = o.isBooked && !("liveTime" in o),
                        d = (null === (t = o.offers) || void 0 === t ? void 0 : t.find(function(e) {
                            return e.type === ve.p4R.Promo
                        })) && !(null != r && r.hideOffers.includes(ve.p4R.Promo)),
                        s = Boolean(null === (n = o.offers) || void 0 === n ? void 0 : n.find(function(e) {
                            return e.type === ve.p4R.BlitzBet
                        })) && !(null != r && r.hideOffers.includes(ve.p4R.BlitzBet));
                    return (0, le.jsxs)(D, {
                        children: [s ? (0, le.jsx)(Ie.P, {}) : null, d ? (0, le.jsx)(Ce.f, {}) : null, l && a ? (0, le.jsx)(Oe.wp, {}) : null, o.hasStats ? (0, le.jsx)(ke.U, {
                            eventId: o.id
                        }) : null]
                    })
                },
                He = c.Ay.div.withConfig({
                    displayName: "EventBoxCodestyled__EventBoxCodeContainer",
                    componentId: "sc-r3pyw6-0"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxCode;
                    return (0, c.AH)(["", " background:", ";color:", ";", " ", ""], m.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, m.se.getBorderStyles(t), m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Pe = function(e) {
                    var t = e.code;
                    return (0, le.jsx)(He, {
                        children: t
                    })
                },
                _e = n(5634),
                Le = function(e) {
                    var t = e.eventId,
                        n = (0, he.kk)(),
                        o = n.showEventDetails,
                        r = n.useSplitDetails,
                        i = n.usePopoverDetails,
                        a = (0, _e.mJ)(),
                        l = (null == a ? void 0 : a.id) === t;
                    return !o || r || i || !l ? null : (0, le.jsx)(_e.ab, {
                        data: a,
                        showChatIcon: !1,
                        showOptaBanner: !1
                    })
                },
                Ne = function(e) {
                    var t = e.eventId,
                        n = (0, he.kk)(),
                        o = n.showEventDetails,
                        r = n.usePopoverDetails,
                        a = (0, (0, i.Yt)().useData)(),
                        l = (null == a ? void 0 : a.id) === t;
                    return o && !r && l ? (0, le.jsx)(_e.Hl, {
                        data: a
                    }) : null
                },
                We = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsstyled__CompetitorNameBase",
                    componentId: "sc-wpbfyn-0"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxCompetitor;
                    return (0, c.AH)(["", ""], m.se.getTextStyles(t))
                }),
                De = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsstyled__ServerBase",
                    componentId: "sc-wpbfyn-1"
                })(["width:8px;height:8px;border-radius:50%;", ""], function(e) {
                    var t = e.theme.preset.EventBoxServerIndicator;
                    return (0, c.AH)(["background-color:", ";"], null == t ? void 0 : t.color)
                }),
                Te = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsstyled__PointScoreBase",
                    componentId: "sc-wpbfyn-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxPointScore;
                    return (0, c.AH)(["color:", ";", ""], null == t ? void 0 : t.color, m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Ve = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsstyled__ScoreBase",
                    componentId: "sc-wpbfyn-3"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxScore;
                    return (0, c.AH)(["color:", ";", ""], null == t ? void 0 : t.color, m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Me = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsstyled__CurrentSetScoreBase",
                    componentId: "sc-wpbfyn-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxCurrentSetScore;
                    return (0, c.AH)(["color:", ";", ""], null == t ? void 0 : t.color, m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Fe = (0, c.Ay)(Te).withConfig({
                    displayName: "EventBoxCompetitorsVariant0styled__PointScore",
                    componentId: "sc-nkyjoa-0"
                })(["grid-column-start:3;text-align:right;"]),
                ze = (0, c.Ay)(Me).withConfig({
                    displayName: "EventBoxCompetitorsVariant0styled__CurrentSetScore",
                    componentId: "sc-nkyjoa-1"
                })(["grid-column-start:6;text-align:right;"]),
                Re = (0, c.Ay)(De).withConfig({
                    displayName: "EventBoxCompetitorsVariant0styled__Server",
                    componentId: "sc-nkyjoa-2"
                })(["grid-column-start:2;"]),
                $e = (0, c.Ay)(Ve).withConfig({
                    displayName: "EventBoxCompetitorsVariant0styled__Score",
                    componentId: "sc-nkyjoa-3"
                })(["", ""], function(e) {
                    var t = e.textAlign,
                        n = void 0 === t ? "left" : t,
                        o = e.column,
                        r = void 0 === o ? 5 : o;
                    return (0, c.AH)(["grid-column-start:", ";text-align:", ";"], r, n)
                }),
                Ke = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxCompetitorsVariant0styled__EventName",
                    componentId: "sc-nkyjoa-4"
                })([""]),
                Ye = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsVariant0styled__CompetitorContainer",
                    componentId: "sc-nkyjoa-5"
                })(["grid-column-start:1;display:flex;min-width:0;align-items:center;gap:4px;"]),
                Ze = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxCompetitorsVariant0styled__CompetitorName",
                    componentId: "sc-nkyjoa-6"
                })(["", ""], m.se.getClippedTextStyles()),
                Je = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsVariant0styled__CompetitorsWrapper",
                    componentId: "sc-nkyjoa-7"
                })(["display:grid;grid-template-columns:1fr;align-items:center;align-self:end;", ""], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["gap:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                Ue = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsVariant0styled__Divider",
                    componentId: "sc-nkyjoa-8"
                })(["grid-area:1/4/3/5;width:1px;height:85%;", ""], function(e) {
                    var t = e.theme.preset.EventBoxDivider;
                    return (0, c.AH)(["background-color:", ";"], null == t ? void 0 : t.background)
                }),
                Ge = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxCompetitorsVariant1styled__EventName",
                    componentId: "sc-1qf728n-0"
                })([""]),
                qe = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsVariant1styled__CompetitorContainer",
                    componentId: "sc-1qf728n-1"
                })(["display:flex;align-items:center;min-width:0;gap:4px;"]),
                Qe = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxCompetitorsVariant1styled__CompetitorName",
                    componentId: "sc-1qf728n-2"
                })(["", ""], m.se.getClippedTextStyles()),
                Xe = (0, c.Ay)(Ve).withConfig({
                    displayName: "EventBoxCompetitorsVariant1styled__Score",
                    componentId: "sc-1qf728n-3"
                })(["text-align:center;white-space:nowrap;"]),
                et = (0, c.Ay)(De).withConfig({
                    displayName: "EventBoxCompetitorsVariant1styled__Server",
                    componentId: "sc-1qf728n-4"
                })([""]),
                tt = (0, c.Ay)(Me).withConfig({
                    displayName: "EventBoxCompetitorsVariant1styled__CurrentSetScore",
                    componentId: "sc-1qf728n-5"
                })(["text-align:center;white-space:nowrap;", ";"], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["padding-bottom:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                nt = (0, c.Ay)(Te).withConfig({
                    displayName: "EventBoxCompetitorsVariant1styled__PointScore",
                    componentId: "sc-1qf728n-6"
                })([""]),
                ot = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsVariant1styled__PointScoreWrapper",
                    componentId: "sc-1qf728n-7"
                })(["display:flex;gap:4px;align-items:center;", ";"], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["padding-bottom:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                rt = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsVariant1styled__CompetitorsContainer",
                    componentId: "sc-1qf728n-8"
                })(["display:grid;column-gap:8px;width:fit-content;align-items:center;grid-template-columns:minmax(1fr,45%) auto minmax(1fr,45%);grid-template-areas:'cp0 \u0441ss cp1' 'cm0 mss cm1';"]),
                it = (0, c.Ay)(Te).withConfig({
                    displayName: "EventBoxCompetitorsVariant3styled__PointScore",
                    componentId: "sc-10hwln5-0"
                })(["grid-column-start:2;text-align:right;"]),
                at = (0, c.Ay)(Me).withConfig({
                    displayName: "EventBoxCompetitorsVariant3styled__CurrentSetScore",
                    componentId: "sc-10hwln5-1"
                })(["grid-column-start:5;text-align:right;"]),
                lt = (0, c.Ay)(De).withConfig({
                    displayName: "EventBoxCompetitorsVariant3styled__Server",
                    componentId: "sc-10hwln5-2"
                })(["grid-column-start:1;"]),
                dt = (0, c.Ay)(Ve).withConfig({
                    displayName: "EventBoxCompetitorsVariant3styled__Score",
                    componentId: "sc-10hwln5-3"
                })(["", ""], function(e) {
                    var t = e.textAlign,
                        n = void 0 === t ? "left" : t,
                        o = e.column,
                        r = void 0 === o ? 4 : o;
                    return (0, c.AH)(["grid-column-start:", ";text-align:", ";"], r, n)
                }),
                st = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxCompetitorsVariant3styled__EventName",
                    componentId: "sc-10hwln5-4"
                })([""]),
                ct = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsVariant3styled__CompetitorContainer",
                    componentId: "sc-10hwln5-5"
                })(["", ""], function(e) {
                    var t = e.column;
                    return (0, c.AH)(["grid-column-start:", ";display:flex;min-width:0;align-items:center;gap:4px;"], t)
                }),
                ut = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxCompetitorsVariant3styled__CompetitorName",
                    componentId: "sc-10hwln5-6"
                })(["", ""], m.se.getClippedTextStyles()),
                pt = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsVariant3styled__CompetitorsWrapper",
                    componentId: "sc-10hwln5-7"
                })(["display:grid;grid-template-columns:1fr;align-items:center;align-self:end;&[data-short-score='true']{grid-template-columns:auto 1fr;}&[data-pointer-score='true']{grid-template-columns:repeat(5,auto) 1fr;}", ""], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["gap:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                vt = c.Ay.div.withConfig({
                    displayName: "EventBoxCompetitorsVariant3styled__Divider",
                    componentId: "sc-10hwln5-8"
                })(["grid-area:1/3/3/4;width:1px;height:85%;", ""], function(e) {
                    var t = e.theme.preset.EventBoxDivider;
                    return (0, c.AH)(["background-color:", ";"], null == t ? void 0 : t.background)
                }),
                mt = function(e, t) {
                    return e ? 6 : t ? 2 : 1
                };

            function yt(e) {
                return yt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, yt(e)
            }

            function ft(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != yt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != yt(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == yt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ht = ft(ft(ft({}, r.Vu.Default, function(e) {
                var t = e.competitors,
                    n = e.event,
                    r = e.showResults,
                    a = e.showLogos,
                    l = e.sport,
                    d = (0, he.kk)().showScorePreview,
                    s = (0, o.useContext)(i.VG).imageType;
                return 2 !== t.length ? (0, le.jsx)(Je, {
                    children: (0, le.jsx)(Ke, {
                        children: n.name
                    })
                }) : (0, le.jsx)(Je, {
                    children: t.map(function(e, t) {
                        var i, c, u;
                        return (0, le.jsxs)(o.Fragment, {
                            children: [(0, le.jsxs)(Ye, {
                                children: [a ? (0, le.jsx)(ae, {
                                    imageType: s,
                                    competitor: e,
                                    champId: n.champId,
                                    sportId: null == l ? void 0 : l.id
                                }) : null, (0, le.jsx)(Ze, {
                                    children: e.name
                                })]
                            }), "pointScore" in n && d ? (0, le.jsxs)(o.Fragment, {
                                children: [n.server === t + 1 && (0, le.jsx)(Re, {}), (0, le.jsx)(Fe, {
                                    children: null === (i = n.pointScore) || void 0 === i ? void 0 : i[t]
                                }), 0 === t && (0, le.jsx)(Ue, {}), "liveTime" in n && (0, le.jsx)($e, {
                                    children: null === (c = n.score) || void 0 === c ? void 0 : c[t]
                                }), "currentSetScore" in n && (0, le.jsx)(ze, {
                                    children: null === (u = n.currentSetScore) || void 0 === u ? void 0 : u[t]
                                })]
                            }) : r && "score" in n || "liveTime" in n ? (0, le.jsx)($e, {
                                textAlign: "right",
                                column: 2,
                                children: 0 !== n.score.length && n.score[t]
                            }) : null]
                        }, e.id)
                    })
                })
            }), r.Vu.Inline, function(e) {
                var t, n = e.competitors,
                    r = e.event,
                    a = e.showResults,
                    l = e.showLogos,
                    d = e.sport,
                    s = (0, he.kk)().showScorePreview,
                    c = (0, o.useContext)(i.VG).imageType;
                return 2 !== n.length ? (0, le.jsx)(rt, {
                    children: (0, le.jsx)(Ge, {
                        children: r.name
                    })
                }) : (0, le.jsxs)(rt, {
                    children: [n.slice(0, 2).map(function(e, t) {
                        var n;
                        return (0, le.jsxs)(o.Fragment, {
                            children: ["pointScore" in r && s ? (0, le.jsxs)(ot, {
                                style: {
                                    justifyContent: 0 === t ? "end" : "start",
                                    gridArea: "cp".concat(t)
                                },
                                children: [r.server === t + 1 && (0, le.jsx)(et, {
                                    style: {
                                        order: t
                                    }
                                }), (0, le.jsx)(nt, {
                                    children: null === (n = r.pointScore) || void 0 === n ? void 0 : n[t]
                                })]
                            }) : null, (0, le.jsxs)(qe, {
                                style: {
                                    gridArea: "cm".concat(t)
                                },
                                children: [l ? (0, le.jsx)(ae, {
                                    competitor: e,
                                    imageType: c,
                                    champId: r.champId,
                                    sportId: null == d ? void 0 : d.id
                                }) : null, (0, le.jsx)(Qe, {
                                    style: {
                                        order: 0 === t ? 0 : -1
                                    },
                                    children: e.name
                                })]
                            })]
                        }, e.id)
                    }), a && "score" in r || "liveTime" in r ? (0, le.jsxs)(o.Fragment, {
                        children: ["currentSetScore" in r && s ? (0, le.jsx)(tt, {
                            style: {
                                gridArea: "\u0441ss"
                            },
                            children: null === (t = r.currentSetScore) || void 0 === t ? void 0 : t.join(" - ")
                        }) : null, (0, le.jsx)(Xe, {
                            style: {
                                gridArea: "mss"
                            },
                            children: r.score.join(" - ")
                        })]
                    }) : (0, le.jsx)(Xe, {
                        style: {
                            gridArea: "mss"
                        },
                        children: (0, le.jsx)(we.K, {
                            messageKey: "vs"
                        })
                    })]
                })
            }), r.Vu.ScoreFirst, function(e) {
                var t = e.competitors,
                    n = e.event,
                    r = e.showResults,
                    a = e.showLogos,
                    l = e.sport,
                    d = (0, he.kk)().showScorePreview,
                    s = (0, o.useContext)(i.VG).imageType;
                if (2 !== t.length) return (0, le.jsx)(pt, {
                    children: (0, le.jsx)(st, {
                        children: n.name
                    })
                });
                var c = "pointScore" in n && d,
                    u = (r && "score" in n || "liveTime" in n) && "score" in n && 0 !== n.score.length;
                return (0, le.jsx)(pt, {
                    "data-short-score": u,
                    "data-pointer-score": c,
                    children: t.map(function(e, t) {
                        var r, i, d;
                        return (0, le.jsxs)(o.Fragment, {
                            children: [c ? (0, le.jsxs)(o.Fragment, {
                                children: ["server" in n && n.server === t + 1 && (0, le.jsx)(lt, {}), (0, le.jsx)(it, {
                                    children: null === (r = n.pointScore) || void 0 === r ? void 0 : r[t]
                                }), 0 === t && (0, le.jsx)(vt, {}), "liveTime" in n && "score" in n && (0, le.jsx)(dt, {
                                    children: null === (i = n.score) || void 0 === i ? void 0 : i[t]
                                }), "currentSetScore" in n && (0, le.jsx)(at, {
                                    children: null === (d = n.currentSetScore) || void 0 === d ? void 0 : d[t]
                                })]
                            }) : u ? (0, le.jsx)(dt, {
                                textAlign: "left",
                                column: 1,
                                children: n.score[t]
                            }) : null, (0, le.jsxs)(ct, {
                                column: mt(c, u),
                                children: [a ? (0, le.jsx)(ae, {
                                    imageType: s,
                                    competitor: e,
                                    champId: n.champId,
                                    sportId: null == l ? void 0 : l.id
                                }) : null, (0, le.jsx)(ut, {
                                    children: e.name
                                })]
                            })]
                        }, e.id)
                    })
                })
            });

            function gt(e) {
                return gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, gt(e)
            }

            function xt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function bt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != gt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != gt(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == gt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var wt = function(e) {
                var t, n = (0, o.useContext)(i.gI).variants,
                    a = null !== (t = e.variant) && void 0 !== t ? t : null == n ? void 0 : n.EventBoxCompetitors,
                    l = (0, o.useMemo)(function() {
                        return ht[null != a ? a : r.Vu.Default]
                    }, [a]);
                return (0, le.jsx)(l, function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? xt(Object(n), !0).forEach(function(t) {
                            bt(e, t, n[t])
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xt(Object(n)).forEach(function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                        })
                    }
                    return e
                }({}, e))
            };

            function St(e) {
                return St = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, St(e)
            }

            function jt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Bt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? jt(Object(n), !0).forEach(function(t) {
                        Et(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : jt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Et(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != St(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != St(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == St(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Ot = function(e, t) {
                    return {
                        EventBoxCompetitors: Bt({
                            spacing: e.spacing()
                        }, t.EventBoxCompetitors)
                    }
                },
                Ct = function() {
                    return (0, le.jsx)(z, {
                        children: (0, le.jsx)(we.K, {
                            messageKey: "CancelledInterruptedAbandoned"
                        })
                    })
                },
                kt = n(29269);

            function It(e) {
                return It = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, It(e)
            }

            function At(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Ht(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? At(Object(n), !0).forEach(function(t) {
                        Pt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : At(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Pt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != It(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != It(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == It(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var _t = function(e) {
                    return (0, he.kk)().useSplitDetails ? (0, le.jsx)(Nt, Ht({}, e)) : (0, le.jsx)(Lt, Ht({}, e))
                },
                Lt = function(e) {
                    var t = e.eventId,
                        n = e.sc,
                        a = e.mc,
                        l = e.isLiveEvent,
                        d = (0, o.useContext)(i.gI).variants,
                        s = (0, he.kk)(),
                        c = s.showSelectionCount,
                        u = s.showEventDetails,
                        p = s.eventContentCountMode,
                        v = (0, _e.mJ)(),
                        m = (0, _e.p_)(),
                        y = m.fetch,
                        f = m.stop,
                        h = (null == v ? void 0 : v.id) === t,
                        g = !l && c,
                        x = (0, kt.YW)({
                            isSelectionCountVisible: g,
                            eventContentCountMode: p
                        }).with({
                            isSelectionCountVisible: !0,
                            eventContentCountMode: r._6.SelectionCount
                        }, function() {
                            return n
                        }).with({
                            isSelectionCountVisible: !0,
                            eventContentCountMode: r._6.MarketCount
                        }, function() {
                            return a
                        }).otherwise(function() {
                            return null
                        });
                    return (0, le.jsxs)(V, {
                        disabled: !u,
                        oddBoxVariant: null == d ? void 0 : d.OddBox,
                        onClick: function(e) {
                            e.stopPropagation(), f({
                                clear: !0
                            }), (null == v ? void 0 : v.id) !== t && y({
                                eventId: t
                            })
                        },
                        children: [x ? (0, le.jsxs)("div", {
                            children: ["+", x]
                        }) : null, u ? (0, le.jsx)(M, {
                            isOpen: h
                        }) : null]
                    })
                },
                Nt = function(e) {
                    var t = e.eventId,
                        n = (0, _e.mJ)(),
                        o = (0, _e.p_)(),
                        r = o.fetch,
                        i = o.stop,
                        a = (null == n ? void 0 : n.id) === t;
                    return (0, le.jsx)(R, {
                        checked: a,
                        onClick: function(e) {
                            e.stopPropagation(), (null == n ? void 0 : n.id) !== t ? (i({
                                clearLiveFlag: !0
                            }), r({
                                eventId: t
                            })) : i({
                                clear: !0
                            })
                        }
                    })
                },
                Wt = function(e) {
                    var t = e.eventId,
                        n = (0, i.Yt)(),
                        o = n.useData,
                        r = n.stop,
                        a = n.fetch,
                        l = o();
                    return (0, le.jsx)(V, {
                        onClick: function(e) {
                            e.stopPropagation(), r({
                                clear: !0
                            }), (null == l ? void 0 : l.id) !== t && a({
                                eventId: t
                            })
                        },
                        children: (0, le.jsx)(M, {
                            isOpen: (null == l ? void 0 : l.id) === t
                        })
                    })
                },
                Dt = n(8671),
                Tt = n(41540),
                Vt = (0, o.createContext)({}),
                Mt = function(e) {
                    var t, n = (0, o.useContext)(Vt),
                        r = e.content,
                        i = e.header,
                        a = e.footer,
                        l = (0, Dt.we)({
                            whileElementsMounted: Tt.ll
                        }),
                        s = l.x,
                        c = l.y,
                        u = l.refs,
                        v = l.strategy;
                    (0, d.Ls)([u.floating], function() {
                        var e;
                        return null == n || null === (e = n.stop) || void 0 === e ? void 0 : e.call(n)
                    }, {
                        listenerAction: "mousedown"
                    });
                    var m = ((null === (t = u.reference.current) || void 0 === t ? void 0 : t.getBoundingClientRect()) || {}).width;
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)("div", {
                            children: [(0, le.jsx)("div", {
                                ref: u.setReference
                            }), (0, le.jsxs)(ee, {
                                children: [i, r, a, null != n && n.isOpen ? (0, le.jsx)(p.ZL, {
                                    portalRef: u.reference.current,
                                    children: (0, le.jsxs)(q, {
                                        ref: u.setFloating,
                                        style: {
                                            width: m,
                                            top: c || "",
                                            left: s || "",
                                            position: v
                                        },
                                        onClick: function(e) {
                                            return e.stopPropagation()
                                        },
                                        children: [i, r, a, null != n && n.details ? (0, le.jsx)(X, {
                                            children: null == n ? void 0 : n.details
                                        }) : null]
                                    })
                                }) : null]
                            }), (0, le.jsx)("div", {})]
                        })
                    })
                },
                Ft = (0, c.Ay)(Q).withConfig({
                    displayName: "EventBoxVariant0styled__EventBoxContainer",
                    componentId: "sc-32j3jk-0"
                })(["display:grid;grid-row-gap:8px;grid-column-gap:16px;cursor:pointer;align-items:center;-webkit-tap-highlight-color:transparent;grid-template-columns:2fr ", "fr;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) ", "fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);grid-template-rows:repeat(3,max-content) 1fr;}", ""], function(e) {
                    return e.headerCount
                }, r.Hw.Tablet, function(e) {
                    return e.headerCount
                }, r.Hw.Mobile, function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", " ", " ", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                zt = (0, c.Ay)(W).withConfig({
                    displayName: "EventBoxVariant0styled__EventBoxChampionshipWrapper",
                    componentId: "sc-32j3jk-1"
                })([""]),
                Rt = (0, c.Ay)(F).withConfig({
                    displayName: "EventBoxVariant0styled__EventBoxInfo",
                    componentId: "sc-32j3jk-2"
                })([""]),
                $t = (0, c.Ay)(v.Z$).withConfig({
                    displayName: "EventBoxVariant0styled__SportIconWrapper",
                    componentId: "sc-32j3jk-3"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxSportIcon;
                    return (0, v.D)(t)
                }),
                Kt = n(52554),
                Yt = function(e) {
                    return e.AI = "ai", e.VR = "vr", e.ESport = "e", e
                }(Yt || {}),
                Zt = function(e) {
                    var t = e.sport,
                        n = e.showAdditionalSportIcon && function(e) {
                            var t, n;
                            if (e.typeId === r.de.ESports) return null;
                            if (null === (t = e.iconName) || void 0 === t || !t.includes("-")) return null;
                            switch (null === (n = e.iconName) || void 0 === n ? void 0 : n.split("-").find(function(e) {
                                return Object.values(Yt).includes(e)
                            })) {
                                case Yt.AI:
                                    return (0, le.jsx)(Kt.Jg, {
                                        iconName: "AI"
                                    });
                                case Yt.VR:
                                    return (0, le.jsx)(Kt.Jg, {
                                        iconName: "VR"
                                    });
                                case Yt.ESport:
                                    return (0, le.jsx)(Kt.Jg, {
                                        iconName: "Esport"
                                    })
                            }
                        }(t);
                    return (0, le.jsxs)(re, {
                        children: [(0, le.jsx)($t, {
                            children: (0, le.jsx)(v.kT, {
                                iconName: t.iconName,
                                sportId: null == t ? void 0 : t.id
                            })
                        }), n ? (0, le.jsx)(ie, {
                            children: n
                        }) : null]
                    })
                },
                Jt = n(13983),
                Ut = n(83633);

            function Gt(e) {
                return Gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Gt(e)
            }

            function qt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Qt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? qt(Object(n), !0).forEach(function(t) {
                        Xt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : qt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Xt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Gt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Gt(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Gt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var en = function(e) {
                    var t = e.index,
                        n = e.event,
                        a = e.championship,
                        s = e.category,
                        c = e.sport,
                        u = e.competitors,
                        p = e.odds,
                        v = e.markets,
                        m = e.showResults,
                        y = e.onClick,
                        f = e.showSportIcon,
                        h = e.showAdditionalSportIcon,
                        b = e.showMarketsPlaceholder,
                        w = e.showLogos,
                        S = (0, o.useContext)(i.xu),
                        j = S.onEventSelect,
                        B = S.onOddSelect,
                        E = (0, l.i8)(),
                        O = (0, he.kk)(),
                        C = O.showEventCode,
                        k = O.showEventChampionship,
                        I = void 0 === k || k,
                        A = (0, d.sg)(),
                        H = A.type,
                        P = A.ref,
                        _ = (0, Jt.Ci)(),
                        L = "liveTime" in n,
                        N = H === r.Hw.Mobile && !I;
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)(x, {
                            children: [(0, le.jsxs)(Ft, {
                                onClick: function() {
                                    null == y || y(), null == j || j(Qt(Qt({}, n), {}, {
                                        event: n,
                                        championships: a && [a],
                                        categories: s && [s],
                                        sport: c
                                    }))
                                },
                                "data-resolution": H,
                                headerCount: E,
                                index: t,
                                ref: P,
                                children: [(0, le.jsxs)(Rt, {
                                    children: [f && c ? (0, le.jsx)(Zt, {
                                        sport: c,
                                        showAdditionalSportIcon: h
                                    }) : null, C && n.code && (0, le.jsx)(Pe, {
                                        code: n.code
                                    }), (0, le.jsx)(ge, {
                                        event: n,
                                        children: (0, le.jsx)(xe, {
                                            event: n
                                        })
                                    }), N ? (0, le.jsx)(Ae, {
                                        event: n
                                    }) : null]
                                }), N ? null : (0, le.jsxs)(zt, {
                                    children: [I ? (0, le.jsx)(de, {
                                        category: s,
                                        championship: a,
                                        extraInfo: null == n ? void 0 : n.extraInfo
                                    }) : (0, le.jsx)("div", {}), (0, le.jsx)(Ae, {
                                        event: n
                                    })]
                                }), (0, le.jsx)(wt, {
                                    showLogos: w,
                                    competitors: u,
                                    event: n,
                                    showResults: m,
                                    sport: c
                                }), (0, le.jsx)(Ee, {
                                    event: n,
                                    odds: p,
                                    markets: v,
                                    onOddSelect: function(e, t) {
                                        var o = e.odd,
                                            r = e.market,
                                            i = {
                                                odd: o,
                                                event: n,
                                                sport: c,
                                                category: s,
                                                competitors: u,
                                                championship: a,
                                                market: r,
                                                widgetInfo: _
                                            };
                                        Ut.Bt.emit("onOddSelected", {
                                            selection: i,
                                            options: t
                                        }), null == B || B(Qt(Qt({}, o), {}, {
                                            eventId: n.id,
                                            champId: null == a ? void 0 : a.id
                                        }))
                                    },
                                    showMarketsPlaceholder: b,
                                    children: (0, le.jsx)(_t, {
                                        sc: n.sc,
                                        mc: n.mc,
                                        eventId: n.id,
                                        isLiveEvent: L
                                    })
                                }), n.isDropped ? (0, le.jsx)(Ct, {}) : null]
                            }), (0, le.jsx)(Le, {
                                eventId: n.id
                            })]
                        })
                    })
                },
                tn = n(17209),
                nn = n(2912),
                on = n(90550),
                rn = (0, c.Ay)(Q).withConfig({
                    displayName: "EventBoxVariant2styled__EventBoxContainer",
                    componentId: "sc-a1yf3s-0"
                })(["display:grid;cursor:pointer;gap:4px;-webkit-tap-highlight-color:transparent;grid-template-columns:minmax(200px,4fr) 8px repeat(3,1fr);grid-template-areas:'dt sp cc cc cc' 'c0 sp m00 m10 m20' 'c1 sp m01 m11 m21';&[data-show-details='true']{grid-template-areas:'dt sp cc cc cc cc' 'c0 sp m00 m10 m20 b0' 'c1 sp m01 m11 m21 b1';}&[data-is-mobile='true']{grid-template-columns:2fr 4px repeat(3,1fr);grid-template-areas:'dt dt dt dt dt' 'cc cc cc cc cc' 'c0 sp m00 m10 m20' 'c1 sp m01 m11 m21';}", ""], function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", ";", ";", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                an = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant2styled__MarketBoxPlaceholderWrapper",
                    componentId: "sc-a1yf3s-1"
                })(["grid-area:m00 / m00 / m01 / m20;display:grid;"]),
                ln = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxVariant2styled__CompetitorName",
                    componentId: "sc-a1yf3s-3"
                })(["flex-grow:1;", ""], m.se.getFadedTextStyles("rtl" === on.i.direction)),
                dn = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant2styled__CompetitorPitcher",
                    componentId: "sc-a1yf3s-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxPitcher;
                    return (0, c.AH)(["", ""], m.se.getTextStyles(t))
                }),
                sn = (0, c.Ay)(Ve).withConfig({
                    displayName: "EventBoxVariant2styled__Score",
                    componentId: "sc-a1yf3s-5"
                })(["text-align:right;", ""], function(e) {
                    var t = e.countDigits;
                    return (0, c.AH)(["width:", "ch;"], t)
                }),
                cn = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant2styled__CompetitorWrapper",
                    componentId: "sc-a1yf3s-8"
                })(["display:flex;gap:8px;align-items:center;min-width:0;"]),
                un = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant2styled__CompetitorContainer",
                    componentId: "sc-a1yf3s-9"
                })(["display:flex;gap:8px;align-items:center;flex-grow:1;min-width:0;", ""], function(e) {
                    var t = e.order;
                    return (0, c.AH)(["order:", ";"], t)
                }),
                pn = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant2styled__OddWrapper",
                    componentId: "sc-a1yf3s-10"
                })(["display:grid;align-self:stretch;"]),
                vn = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant2styled__AdditionalMarketsWrapper",
                    componentId: "sc-a1yf3s-11"
                })(["display:flex;place-items:stretch;"]),
                mn = (0, c.Ay)(W).withConfig({
                    displayName: "EventBoxVariant2styled__EventBoxChampionshipWrapper",
                    componentId: "sc-a1yf3s-12"
                })(["grid-column:cc / cc;"]),
                yn = (0, c.Ay)(F).withConfig({
                    displayName: "EventBoxVariant2styled__EventBoxInfo",
                    componentId: "sc-a1yf3s-13"
                })(["grid-column:dt / dt;"]);

            function fn(e) {
                return fn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, fn(e)
            }

            function hn(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function gn(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? hn(Object(n), !0).forEach(function(t) {
                        xn(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : hn(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function xn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != fn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != fn(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == fn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var bn = function(e) {
                    var t = e.index,
                        n = e.event,
                        s = e.championship,
                        c = e.category,
                        u = e.sport,
                        p = e.competitors,
                        v = e.odds,
                        m = e.markets,
                        f = e.showResults,
                        h = e.showMarketsPlaceholder,
                        b = e.showLogos,
                        w = (0, o.useContext)(i.xu),
                        S = w.onEventSelect,
                        j = w.onOddSelect,
                        B = (0, he.kk)(),
                        E = B.showEventCode,
                        O = B.showEventDetails,
                        C = B.useSplitDetails,
                        k = B.showMoreMarketsButton,
                        I = B.showEventChampionship,
                        A = void 0 === I || I,
                        H = (0, o.useContext)(i.gI).variants,
                        P = (0, l.JS)(),
                        _ = (0, l.vh)(),
                        L = (0, o.useMemo)(function() {
                            return _({
                                markets: m,
                                marketIds: n.marketIds,
                                selectedHeaders: P
                            })
                        }, [n.marketIds, _, m, P]),
                        W = L.some(function(e) {
                            return 0 !== e.oddIds.length
                        }),
                        D = (0, o.useContext)(i.VG).imageType,
                        T = (0, tn.WD)().translate,
                        V = (0, d.sg)(),
                        M = V.type,
                        F = V.ref,
                        z = (0, Jt.Ci)(),
                        R = "liveTime" in n,
                        $ = (null == H ? void 0 : H.EventBoxCompetitors) === r.Vu.ScoreFirst,
                        K = M === r.Hw.Mobile && !A,
                        Y = function(e, t) {
                            var o = e.odd,
                                r = e.market,
                                i = {
                                    odd: o,
                                    event: n,
                                    sport: u,
                                    category: c,
                                    competitors: p,
                                    championship: s,
                                    market: r,
                                    widgetInfo: z
                                };
                            Ut.Bt.emit("onOddSelected", {
                                selection: i,
                                options: t
                            }), null == j || j(gn(gn({}, o), {}, {
                                eventId: n.id,
                                champId: null == s ? void 0 : s.id
                            }))
                        },
                        Z = function(e, t) {
                            return (0, le.jsx)(y.Z9, {
                                odd: e,
                                variant: r.TF.American,
                                onOddSelect: function(e, n) {
                                    return Y({
                                        odd: e,
                                        market: t
                                    }, n)
                                }
                            })
                        },
                        J = Boolean(O || C),
                        U = M === r.Hw.Mobile,
                        G = f && "score" in n || "liveTime" in n && n.score,
                        q = function(e) {
                            var t = e.odd,
                                n = e.market;
                            return 0 !== e.oddIndex && ![r.ol.FirstCompetitorWin, r.ol.SecondCompetitorWin].includes(t.typeId) && k && 0 !== n.oddIds.length
                        };
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)(x, {
                            children: [(0, le.jsxs)(rn, {
                                onClick: function() {
                                    return null == S ? void 0 : S(gn(gn({}, n), {}, {
                                        event: n,
                                        championships: s && [s],
                                        categories: c && [c],
                                        sport: u
                                    }))
                                },
                                "data-is-mobile": U,
                                "data-show-details": J,
                                index: t,
                                ref: F,
                                children: [(0, le.jsxs)(yn, {
                                    children: [E && n.code && (0, le.jsx)(Pe, {
                                        code: n.code
                                    }), (0, le.jsx)(ge, {
                                        event: n,
                                        children: (0, le.jsx)(xe, {
                                            event: n
                                        })
                                    }), K ? (0, le.jsx)(Ae, {
                                        event: n
                                    }) : null]
                                }), K ? null : (0, le.jsxs)(mn, {
                                    children: [A ? (0, le.jsx)(de, {
                                        category: c,
                                        championship: s,
                                        extraInfo: null == n ? void 0 : n.extraInfo
                                    }) : (0, le.jsx)("div", {}), (0, le.jsx)(Ae, {
                                        event: n
                                    })]
                                }), p.map(function(e, t) {
                                    return (0, le.jsxs)(cn, {
                                        style: {
                                            gridArea: "c".concat(t)
                                        },
                                        children: [(0, le.jsxs)(un, {
                                            order: $ && G ? 1 : 0,
                                            children: [b ? (0, le.jsx)(ae, {
                                                imageType: D,
                                                competitor: e,
                                                champId: n.champId,
                                                sportId: null == u ? void 0 : u.id
                                            }) : null, (0, le.jsxs)(ln, {
                                                children: [e.name, (r = e.id, a = null === (i = n.pitchers) || void 0 === i ? void 0 : i.find(function(e) {
                                                    return e.competitorId === r
                                                }), a ? (0, le.jsxs)(dn, {
                                                    children: [a.name, " (".concat(T("L" === a.hand ? "Hand left" : "Hand right"), ")")]
                                                }) : null)]
                                            })]
                                        }), G ? (0, le.jsx)(sn, {
                                            countDigits: (o = n.score, o.reduce(function(e, t) {
                                                return Math.max(e, t.toString().length)
                                            }, 0)),
                                            children: n.score.slice()[t]
                                        }) : null]
                                    }, e.id);
                                    var o, r, i, a
                                }), W ? L.map(function(e, t) {
                                    return (0, le.jsx)(o.Fragment, {
                                        children: (0, a.Hc)(v, e.oddIds).map(function(r, i) {
                                            return (0, le.jsxs)(o.Fragment, {
                                                children: [(0, le.jsx)(pn, {
                                                    style: {
                                                        gridArea: k ? "m".concat(t).concat(i) : "m".concat(t).concat(i, " / m").concat(t).concat(i)
                                                    },
                                                    children: Z(r, e)
                                                }), q({
                                                    odd: r,
                                                    market: e,
                                                    oddIndex: i
                                                }) ? (0, le.jsx)(vn, {
                                                    style: {
                                                        gridRow: U ? 5 : 4,
                                                        gridColumn: 3 + t
                                                    },
                                                    children: (0, le.jsx)(nn.$B, {
                                                        eventId: n.id,
                                                        typeId: e.typeId,
                                                        onOddSelect: function(e, t) {
                                                            return Y(e, t)
                                                        },
                                                        isLive: "liveTime" in n
                                                    })
                                                }) : null]
                                            }, r.id)
                                        })
                                    }, t)
                                }) : h ? (0, le.jsx)(an, {
                                    children: (0, le.jsx)(N, {
                                        children: (0, le.jsx)(we.K, {
                                            messageKey: "noMarketsByHeaders"
                                        })
                                    })
                                }) : null, !U && J && (0, le.jsx)(vn, {
                                    style: {
                                        gridArea: "b0 / b1 / b1 / b0"
                                    },
                                    children: (0, le.jsx)(_t, {
                                        sc: n.sc,
                                        mc: n.mc,
                                        eventId: n.id,
                                        isLiveEvent: R
                                    })
                                }), n.isDropped ? (0, le.jsx)(Ct, {}) : null]
                            }), (0, le.jsx)(Le, {
                                eventId: n.id
                            })]
                        })
                    })
                },
                wn = (0, c.Ay)(Q).withConfig({
                    displayName: "EventBoxVariant3styled__PreLiveMobileWrapper",
                    componentId: "sc-yp89z5-0"
                })(["display:grid;gap:16px;grid-template-columns:1fr 2fr;"]),
                Sn = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant3styled__EventBoxContainer",
                    componentId: "sc-yp89z5-1"
                })(["display:grid;grid-row-gap:8px;grid-column-gap:16px;cursor:pointer;-webkit-tap-highlight-color:transparent;grid-template-columns:2fr ", "fr;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) ", "fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);grid-template-rows:max-content max-content 1fr;}", ""], function(e) {
                    return e.headerCount
                }, r.Hw.Tablet, function(e) {
                    return e.headerCount
                }, r.Hw.Mobile, function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", ";", " ", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                jn = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant3styled__MobileDateWrapper",
                    componentId: "sc-yp89z5-2"
                })(["display:grid;grid-auto-flow:column;gap:8px;"]),
                Bn = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant3styled__MobileIconsWrapper",
                    componentId: "sc-yp89z5-3"
                })(["display:grid;grid-auto-flow:column;gap:8px;justify-self:end;"]),
                En = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant3styled__DesktopIconsWrapper",
                    componentId: "sc-yp89z5-4"
                })(["display:flex;justify-content:end;"]),
                On = (0, c.Ay)(F).withConfig({
                    displayName: "EventBoxVariant3styled__EventBoxInfo",
                    componentId: "sc-yp89z5-5"
                })([""]);

            function Cn(e) {
                return Cn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Cn(e)
            }

            function kn(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function In(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? kn(Object(n), !0).forEach(function(t) {
                        An(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : kn(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function An(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Cn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Cn(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Cn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Hn = function(e) {
                var t = e.event,
                    n = e.sport,
                    r = e.category,
                    a = e.competitors,
                    l = e.championship,
                    d = e.showResults,
                    s = e.odds,
                    c = e.markets,
                    u = e.showMarketsPlaceholder,
                    p = e.showLogos,
                    v = (0, o.useContext)(i.xu).onOddSelect,
                    m = (0, Jt.Ci)(),
                    y = "liveTime" in t;
                return (0, le.jsxs)(o.Fragment, {
                    children: [(0, le.jsx)(wt, {
                        showLogos: p,
                        competitors: a,
                        event: t,
                        showResults: d,
                        sport: n
                    }), (0, le.jsx)(Ee, {
                        event: t,
                        odds: s,
                        markets: c,
                        onOddSelect: function(e, o) {
                            var i = e.odd,
                                d = e.market,
                                s = {
                                    odd: i,
                                    event: t,
                                    sport: n,
                                    category: r,
                                    competitors: a,
                                    championship: l,
                                    market: d,
                                    widgetInfo: m
                                };
                            Ut.Bt.emit("onOddSelected", {
                                selection: s,
                                options: o
                            }), null == v || v(In(In({}, i), {}, {
                                eventId: t.id,
                                champId: null == l ? void 0 : l.id
                            }))
                        },
                        showMarketsPlaceholder: u,
                        children: (0, le.jsx)(_t, {
                            eventId: t.id,
                            sc: t.sc,
                            mc: t.mc,
                            isLiveEvent: y
                        })
                    })]
                })
            };

            function Pn(e) {
                return Pn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Pn(e)
            }

            function _n(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Ln(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? _n(Object(n), !0).forEach(function(t) {
                        Nn(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _n(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Nn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Pn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Pn(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Pn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Wn = function(e) {
                    var t = e.index,
                        n = e.event,
                        a = e.championship,
                        s = e.category,
                        c = e.sport,
                        u = (0, o.useContext)(i.xu).onEventSelect,
                        p = (0, he.kk)().showEventCode,
                        v = (0, l.i8)(),
                        m = (0, d.sg)(),
                        y = m.type,
                        f = m.ref;
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)(x, {
                            children: [(0, le.jsxs)(Sn, {
                                index: t,
                                "data-resolution": y,
                                headerCount: v,
                                ref: f,
                                onClick: function() {
                                    return null == u ? void 0 : u(Ln(Ln({}, n), {}, {
                                        event: n,
                                        championships: a && [a],
                                        categories: s && [s],
                                        sport: c
                                    }))
                                },
                                children: [y === r.Hw.Mobile ? (0, le.jsxs)(jn, {
                                    children: [(0, le.jsxs)(On, {
                                        children: [p && n.code && (0, le.jsx)(Pe, {
                                            code: n.code
                                        }), (0, le.jsx)(ge, {
                                            event: n
                                        })]
                                    }), (0, le.jsxs)(Bn, {
                                        children: [(0, le.jsx)(Ae, {
                                            event: n
                                        }), (0, le.jsx)(xe, {
                                            event: n
                                        })]
                                    })]
                                }) : (0, le.jsxs)(o.Fragment, {
                                    children: [(0, le.jsxs)(On, {
                                        children: [p && n.code && (0, le.jsx)(Pe, {
                                            code: n.code
                                        }), (0, le.jsx)(ge, {
                                            event: n,
                                            children: (0, le.jsx)(xe, {
                                                event: n
                                            })
                                        })]
                                    }), (0, le.jsx)(En, {
                                        children: (0, le.jsx)(Ae, {
                                            event: n
                                        })
                                    })]
                                }), "liveTime" in n || y !== r.Hw.Mobile ? (0, le.jsx)(Hn, Ln({}, e)) : (0, le.jsx)(wn, {
                                    children: (0, le.jsx)(Hn, Ln({}, e))
                                }), n.isDropped ? (0, le.jsx)(Ct, {}) : null]
                            }), (0, le.jsx)(Le, {
                                eventId: n.id
                            })]
                        })
                    })
                },
                Dn = (0, c.Ay)(Q).withConfig({
                    displayName: "EventBoxVariant4styled__EventBoxContainer",
                    componentId: "sc-5jrz7r-0"
                })(["display:grid;grid-row-gap:8px;grid-column-gap:16px;grid-template-columns:2fr ", "fr;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) ", "fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);grid-template-rows:max-content 1fr;}", ""], function(e) {
                    return e.headerCount
                }, r.Hw.Tablet, function(e) {
                    return e.headerCount
                }, r.Hw.Mobile, function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", " ", " ", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                });

            function Tn(e) {
                return Tn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Tn(e)
            }

            function Vn(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Mn(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Vn(Object(n), !0).forEach(function(t) {
                        Fn(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Vn(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Fn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Tn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Tn(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Tn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var zn = function(e) {
                    var t = e.index,
                        n = e.event,
                        r = e.competitors,
                        a = e.odds,
                        s = e.markets,
                        c = e.championship,
                        u = e.category,
                        p = e.sport,
                        v = e.showResults,
                        m = e.showMarketsPlaceholder,
                        y = e.showLogos,
                        f = (0, o.useContext)(i.xu).onOddSelect,
                        h = (0, d.sg)(),
                        x = h.type,
                        b = h.ref,
                        w = (0, l.i8)(),
                        S = (0, Jt.Ci)(),
                        j = "liveTime" in n;
                    return (0, le.jsxs)(g, {
                        children: [(0, le.jsxs)(Dn, {
                            ref: b,
                            index: t,
                            "data-resolution": x,
                            headerCount: w,
                            children: [(0, le.jsx)(wt, {
                                showLogos: y,
                                competitors: r,
                                event: n,
                                showResults: v,
                                sport: p
                            }), (0, le.jsx)(Ee, {
                                event: n,
                                odds: a,
                                markets: s,
                                onOddSelect: function(e, t) {
                                    return function(e, t) {
                                        var o = e.odd,
                                            i = e.market,
                                            a = {
                                                odd: o,
                                                event: n,
                                                sport: p,
                                                category: u,
                                                competitors: r,
                                                championship: c,
                                                market: i,
                                                widgetInfo: S
                                            };
                                        Ut.Bt.emit("onOddSelected", {
                                            selection: a,
                                            options: t
                                        }), null == f || f(Mn(Mn({}, o), {}, {
                                            eventId: n.id,
                                            champId: null == c ? void 0 : c.id
                                        }))
                                    }(e, t)
                                },
                                showMarketsPlaceholder: m,
                                children: (0, le.jsx)(Wt, {
                                    sc: n.sc,
                                    mc: n.mc,
                                    eventId: n.id,
                                    isLiveEvent: j
                                })
                            }), n.isDropped ? (0, le.jsx)(Ct, {}) : null]
                        }), (0, le.jsx)(Ne, {
                            eventId: n.id
                        })]
                    })
                },
                Rn = n(44706),
                $n = (0, c.Ay)(Q).withConfig({
                    displayName: "EventBoxVariant5styled__EventBoxContainer",
                    componentId: "sc-17bn59b-0"
                })(["display:grid;grid-row-gap:8px;grid-column-gap:16px;align-items:center;-webkit-tap-highlight-color:transparent;grid-template-columns:2fr 3fr;width:100%;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) 4fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);}", ""], r.Hw.Tablet, r.Hw.Mobile, function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", " ", " ", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                Kn = (0, c.Ay)($).withConfig({
                    displayName: "EventBoxVariant5styled__EventBoxChampionshipWrapper",
                    componentId: "sc-17bn59b-1"
                })([""]),
                Yn = (0, c.Ay)(K).withConfig({
                    displayName: "EventBoxVariant5styled__EventBoxInfo",
                    componentId: "sc-17bn59b-2"
                })([""]),
                Zn = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant5styled__MatchBetMarketContainer",
                    componentId: "sc-17bn59b-3"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:repeat(auto-fit,minmax(0,1fr));", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, c.AH)(["grid-gap:", ";"], (0, m.o$)(null == t ? void 0 : t.spacing))
                });
            r.Hw.Mobile;

            function Jn(e) {
                return function(e) {
                    if (Array.isArray(e)) return Un(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Un(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Un(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Un(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var Gn = function(e, t) {
                    return e.reduce(function(e, n) {
                        var o = n.name.split(":");
                        return Jn(new Set([].concat(Jn(e), [o[t]]))).sort()
                    }, [])
                },
                qn = c.Ay.div.withConfig({
                    displayName: "TotoCorrectScorestyled__Score",
                    componentId: "sc-63sdhz-0"
                })(["text-align:center;display:grid;grid-template-columns:1fr 10px 1fr;gap:4px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.TotoCorrectScore;
                    return (0, c.AH)(["background:", ";color:", ";", ";", ";", ";"], null == t ? void 0 : t.background, null == t ? void 0 : t.color, m.se.getBorderStyles(t), m.se.getPaddingStyles(t), m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Qn = c.Ay.div.withConfig({
                    displayName: "TotoCorrectScorestyled__ScorePickerWrapper",
                    componentId: "sc-63sdhz-1"
                })(["display:flex;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.TotoCorrectScorePicks;
                    return (0, c.AH)(["background:", ";gap:", ";", ";"], null == t ? void 0 : t.background, (0, m.o$)(null == t ? void 0 : t.spacing), m.se.getBorderStyles(t))
                }),
                Xn = c.Ay.button.withConfig({
                    displayName: "TotoCorrectScorestyled__ScorePicker",
                    componentId: "sc-63sdhz-2"
                })(["flex-grow:1;text-align:center;touch-action:manipulation;user-select:none;cursor:pointer;margin:0;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.OddBox,
                        o = t.OddBoxLabel,
                        r = t.OddBoxSelected,
                        i = t.OddBoxLabelSelected;
                    return (0, c.AH)(["background:", ";box-shadow:", ";text-shadow:", ";color:", ";", ";", ";", ";padding-left:0;padding-right:0;&[data-selected='true']{border-color:", ";background:", ";text-shadow:", ";box-shadow:", ";color:", ";}", ":disabled{cursor:auto;}"], null == n ? void 0 : n.background, null == n ? void 0 : n.boxShadow, null == o ? void 0 : o.textShadow, null == n ? void 0 : n.color, m.se.getFontStyles(null == o ? void 0 : o.font), m.se.getPaddingStyles(n), m.se.getBorderStyles(n), null == r ? void 0 : r.borderColor, null == r ? void 0 : r.background, null == i ? void 0 : i.textShadow, null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.color, !a.CN && (0, c.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){box-shadow:", ";text-shadow:", ";border-color:", ";background:", ";color:", ";}}"], null == r ? void 0 : r.boxShadow, null == i ? void 0 : i.textShadow, null == r ? void 0 : r.borderColor, null == r ? void 0 : r.background, null == r ? void 0 : r.color))
                }),
                eo = c.Ay.button.withConfig({
                    displayName: "TotoCorrectScorestyled__CorrectScoreAddOddButton",
                    componentId: "sc-63sdhz-3"
                })(["display:grid;align-items:center;justify-content:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.TotoCorrectScoreAddButton,
                        o = t.TotoCorrectScoreAddButtonHovered,
                        r = t.TotoCorrectScoreAddButtonDisabled;
                    return (0, c.AH)(["", "}"], m.se.getButtonStyles({
                        common: n,
                        hovered: o,
                        disabled: r
                    }))
                }),
                to = c.Ay.div.withConfig({
                    displayName: "TotoCorrectScorestyled__CorrectScoreOddsContainer",
                    componentId: "sc-63sdhz-4"
                })(["grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:4px;"]),
                no = c.Ay.div.withConfig({
                    displayName: "TotoCorrectScorestyled__CorrectScoreOdd",
                    componentId: "sc-63sdhz-5"
                })(["display:flex;align-items:center;gap:4px;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.TotoCorrectScoreOdd,
                        o = t.TotoCorrectScoreOddHovered;
                    return (0, c.AH)(["color:", ";background:", ";box-shadow:", ";text-shadow:", ";", ";", ";", ";", ""], null == n ? void 0 : n.color, null == n ? void 0 : n.background, null == n ? void 0 : n.boxShadow, null == n ? void 0 : n.textShadow, m.se.getPaddingStyles(n), m.se.getBorderStyles(n), m.se.getFontStyles(null == n ? void 0 : n.font), !a.CN && (0, c.AH)(["@media (hover:hover) and (pointer:fine){:hover{box-shadow:", ";text-shadow:", ";border-color:", ";background:", ";color:", ";}}"], null == o ? void 0 : o.boxShadow, null == o ? void 0 : o.textShadow, null == o ? void 0 : o.borderColor, null == o ? void 0 : o.background, null == o ? void 0 : o.color))
                }),
                oo = c.Ay.div.withConfig({
                    displayName: "TotoCorrectScorestyled__CorrectScoreOddName",
                    componentId: "sc-63sdhz-6"
                })(["pointer-events:none;"]),
                ro = c.Ay.button.withConfig({
                    displayName: "TotoCorrectScorestyled__CorrectScoreOddRemoveButton",
                    componentId: "sc-63sdhz-7"
                })(["display:grid;align-items:center;justify-content:center;cursor:pointer;padding:0;margin:0;border:0;background:transparent;color:inherit;"]);

            function io(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (o = i.call(n)).done) && (l.push(o.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ao(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ao(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var lo = function(e) {
                    var t = e.eventId,
                        n = e.totoId,
                        o = io(Rn.l.customHooks.useCorrectScorePicks({
                            eventId: t,
                            totoId: n
                        }), 2),
                        r = o[0],
                        i = o[1];
                    return (0, le.jsxs)(qn, {
                        children: [(0, le.jsx)("span", {
                            style: {
                                flexGrow: 1
                            },
                            children: null != r ? r : "\u2013"
                        }), (0, le.jsx)("span", {
                            children: ":"
                        }), (0, le.jsx)("span", {
                            style: {
                                flexGrow: 1
                            },
                            children: null != i ? i : "\u2013"
                        })]
                    })
                },
                so = function(e) {
                    var t = e.eventId,
                        n = e.totoId,
                        o = e.totoMS,
                        r = Rn.l.customHooks.useOddIds({
                            eventId: t,
                            totoId: n
                        }),
                        i = r[r.length - 1];
                    return o ? (0, le.jsx)(eo, {
                        disabled: !i,
                        onClick: function() {
                            return Rn.l.methods.addCorrectScore({
                                eventId: t,
                                totoId: n
                            })
                        },
                        children: (0, le.jsx)(Kt.Jg, {
                            iconName: "Plus"
                        })
                    }) : null
                },
                co = function(e) {
                    var t = e.eventId,
                        n = e.totoId,
                        o = e.odds,
                        r = e.selectedOdds,
                        i = e.type,
                        a = Rn.l.customHooks.useCorrectScorePicks({
                            eventId: t,
                            totoId: n
                        }),
                        l = "home" === i ? 0 : 1,
                        d = o.filter(function(e) {
                            return !r.some(function(t) {
                                return t.id === e.id
                            })
                        }),
                        s = Gn(o, l),
                        c = Gn(d, l),
                        u = r.map(function(e) {
                            return e.name
                        }),
                        p = function(e) {
                            return "home" === i ? [e, a[1]] : [a[0], e]
                        };
                    return (0, le.jsx)(Qn, {
                        children: s.map(function(e) {
                            return (0, le.jsx)(Xn, {
                                disabled: !c.includes(e) || u.includes(p(e).join(":")),
                                "data-selected": e === a[l],
                                onClick: function(r) {
                                    r.stopPropagation(), Rn.l.methods.togglePick({
                                        totoId: n,
                                        eventId: t,
                                        odds: o,
                                        pick: p(e)
                                    })
                                },
                                children: e
                            }, e)
                        })
                    })
                },
                uo = function(e) {
                    var t = e.odds,
                        n = e.eventId,
                        o = e.totoId;
                    return (0, le.jsxs)(to, {
                        children: [t.map(function(e) {
                            return (0, le.jsxs)(no, {
                                children: [(0, le.jsx)(oo, {
                                    children: e.name
                                }), (0, le.jsx)(ro, {
                                    onClick: function() {
                                        return Rn.l.methods.removeCorrectScore({
                                            eventId: n,
                                            oddId: e.id,
                                            totoId: o
                                        })
                                    },
                                    children: (0, le.jsx)(Kt.Jg, {
                                        iconName: "Close"
                                    })
                                })]
                            }, e.id)
                        }), t.length > 1 ? (0, le.jsx)(no, {
                            children: (0, le.jsx)(ro, {
                                onClick: function() {
                                    return Rn.l.methods.clearCorrectScore({
                                        eventId: n,
                                        totoId: o
                                    })
                                },
                                children: (0, le.jsx)(Kt.Jg, {
                                    iconName: "Close"
                                })
                            })
                        }) : null]
                    })
                },
                po = (0, c.Ay)(Q).withConfig({
                    displayName: "EventBoxVariant6styled__EventBoxContainer",
                    componentId: "sc-tve4z2-0"
                })(["display:grid;grid-row-gap:8px;grid-column-gap:16px;align-items:center;-webkit-tap-highlight-color:transparent;grid-template-columns:2fr 3fr;width:100%;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) 4fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);}", ""], r.Hw.Tablet, r.Hw.Mobile, function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", " ", " ", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                vo = (0, c.Ay)(po).withConfig({
                    displayName: "EventBoxVariant6styled__CorrectScoreEventBoxMobile",
                    componentId: "sc-tve4z2-1"
                })(["grid-template-columns:auto;grid-auto-flow:row;"]),
                mo = (0, c.Ay)($).withConfig({
                    displayName: "EventBoxVariant6styled__EventBoxChampionshipWrapper",
                    componentId: "sc-tve4z2-2"
                })([""]),
                yo = (0, c.Ay)(K).withConfig({
                    displayName: "EventBoxVariant6styled__EventBoxInfo",
                    componentId: "sc-tve4z2-3"
                })([""]),
                fo = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant6styled__CorrectScorePickerContainer",
                    componentId: "sc-tve4z2-4"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:1fr 100px 1fr;", ";"], function(e) {
                    var t = e.theme.preset.MarketBox;
                    return (0, c.AH)(["grid-gap:", ";"], (0, m.o$)(null == t ? void 0 : t.spacing))
                }),
                ho = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant6styled__CompetitorName",
                    componentId: "sc-tve4z2-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxCompetitor;
                    return (0, c.AH)(["", ""], m.se.getTextStyles(t))
                }),
                go = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant6styled__CompetitorsContainer",
                    componentId: "sc-tve4z2-6"
                })(["display:grid;gap:4px;"]),
                xo = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant6styled__CorrectScoreMobileWrapper",
                    componentId: "sc-tve4z2-7"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:1fr 70px;gap:8px;"]),
                bo = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant6styled__CorrectScoreMarket",
                    componentId: "sc-tve4z2-8"
                })(["display:grid;gap:8px;"]),
                wo = function(e) {
                    var t = e.competitors;
                    return (0, le.jsx)(go, {
                        children: t.map(function(e) {
                            return (0, le.jsx)(ho, {
                                children: e.name
                            }, e.id)
                        })
                    })
                },
                So = function(e) {
                    var t, n = e.event,
                        o = e.sport,
                        i = e.category,
                        a = e.championship,
                        l = (0, he.kk)(),
                        d = l.showEventCode,
                        s = l.showLiveIndicator,
                        c = void 0 === s || s,
                        u = l.showEventChampionship,
                        p = void 0 === u || u,
                        m = me.V.options.useOptions("offerOptions"),
                        y = null === (t = n.offers) || void 0 === t ? void 0 : t.find(function(e) {
                            return e.type === ve.p4R.BetBuilder
                        }),
                        f = null == m ? void 0 : m.hideOffers.includes(ve.p4R.BetBuilder),
                        g = "liveTime" in n;
                    return (0, le.jsxs)(U, {
                        children: [(0, le.jsxs)(J, {
                            children: [(0, le.jsx)(G, {
                                children: (0, le.jsx)(v.kT, {
                                    iconName: null == o ? void 0 : o.iconName,
                                    sportId: null == o ? void 0 : o.id
                                })
                            }), d && n.code ? (0, le.jsx)(Pe, {
                                code: n.code
                            }) : null, y && !f ? (0, le.jsx)(fe.Hp, {
                                offer: y,
                                showDescription: !0,
                                offerOptions: m
                            }) : null, (0, le.jsx)(O, {
                                style: {
                                    textOverflow: "unset",
                                    overflow: "initial"
                                },
                                children: (0, ue.po)(n.startDate, r.nY.DayMonthTime)
                            }), p ? (0, le.jsx)(oe, {}) : null]
                        }), p ? (0, le.jsx)(de, {
                            category: i,
                            championship: a,
                            extraInfo: null == n ? void 0 : n.extraInfo
                        }) : (0, le.jsx)("div", {}), (0, le.jsxs)(J, {
                            style: {
                                maxWidth: 150
                            },
                            children: [g ? (0, le.jsxs)(I, {
                                children: [c ? (0, le.jsx)(ce.mK, {}) : null, (0, le.jsx)(h.d5, {
                                    liveTime: n.liveTime,
                                    lst: n.lst,
                                    ls: n.ls,
                                    rtp: n.rtp,
                                    rt: n.rt
                                })]
                            }) : null, (0, le.jsx)(pe.FavouriteIndicator, {
                                type: pe.FavouriteIndicatorType.Event,
                                eventId: n.id
                            })]
                        })]
                    })
                },
                jo = (0, c.Ay)(Q).withConfig({
                    displayName: "EventBoxVariant7styled__EventBoxContainer",
                    componentId: "sc-1ih02bx-0"
                })(["display:grid;grid-row-gap:8px;grid-column-gap:16px;cursor:pointer;align-items:center;-webkit-tap-highlight-color:transparent;grid-template-columns:1fr;grid-template-rows:max-content 1fr;", ""], function(e) {
                    var t = e.theme.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", ""], null == t ? void 0 : t.boxShadow, m.se.getPaddingStyles(t))
                }),
                Bo = c.Ay.button.withConfig({
                    displayName: "EventBoxVariant7styled__EventBoxFooterContainer",
                    componentId: "sc-1ih02bx-1"
                })(["all:unset;cursor:pointer;display:grid;grid-template-columns:auto 1fr auto;", ""], function(e) {
                    var t = e.theme.preset.EventBoxFooter;
                    return (0, c.AH)(["background:", ";", ""], null == t ? void 0 : t.background, m.se.getPaddingStyles(t))
                }),
                Eo = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxVariant7styled__CompetitorName",
                    componentId: "sc-1ih02bx-2"
                })(["", ""], m.se.getClippedTextStyles()),
                Oo = (0, c.Ay)(Ve).withConfig({
                    displayName: "EventBoxVariant7styled__Score",
                    componentId: "sc-1ih02bx-3"
                })([""]),
                Co = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__ScoreWrapper",
                    componentId: "sc-1ih02bx-4"
                })(["display:grid;align-items:center;grid-template-columns:1fr max-content 1fr;", ""], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["gap:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                ko = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__ScoreSideBox",
                    componentId: "sc-1ih02bx-5"
                })(["display:flex;align-items:center;&:nth-child(1),&:nth-child(4){justify-content:right;}&:nth-child(3),&:nth-child(6){justify-content:left;}", ""], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["gap:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                Io = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__Divider",
                    componentId: "sc-1ih02bx-6"
                })(["width:1px;height:85%;justify-self:center;", ""], function(e) {
                    var t = e.theme.preset.EventBoxDivider;
                    return (0, c.AH)(["background-color:", ";"], null == t ? void 0 : t.background)
                }),
                Ao = (0, c.Ay)(Me).withConfig({
                    displayName: "EventBoxVariant7styled__CurrentSetScore",
                    componentId: "sc-1ih02bx-7"
                })([""]),
                Ho = (0, c.Ay)(Te).withConfig({
                    displayName: "EventBoxVariant7styled__PointScore",
                    componentId: "sc-1ih02bx-8"
                })([""]),
                Po = (0, c.Ay)(De).withConfig({
                    displayName: "EventBoxVariant7styled__Server",
                    componentId: "sc-1ih02bx-9"
                })([""]),
                _o = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__SelectionCountLabel",
                    componentId: "sc-1ih02bx-10"
                })(["display:flex;align-items:center;gap:8px;", ""], function(e) {
                    var t, n, o = e.theme.preset,
                        r = o.EventBoxFooter,
                        i = o.EventBoxDetailsButton;
                    return (0, c.AH)(["color:", ";", ""], null !== (t = null == r ? void 0 : r.color) && void 0 !== t ? t : null == i ? void 0 : i.color, m.se.getFontStyles(null !== (n = null == r ? void 0 : r.font) && void 0 !== n ? n : null == i ? void 0 : i.font))
                }),
                Lo = c.Ay.span.withConfig({
                    displayName: "EventBoxVariant7styled__SelectionCount",
                    componentId: "sc-1ih02bx-11"
                })([""]),
                No = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__IconWrapper",
                    componentId: "sc-1ih02bx-12"
                })(["display:flex;gap:8px;"]),
                Wo = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__EventBoxCompetitorsContainer",
                    componentId: "sc-1ih02bx-13"
                })(["display:grid;grid-template-columns:1fr auto 1fr;gap:4px;align-items:center;"]),
                Do = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__CompetitorContainer",
                    componentId: "sc-1ih02bx-14"
                })(["display:grid;gap:4px;justify-items:center;"]),
                To = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__CompetitorNameWrapper",
                    componentId: "sc-1ih02bx-15"
                })(["min-width:0;width:100%;text-align:center;"]),
                Vo = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__CompetitorsWrapper",
                    componentId: "sc-1ih02bx-16"
                })(["display:grid;grid-template-columns:1fr;align-items:center;align-self:end;", ""], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["gap:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                Mo = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxVariant7styled__EventName",
                    componentId: "sc-1ih02bx-17"
                })([""]),
                Fo = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__CompetitorLogoContainer",
                    componentId: "sc-1ih02bx-18"
                })(["border-radius:50%;display:flex;justify-content:center;align-items:center;place-items:center;", ""], function(e) {
                    var t = e.theme.preset.EventBoxCompetitorLogoSideways;
                    return (0, c.AH)(["", " background:", ";", ""], m.se.getBorderStyles(t), null == t ? void 0 : t.background, m.se.getSizeStyles(t))
                }),
                zo = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant7styled__Logo",
                    componentId: "sc-1ih02bx-19"
                })(["width:100%;height:100%;background-repeat:no-repeat;background-position:center;background-size:contain;margin:12px;"]),
                Ro = function(e) {
                    var t = e.event,
                        n = (0, o.useContext)(Vt),
                        r = (0, _e.p_)(),
                        i = r.fetch,
                        a = r.stop,
                        l = (0, he.kk)().showSelectionCount,
                        d = !("liveTime" in t) && l;
                    return (0, le.jsxs)(Bo, {
                        onClick: function(e) {
                            e.stopPropagation(), a({
                                clear: !0
                            }), null != n && n.isOpen || i({
                                eventId: t.id
                            })
                        },
                        children: [(0, le.jsxs)(No, {
                            children: [(0, le.jsx)(xe, {
                                event: t,
                                showFavourites: !1
                            }), (0, le.jsx)(Ae, {
                                event: t
                            })]
                        }), (0, le.jsx)("div", {}), (0, le.jsxs)(_o, {
                            children: [d && t.sc ? (0, le.jsxs)(Lo, {
                                children: ["+", t.sc]
                            }) : null, (0, le.jsx)(M, {
                                isOpen: Boolean(null == n ? void 0 : n.isOpen)
                            })]
                        })]
                    })
                },
                $o = function(e) {
                    var t = e.markets,
                        n = e.odds,
                        r = e.onOddSelect,
                        i = e.event,
                        a = e.showMarketsPlaceholder,
                        d = (0, l.JS)(),
                        s = (0, l.vh)(),
                        c = (0, o.useMemo)(function() {
                            return s({
                                markets: t,
                                marketIds: i.marketIds,
                                selectedHeaders: d
                            })
                        }, [i.marketIds, s, t, d]);
                    return c.some(function(e) {
                        return 0 !== e.oddIds.length
                    }) ? (0, le.jsx)(_, {
                        marketCount: c.length,
                        showEventDetails: !1,
                        children: c.map(function(e) {
                            var t;
                            return (0, le.jsx)(Se.o6, {
                                market: e,
                                eventId: i.id,
                                variant: null !== (t = e.variant) && void 0 !== t ? t : ve.T39.Default,
                                onOddSelect: r,
                                odds: n,
                                marketName: 0 !== e.oddIds.length ? (0, le.jsx)(te, {
                                    children: e.name
                                }) : null
                            }, 0 !== e.id ? e.id : (0, be.Ak)())
                        })
                    }) : a ? (0, le.jsx)(_, {
                        marketCount: 1,
                        showEventDetails: !1,
                        children: (0, le.jsxs)(L, {
                            children: [(0, le.jsx)(ne, {}), (0, le.jsx)(N, {
                                children: (0, le.jsx)(we.K, {
                                    messageKey: "noMarketsByHeaders"
                                })
                            })]
                        })
                    }) : null
                };

            function Ko(e) {
                return Ko = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ko(e)
            }

            function Yo(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (o = i.call(n)).done) && (l.push(o.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Zo(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Zo(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Zo(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }

            function Jo(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Uo(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Jo(Object(n), !0).forEach(function(t) {
                        Go(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Jo(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Go(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ko(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ko(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ko(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var qo = function(e) {
                    var t = e.competitors,
                        n = e.event,
                        r = e.sport,
                        a = e.category,
                        l = e.championship,
                        d = e.showMarketsPlaceholder,
                        s = e.markets,
                        c = e.onClick,
                        u = e.index,
                        p = e.odds,
                        v = e.showLogos,
                        m = (0, o.useContext)(i.xu),
                        y = m.onEventSelect,
                        f = m.onOddSelect,
                        h = (0, Jt.Ci)();
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)(jo, {
                            index: u,
                            onClick: function() {
                                null == c || c(), null == y || y(Uo(Uo({}, n), {}, {
                                    event: n,
                                    championships: l && [l],
                                    categories: a && [a],
                                    sport: r
                                }))
                            },
                            children: [(0, le.jsx)(Qo, {
                                showLogos: v,
                                competitors: t,
                                event: n,
                                sport: r
                            }), (0, le.jsx)($o, {
                                event: n,
                                odds: p,
                                markets: s,
                                onOddSelect: function(e, o) {
                                    var i = e.odd,
                                        d = e.market,
                                        s = {
                                            odd: i,
                                            event: n,
                                            sport: r,
                                            category: a,
                                            competitors: t,
                                            championship: l,
                                            market: d,
                                            widgetInfo: h
                                        };
                                    Ut.Bt.emit("onOddSelected", {
                                        selection: s,
                                        options: o
                                    }), null == f || f(Uo(Uo({}, i), {}, {
                                        eventId: n.id,
                                        champId: null == l ? void 0 : l.id
                                    }))
                                },
                                showMarketsPlaceholder: d
                            })]
                        })
                    })
                },
                Qo = function(e) {
                    var t, n, o, r, i, a, l = e.competitors,
                        d = e.event,
                        s = e.showLogos,
                        c = e.sport,
                        u = (0, he.kk)().showScorePreview;
                    if (2 !== l.length) return (0, le.jsx)(Vo, {
                        children: (0, le.jsx)(Mo, {
                            children: d.name
                        })
                    });
                    var p = Yo(l, 2),
                        v = p[0],
                        m = p[1];
                    return (0, le.jsxs)(Wo, {
                        children: [(0, le.jsxs)(Do, {
                            children: [(0, le.jsx)(To, {
                                children: (0, le.jsx)(Eo, {
                                    children: v.name
                                })
                            }), (0, le.jsx)(Xo, {
                                showLogo: s,
                                competitor: v,
                                champId: d.champId,
                                sportId: null == c ? void 0 : c.id
                            })]
                        }), u && "pointScore" in d ? (0, le.jsxs)(Co, {
                            children: [(0, le.jsxs)(ko, {
                                children: [1 === d.server ? (0, le.jsx)(Po, {}) : null, (0, le.jsx)(Ho, {
                                    children: null === (t = d.pointScore) || void 0 === t ? void 0 : t[0]
                                })]
                            }), (0, le.jsx)(Ho, {
                                children: " - "
                            }), (0, le.jsxs)(ko, {
                                children: [(0, le.jsx)(Ho, {
                                    children: null === (n = d.pointScore) || void 0 === n ? void 0 : n[1]
                                }), 2 === d.server ? (0, le.jsx)(Po, {}) : null]
                            }), (0, le.jsxs)(ko, {
                                children: ["currentSetScore" in d ? (0, le.jsx)(Ao, {
                                    children: null === (o = d.currentSetScore) || void 0 === o ? void 0 : o[0]
                                }) : null, "liveTime" in d ? (0, le.jsx)(Oo, {
                                    children: null === (r = d.score) || void 0 === r ? void 0 : r[0]
                                }) : null]
                            }), (0, le.jsx)(Io, {}), (0, le.jsxs)(ko, {
                                children: ["liveTime" in d ? (0, le.jsx)(Oo, {
                                    children: null === (i = d.score) || void 0 === i ? void 0 : i[1]
                                }) : null, "currentSetScore" in d ? (0, le.jsx)(Ao, {
                                    children: null === (a = d.currentSetScore) || void 0 === a ? void 0 : a[1]
                                }) : null]
                            })]
                        }) : (0, le.jsx)(Ho, {
                            style: {
                                textAlign: "center"
                            },
                            children: "score" in d && d.liveTime ? d.score.join(" - ") : (0, le.jsx)(we.K, {
                                messageKey: "vs"
                            })
                        }), (0, le.jsxs)(Do, {
                            children: [(0, le.jsx)(To, {
                                children: (0, le.jsx)(Eo, {
                                    children: m.name
                                })
                            }), (0, le.jsx)(Xo, {
                                showLogo: s,
                                competitor: m,
                                champId: d.champId,
                                sportId: null == c ? void 0 : c.id
                            })]
                        })]
                    })
                },
                Xo = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        r = e.showLogo,
                        a = e.sportId,
                        l = (0, o.useContext)(i.VG).imageType,
                        d = (0, f.Ke)({
                            imageType: l,
                            competitor: t,
                            champId: n,
                            sportId: a
                        });
                    return d && r ? (0, le.jsx)(Fo, {
                        children: (0, le.jsx)(zo, {
                            style: {
                                backgroundImage: "url(".concat(d, ")")
                            }
                        })
                    }) : (0, le.jsx)(Fo, {})
                },
                er = (0, c.Ay)(Q).withConfig({
                    displayName: "EventBoxVariant8styled__EventBoxContainer",
                    componentId: "sc-1cxsdds-0"
                })(["display:grid;cursor:pointer;row-gap:10px;column-gap:4px;-webkit-tap-highlight-color:transparent;grid-template-columns:2fr 4px repeat(3,1fr);grid-template-areas:'es sp mn0 mn1 mn2' 'c0 sp m00 m10 m20' 'c1 sp m01 m11 m21';", ""], function(e) {
                    var t = e.theme.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", ";"], null == t ? void 0 : t.boxShadow, m.se.getPaddingStyles(t))
                }),
                tr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant8styled__MarketBoxPlaceholderWrapper",
                    componentId: "sc-1cxsdds-1"
                })(["grid-area:m00 / m00 / m01 / m20;display:grid;"]),
                nr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant8styled__MarketBoxAdditionalEmpty",
                    componentId: "sc-1cxsdds-2"
                })(["grid-row:4;"]),
                or = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxVariant8styled__CompetitorName",
                    componentId: "sc-1cxsdds-4"
                })(["flex-grow:1;", ""], m.se.getFadedTextStyles("rtl" === on.i.direction)),
                rr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant8styled__CompetitorPitcher",
                    componentId: "sc-1cxsdds-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxPitcher;
                    return (0, c.AH)(["", ""], m.se.getTextStyles(t))
                }),
                ir = (0, c.Ay)(Ve).withConfig({
                    displayName: "EventBoxVariant8styled__Score",
                    componentId: "sc-1cxsdds-6"
                })(["text-align:right;", ""], function(e) {
                    var t = e.countDigits;
                    return (0, c.AH)(["width:", "ch;"], t)
                }),
                ar = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant8styled__CompetitorWrapper",
                    componentId: "sc-1cxsdds-9"
                })(["display:flex;gap:8px;align-items:center;min-width:0;"]),
                lr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant8styled__CompetitorContainer",
                    componentId: "sc-1cxsdds-10"
                })(["display:flex;gap:8px;align-items:center;flex-grow:1;min-width:0;"]),
                dr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant8styled__OddWrapper",
                    componentId: "sc-1cxsdds-11"
                })(["display:grid;align-self:stretch;"]),
                sr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant8styled__AdditionalMarketsWrapper",
                    componentId: "sc-1cxsdds-12"
                })(["display:flex;place-items:stretch;"]);

            function cr(e) {
                return cr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, cr(e)
            }

            function ur(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function pr(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ur(Object(n), !0).forEach(function(t) {
                        vr(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ur(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function vr(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != cr(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != cr(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == cr(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var mr = function(e) {
                    var t = e.competitors,
                        n = e.event,
                        d = e.sport,
                        s = e.category,
                        c = e.championship,
                        u = e.showMarketsPlaceholder,
                        p = e.markets,
                        v = e.index,
                        m = e.odds,
                        f = e.showResults,
                        h = e.showLogos,
                        x = (0, o.useContext)(i.xu),
                        b = x.onEventSelect,
                        w = x.onOddSelect,
                        S = (0, he.kk)().showMoreMarketsButton,
                        j = (0, o.useContext)(i.gI).variants,
                        B = (0, l.JS)(),
                        E = (0, l.vh)(),
                        O = (0, Jt.Ci)(),
                        C = (0, o.useMemo)(function() {
                            return E({
                                markets: p,
                                marketIds: n.marketIds,
                                selectedHeaders: B
                            })
                        }, [n.marketIds, E, p, B]),
                        k = C.some(function(e) {
                            return 0 !== e.oddIds.length
                        }),
                        I = (0, o.useContext)(i.VG).imageType,
                        A = (0, tn.WD)().translate,
                        H = (null == j ? void 0 : j.EventBoxCompetitors) === r.Vu.ScoreFirst,
                        P = function(e, o) {
                            var r = e.odd,
                                i = e.market,
                                a = {
                                    odd: r,
                                    event: n,
                                    sport: d,
                                    category: s,
                                    competitors: t,
                                    championship: c,
                                    market: i,
                                    widgetInfo: O
                                };
                            Ut.Bt.emit("onOddSelected", {
                                selection: a,
                                options: o
                            }), null == w || w(pr(pr({}, r), {}, {
                                eventId: n.id,
                                champId: null == c ? void 0 : c.id
                            }))
                        },
                        _ = function(e, t) {
                            return (0, le.jsx)(y.Z9, {
                                odd: e,
                                variant: r.TF.American,
                                onOddSelect: function(e, n) {
                                    return P({
                                        odd: e,
                                        market: t
                                    }, n)
                                }
                            })
                        },
                        L = f && "score" in n || "liveTime" in n && n.score,
                        W = function(e) {
                            var t = e.odd,
                                n = e.market;
                            return 0 !== e.oddIndex && ![r.ol.FirstCompetitorWin, r.ol.SecondCompetitorWin].includes(t.typeId) && S && 0 !== n.oddIds.length
                        },
                        D = function(e) {
                            var t;
                            return (null === (t = B.find(function(t) {
                                return t.typeId === e.typeId
                            })) || void 0 === t ? void 0 : t.name) || e.name
                        };
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)(er, {
                            index: v,
                            onClick: function() {
                                return null == b ? void 0 : b(pr(pr({}, n), {}, {
                                    event: n,
                                    championships: c && [c],
                                    categories: s && [s],
                                    sport: d
                                }))
                            },
                            children: [t.map(function(e, t) {
                                return (0, le.jsxs)(ar, {
                                    style: {
                                        gridArea: "c".concat(t)
                                    },
                                    children: [(0, le.jsxs)(lr, {
                                        style: {
                                            order: H && L ? 1 : 0
                                        },
                                        children: [h ? (0, le.jsx)(ae, {
                                            imageType: I,
                                            competitor: e,
                                            champId: n.champId,
                                            sportId: null == d ? void 0 : d.id
                                        }) : null, (0, le.jsxs)(or, {
                                            children: [e.name, (r = e.id, a = null === (i = n.pitchers) || void 0 === i ? void 0 : i.find(function(e) {
                                                return e.competitorId === r
                                            }), a ? (0, le.jsxs)(rr, {
                                                children: [a.name, " (".concat(A("L" === a.hand ? "Hand left" : "Hand right"), ")")]
                                            }) : null)]
                                        })]
                                    }), L ? (0, le.jsx)(ir, {
                                        countDigits: (o = n.score, o.reduce(function(e, t) {
                                            return Math.max(e, t.toString().length)
                                        }, 0)),
                                        children: n.score.slice()[t]
                                    }) : null]
                                }, e.id);
                                var o, r, i, a
                            }), k ? C.map(function(e, t) {
                                return (0, le.jsxs)(o.Fragment, {
                                    children: [0 !== (0, a.Hc)(m, e.oddIds).length ? (0, le.jsx)(te, {
                                        style: {
                                            gridArea: "mn".concat(t)
                                        },
                                        children: D(e)
                                    }) : null, (0, a.Hc)(m, e.oddIds).map(function(r, i) {
                                        return (0, le.jsxs)(o.Fragment, {
                                            children: [(0, le.jsx)(dr, {
                                                style: {
                                                    gridArea: "m".concat(t).concat(i)
                                                },
                                                children: _(r, e)
                                            }), W({
                                                odd: r,
                                                market: e,
                                                oddIndex: i
                                            }) ? (0, le.jsx)(sr, {
                                                style: {
                                                    gridRow: 4,
                                                    gridColumn: 3 + t
                                                },
                                                children: (0, le.jsx)(nn.$B, {
                                                    eventId: n.id,
                                                    typeId: e.typeId,
                                                    onOddSelect: function(e, t) {
                                                        return P(e, t)
                                                    },
                                                    isLive: "liveTime" in n
                                                })
                                            }) : null]
                                        }, r.id)
                                    })]
                                }, t)
                            }) : u ? (0, le.jsxs)(o.Fragment, {
                                children: [(0, le.jsx)(tr, {
                                    children: (0, le.jsx)(N, {
                                        children: (0, le.jsx)(we.K, {
                                            messageKey: "noMarketsByHeaders"
                                        })
                                    })
                                }), S ? (0, le.jsx)(nr, {}) : null]
                            }) : null, n.isDropped ? (0, le.jsx)(Ct, {}) : null]
                        })
                    })
                },
                yr = (0, c.Ay)(Q).withConfig({
                    displayName: "EventBoxVariant9styled__CompetitorsAndMarketsWrapper",
                    componentId: "sc-agdnbp-0"
                })(["display:grid;gap:8px;grid-template-columns:2fr ", "fr;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) ", "fr;}&[data-resolution='", "']{grid-template-columns:1fr 1fr;}"], function(e) {
                    return e.headerCount
                }, r.Hw.Tablet, function(e) {
                    return e.headerCount
                }, r.Hw.Mobile),
                fr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant9styled__EventBoxContainer",
                    componentId: "sc-agdnbp-1"
                })(["display:grid;grid-gap:8px;cursor:pointer;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", ";", " ", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                hr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant9styled__DateWrapper",
                    componentId: "sc-agdnbp-2"
                })(["display:grid;grid-auto-flow:column;gap:8px;"]),
                gr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant9styled__IconsWrapper",
                    componentId: "sc-agdnbp-3"
                })(["display:grid;grid-auto-flow:column;gap:8px;justify-self:end;"]),
                xr = (0, c.Ay)(F).withConfig({
                    displayName: "EventBoxVariant9styled__EventBoxInfo",
                    componentId: "sc-agdnbp-5"
                })([""]);

            function br(e) {
                return br = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, br(e)
            }

            function wr(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Sr(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? wr(Object(n), !0).forEach(function(t) {
                        jr(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : wr(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function jr(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != br(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != br(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == br(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Br = function(e) {
                    var t = e.index,
                        n = e.event,
                        r = e.championship,
                        a = e.category,
                        s = e.sport,
                        c = (0, o.useContext)(i.xu).onEventSelect,
                        u = (0, he.kk)().showEventCode,
                        p = (0, l.i8)(),
                        v = (0, d.sg)(),
                        m = v.type,
                        y = v.ref;
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)(x, {
                            children: [(0, le.jsxs)(fr, {
                                index: t,
                                "data-resolution": m,
                                headerCount: p,
                                ref: y,
                                onClick: function() {
                                    return null == c ? void 0 : c(Sr(Sr({}, n), {}, {
                                        event: n,
                                        championships: r && [r],
                                        categories: a && [a],
                                        sport: s
                                    }))
                                },
                                children: [(0, le.jsxs)(hr, {
                                    children: [(0, le.jsxs)(xr, {
                                        children: [u && n.code && (0, le.jsx)(Pe, {
                                            code: n.code
                                        }), (0, le.jsx)(ge, {
                                            event: n
                                        })]
                                    }), (0, le.jsxs)(gr, {
                                        children: [(0, le.jsx)(Ae, {
                                            event: n
                                        }), (0, le.jsx)(xe, {
                                            event: n
                                        })]
                                    })]
                                }), (0, le.jsx)(yr, {
                                    "data-resolution": m,
                                    headerCount: p,
                                    children: (0, le.jsx)(Hn, Sr({}, e))
                                }), n.isDropped ? (0, le.jsx)(Ct, {}) : null]
                            }), (0, le.jsx)(Le, {
                                eventId: n.id
                            })]
                        })
                    })
                },
                Er = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant10styled__EventBoxContainer",
                    componentId: "sc-oxl6t0-0"
                })(["overflow:hidden;height:100%;display:grid;grid-template-rows:max-content 1fr;", ""], function(e) {
                    var t = e.theme.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", ""], null == t ? void 0 : t.boxShadow, m.se.getBorderStyles(t))
                }),
                Or = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant10styled__EventBoxHeader",
                    componentId: "sc-oxl6t0-1"
                })(["display:grid;grid-template-columns:max-content 1fr;align-items:center;", ""], function(e) {
                    var t = e.theme,
                        n = e.backgroundUrl,
                        o = t.preset.EventBoxHeader,
                        r = n ? "center / cover no-repeat url(".concat(n, ")") : null == o ? void 0 : o.background;
                    return (0, c.AH)(["", " background:", ";gap:", ";", ""], m.se.getPaddingStyles(o), r, (0, m.o$)(null == o ? void 0 : o.spacing), m.se.getBorderStyles(o))
                }),
                Cr = (0, c.Ay)(s.iF).withConfig({
                    displayName: "EventBoxVariant10styled__EventBoxHeaderFlagIcon",
                    componentId: "sc-oxl6t0-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxHeaderFlagIcon;
                    return (0, c.AH)(["", " ", ""], m.se.getBorderStyles(t), m.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }))
                }),
                kr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant10styled__EventBoxBody",
                    componentId: "sc-oxl6t0-3"
                })(["display:grid;grid-gap:8px;cursor:pointer;-webkit-tap-highlight-color:transparent;grid-template-rows:max-content 1fr;", ""], function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["", ";", ""], m.se.getPaddingStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                Ir = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant10styled__EventBoxHeaderData",
                    componentId: "sc-oxl6t0-4"
                })(["overflow:hidden;display:grid;gap:4px;"]),
                Ar = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant10styled__EventBoxHeaderDataRow",
                    componentId: "sc-oxl6t0-5"
                })(["display:grid;align-items:center;grid-template-columns:1fr auto;"]),
                Hr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant10styled__EventBoxHeaderIconsWrapper",
                    componentId: "sc-oxl6t0-6"
                })(["display:flex;gap:8px;justify-content:end;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.EventBoxStreamingIcon;
                    return (0, c.AH)(["svg{color:", ";}"], null == t ? void 0 : t.iconColor)
                }),
                Pr = (0, c.Ay)(v.Z$).withConfig({
                    displayName: "EventBoxVariant10styled__SportIconWrapper",
                    componentId: "sc-oxl6t0-7"
                })(["width:16px;height:16px;flex-shrink:0;", ""], function(e) {
                    var t = e.theme.preset.EventBoxSportIcon;
                    return (0, c.AH)(["", ""], (0, v.RX)(t))
                }),
                _r = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant10styled__StatIconWrapper",
                    componentId: "sc-oxl6t0-8"
                })(["", "}"], function(e) {
                    var t = e.theme.preset.EventBoxStreamingIcon;
                    return (0, c.AH)(["svg{color:", ";}"], null == t ? void 0 : t.iconColor)
                });

            function Lr(e) {
                return Lr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Lr(e)
            }

            function Nr(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Wr(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Nr(Object(n), !0).forEach(function(t) {
                        Dr(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Nr(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Dr(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Lr(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Lr(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Lr(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Tr = function(e) {
                    var t = e.index,
                        n = e.event,
                        r = e.championship,
                        a = e.category,
                        s = e.sport,
                        c = e.competitors,
                        u = e.odds,
                        p = e.markets,
                        m = e.showResults,
                        y = e.onClick,
                        f = e.showSportIcon,
                        h = e.showMarketsPlaceholder,
                        b = e.showLogos,
                        S = (0, he.kk)().showLiveIndicator,
                        j = void 0 === S || S,
                        B = (0, o.useContext)(i.xu),
                        E = B.onEventSelect,
                        O = B.onOddSelect,
                        C = (0, l.i8)(),
                        k = (0, o.useContext)(i.C0),
                        I = (0, he.kk)().showBookedLiveIndicator,
                        A = (0, d.sg)(),
                        H = A.type,
                        P = A.ref,
                        _ = "hasStats" in n && n.hasStats,
                        L = n.isBooked && !("liveTime" in n),
                        N = Boolean("liveTime" in n && n.liveTime),
                        W = (0, Jt.Ci)(),
                        D = k.event[n.id] || k.championship[n.champId] || k.category[n.catId] || k.sport[n.sportId];
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)(x, {
                            children: [(0, le.jsxs)(Er, {
                                "data-resolution": H,
                                ref: P,
                                onClick: function() {
                                    null == y || y(), null == E || E(Wr(Wr({}, n), {}, {
                                        event: n,
                                        championships: r && [r],
                                        categories: a && [a],
                                        sport: s
                                    }))
                                },
                                children: [(0, le.jsxs)(Or, {
                                    backgroundUrl: D,
                                    children: [(0, le.jsx)(Cr, {
                                        category: a,
                                        championship: r
                                    }), (0, le.jsxs)(Ir, {
                                        children: [(0, le.jsxs)(Ar, {
                                            children: [(0, le.jsx)(se, {
                                                category: a,
                                                championship: r,
                                                extraInfo: n.extraInfo
                                            }), (0, le.jsxs)(Hr, {
                                                children: [j && N ? (0, le.jsx)(ce.mK, {}) : null, L && I && (0, le.jsx)(Oe.wp, {}), n.hasStream ? (0, le.jsx)(w, {}) : null, _ && (0, le.jsx)(_r, {
                                                    children: (0, le.jsx)(ke.U, {
                                                        eventId: n.id
                                                    })
                                                }), f ? (0, le.jsx)(Pr, {
                                                    children: (0, le.jsx)(v.kT, {
                                                        iconName: null == s ? void 0 : s.iconName,
                                                        sportId: null == s ? void 0 : s.id
                                                    }, null == s ? void 0 : s.id)
                                                }) : null]
                                            })]
                                        }), (0, le.jsxs)(Ar, {
                                            children: [(0, le.jsx)(ge, {
                                                hideOffers: !0,
                                                event: n
                                            }), n.offers ? (0, le.jsx)(Hr, {
                                                children: (0, le.jsx)(fe.mZ, {
                                                    offers: n.offers
                                                })
                                            }) : null]
                                        })]
                                    })]
                                }), (0, le.jsxs)(kr, {
                                    index: t,
                                    headerCount: C,
                                    children: [(0, le.jsx)(wt, {
                                        showLogos: b,
                                        competitors: c,
                                        event: n,
                                        showResults: m,
                                        sport: s
                                    }), (0, le.jsx)(Ee, {
                                        showMarketName: !0,
                                        event: n,
                                        odds: u,
                                        markets: p,
                                        onOddSelect: function(e, t) {
                                            var o = e.odd,
                                                i = e.market,
                                                l = {
                                                    odd: o,
                                                    event: n,
                                                    sport: s,
                                                    category: a,
                                                    competitors: c,
                                                    championship: r,
                                                    market: i,
                                                    widgetInfo: W
                                                };
                                            Ut.Bt.emit("onOddSelected", {
                                                selection: l,
                                                options: t
                                            }), null == O || O(Wr(Wr({}, o), {}, {
                                                eventId: n.id,
                                                champId: null == r ? void 0 : r.id
                                            }))
                                        },
                                        showMarketsPlaceholder: h,
                                        children: (0, le.jsx)(_t, {
                                            sc: n.sc,
                                            mc: n.mc,
                                            eventId: n.id,
                                            isLiveEvent: N
                                        })
                                    }), n.isDropped ? (0, le.jsx)(Ct, {}) : null]
                                })]
                            }), (0, le.jsx)(Le, {
                                eventId: n.id
                            })]
                        })
                    })
                },
                Vr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__EventBoxContainer",
                    componentId: "sc-mhdb3d-0"
                })(["overflow:hidden;height:100%;display:grid;grid-template-rows:max-content 1fr;", ""], function(e) {
                    var t = e.theme.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", ""], null == t ? void 0 : t.boxShadow, m.se.getBorderStyles(t))
                }),
                Mr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__EventBoxHeader",
                    componentId: "sc-mhdb3d-1"
                })(["display:grid;grid-template-columns:max-content 1fr;align-items:center;", ""], function(e) {
                    var t = e.theme,
                        n = e.backgroundUrl,
                        o = t.preset.EventBoxHeader,
                        r = n ? "center / cover no-repeat url(".concat(n, ")") : null == o ? void 0 : o.background;
                    return (0, c.AH)(["", " background:", ";gap:", ";", ""], m.se.getPaddingStyles(o), r, (0, m.o$)(null == o ? void 0 : o.spacing), m.se.getBorderStyles(o))
                }),
                Fr = (0, c.Ay)(s.iF).withConfig({
                    displayName: "EventBoxVariant11styled__EventBoxHeaderFlagIcon",
                    componentId: "sc-mhdb3d-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventBoxHeaderFlagIcon;
                    return (0, c.AH)(["", " ", ""], m.se.getBorderStyles(t), m.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }))
                }),
                zr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__EventBoxBody",
                    componentId: "sc-mhdb3d-3"
                })(["display:grid;grid-gap:8px;cursor:pointer;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["", ";", ""], m.se.getPaddingStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                Rr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__EventBoxHeaderData",
                    componentId: "sc-mhdb3d-4"
                })(["overflow:hidden;display:grid;gap:4px;"]),
                $r = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__EventBoxHeaderDataRow",
                    componentId: "sc-mhdb3d-5"
                })(["display:grid;align-items:center;grid-template-columns:1fr auto;"]),
                Kr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__EventBoxHeaderIconsWrapper",
                    componentId: "sc-mhdb3d-6"
                })(["display:flex;gap:8px;justify-content:end;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.EventBoxStreamingIcon;
                    return (0, c.AH)(["svg{color:", ";}"], null == t ? void 0 : t.iconColor)
                }),
                Yr = (0, c.Ay)(v.Z$).withConfig({
                    displayName: "EventBoxVariant11styled__SportIconWrapper",
                    componentId: "sc-mhdb3d-7"
                })(["width:16px;height:16px;flex-shrink:0;", ""], function(e) {
                    var t = e.theme.preset.EventBoxSportIcon;
                    return (0, c.AH)(["", ""], (0, v.RX)(t))
                }),
                Zr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__StatIconWrapper",
                    componentId: "sc-mhdb3d-8"
                })(["", "}"], function(e) {
                    var t = e.theme.preset.EventBoxStreamingIcon;
                    return (0, c.AH)(["svg{color:", ";}"], null == t ? void 0 : t.iconColor)
                }),
                Jr = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxVariant11styled__CompetitorName",
                    componentId: "sc-mhdb3d-9"
                })(["min-width:0;max-width:100%;", ""], m.se.getClippedTextStyles()),
                Ur = (0, c.Ay)(Ve).withConfig({
                    displayName: "EventBoxVariant11styled__Score",
                    componentId: "sc-mhdb3d-10"
                })([""]),
                Gr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__ScoreWrapper",
                    componentId: "sc-mhdb3d-11"
                })(["display:grid;align-items:center;grid-template-columns:1fr max-content 1fr;", ""], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["gap:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                qr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__ScoreSideBox",
                    componentId: "sc-mhdb3d-12"
                })(["display:flex;align-items:center;&:nth-child(1),&:nth-child(4){justify-content:right;}&:nth-child(3),&:nth-child(6){justify-content:left;}", ""], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["gap:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                Qr = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__Divider",
                    componentId: "sc-mhdb3d-13"
                })(["width:1px;height:85%;justify-self:center;", ""], function(e) {
                    var t = e.theme.preset.EventBoxDivider;
                    return (0, c.AH)(["background-color:", ";"], null == t ? void 0 : t.background)
                }),
                Xr = (0, c.Ay)(Me).withConfig({
                    displayName: "EventBoxVariant11styled__CurrentSetScore",
                    componentId: "sc-mhdb3d-14"
                })([""]),
                ei = (0, c.Ay)(Te).withConfig({
                    displayName: "EventBoxVariant11styled__PointScore",
                    componentId: "sc-mhdb3d-15"
                })([""]),
                ti = (0, c.Ay)(De).withConfig({
                    displayName: "EventBoxVariant11styled__Server",
                    componentId: "sc-mhdb3d-16"
                })([""]),
                ni = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__EventBoxCompetitorsContainer",
                    componentId: "sc-mhdb3d-17"
                })(["display:grid;grid-template-columns:1fr auto 1fr;gap:4px;align-items:center;"]),
                oi = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__CompetitorNameWrapper",
                    componentId: "sc-mhdb3d-18"
                })(["min-width:0;width:100%;text-align:center;display:flex;justify-content:space-between;flex-direction:column;align-items:center;", ""], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["gap:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                ri = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__CompetitorsWrapper",
                    componentId: "sc-mhdb3d-19"
                })(["display:grid;grid-template-columns:1fr;align-items:center;align-self:end;", ""], function(e) {
                    var t, n = e.theme.preset.EventBoxCompetitors;
                    return (0, c.AH)(["gap:", ";"], (0, m.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 4))
                }),
                ii = (0, c.Ay)(h.d5).withConfig({
                    displayName: "EventBoxVariant11styled__LiveTime",
                    componentId: "sc-mhdb3d-20"
                })(["max-width:50px;display:block;", ""], m.se.getClippedTextStyles()),
                ai = (0, c.Ay)(We).withConfig({
                    displayName: "EventBoxVariant11styled__EventName",
                    componentId: "sc-mhdb3d-21"
                })([""]),
                li = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__CompetitorLogoContainer",
                    componentId: "sc-mhdb3d-22"
                })(["border-radius:50%;display:flex;justify-content:center;align-items:center;place-items:center;", ""], function(e) {
                    var t = e.theme.preset.EventBoxSidewaysWithHeaderCompetitorLogo;
                    return (0, c.AH)(["", " background:", ";", ""], m.se.getBorderStyles(t), null == t ? void 0 : t.background, m.se.getSizeStyles(t))
                }),
                di = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__Logo",
                    componentId: "sc-mhdb3d-23"
                })(["width:100%;height:100%;background-repeat:no-repeat;background-position:center;background-size:contain;margin:12px;"]),
                si = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant11styled__ScoreTimeWrapper",
                    componentId: "sc-mhdb3d-24"
                })(["display:grid;gap:8px;align-self:end;"]);

            function ci(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (o = i.call(n)).done) && (l.push(o.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ui(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ui(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ui(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var pi = function(e) {
                    var t, n, o, i, a, l, d = e.competitors,
                        s = e.event,
                        c = e.showLogos,
                        u = e.sport,
                        p = (0, he.kk)().showScorePreview;
                    if (2 !== d.length) return (0, le.jsx)(ri, {
                        children: (0, le.jsx)(ai, {
                            children: s.name
                        })
                    });
                    var v = ci(d, 2),
                        m = v[0],
                        y = v[1];
                    return (0, le.jsxs)(ni, {
                        children: [(0, le.jsxs)(oi, {
                            children: [(0, le.jsx)(vi, {
                                showLogo: c,
                                competitor: m,
                                champId: s.champId,
                                sportId: null == u ? void 0 : u.id
                            }), (0, le.jsx)(Jr, {
                                children: m.name
                            })]
                        }), (0, le.jsxs)(si, {
                            children: [p && "pointScore" in s ? (0, le.jsxs)(Gr, {
                                children: [(0, le.jsxs)(qr, {
                                    children: [1 === s.server ? (0, le.jsx)(ti, {}) : null, (0, le.jsx)(ei, {
                                        children: null === (t = s.pointScore) || void 0 === t ? void 0 : t[0]
                                    })]
                                }), (0, le.jsx)(ei, {
                                    children: " - "
                                }), (0, le.jsxs)(qr, {
                                    children: [(0, le.jsx)(ei, {
                                        children: null === (n = s.pointScore) || void 0 === n ? void 0 : n[1]
                                    }), 2 === s.server ? (0, le.jsx)(ti, {}) : null]
                                }), (0, le.jsxs)(qr, {
                                    children: ["currentSetScore" in s ? (0, le.jsx)(Xr, {
                                        children: null === (o = s.currentSetScore) || void 0 === o ? void 0 : o[0]
                                    }) : null, "liveTime" in s ? (0, le.jsx)(Ur, {
                                        children: null === (i = s.score) || void 0 === i ? void 0 : i[0]
                                    }) : null]
                                }), (0, le.jsx)(Qr, {}), (0, le.jsxs)(qr, {
                                    children: ["liveTime" in s ? (0, le.jsx)(Ur, {
                                        children: null === (a = s.score) || void 0 === a ? void 0 : a[1]
                                    }) : null, "currentSetScore" in s ? (0, le.jsx)(Xr, {
                                        children: null === (l = s.currentSetScore) || void 0 === l ? void 0 : l[1]
                                    }) : null]
                                })]
                            }) : (0, le.jsx)(ei, {
                                style: {
                                    textAlign: "center"
                                },
                                children: "score" in s && s.liveTime ? s.score.join(" - ") : (0, le.jsx)(we.K, {
                                    messageKey: "vs"
                                })
                            }), (0, le.jsx)(H, {
                                children: "liveTime" in s ? (0, le.jsx)(ii, {
                                    lst: s.lst,
                                    liveTime: s.liveTime,
                                    ls: s.ls,
                                    rtp: s.rtp,
                                    rt: s.rt
                                }) : (0, le.jsx)(O, {
                                    children: (0, ue.po)(s.startDate, r.nY.DayMonthTime)
                                })
                            })]
                        }), (0, le.jsxs)(oi, {
                            children: [(0, le.jsx)(vi, {
                                showLogo: c,
                                competitor: y,
                                champId: s.champId,
                                sportId: null == u ? void 0 : u.id
                            }), (0, le.jsx)(Jr, {
                                children: y.name
                            })]
                        })]
                    })
                },
                vi = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        r = e.showLogo,
                        a = e.sportId,
                        l = (0, o.useContext)(i.VG).imageType,
                        d = (0, f.Ke)({
                            imageType: l,
                            competitor: t,
                            champId: n,
                            sportId: a
                        });
                    return d && r ? (0, le.jsx)(li, {
                        children: (0, le.jsx)(di, {
                            style: {
                                backgroundImage: "url(".concat(d, ")")
                            }
                        })
                    }) : null
                };

            function mi(e) {
                return mi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, mi(e)
            }

            function yi(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function fi(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? yi(Object(n), !0).forEach(function(t) {
                        hi(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yi(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function hi(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != mi(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != mi(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == mi(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var gi = function(e) {
                    var t = e.index,
                        n = e.event,
                        r = e.championship,
                        a = e.category,
                        s = e.sport,
                        c = e.competitors,
                        u = e.odds,
                        p = e.markets,
                        m = e.onClick,
                        y = e.showSportIcon,
                        f = e.showMarketsPlaceholder,
                        h = e.showLogos,
                        b = (0, he.kk)().showLiveIndicator,
                        S = void 0 === b || b,
                        j = (0, o.useContext)(i.xu),
                        B = j.onEventSelect,
                        E = j.onOddSelect,
                        O = (0, l.i8)(),
                        C = (0, o.useContext)(i.C0),
                        k = (0, he.kk)().showBookedLiveIndicator,
                        I = (0, d.sg)(),
                        A = I.type,
                        H = I.ref,
                        P = "hasStats" in n && n.hasStats,
                        _ = n.isBooked && !("liveTime" in n),
                        L = Boolean("liveTime" in n && n.liveTime),
                        N = (0, Jt.Ci)(),
                        W = C.event[n.id] || C.championship[n.champId] || C.category[n.catId] || C.sport[n.sportId];
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)(x, {
                            children: [(0, le.jsxs)(Vr, {
                                "data-resolution": A,
                                ref: H,
                                onClick: function() {
                                    null == m || m(), null == B || B(fi(fi({}, n), {}, {
                                        event: n,
                                        championships: r && [r],
                                        categories: a && [a],
                                        sport: s
                                    }))
                                },
                                children: [(0, le.jsxs)(Mr, {
                                    backgroundUrl: W,
                                    children: [(0, le.jsx)(Fr, {
                                        category: a,
                                        championship: r
                                    }), (0, le.jsx)(Rr, {
                                        children: (0, le.jsxs)($r, {
                                            children: [(0, le.jsx)(se, {
                                                category: a,
                                                championship: r,
                                                extraInfo: n.extraInfo
                                            }), (0, le.jsxs)(Kr, {
                                                children: [n.offers ? (0, le.jsx)(Kr, {
                                                    children: (0, le.jsx)(fe.mZ, {
                                                        offers: n.offers
                                                    })
                                                }) : null, S && L ? (0, le.jsx)(ce.mK, {}) : null, _ && k && (0, le.jsx)(Oe.wp, {}), n.hasStream ? (0, le.jsx)(w, {}) : null, P && (0, le.jsx)(Zr, {
                                                    children: (0, le.jsx)(ke.U, {
                                                        eventId: n.id
                                                    })
                                                }), y ? (0, le.jsx)(Yr, {
                                                    children: (0, le.jsx)(v.kT, {
                                                        iconName: null == s ? void 0 : s.iconName,
                                                        sportId: null == s ? void 0 : s.id
                                                    }, null == s ? void 0 : s.id)
                                                }) : null]
                                            })]
                                        })
                                    })]
                                }), (0, le.jsxs)(zr, {
                                    index: t,
                                    headerCount: O,
                                    children: [(0, le.jsx)(pi, {
                                        showLogos: h,
                                        competitors: c,
                                        event: n,
                                        sport: s
                                    }), (0, le.jsx)(Ee, {
                                        showMarketName: !0,
                                        event: n,
                                        odds: u,
                                        markets: p,
                                        onOddSelect: function(e, t) {
                                            var o = e.odd,
                                                i = e.market,
                                                l = {
                                                    odd: o,
                                                    event: n,
                                                    sport: s,
                                                    category: a,
                                                    competitors: c,
                                                    championship: r,
                                                    market: i,
                                                    widgetInfo: N
                                                };
                                            Ut.Bt.emit("onOddSelected", {
                                                selection: l,
                                                options: t
                                            }), null == E || E(fi(fi({}, o), {}, {
                                                eventId: n.id,
                                                champId: null == r ? void 0 : r.id
                                            }))
                                        },
                                        showMarketsPlaceholder: f,
                                        children: (0, le.jsx)(_t, {
                                            sc: n.sc,
                                            mc: n.mc,
                                            eventId: n.id,
                                            isLiveEvent: L
                                        })
                                    }), n.isDropped ? (0, le.jsx)(Ct, {}) : null]
                                })]
                            }), (0, le.jsx)(Le, {
                                eventId: n.id
                            })]
                        })
                    })
                },
                xi = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__EventBoxContainerBase",
                    componentId: "sc-d1liyw-0"
                })(["display:grid;align-items:center;grid-column-gap:12px;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", " ", " ", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                bi = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__EventBoxInfoBase",
                    componentId: "sc-d1liyw-1"
                })(["display:grid;grid-auto-flow:column;grid-gap:12px;"]),
                wi = (0, c.Ay)(xi).withConfig({
                    displayName: "EventBoxVariant12styled__EventBoxContainerDesktop",
                    componentId: "sc-d1liyw-2"
                })(["grid-template-columns:minmax(200px,240px) 1fr max-content;"]),
                Si = (0, c.Ay)(xi).withConfig({
                    displayName: "EventBoxVariant12styled__EventBoxContainerMobile",
                    componentId: "sc-d1liyw-3"
                })(["grid-template-columns:minmax(200px,auto);grid-template-rows:repeat(3,max-content);grid-gap:12px;"]),
                ji = (0, c.Ay)(bi).withConfig({
                    displayName: "EventBoxVariant12styled__EventBoxInfoDesktop",
                    componentId: "sc-d1liyw-4"
                })(["max-width:240px;"]),
                Bi = (0, c.Ay)(bi).withConfig({
                    displayName: "EventBoxVariant12styled__EventBoxInfoMobile",
                    componentId: "sc-d1liyw-5"
                })(["display:flex;align-items:center;justify-content:space-between;width:100%;gap:20px;"]),
                Ei = (0, c.Ay)(k).withConfig({
                    displayName: "EventBoxVariant12styled__LiveTimeContainerDesktop",
                    componentId: "sc-d1liyw-6"
                })(["grid-auto-flow:row;grid-template-rows:min-content min-content;gap:10px;min-width:0;width:min-content;justify-items:start;"]),
                Oi = (0, c.Ay)(k).withConfig({
                    displayName: "EventBoxVariant12styled__LiveTimeContainerMobile",
                    componentId: "sc-d1liyw-7"
                })(["grid-template-columns:min-content min-content;"]),
                Ci = (0, c.Ay)(k).withConfig({
                    displayName: "EventBoxVariant12styled__EventInfoContainerDesktop",
                    componentId: "sc-d1liyw-8"
                })(["display:flex;flex-direction:column;align-items:flex-start;"]),
                ki = (0, c.Ay)(k).withConfig({
                    displayName: "EventBoxVariant12styled__EventInfoContainerMobile",
                    componentId: "sc-d1liyw-9"
                })(["display:flex;align-items:center;gap:12px;min-width:0;flex:1;"]),
                Ii = (0, c.Ay)(W).withConfig({
                    displayName: "EventBoxVariant12styled__EventBoxChampionshipWrapper",
                    componentId: "sc-d1liyw-10"
                })(["gap:unset;"]),
                Ai = (0, c.Ay)(k).withConfig({
                    displayName: "EventBoxVariant12styled__DateScoreContainerDesktop",
                    componentId: "sc-d1liyw-11"
                })(["justify-items:center;width:100%;"]),
                Hi = (0, c.Ay)(Ve).withConfig({
                    displayName: "EventBoxVariant12styled__Score",
                    componentId: "sc-d1liyw-12"
                })([""]),
                Pi = (0, c.Ay)(De).withConfig({
                    displayName: "EventBoxVariant12styled__Server",
                    componentId: "sc-d1liyw-13"
                })([""]),
                _i = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__ScoreWrapper",
                    componentId: "sc-d1liyw-14"
                })(["display:grid;align-items:center;grid-template-columns:1fr max-content 1fr;gap:", ";"], function(e) {
                    var t, n, o = e.theme;
                    return (0, m.o$)(null !== (t = null === (n = o.preset.EventBoxCompetitors) || void 0 === n ? void 0 : n.spacing) && void 0 !== t ? t : 4)
                }),
                Li = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__ScoreSideBox",
                    componentId: "sc-d1liyw-15"
                })(["display:flex;align-items:center;gap:", ";&:first-child{justify-content:flex-end;}&:last-child{justify-content:flex-start;}"], function(e) {
                    var t, n, o = e.theme;
                    return (0, m.o$)(null !== (t = null === (n = o.preset.EventBoxCompetitors) || void 0 === n ? void 0 : n.spacing) && void 0 !== t ? t : 4)
                }),
                Ni = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__MarketContainer",
                    componentId: "sc-d1liyw-16"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:repeat(auto-fit,minmax(0,1fr));grid-gap:", ";"], function(e) {
                    var t, n = e.theme;
                    return (0, m.o$)(null === (t = n.preset.MarketBox) || void 0 === t ? void 0 : t.spacing)
                }),
                Wi = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__MarketBoxWrapper",
                    componentId: "sc-d1liyw-17"
                })(["display:grid;align-items:end;align-self:center;height:100%;width:100%;column-gap:", ";"], function(e) {
                    var t, n = e.theme;
                    return (0, m.o$)(null === (t = n.preset.MarketBoxWrapper) || void 0 === t ? void 0 : t.spacing)
                }),
                Di = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__EventBoxIconsAndButton",
                    componentId: "sc-d1liyw-18"
                })(["display:flex;align-items:center;justify-content:flex-end;gap:12px;"]),
                Ti = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__IconsContainerBase",
                    componentId: "sc-d1liyw-19"
                })(["display:flex;align-items:center;justify-content:flex-end;gap:", ";"], function(e) {
                    var t, n = e.theme;
                    return (0, m.o$)((null === (t = n.preset.MarketBoxWrapper) || void 0 === t ? void 0 : t.spacing) || "8px")
                }),
                Vi = (0, c.Ay)(Ti).withConfig({
                    displayName: "EventBoxVariant12styled__IconsContainerDesktop",
                    componentId: "sc-d1liyw-20"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.MarketBoxWrapper,
                        o = t.EventBoxStreamingIcon,
                        r = t.BookedLiveIndicator,
                        i = t.StatsIcon,
                        a = (0, m.o$)((null == n ? void 0 : n.spacing) || "8px"),
                        l = [(null == o ? void 0 : o.iconWidth) || 16, (null == i ? void 0 : i.iconWidth) || 16, (null == r ? void 0 : r.width) || 16].map(m.o$),
                        d = "calc(".concat(l.join(" + "), " + (").concat(a, " * 2))");
                    return (0, c.AH)(["width:", ";min-width:", ";flex-shrink:0;"], d, d)
                }),
                Mi = (0, c.Ay)(Ti).withConfig({
                    displayName: "EventBoxVariant12styled__IconsContainerMobile",
                    componentId: "sc-d1liyw-21"
                })(["width:auto;min-width:0;flex-shrink:0;"]),
                Fi = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__StatIconWrapper",
                    componentId: "sc-d1liyw-22"
                })(["", "}"], function(e) {
                    var t = e.theme.preset.EventBoxStreamingIcon;
                    return (0, c.AH)(["svg{color:", ";}"], null == t ? void 0 : t.iconColor)
                }),
                zi = c.Ay.div.withConfig({
                    displayName: "EventBoxVariant12styled__MarketsAndButton",
                    componentId: "sc-d1liyw-23"
                })(["display:flex;width:100%;gap:", ";"], function(e) {
                    var t, n, o = e.theme;
                    return (0, m.o$)(null !== (t = null === (n = o.preset.MarketBox) || void 0 === n ? void 0 : n.spacing) && void 0 !== t ? t : 8)
                }),
                Ri = function(e) {
                    var t, n = e.event,
                        o = e.markets,
                        r = e.odds,
                        i = e.onOddSelect,
                        l = e.showMarketsPlaceholder,
                        d = o.get(null === (t = n.marketIds) || void 0 === t ? void 0 : t[0]);
                    return Boolean(d && d.oddIds.length > 0) && d ? (0, le.jsx)(Wi, {
                        children: (0, le.jsx)(Ni, {
                            children: (0, a.Hc)(r, d.oddIds).map(function(e) {
                                return (0, le.jsx)(y.Z9, {
                                    odd: e,
                                    onOddSelect: function(e, t) {
                                        return i({
                                            odd: e,
                                            market: d
                                        }, t)
                                    }
                                }, e.id)
                            })
                        })
                    }) : l ? (0, le.jsx)(L, {
                        children: (0, le.jsx)(N, {
                            children: (0, le.jsx)(we.K, {
                                messageKey: "noMarketsByHeaders"
                            })
                        })
                    }) : null
                };

            function $i(e) {
                return $i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, $i(e)
            }
            var Ki = ["isOpen"];

            function Yi(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Zi(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != $i(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != $i(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == $i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Ji = function(e) {
                    var t = e.event,
                        n = e.onClick,
                        r = (0, o.useContext)(i.gI).variants,
                        a = (0, he.kk)().showEventDetails,
                        l = (0, _e.mJ)(),
                        d = (0, _e.p_)().stop,
                        s = (null == l ? void 0 : l.id) === t.id;
                    return (0, le.jsx)(V, {
                        disabled: !a,
                        oddBoxVariant: null == r ? void 0 : r.OddBox,
                        onClick: function(e) {
                            e.stopPropagation(), null == n || n(), d({
                                clear: !0
                            })
                        },
                        children: (0, le.jsx)(Ui, {
                            isOpen: s
                        })
                    })
                },
                Ui = function(e) {
                    var t = e.isOpen,
                        n = function(e, t) {
                            if (null == e) return {};
                            var n, o, r = function(e, t) {
                                if (null == e) return {};
                                var n = {};
                                for (var o in e)
                                    if ({}.hasOwnProperty.call(e, o)) {
                                        if (-1 !== t.indexOf(o)) continue;
                                        n[o] = e[o]
                                    }
                                return n
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (o = 0; o < i.length; o++) n = i[o], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                            }
                            return r
                        }(e, Ki);
                    return (0, le.jsx)(Kt.Jg, function(e) {
                        for (var t = 1; t < arguments.length; t++) {
                            var n = null != arguments[t] ? arguments[t] : {};
                            t % 2 ? Yi(Object(n), !0).forEach(function(t) {
                                Zi(e, t, n[t])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Yi(Object(n)).forEach(function(t) {
                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                            })
                        }
                        return e
                    }({
                        iconName: t ? "Minus" : "ChevronRight"
                    }, n))
                };

            function Gi(e) {
                return Gi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Gi(e)
            }
            var qi = ["onOpenDetails"];

            function Qi(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Xi(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Qi(Object(n), !0).forEach(function(t) {
                        ea(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Qi(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ea(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Gi(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Gi(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Gi(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ta = function(e) {
                    var t = e.onOpenDetails,
                        n = function(e, t) {
                            if (null == e) return {};
                            var n, o, r = function(e, t) {
                                if (null == e) return {};
                                var n = {};
                                for (var o in e)
                                    if ({}.hasOwnProperty.call(e, o)) {
                                        if (-1 !== t.indexOf(o)) continue;
                                        n[o] = e[o]
                                    }
                                return n
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (o = 0; o < i.length; o++) n = i[o], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                            }
                            return r
                        }(e, qi),
                        r = n.event,
                        a = n.championship,
                        l = n.sport,
                        s = n.category,
                        c = n.competitors,
                        u = n.odds,
                        p = n.markets,
                        v = n.showMarketsPlaceholder,
                        m = n.index,
                        y = n.onClick,
                        f = (0, o.useContext)(i.xu),
                        h = f.onOddSelect,
                        b = f.onEventSelect,
                        S = (0, d.sg)().ref,
                        j = (0, Jt.Ci)(),
                        B = "liveTime" in r;
                    return (0, le.jsx)(g, {
                        children: (0, le.jsx)(x, {
                            children: (0, le.jsxs)(wi, {
                                index: m,
                                ref: S,
                                children: [(0, le.jsxs)(ji, {
                                    children: [(0, le.jsx)(na, {
                                        event: r
                                    }), (0, le.jsxs)(Ci, {
                                        children: [(0, le.jsx)(oa, {
                                            event: r,
                                            championship: a,
                                            category: s
                                        }), (0, le.jsx)(Ai, {
                                            children: (0, le.jsx)(ra, {
                                                event: r
                                            })
                                        })]
                                    })]
                                }), (0, le.jsx)(Ri, {
                                    event: r,
                                    odds: u,
                                    markets: p,
                                    onOddSelect: function(e, t) {
                                        var n = e.odd,
                                            o = e.market,
                                            i = {
                                                odd: n,
                                                event: r,
                                                sport: l,
                                                category: s,
                                                competitors: c,
                                                championship: a,
                                                market: o,
                                                widgetInfo: j
                                            };
                                        Ut.Bt.emit("onOddSelected", {
                                            selection: i,
                                            options: t
                                        }), null == h || h(Xi(Xi({}, n), {}, {
                                            eventId: r.id,
                                            champId: null == a ? void 0 : a.id
                                        }))
                                    },
                                    showMarketsPlaceholder: v
                                }), (0, le.jsxs)(Di, {
                                    children: [(0, le.jsxs)(Vi, {
                                        children: [!B && (0, le.jsx)(Fi, {
                                            children: (0, le.jsx)(ke.U, {
                                                eventId: r.id
                                            })
                                        }), !B && (0, le.jsx)(Oe.wp, {}), (0, le.jsx)(w, {})]
                                    }), (0, le.jsx)(Ji, {
                                        event: r,
                                        onClick: function(e) {
                                            null == e || e.stopPropagation(), B ? (null == y || y(), null == b || b(Xi(Xi({}, r), {}, {
                                                event: r,
                                                championships: a && [a],
                                                categories: s && [s],
                                                sport: l
                                            }))) : t()
                                        }
                                    })]
                                }), r.isDropped ? (0, le.jsx)(Ct, {}) : null]
                            })
                        })
                    })
                },
                na = function(e) {
                    var t = e.event,
                        n = (0, he.kk)().showLiveIndicator,
                        o = void 0 === n || n;
                    return "liveTime" in t ? (0, le.jsxs)(Ei, {
                        children: [o ? (0, le.jsx)(ce.mK, {}) : null, (0, le.jsx)(C, {
                            lst: t.lst,
                            liveTime: t.liveTime,
                            ls: t.ls,
                            rtp: t.rtp,
                            rt: t.rt
                        })]
                    }) : null
                },
                oa = function(e) {
                    var t = e.event,
                        n = e.championship,
                        o = e.category,
                        r = (0, he.kk)().showEventChampionship;
                    return void 0 === r || r ? (0, le.jsx)(Ii, {
                        children: (0, le.jsx)(de, {
                            championship: n,
                            category: o,
                            extraInfo: t.extraInfo
                        })
                    }) : (0, le.jsx)("div", {})
                },
                ra = function(e) {
                    var t, n, o = e.event,
                        i = (0, he.kk)().showScorePreview;
                    return "liveTime" in o ? (void 0 === i || i) && "pointScore" in o ? (0, le.jsxs)(_i, {
                        children: [(0, le.jsxs)(Li, {
                            children: [1 === o.server && (0, le.jsx)(Pi, {}), (0, le.jsx)(Hi, {
                                children: null === (t = o.score) || void 0 === t ? void 0 : t[0]
                            })]
                        }), (0, le.jsx)(Hi, {
                            children: " - "
                        }), (0, le.jsxs)(Li, {
                            children: [(0, le.jsx)(Hi, {
                                children: null === (n = o.score) || void 0 === n ? void 0 : n[1]
                            }), 2 === o.server && (0, le.jsx)(Pi, {})]
                        })]
                    }) : (0, le.jsx)(Hi, {
                        style: {
                            textAlign: "center"
                        },
                        children: "score" in o && o.liveTime ? o.score.join(" - ") : (0, le.jsx)(we.K, {
                            messageKey: "vs"
                        })
                    }) : (0, le.jsx)(O, {
                        children: (0, ue.po)(o.startDate, r.nY.DateTime)
                    })
                },
                ia = n(20475);

            function aa(e) {
                return aa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, aa(e)
            }

            function la(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function da(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? la(Object(n), !0).forEach(function(t) {
                        sa(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : la(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function sa(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != aa(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != aa(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == aa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ca = function(e) {
                    var t = e.event,
                        n = e.championship,
                        a = e.sport,
                        l = e.category,
                        s = e.competitors,
                        c = e.odds,
                        u = e.markets,
                        p = e.showMarketsPlaceholder,
                        v = e.index,
                        m = e.onClick,
                        y = e.showResults,
                        f = (0, o.useContext)(i.xu),
                        h = f.onOddSelect,
                        b = f.onEventSelect,
                        S = (0, d.sg)().ref,
                        j = (0, Jt.Ci)(),
                        B = "liveTime" in t;
                    return (0, le.jsx)(g, {
                        children: (0, le.jsxs)(x, {
                            children: [(0, le.jsxs)(Si, {
                                index: v,
                                ref: S,
                                children: [(0, le.jsxs)(Bi, {
                                    children: [(0, le.jsxs)(ki, {
                                        children: [B ? (0, le.jsx)(ua, {
                                            event: t
                                        }) : (0, le.jsx)(O, {
                                            children: (0, ue.po)(t.startDate, r.nY.DayMonthTime)
                                        }), (0, le.jsx)(pa, {
                                            event: t,
                                            championship: n,
                                            category: l
                                        })]
                                    }), (0, le.jsxs)(Mi, {
                                        children: [!B && (0, le.jsx)(ia.t, {
                                            children: (0, le.jsx)(ke.U, {
                                                eventId: t.id
                                            })
                                        }), !B && (0, le.jsx)(Oe.wp, {}), (0, le.jsx)(w, {})]
                                    })]
                                }), (0, le.jsx)(wt, {
                                    variant: r.Vu.ScoreFirst,
                                    showLogos: !1,
                                    competitors: s,
                                    event: t,
                                    showResults: y,
                                    sport: a
                                }), (0, le.jsxs)(zi, {
                                    children: [(0, le.jsx)(Ri, {
                                        event: t,
                                        odds: c,
                                        markets: u,
                                        onOddSelect: function(e, o) {
                                            var r = e.odd,
                                                i = e.market,
                                                d = {
                                                    odd: r,
                                                    event: t,
                                                    sport: a,
                                                    category: l,
                                                    competitors: s,
                                                    championship: n,
                                                    market: i,
                                                    widgetInfo: j
                                                };
                                            Ut.Bt.emit("onOddSelected", {
                                                selection: d,
                                                options: o
                                            }), null == h || h(da(da({}, r), {}, {
                                                eventId: t.id,
                                                champId: null == n ? void 0 : n.id
                                            }))
                                        },
                                        showMarketsPlaceholder: p
                                    }), (0, le.jsx)(Ji, {
                                        event: t,
                                        onClick: function() {
                                            null == m || m(), null == b || b(da(da({}, t), {}, {
                                                event: t,
                                                championships: n ? [n] : [],
                                                categories: l ? [l] : [],
                                                sport: a
                                            }))
                                        }
                                    })]
                                }), t.isDropped ? (0, le.jsx)(Ct, {}) : null]
                            }), (0, le.jsx)(Le, {
                                eventId: t.id
                            })]
                        })
                    })
                },
                ua = function(e) {
                    var t = e.event,
                        n = (0, he.kk)().showLiveIndicator,
                        o = void 0 === n || n;
                    if ("liveTime" in t) return (0, le.jsxs)(Oi, {
                        children: [o ? (0, le.jsx)(ce.mK, {}) : null, (0, le.jsx)(C, {
                            lst: t.lst,
                            liveTime: t.liveTime,
                            ls: t.ls,
                            rtp: t.rtp,
                            rt: t.rt
                        })]
                    })
                },
                pa = function(e) {
                    var t = e.event,
                        n = e.championship,
                        o = e.category,
                        r = (0, he.kk)().showEventChampionship;
                    return void 0 === r || r ? (0, le.jsx)(Ii, {
                        children: (0, le.jsx)(de, {
                            championship: n,
                            category: o,
                            extraInfo: t.extraInfo
                        })
                    }) : (0, le.jsx)("div", {})
                },
                va = n(15996);

            function ma(e) {
                return ma = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ma(e)
            }

            function ya(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function fa(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ya(Object(n), !0).forEach(function(t) {
                        ha(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ya(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ha(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ma(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != ma(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ma(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ga;

            function xa(e) {
                return xa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, xa(e)
            }

            function ba(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != xa(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != xa(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == xa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var wa = (ba(ba(ba(ba(ba(ba(ba(ba(ba(ba(ga = {}, r.YO.Default, function(e) {
                var t = (0, he.kk)().usePopoverDetails,
                    n = (0, le.jsx)(en, Qt({}, e));
                return t ? (0, le.jsx)(Mt, {
                    event: e.event,
                    content: n
                }) : (0, le.jsx)(en, Qt({}, e))
            }), r.YO.American, function(e) {
                return (0, he.kk)().usePopoverDetails ? (0, le.jsx)(Mt, {
                    event: e.event,
                    content: (0, le.jsx)(bn, gn({}, e))
                }) : (0, le.jsx)(bn, gn({}, e))
            }), r.YO.CompactPreLive, function(e) {
                return (0, he.kk)().usePopoverDetails ? (0, le.jsx)(Mt, {
                    event: e.event,
                    content: (0, le.jsx)(Wn, Ln({}, e))
                }) : (0, le.jsx)(Wn, Ln({}, e))
            }), r.YO.Virtual, function(e) {
                return (0, he.kk)().usePopoverDetails ? (0, le.jsx)(Mt, {
                    event: e.event,
                    content: (0, le.jsx)(zn, Mn({}, e))
                }) : (0, le.jsx)(zn, Mn({}, e))
            }), r.YO.TotoMatchBet, function(e) {
                var t = e.event,
                    n = e.competitors,
                    i = e.odds,
                    s = e.markets,
                    c = e.championship,
                    u = e.category,
                    p = e.index,
                    v = e.showLogos,
                    m = e.sport,
                    f = e.totoId,
                    h = void 0 === f ? 0 : f,
                    x = (0, d.sg)(),
                    b = x.type,
                    w = x.ref,
                    S = (0, l.JS)(),
                    j = (0, l.vh)(),
                    B = (0, he.kk)().showEventChampionship,
                    E = void 0 === B || B,
                    O = (0, o.useMemo)(function() {
                        return j({
                            markets: s,
                            marketIds: t.marketIds,
                            selectedHeaders: S
                        })
                    }, [t.marketIds, j, s, S]),
                    C = b === r.Hw.Mobile && !E;
                return (0, le.jsx)(g, {
                    children: (0, le.jsx)(Y, {
                        children: (0, le.jsxs)($n, {
                            ref: w,
                            index: p,
                            "data-resolution": b,
                            children: [(0, le.jsxs)(Yn, {
                                children: [(0, le.jsx)(Z, {
                                    children: p + 1
                                }), (0, le.jsx)(ge, {
                                    event: t,
                                    children: (0, le.jsx)(xe, {
                                        event: t
                                    })
                                }), C ? (0, le.jsx)(Ae, {
                                    event: t
                                }) : null]
                            }), C ? null : (0, le.jsxs)(Kn, {
                                children: [E ? (0, le.jsx)(de, {
                                    category: u,
                                    championship: c,
                                    extraInfo: null == t ? void 0 : t.extraInfo
                                }) : (0, le.jsx)("div", {}), (0, le.jsx)(Ae, {
                                    event: t
                                })]
                            }), (0, le.jsx)(wt, {
                                showLogos: v,
                                event: t,
                                competitors: n,
                                showResults: !1,
                                sport: m
                            }), O.map(function(e) {
                                return (0, le.jsx)(Zn, {
                                    children: (0, a.Hc)(i, e.oddIds).map(function(e) {
                                        return (0, le.jsx)(y.Z9, {
                                            eventId: t.id,
                                            totoId: h,
                                            odd: e,
                                            onOddSelect: function(e) {
                                                return Rn.l.methods.toggle({
                                                    odd: e,
                                                    eventId: t.id,
                                                    totoId: h
                                                })
                                            },
                                            variant: r.TF.OddTotoMatchBet
                                        }, e.id)
                                    })
                                }, e.id)
                            })]
                        })
                    })
                })
            }), r.YO.TotoCorrectScore, function(e) {
                var t = e.event,
                    n = e.index,
                    i = e.markets,
                    s = e.championship,
                    c = e.category,
                    u = e.odds,
                    p = e.competitors,
                    v = e.totoMS,
                    m = e.totoId,
                    y = void 0 === m ? 0 : m,
                    f = Rn.l.customHooks.useSelectedCorrectScoreIds({
                        eventId: t.id,
                        totoId: y
                    }),
                    h = (0, d.sg)(),
                    x = h.type,
                    b = h.ref,
                    w = (0, l.JS)(),
                    S = (0, l.vh)(),
                    j = (0, he.kk)().showEventChampionship,
                    B = void 0 === j || j,
                    E = (0, o.useMemo)(function() {
                        return S({
                            markets: i,
                            marketIds: t.marketIds,
                            selectedHeaders: w
                        })
                    }, [t.marketIds, S, i, w]),
                    O = (0, a.Hc)(u, f);
                return (0, le.jsx)(g, {
                    ref: b,
                    children: (0, le.jsx)(Y, {
                        children: x === r.Hw.Mobile ? (0, le.jsxs)(vo, {
                            index: n,
                            children: [(0, le.jsxs)(yo, {
                                children: [(0, le.jsx)(Z, {
                                    children: n + 1
                                }), (0, le.jsx)(ge, {
                                    event: t,
                                    children: (0, le.jsx)(xe, {
                                        event: t
                                    })
                                }), B ? (0, le.jsx)(mo, {
                                    children: (0, le.jsx)(de, {
                                        category: c,
                                        championship: s,
                                        extraInfo: null == t ? void 0 : t.extraInfo
                                    })
                                }) : null]
                            }), (0, le.jsx)(wo, {
                                competitors: p
                            }), (0, le.jsxs)(xo, {
                                children: [(0, le.jsx)(bo, {
                                    children: 0 !== E.length ? (0, le.jsxs)(o.Fragment, {
                                        children: [(0, le.jsx)(co, {
                                            totoId: y,
                                            eventId: t.id,
                                            type: "home",
                                            odds: (0, a.Hc)(u, E[0].oddIds),
                                            selectedOdds: O
                                        }), (0, le.jsx)(co, {
                                            totoId: y,
                                            eventId: t.id,
                                            type: "away",
                                            odds: (0, a.Hc)(u, E[0].oddIds),
                                            selectedOdds: O
                                        })]
                                    }) : null
                                }), (0, le.jsx)(lo, {
                                    eventId: t.id,
                                    totoId: y
                                }), (0, le.jsx)(so, {
                                    eventId: t.id,
                                    totoId: y,
                                    totoMS: v
                                })]
                            }), 0 !== O.length ? (0, le.jsx)(uo, {
                                odds: O,
                                eventId: t.id,
                                totoId: y
                            }) : null]
                        }) : (0, le.jsxs)(po, {
                            index: n,
                            "data-resolution": x,
                            children: [(0, le.jsxs)(yo, {
                                children: [(0, le.jsx)(Z, {
                                    children: n + 1
                                }), (0, le.jsx)(ge, {
                                    event: t,
                                    children: (0, le.jsx)(xe, {
                                        event: t
                                    })
                                })]
                            }), (0, le.jsx)(mo, {
                                children: B ? (0, le.jsx)(de, {
                                    category: c,
                                    championship: s,
                                    extraInfo: null == t ? void 0 : t.extraInfo
                                }) : null
                            }), (0, le.jsx)(wo, {
                                competitors: p
                            }), E.map(function(e) {
                                return (0, le.jsxs)(bo, {
                                    children: [(0, le.jsxs)(fo, {
                                        children: [(0, le.jsx)(co, {
                                            totoId: y,
                                            eventId: t.id,
                                            type: "home",
                                            odds: (0, a.Hc)(u, e.oddIds),
                                            selectedOdds: O
                                        }), (0, le.jsx)(lo, {
                                            eventId: t.id,
                                            totoId: y
                                        }), (0, le.jsx)(co, {
                                            totoId: y,
                                            eventId: t.id,
                                            type: "away",
                                            odds: (0, a.Hc)(u, e.oddIds),
                                            selectedOdds: O
                                        }), (0, le.jsx)(so, {
                                            totoId: y,
                                            eventId: t.id,
                                            totoMS: v
                                        })]
                                    }), 0 !== O.length ? (0, le.jsx)(uo, {
                                        odds: O,
                                        eventId: t.id,
                                        totoId: y
                                    }) : null]
                                }, e.id)
                            })]
                        })
                    })
                })
            }), r.YO.CompetitorsSidewaysExpandable, function(e) {
                var t = e.event,
                    n = e.category,
                    o = e.championship,
                    r = e.sport;
                return (0, le.jsx)(Mt, {
                    event: t,
                    header: (0, le.jsx)(So, {
                        event: t,
                        category: n,
                        championship: o,
                        sport: r
                    }),
                    footer: (0, le.jsx)(Ro, {
                        event: t
                    }),
                    content: (0, le.jsx)(qo, Uo({}, e))
                })
            }), r.YO.AmericanExpandable, function(e) {
                var t = e.event,
                    n = e.category,
                    o = e.championship,
                    r = e.sport;
                return (0, le.jsx)(Mt, {
                    event: t,
                    header: (0, le.jsx)(So, {
                        event: t,
                        category: n,
                        championship: o,
                        sport: r
                    }),
                    footer: (0, le.jsx)(Ro, {
                        event: t
                    }),
                    content: (0, le.jsx)(mr, pr({}, e))
                })
            }), r.YO.CompactInline, function(e) {
                return (0, he.kk)().usePopoverDetails ? (0, le.jsx)(Mt, {
                    event: e.event,
                    content: (0, le.jsx)(Br, Sr({}, e))
                }) : (0, le.jsx)(Br, Sr({}, e))
            }), r.YO.StackedWithHeader, function(e) {
                return (0, he.kk)().usePopoverDetails ? (0, le.jsx)(Mt, {
                    event: e.event,
                    content: (0, le.jsx)(Tr, Wr({}, e))
                }) : (0, le.jsx)(Tr, Wr({}, e))
            }), ba(ba(ga, r.YO.SidewiseWithHeader, function(e) {
                return (0, he.kk)().usePopoverDetails ? (0, le.jsx)(Mt, {
                    event: e.event,
                    content: (0, le.jsx)(gi, fi({}, e))
                }) : (0, le.jsx)(gi, fi({}, e))
            }), r.YO.ClassicWithPreview, function(e) {
                return (0, d.sg)().type === r.Hw.Desktop ? (0, le.jsx)(ta, fa(fa({}, e), {}, {
                    onOpenDetails: function() {
                        va.Le.open(r.DR.EventDetails, {
                            eventId: e.event.id
                        })
                    }
                })) : (0, le.jsx)(ca, fa({}, e))
            }));

            function Sa(e) {
                return Sa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Sa(e)
            }
            var ja = ["children"];

            function Ba(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Ea(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ba(Object(n), !0).forEach(function(t) {
                        Oa(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ba(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Oa(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Sa(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Sa(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Sa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Ca = function(e) {
                    var t = e.children,
                        n = function(e, t) {
                            if (null == e) return {};
                            var n, o, r = function(e, t) {
                                if (null == e) return {};
                                var n = {};
                                for (var o in e)
                                    if ({}.hasOwnProperty.call(e, o)) {
                                        if (-1 !== t.indexOf(o)) continue;
                                        n[o] = e[o]
                                    }
                                return n
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var i = Object.getOwnPropertySymbols(e);
                                for (o = 0; o < i.length; o++) n = i[o], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                            }
                            return r
                        }(e, ja),
                        o = (0, he.kk)().usePopoverDetails,
                        i = [r.YO.AmericanExpandable, r.YO.CompetitorsSidewaysExpandable],
                        a = n.variant && i.includes(n.variant);
                    return o || a ? "dbId" in n.event ? (0, le.jsx)(Ia, Ea(Ea({}, n), {}, {
                        children: t
                    })) : (0, le.jsx)(ka, Ea(Ea({}, n), {}, {
                        children: t
                    })) : t
                },
                ka = function(e) {
                    var t = e.event,
                        n = e.children,
                        o = (0, _e.mJ)(),
                        r = t.id === (null == o ? void 0 : o.id),
                        i = (0, _e.p_)().stop,
                        a = o ? (0, le.jsx)(_e.ab, {
                            data: o,
                            showChatIcon: !1,
                            showOptaBanner: !1
                        }) : null;
                    return (0, le.jsx)(Vt.Provider, {
                        value: {
                            isOpen: r,
                            details: a,
                            stop: function() {
                                return i({
                                    clear: !0
                                })
                            }
                        },
                        children: n
                    })
                },
                Ia = function(e) {
                    var t = e.event,
                        n = e.children,
                        o = (0, i.Yt)(),
                        r = o.useData,
                        a = o.stop,
                        l = r(),
                        d = t.id === (null == l ? void 0 : l.id),
                        s = l ? (0, le.jsx)(_e.Hl, {
                            data: l
                        }) : null;
                    return (0, le.jsx)(Vt.Provider, {
                        value: {
                            isOpen: d,
                            details: s,
                            stop: function() {
                                return a({
                                    clear: !0
                                })
                            }
                        },
                        children: n
                    })
                };

            function Aa(e) {
                return Aa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Aa(e)
            }

            function Ha(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Pa(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ha(Object(n), !0).forEach(function(t) {
                        _a(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ha(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function _a(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Aa(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Aa(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Aa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var La = function(e) {
                    var t = e.children,
                        n = e.isLive,
                        r = e.isSideways,
                        i = e.isStackedWithHeader,
                        a = e.isSidewaysWithHeader,
                        l = e.isAmerican,
                        d = (0, o.useContext)(c.Dx),
                        s = function(e) {
                            var t = e.preLive,
                                o = e.preLiveSideways,
                                s = e.live,
                                c = e.liveSideways,
                                u = e.preLiveStackedWithHeader,
                                p = e.liveStackedWithHeader,
                                v = e.preLiveSidewaysWithHeader,
                                m = e.liveSidewaysWithHeader,
                                y = e.preLiveAmerican,
                                f = e.liveAmerican;
                            return (0, kt.YW)({
                                isLive: n,
                                isSideways: r,
                                isStackedWithHeader: i,
                                isAmerican: l,
                                isSidewaysWithHeader: a
                            }).with({
                                isLive: !0,
                                isStackedWithHeader: !0,
                                isAmerican: !1
                            }, function() {
                                var e, n;
                                return null !== (e = null !== (n = d.preset[p]) && void 0 !== n ? n : d.preset[s]) && void 0 !== e ? e : d.preset[t]
                            }).with({
                                isLive: !0,
                                isAmerican: !0
                            }, function() {
                                var e;
                                return null !== (e = d.preset[f]) && void 0 !== e ? e : d.preset[s]
                            }).with({
                                isLive: !1,
                                isAmerican: !0
                            }, function() {
                                var e;
                                return null !== (e = d.preset[y]) && void 0 !== e ? e : d.preset[t]
                            }).with({
                                isLive: !0,
                                isSidewaysWithHeader: !0,
                                isAmerican: !1
                            }, function() {
                                var e, n;
                                return null !== (e = null !== (n = d.preset[m]) && void 0 !== n ? n : d.preset[s]) && void 0 !== e ? e : d.preset[t]
                            }).with({
                                isStackedWithHeader: !0,
                                isAmerican: !1
                            }, function() {
                                var e;
                                return null !== (e = d.preset[u]) && void 0 !== e ? e : d.preset[t]
                            }).with({
                                isSidewaysWithHeader: !0,
                                isAmerican: !1
                            }, function() {
                                var e;
                                return null !== (e = d.preset[v]) && void 0 !== e ? e : d.preset[t]
                            }).with({
                                isLive: !0,
                                isSideways: !0
                            }, function() {
                                var e, n;
                                return null !== (e = null !== (n = d.preset[c]) && void 0 !== n ? n : d.preset[s]) && void 0 !== e ? e : d.preset[t]
                            }).with({
                                isLive: !0,
                                isSideways: !1
                            }, function() {
                                var e;
                                return null !== (e = d.preset[s]) && void 0 !== e ? e : d.preset[t]
                            }).with({
                                isSideways: !0
                            }, function() {
                                var e;
                                return null !== (e = d.preset[o]) && void 0 !== e ? e : d.preset[t]
                            }).otherwise(function() {
                                return d.preset[t]
                            })
                        },
                        u = Pa(Pa({}, d), {}, {
                            preset: Pa(Pa({}, d.preset), {}, {
                                EventBox: s({
                                    preLive: "EventBox",
                                    preLiveAmerican: "EventBox",
                                    preLiveSideways: "EventBoxSideways",
                                    live: "LiveEventBox",
                                    liveAmerican: "LiveEventBox",
                                    liveSideways: "LiveEventBoxSideways",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeader",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeader",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeader",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeader"
                                }),
                                EventBoxDateTime: s({
                                    preLive: "EventBoxDateTime",
                                    preLiveAmerican: "EventBoxDateTime",
                                    preLiveSideways: "EventBoxSidewaysDateTime",
                                    live: "LiveEventBoxDateTime",
                                    liveAmerican: "LiveEventBoxDateTime",
                                    liveSideways: "LiveEventBoxSidewaysDateTime",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderDateTime",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderDateTime",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderDateTime",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderDateTime"
                                }),
                                EventBoxPitcher: s({
                                    preLive: "EventBoxPitcher",
                                    preLiveAmerican: "EventBoxPitcher",
                                    preLiveSideways: "EventBoxSidewaysPitcher",
                                    live: "LiveEventBoxPitcher",
                                    liveAmerican: "LiveEventBoxPitcher",
                                    liveSideways: "LiveEventBoxSidewaysPitcher",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderPitcher",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderPitcher",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderPitcher",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderPitcher"
                                }),
                                EventBoxDivider: s({
                                    preLive: "EventBoxDivider",
                                    preLiveAmerican: "EventBoxDivider",
                                    preLiveSideways: "EventBoxSidewaysDivider",
                                    live: "LiveEventBoxDivider",
                                    liveAmerican: "LiveEventBoxDivider",
                                    liveSideways: "LiveEventBoxSidewaysDivider",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderDivider",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderDivider",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderDivider",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderDivider"
                                }),
                                EventBoxCategoryChampionship: s({
                                    preLive: "EventBoxCategoryChampionship",
                                    preLiveAmerican: "EventBoxCategoryChampionship",
                                    preLiveSideways: "EventBoxSidewaysCategoryChampionship",
                                    live: "LiveEventBoxCategoryChampionship",
                                    liveAmerican: "LiveEventBoxCategoryChampionship",
                                    liveSideways: "LiveEventBoxSidewaysCategoryChampionship",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderCategoryChampionship",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderCategoryChampionship",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderCategoryChampionship",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderCategoryChampionship"
                                }),
                                EventBoxHeaderCategoryChampionship: s({
                                    preLive: "EventBoxCategoryChampionship",
                                    preLiveAmerican: "EventBoxCategoryChampionship",
                                    preLiveSideways: "EventBoxSidewaysCategoryChampionship",
                                    live: "LiveEventBoxCategoryChampionship",
                                    liveAmerican: "LiveEventBoxCategoryChampionship",
                                    liveSideways: "LiveEventBoxSidewaysCategoryChampionship",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderCategoryChampionship",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderCategoryChampionship",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderCategoryChampionship",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderCategoryChampionship"
                                }),
                                EventBoxPlaceholder: s({
                                    preLive: "EventBoxPlaceholder",
                                    preLiveAmerican: "EventBoxPlaceholder",
                                    preLiveSideways: "EventBoxSidewaysPlaceholder",
                                    live: "LiveEventBoxPlaceholder",
                                    liveAmerican: "LiveEventBoxPlaceholder",
                                    liveSideways: "LiveEventBoxSidewaysPlaceholder",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderPlaceholder",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderPlaceholder",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderPlaceholder",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderPlaceholder"
                                }),
                                EventBoxZeroMargin: s({
                                    preLive: "EventBoxZeroMargin",
                                    preLiveAmerican: "EventBoxZeroMargin",
                                    preLiveSideways: "EventBoxSidewaysZeroMargin",
                                    live: "LiveEventBoxZeroMargin",
                                    liveAmerican: "LiveEventBoxZeroMargin",
                                    liveSideways: "LiveEventBoxSidewaysZeroMargin",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderZeroMargin",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderZeroMargin",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderZeroMargin",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderZeroMargin"
                                }),
                                EventBoxDetailsButton: s({
                                    preLive: "EventBoxDetailsButton",
                                    preLiveAmerican: "EventBoxDetailsButton",
                                    preLiveSideways: "EventBoxSidewaysDetailsButton",
                                    live: "LiveEventBoxDetailsButton",
                                    liveAmerican: "LiveEventBoxDetailsButton",
                                    liveSideways: "LiveEventBoxSidewaysDetailsButton",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderDetailsButton",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderDetailsButton",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderDetailsButton",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderDetailsButton"
                                }),
                                EventBoxDetailsButtonHovered: s({
                                    preLive: "EventBoxDetailsButtonHovered",
                                    preLiveAmerican: "EventBoxDetailsButtonHovered",
                                    preLiveSideways: "EventBoxSidewaysDetailsButtonHovered",
                                    live: "LiveEventBoxDetailsButtonHovered",
                                    liveAmerican: "LiveEventBoxDetailsButtonHovered",
                                    liveSideways: "LiveEventBoxSidewaysDetailsButtonHovered",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderDetailsButtonHovered",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderDetailsButtonHovered",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderDetailsButtonHovered",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderDetailsButtonHovered"
                                }),
                                EventBoxLabelIcon: s({
                                    preLive: "EventBoxLabelIcon",
                                    preLiveAmerican: "EventBoxLabelIcon",
                                    preLiveSideways: "EventBoxSidewaysLabelIcon",
                                    live: "LiveEventBoxLabelIcon",
                                    liveAmerican: "LiveEventBoxLabelIcon",
                                    liveSideways: "LiveEventBoxSidewaysLabelIcon",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderLabelIcon",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderLabelIcon",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderLabelIcon",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderLabelIcon"
                                }),
                                EventBoxSportIcon: s({
                                    preLive: "EventBoxSportIcon",
                                    preLiveAmerican: "EventBoxSportIcon",
                                    preLiveSideways: "EventBoxSidewaysSportIcon",
                                    live: "LiveEventBoxSportIcon",
                                    liveAmerican: "LiveEventBoxSportIcon",
                                    liveSideways: "LiveEventBoxSidewaysSportIcon",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderSportIcon",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderSportIcon",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderSportIcon",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderSportIcon"
                                }),
                                EventBoxFooter: s({
                                    preLive: "EventBoxFooter",
                                    preLiveAmerican: "EventBoxFooter",
                                    preLiveSideways: "EventBoxSidewaysFooter",
                                    live: "LiveEventBoxFooter",
                                    liveAmerican: "LiveEventBoxFooter",
                                    liveSideways: "LiveEventBoxSidewaysFooter",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderFooter",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderFooter",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderFooter",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderFooter"
                                }),
                                EventBoxNumber: s({
                                    preLive: "EventBoxNumber",
                                    preLiveAmerican: "EventBoxNumber",
                                    preLiveSideways: "EventBoxSidewaysNumber",
                                    live: "LiveEventBoxNumber",
                                    liveAmerican: "LiveEventBoxNumber",
                                    liveSideways: "LiveEventBoxSidewaysNumber",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderNumber",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderNumber",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderNumber",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderNumber"
                                }),
                                EventBoxCode: s({
                                    preLive: "EventBoxCode",
                                    preLiveAmerican: "EventBoxCode",
                                    preLiveSideways: "EventBoxSidewaysCode",
                                    live: "LiveEventBoxCode",
                                    liveAmerican: "LiveEventBoxCode",
                                    liveSideways: "LiveEventBoxSidewaysCode",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderCode",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderCode",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderCode",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderCode"
                                }),
                                EventBoxCompetitors: s({
                                    preLive: "EventBoxCompetitors",
                                    preLiveAmerican: "EventBoxCompetitors",
                                    preLiveSideways: "EventBoxSidewaysCompetitors",
                                    live: "LiveEventBoxCompetitors",
                                    liveAmerican: "LiveEventBoxCompetitors",
                                    liveSideways: "LiveEventBoxSidewaysCompetitors",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderCompetitors",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderCompetitors",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderCompetitors",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderCompetitors"
                                }),
                                AlternativeMarket: s({
                                    preLive: "AlternativeMarket",
                                    preLiveAmerican: "AlternativeMarket",
                                    preLiveSideways: "AlternativeMarket",
                                    live: "LiveAlternativeMarket",
                                    liveAmerican: "LiveAlternativeMarket",
                                    liveSideways: "LiveAlternativeMarket",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderAlternativeMarket",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderAlternativeMarket",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderAlternativeMarket",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderAlternativeMarket"
                                }),
                                EventBoxStreamingIcon: s({
                                    preLive: "EventBoxStreamingIcon",
                                    preLiveAmerican: "EventBoxStreamingIcon",
                                    preLiveSideways: "EventBoxSidewaysStreamingIcon",
                                    live: "LiveEventBoxStreamingIcon",
                                    liveAmerican: "LiveEventBoxStreamingIcon",
                                    liveSideways: "LiveEventBoxSidewaysStreamingIcon",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderStreamingIcon",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderStreamingIcon",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderStreamingIcon",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderStreamingIcon"
                                }),
                                EventBoxCompetitor: s({
                                    preLive: "EventBoxCompetitor",
                                    preLiveAmerican: "EventBoxCompetitor",
                                    preLiveSideways: "EventBoxSidewaysCompetitor",
                                    live: "LiveEventBoxCompetitor",
                                    liveAmerican: "LiveEventBoxCompetitor",
                                    liveSideways: "LiveEventBoxSidewaysCompetitor",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderCompetitor",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderCompetitor",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderCompetitor",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderCompetitor"
                                }),
                                EventBoxCompetitorLogo: s({
                                    preLive: "EventBoxCompetitorLogo",
                                    preLiveSideways: "EventBoxCompetitorLogoSideways",
                                    live: "LiveEventBoxCompetitorLogo",
                                    preLiveAmerican: "EventBoxAmericanCompetitorLogo",
                                    liveAmerican: "LiveEventBoxAmericanCompetitorLogo",
                                    liveSideways: "LiveEventBoxCompetitorLogoSideways",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderCompetitorLogo",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderCompetitorLogo",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderCompetitorLogo",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderCompetitorLogo"
                                }),
                                EventBoxScore: s({
                                    preLive: "EventBoxScore",
                                    preLiveAmerican: "EventBoxScore",
                                    preLiveSideways: "EventBoxSidewaysScore",
                                    live: "LiveEventBoxScore",
                                    liveAmerican: "LiveEventBoxScore",
                                    liveSideways: "LiveEventBoxSidewaysScore",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderScore",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderScore",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderScore",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderScore"
                                }),
                                EventBoxPointScore: s({
                                    preLive: "EventBoxPointScore",
                                    preLiveAmerican: "EventBoxPointScore",
                                    preLiveSideways: "EventBoxSidewaysPointScore",
                                    live: "LiveEventBoxPointScore",
                                    liveAmerican: "LiveEventBoxPointScore",
                                    liveSideways: "LiveEventBoxSidewaysPointScore",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderPointScore",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderPointScore",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderPointScore",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderPointScore"
                                }),
                                EventBoxCurrentSetScore: s({
                                    preLive: "EventBoxCurrentSetScore",
                                    preLiveAmerican: "EventBoxCurrentSetScore",
                                    preLiveSideways: "EventBoxSidewaysCurrentSetScore",
                                    live: "LiveEventBoxCurrentSetScore",
                                    liveAmerican: "LiveEventBoxCurrentSetScore",
                                    liveSideways: "LiveEventBoxSidewaysCurrentSetScore",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderCurrentSetScore",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderCurrentSetScore",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderCurrentSetScore",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderCurrentSetScore"
                                }),
                                EventBoxLiveTime: s({
                                    preLive: "EventBoxLiveTime",
                                    preLiveAmerican: "EventBoxLiveTime",
                                    preLiveSideways: "EventBoxSidewaysLiveTime",
                                    live: "LiveEventBoxLiveTime",
                                    liveAmerican: "LiveEventBoxLiveTime",
                                    liveSideways: "LiveEventBoxSidewaysLiveTime",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderLiveTime",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderLiveTime",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderLiveTime",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderLiveTime"
                                }),
                                EventBoxServerIndicator: s({
                                    preLive: "EventBoxServerIndicator",
                                    preLiveAmerican: "EventBoxServerIndicator",
                                    preLiveSideways: "EventBoxSidewaysServerIndicator",
                                    live: "LiveEventBoxServerIndicator",
                                    liveAmerican: "LiveEventBoxServerIndicator",
                                    liveSideways: "LiveEventBoxSidewaysServerIndicator",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderServerIndicator",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderServerIndicator",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderServerIndicator",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderServerIndicator"
                                }),
                                EventBoxHeader: s({
                                    live: "EventBoxHeader",
                                    liveAmerican: "EventBoxHeader",
                                    preLive: "EventBoxHeader",
                                    preLiveAmerican: "EventBoxHeader",
                                    preLiveSideways: "EventBoxHeader",
                                    liveSideways: "EventBoxHeader",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderHeader",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderHeader",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderHeader",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderHeader"
                                }),
                                EventBoxHeaderFlagIcon: s({
                                    live: "EventBoxHeaderFlagIcon",
                                    liveAmerican: "EventBoxHeaderFlagIcon",
                                    preLive: "EventBoxHeaderFlagIcon",
                                    preLiveAmerican: "EventBoxHeaderFlagIcon",
                                    preLiveSideways: "EventBoxHeaderFlagIcon",
                                    liveSideways: "EventBoxHeaderFlagIcon",
                                    preLiveStackedWithHeader: "EventBoxStackedWithHeaderHeaderFlagIcon",
                                    liveStackedWithHeader: "LiveEventBoxStackedWithHeaderHeaderFlagIcon",
                                    preLiveSidewaysWithHeader: "EventBoxSidewaysWithHeaderHeaderFlagIcon",
                                    liveSidewaysWithHeader: "LiveEventBoxSidewaysWithHeaderHeaderFlagIcon"
                                })
                            })
                        });
                    return (0, le.jsx)(c.NP, {
                        theme: u,
                        children: t
                    })
                },
                Na = n(37498);

            function Wa(e) {
                return Wa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Wa(e)
            }
            var Da = ["variant", "event", "data", "index", "showMarketsPlaceholder"];

            function Ta(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Va(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ta(Object(n), !0).forEach(function(t) {
                        Ma(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ta(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Ma(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Wa(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Wa(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Wa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Fa = function(e) {
                var t, n = e.variant,
                    l = e.event,
                    d = e.data,
                    s = e.index,
                    c = e.showMarketsPlaceholder,
                    u = void 0 === c || c,
                    p = function(e, t) {
                        if (null == e) return {};
                        var n, o, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var o in e)
                                if ({}.hasOwnProperty.call(e, o)) {
                                    if (-1 !== t.indexOf(o)) continue;
                                    n[o] = e[o]
                                }
                            return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (o = 0; o < i.length; o++) n = i[o], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, Da),
                    v = (0, o.useContext)(i.gI).variants,
                    m = (0, o.useContext)(i.VG).imageType,
                    y = (0, he.kk)().ignoreAmericanLayout,
                    h = (0, o.useMemo)(function() {
                        var e, t = n === r.YO.American,
                            o = null !== (e = null == v ? void 0 : v.EventBox) && void 0 !== e ? e : r.YO.Default;
                        return t ? y ? wa[o] : (null == v ? void 0 : v.EventBox) === r.YO.CompetitorsSidewaysExpandable ? wa[r.YO.AmericanExpandable] : wa[n] : wa[null != n ? n : o]
                    }, [n, null == v ? void 0 : v.EventBox, y]),
                    g = (0, a.Hc)(d.championships, l.champId),
                    x = (0, a.Hc)(d.competitors, l.competitorIds),
                    b = (0, f.VI)({
                        competitors: x,
                        imageType: m,
                        champId: null == g ? void 0 : g.id,
                        sportId: null == g || null === (t = g.sport) || void 0 === t ? void 0 : t.id
                    });
                return (0, le.jsx)(Na.w, {
                    value: null == g ? void 0 : g.sport,
                    children: (0, le.jsx)(La, {
                        isAmerican: n === r.YO.American && !y,
                        isLive: "liveTime" in l,
                        isStackedWithHeader: (null == v ? void 0 : v.EventBox) === r.YO.StackedWithHeader,
                        isSideways: (null == v ? void 0 : v.EventBox) === r.YO.CompetitorsSidewaysExpandable,
                        isSidewaysWithHeader: (null == v ? void 0 : v.EventBox) === r.YO.SidewiseWithHeader,
                        children: (0, le.jsx)(Ca, {
                            event: l,
                            variant: null == v ? void 0 : v.EventBox,
                            children: (0, le.jsx)(h, Va(Va({}, p), {}, {
                                index: s,
                                event: l,
                                odds: d.odds,
                                markets: d.markets,
                                showLogos: b,
                                competitors: x,
                                sport: null == g ? void 0 : g.sport,
                                category: null == g ? void 0 : g.category,
                                championship: g,
                                showMarketsPlaceholder: u
                            }))
                        })
                    })
                })
            };

            function za(e) {
                return za = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, za(e)
            }

            function Ra(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function $a(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ra(Object(n), !0).forEach(function(t) {
                        Ka(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ra(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Ka(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != za(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != za(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == za(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Ya = function(e, t) {
                    return {
                        EventBox: $a({
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 2 * e.shape.borderRadius,
                            background: e.palette.background.paper,
                            paddingVertical: e.spacing(1.5),
                            paddingHorizontal: e.spacing(1.5)
                        }, t.EventBox),
                        EventBoxServerIndicator: $a({
                            color: e.palette.primary.main
                        }, t.EventBoxServerIndicator),
                        EventBoxLiveTime: $a({
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "21px"],
                            color: e.palette.error.dark
                        }, t.EventBoxLiveTime),
                        EventBoxCompetitor: $a({
                            color: e.palette.text.primary,
                            textTransform: "unset",
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "17px"]
                        }, t.EventBoxCompetitor),
                        EventBoxScore: $a({
                            color: e.palette.text.primary,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "15px"]
                        }, t.EventBoxScore),
                        EventBoxPointScore: $a({
                            color: e.palette.error.dark,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"]
                        }, t.EventBoxPointScore),
                        EventBoxCurrentSetScore: $a({
                            color: e.palette.text.secondary,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"]
                        }, t.EventBoxCurrentSetScore),
                        EventBoxDivider: $a({
                            background: e.palette.divider
                        }, t.EventBoxDivider),
                        EventBoxPitcher: $a({
                            color: e.palette.text.primary,
                            font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "13px"]
                        }, t.EventBoxPitcher),
                        EventBoxDateTime: $a({
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                            color: e.palette.text.primary
                        }, t.EventBoxDateTime),
                        EventBoxCategoryChampionship: $a({
                            font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                            color: e.palette.text.secondary
                        }, t.EventBoxCategoryChampionship),
                        EventBoxStreamingIcon: $a({
                            iconWidth: 16,
                            iconHeight: 16,
                            iconColor: e.palette.text.secondary
                        }, t.EventBoxStreamingIcon),
                        EventBoxZeroMargin: $a({
                            paddingHorizontal: 4,
                            paddingVertical: 2,
                            font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"]
                        }, t.EventBoxZeroMargin),
                        EventBoxPlaceholder: $a({
                            color: e.palette.text.secondary,
                            background: e.palette.grey.A100,
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 0,
                            borderColor: "unset",
                            paddingVertical: e.spacing(),
                            paddingHorizontal: e.spacing(1.5),
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                        }, t.EventBoxPlaceholder),
                        EventBoxDetailsButton: $a($a({}, m.Wv), {}, {
                            width: 30,
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            borderColor: e.palette.grey.A100,
                            background: e.palette.grey.A100,
                            color: e.palette.text.primary,
                            iconColor: e.palette.text.primary,
                            paddingVertical: e.spacing(),
                            paddingHorizontal: e.spacing(.25),
                            font: [e.typography.fontFamily, 10, e.typography.fontStyleNormal, e.typography.fontWeightMedium, 1.2]
                        }, t.EventBoxDetailsButton),
                        EventBoxDetailsButtonHovered: $a($a({}, m.HR), {}, {
                            borderColor: e.palette.grey.A200,
                            background: e.palette.grey.A200,
                            color: e.palette.text.primary,
                            iconColor: e.palette.text.primary
                        }, t.EventBoxDetailsButtonHovered),
                        EventBoxLabelIcon: $a({
                            iconHeight: 18
                        }, t.EventBoxLabelIcon),
                        EventBoxSportIcon: $a({
                            iconWidth: 16,
                            iconHeight: void 0,
                            iconBackground: void 0,
                            iconColor: void 0
                        }, t.EventBoxSportIcon),
                        EventBoxFooter: $a({
                            background: "#e2e2e2",
                            paddingVertical: e.spacing(.5),
                            paddingHorizontal: e.spacing(1.5)
                        }, t.EventBoxFooter),
                        EventBoxNumber: {
                            paddingHorizontal: 4,
                            paddingVertical: 2,
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 4,
                            background: e.palette.primary.main,
                            color: e.palette.primary.contrastText,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                        },
                        EventBoxCompetitorLogoSideways: $a({
                            width: 64,
                            height: 64,
                            background: e.palette.common.white,
                            borderRadius: "50%",
                            borderColor: e.palette.primary.main,
                            borderWidth: 2
                        }, t.EventBoxCompetitorLogoSideways),
                        LiveEventBoxCompetitorLogoSideways: $a({
                            width: 64,
                            height: 64,
                            background: e.palette.common.white,
                            borderRadius: "50%",
                            borderColor: e.palette.primary.main,
                            borderWidth: 2
                        }, t.LiveEventBoxCompetitorLogoSideways),
                        EventBoxHeader: $a({
                            background: "#29B271",
                            spacing: e.spacing(),
                            paddingVertical: e.spacing(1.5),
                            paddingHorizontal: e.spacing(1.5)
                        }, t.EventBoxHeader),
                        EventBoxHeaderFlagIcon: $a({
                            iconHeight: 32,
                            iconWidth: 32,
                            borderRadius: "50%"
                        }, t.EventBoxHeaderFlagIcon),
                        EventBoxSidewaysWithHeaderCompetitorLogo: $a({
                            width: 64,
                            height: 64,
                            background: e.palette.common.white,
                            borderRadius: "50%",
                            borderColor: e.palette.primary.main,
                            borderWidth: 2
                        }, t.EventBoxSidewaysWithHeaderCompetitorLogo),
                        LiveEventBoxSidewaysWithHeaderCompetitorLogo: $a({
                            width: 64,
                            height: 64,
                            background: e.palette.common.white,
                            borderRadius: "50%",
                            borderColor: e.palette.primary.main,
                            borderWidth: 2
                        }, t.LiveEventBoxSidewaysWithHeaderCompetitorLogo)
                    }
                },
                Za = (0, c.Ay)(Q).withConfig({
                    displayName: "OutrightEventBoxVariant0styled__OutrightEventBoxContainer",
                    componentId: "sc-1e7nfsf-0"
                })(["display:grid;grid-template-columns:minmax(200px,auto);grid-row-gap:8px;grid-column-gap:20px;-webkit-tap-highlight-color:transparent;align-content:start;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.OutrightEventBoxDefault,
                        o = t.EventBox,
                        r = null != n ? n : o;
                    return (0, c.AH)(["box-shadow:", ";", " ", " ", ""], null == r ? void 0 : r.boxShadow, m.se.getPaddingStyles(r), m.se.getBorderStyles(r), m.se.getBackgroundImageStyles(null == r ? void 0 : r.backgroundImage, null == r ? void 0 : r.background))
                }),
                Ja = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant0styled__OutrightEventMarketBox",
                    componentId: "sc-1e7nfsf-1"
                })(["align-self:center;display:grid;", ""], function(e) {
                    var t = e.theme,
                        n = e.isMobile,
                        o = t.preset.MarketBox;
                    return (0, c.AH)(["grid-gap:", ";", "}"], (0, m.o$)(null == o ? void 0 : o.spacing), !n && (0, c.AH)(["grid-template-columns:repeat(auto-fit,minmax(400px,1fr));"]))
                }),
                Ua = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant0styled__OutrightEventName",
                    componentId: "sc-1e7nfsf-2"
                })(["flex-grow:1;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.OutrightEventBoxName,
                        o = t.EventBoxCompetitor,
                        r = null != n ? n : {
                            color: null == o ? void 0 : o.color,
                            textTransform: null == o ? void 0 : o.textTransform,
                            font: null == o ? void 0 : o.font
                        };
                    return (0, c.AH)(["", ""], m.se.getTextStyles(r))
                }),
                Ga = c.Ay.button.withConfig({
                    displayName: "OutrightEventBoxVariant0styled__ShowMoreOutrightButton",
                    componentId: "sc-1e7nfsf-3"
                })(["cursor:pointer;user-select:none;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.OutrightShowMoreButton,
                        o = t.OutrightShowMoreButtonHovered;
                    return (0, c.AH)(["", ";"], m.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                qa = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant0styled__OutrightEventDateTime",
                    componentId: "sc-1e7nfsf-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.OutrightEventBoxDateTime,
                        o = t.EventBoxDateTime,
                        r = null != n ? n : {
                            font: null == o ? void 0 : o.font,
                            color: null == o ? void 0 : o.color
                        };
                    return (0, c.AH)(["", " ", ""], m.se.getTextStyles(r), m.se.getClippedTextStyles())
                });

            function Qa(e) {
                return Qa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Qa(e)
            }

            function Xa(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function el(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Xa(Object(n), !0).forEach(function(t) {
                        tl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Xa(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function tl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Qa(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Qa(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Qa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var nl = (0, c.Ay)(Q).withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventBoxContainer",
                    componentId: "sc-5fmogw-0"
                })(["display:grid;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var t = e.theme.preset.ChampionshipList;
                    return (0, c.AH)(["grid-gap:", ";"], (0, m.o$)(null == t ? void 0 : t.spacing))
                }),
                ol = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventMarketBox",
                    componentId: "sc-5fmogw-1"
                })(["display:grid;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.OutrightEventBoxAccordion,
                        n = t;
                    return (0, c.AH)(["", " box-shadow:", ";", " ", " grid-gap:", ";"], m.se.getBackgroundImageStyles(null == n ? void 0 : n.backgroundImage, null == n ? void 0 : n.background), null == t ? void 0 : t.boxShadow, m.se.getPaddingStyles(t), m.se.getBorderStyles(t), (0, m.o$)(null == t ? void 0 : t.spacing))
                }),
                rl = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventBoxMarketBoxWrapper",
                    componentId: "sc-5fmogw-2"
                })(['display:grid;align-self:center;&[data-is-mobile="false"]{grid-template-columns:repeat(auto-fit,minmax(250px,1fr));}', ""], function(e) {
                    var t = e.theme.preset.OutrightEventBoxAccordion;
                    return (0, c.AH)(["grid-gap:", ";"], (0, m.o$)(null == t ? void 0 : t.spacing))
                }),
                il = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventName",
                    componentId: "sc-5fmogw-3"
                })(["flex-grow:1;", ""], function(e) {
                    var t = e.theme.preset.ChampionshipListHeader;
                    return (0, c.AH)(["color:", ";text-transform:", ";", ""], null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                al = c.Ay.button.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__ShowMoreOutrightButton",
                    componentId: "sc-5fmogw-4"
                })(["cursor:pointer;user-select:none;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.OutrightShowMoreButton,
                        o = t.OutrightShowMoreButtonHovered;
                    return (0, c.AH)(["", ";"], m.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                ll = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventBoxHeader",
                    componentId: "sc-5fmogw-5"
                })(["display:grid;grid-template-columns:1fr max-content;gap:4px;justify-content:space-between;align-items:start;cursor:pointer;user-select:none;", ""], function(e) {
                    var t, n, o = e.theme.preset,
                        r = o.ChampionshipListHeader,
                        i = o.ChampionshipListHeaderHovered,
                        l = o.ChampionshipListHeaderOpenIndicatorHovered,
                        d = o.ChampionshipListHeaderDate,
                        s = o.ChampionshipListHeaderDateHovered;
                    return (0, c.AH)(["box-shadow:", ";text-shadow:", ";background:", ";grid-gap:", ";", ";", ";", "{color:", ";", ";}", " &[data-is-open='true']{box-shadow:", ";text-shadow:", ";background:", ";", ";", "{color:", ";}", "{color:", ";}}"], null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.textShadow, null == r ? void 0 : r.background, (0, m.o$)(null == r ? void 0 : r.spacing), m.se.getPaddingStyles(r), m.se.getBorderStyles(r), vl, null == d ? void 0 : d.color, m.se.getFontStyles(null == d ? void 0 : d.font), !a.CN && (0, c.AH)(["@media (hover:hover) and (pointer:fine){:hover{box-shadow:", ";text-shadow:", ";background:", ";", ";", "{color:", ";}", "{color:", ";}}}"], null == i ? void 0 : i.boxShadow, null == i ? void 0 : i.textShadow, null == i ? void 0 : i.background, m.se.getBorderStyles(i), vl, null == s ? void 0 : s.color, dl, null !== (t = null == l ? void 0 : l.color) && void 0 !== t ? t : null == i ? void 0 : i.color), null == i ? void 0 : i.boxShadow, null == i ? void 0 : i.textShadow, null == i ? void 0 : i.background, m.se.getBorderStyles(i), vl, null == s ? void 0 : s.color, dl, null !== (n = null == l ? void 0 : l.color) && void 0 !== n ? n : null == i ? void 0 : i.color)
                }),
                dl = (0, c.Ay)(p.QE).withConfig({
                    displayName: "OutrightEventBoxVariant1styled__HeaderOpenIndicator",
                    componentId: "sc-5fmogw-6"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ChampionshipListHeaderOpenIndicator;
                    return (0, c.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                sl = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventBoxHeaderWrapper",
                    componentId: "sc-5fmogw-7"
                })(["display:grid;align-items:center;gap:4px;"]),
                cl = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventBoxHeaderInfo",
                    componentId: "sc-5fmogw-8"
                })(["display:flex;&[data-is-mobile='true']{display:grid;}"]),
                ul = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventBoxMarket",
                    componentId: "sc-5fmogw-9"
                })(["display:grid;align-content:stretch;grid-template-columns:1fr 100px;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.MarketBox,
                        o = t.OutrightEventBoxOddNameHovered;
                    return (0, c.AH)(["grid-gap:", ";", ""], (0, m.o$)(null == n ? void 0 : n.spacing), !a.CN && (0, c.AH)(["@media (hover:hover) and (pointer:fine){&:hover{", "{background:", ";color:", ";}}}"], pl, null == o ? void 0 : o.background, null == o ? void 0 : o.color))
                }),
                pl = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventBoxOddName",
                    componentId: "sc-5fmogw-10"
                })(["display:flex;align-items:center;", " ", ""], !a.CN && (0, c.AH)(['&[data-is-mobile="false"]{padding:0 4px;}']), function(e) {
                    var t = e.theme.preset.OutrightEventBoxOddName;
                    return (0, c.AH)(["color:", ";", ";", ";text-shadow:", ";"], null == t ? void 0 : t.color, m.se.getFontStyles(null == t ? void 0 : t.font), m.se.getBorderStyles(t), null == t ? void 0 : t.textShadow)
                }),
                vl = c.Ay.div.withConfig({
                    displayName: "OutrightEventBoxVariant1styled__OutrightEventBoxHeaderDateTime",
                    componentId: "sc-5fmogw-11"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ChampionshipListHeaderDate;
                    return (0, c.AH)(["", " color:", ";", ";"], m.se.getClippedTextStyles(), null == t ? void 0 : t.color, m.se.getFontStyles(null == t ? void 0 : t.font))
                });

            function ml(e) {
                return ml = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ml(e)
            }

            function yl(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function fl(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? yl(Object(n), !0).forEach(function(t) {
                        hl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yl(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function hl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ml(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != ml(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ml(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function gl(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (o = i.call(n)).done) && (l.push(o.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return xl(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xl(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function xl(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }

            function bl(e) {
                return bl = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, bl(e)
            }

            function wl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != bl(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != bl(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == bl(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Sl = wl(wl({}, r.cd.Default, function(e) {
                var t = e.index,
                    n = e.event,
                    l = e.championship,
                    s = e.category,
                    c = e.sport,
                    u = e.competitors,
                    p = e.odds,
                    v = e.markets,
                    m = (0, d.sg)(),
                    f = m.type,
                    h = m.ref,
                    x = (0, o.useContext)(i.xu),
                    b = x.onEventSelect,
                    w = x.onOddSelect,
                    S = (0, he.kk)(),
                    j = S.minOutrightSelectionCount,
                    B = void 0 === j ? 5 : j,
                    E = S.showOutrightNextStop,
                    O = void 0 === E || E,
                    C = (0, Jt.Ci)(),
                    k = (0, a.Hc)(v, n.marketIds),
                    I = (0, o.useCallback)(function(e) {
                        return (0, a.Hc)(p, e.oddIds)
                    }, [p]),
                    A = n.pId !== ve.qSV.LSports;
                return (0, le.jsx)(g, {
                    children: (0, le.jsxs)(Za, {
                        index: t,
                        ref: h,
                        children: [A ? (0, le.jsxs)("div", {
                            children: [O ? (0, le.jsxs)(qa, {
                                children: [(0, le.jsx)(we.K, {
                                    messageKey: "Next Stop"
                                }), ": ".concat((0, ue.po)(n.startDate, r.nY.DateTime))]
                            }) : null, n.endDate ? (0, le.jsxs)(qa, {
                                children: [(0, le.jsx)(we.K, {
                                    messageKey: "End Date"
                                }), ": ".concat((0, ue.po)(n.endDate, r.nY.DateTime))]
                            }) : null]
                        }) : null, (0, le.jsx)(Ua, {
                            children: n.name
                        }), (0, le.jsx)(Ja, {
                            isMobile: f === r.Hw.Mobile,
                            children: k.map(function(e) {
                                return (0, le.jsxs)(o.Fragment, {
                                    children: [I(e).map(function(t) {
                                        return (0, le.jsx)(y.Z9, {
                                            odd: t,
                                            asOutright: !0,
                                            variant: r.TF.Default,
                                            onOddSelect: function(t, o) {
                                                return function(e, t) {
                                                    var o = e.odd,
                                                        r = e.market,
                                                        i = {
                                                            odd: o,
                                                            event: n,
                                                            sport: c,
                                                            category: s,
                                                            competitors: u,
                                                            championship: l,
                                                            market: r,
                                                            widgetInfo: C
                                                        };
                                                    Ut.Bt.emit("onOddSelected", {
                                                        selection: i,
                                                        options: t
                                                    }), null == w || w(el(el({}, o), {}, {
                                                        eventId: n.id,
                                                        champId: null == l ? void 0 : l.id
                                                    }))
                                                }({
                                                    odd: t,
                                                    market: e
                                                }, o)
                                            }
                                        }, t.id)
                                    }), I(e).length >= B && (0, le.jsx)(Ga, {
                                        onClick: function() {
                                            return null == b ? void 0 : b(el(el({}, n), {}, {
                                                event: n,
                                                championships: l && [l],
                                                categories: s && [s],
                                                sport: c
                                            }))
                                        },
                                        children: (0, le.jsx)(we.K, {
                                            messageKey: "View all participants"
                                        })
                                    })]
                                }, e.id)
                            })
                        })]
                    })
                })
            }), r.cd.Accordion, function(e) {
                var t = e.index,
                    n = e.event,
                    l = e.championship,
                    s = e.category,
                    c = e.sport,
                    u = e.competitors,
                    p = e.odds,
                    v = e.markets,
                    m = gl((0, o.useState)(!0), 2),
                    f = m[0],
                    h = m[1],
                    x = (0, d.sg)(),
                    b = x.type,
                    w = x.ref,
                    S = (0, o.useContext)(i.xu),
                    j = S.onEventSelect,
                    B = S.onOddSelect,
                    E = (0, he.kk)(),
                    O = E.minOutrightSelectionCount,
                    C = void 0 === O ? 5 : O,
                    k = E.showOutrightNextStop,
                    I = void 0 === k || k,
                    A = (0, Jt.Ci)(),
                    H = (0, a.Hc)(v, n.marketIds),
                    P = (0, o.useCallback)(function(e) {
                        return (0, a.Hc)(p, e.oddIds)
                    }, [p]),
                    _ = b !== r.Hw.Mobile ? (0, le.jsx)(le.Fragment, {
                        children: "\xa0-\xa0"
                    }) : null,
                    L = n.pId !== ve.qSV.LSports;
                return (0, le.jsx)(g, {
                    children: (0, le.jsxs)(nl, {
                        index: t,
                        ref: w,
                        children: [(0, le.jsxs)(ll, {
                            onClick: function() {
                                return h(!f)
                            },
                            "data-is-open": f,
                            "data-is-mobile": b === r.Hw.Mobile,
                            children: [(0, le.jsxs)(sl, {
                                "data-is-mobile": b === r.Hw.Mobile,
                                children: [(0, le.jsx)(il, {
                                    children: n.name
                                }), L ? (0, le.jsxs)(cl, {
                                    "data-is-mobile": b === r.Hw.Mobile,
                                    children: [I ? (0, le.jsxs)(vl, {
                                        children: [(0, le.jsx)(we.K, {
                                            messageKey: "Next Stop"
                                        }), ": ".concat((0, ue.po)(n.startDate, r.nY.DateTime)), _]
                                    }) : null, n.endDate ? (0, le.jsxs)(vl, {
                                        children: [(0, le.jsx)(we.K, {
                                            messageKey: "End Date"
                                        }), ": ".concat((0, ue.po)(n.endDate, r.nY.DateTime))]
                                    }) : null]
                                }) : null]
                            }), (0, le.jsx)(dl, {
                                isOpen: f
                            })]
                        }), f ? (0, le.jsx)(ol, {
                            children: H.map(function(e) {
                                return (0, le.jsxs)(o.Fragment, {
                                    children: [(0, le.jsx)(rl, {
                                        "data-is-mobile": b === r.Hw.Mobile,
                                        children: P(e).map(function(t) {
                                            return (0, le.jsxs)(ul, {
                                                children: [(0, le.jsx)(pl, {
                                                    "data-is-mobile": b === r.Hw.Mobile,
                                                    children: t.name
                                                }), (0, le.jsx)(y.Z9, {
                                                    odd: t,
                                                    asOutright: !0,
                                                    variant: r.TF.OddValueOnly,
                                                    onOddSelect: function(t, o) {
                                                        return function(e, t) {
                                                            var o = e.odd,
                                                                r = e.market,
                                                                i = {
                                                                    odd: o,
                                                                    event: n,
                                                                    sport: c,
                                                                    category: s,
                                                                    competitors: u,
                                                                    championship: l,
                                                                    market: r,
                                                                    widgetInfo: A
                                                                };
                                                            Ut.Bt.emit("onOddSelected", {
                                                                selection: i,
                                                                options: t
                                                            }), null == B || B(fl(fl({}, o), {}, {
                                                                eventId: n.id,
                                                                champId: null == l ? void 0 : l.id
                                                            }))
                                                        }({
                                                            odd: t,
                                                            market: e
                                                        }, o)
                                                    }
                                                }, t.id)]
                                            }, t.id)
                                        })
                                    }), P(e).length >= C && (0, le.jsx)(al, {
                                        onClick: function() {
                                            return null == j ? void 0 : j(fl(fl({}, n), {}, {
                                                event: n,
                                                championships: l && [l],
                                                categories: s && [s],
                                                sport: c
                                            }))
                                        },
                                        children: (0, le.jsx)(we.K, {
                                            messageKey: "View all participants"
                                        })
                                    })]
                                }, e.id)
                            })
                        }) : null]
                    })
                })
            });

            function jl(e) {
                return jl = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, jl(e)
            }
            var Bl = ["event", "data", "index"];

            function El(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Ol(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? El(Object(n), !0).forEach(function(t) {
                        Cl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : El(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Cl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != jl(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != jl(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == jl(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var kl = function(e) {
                var t = e.event,
                    n = e.data,
                    l = e.index,
                    d = function(e, t) {
                        if (null == e) return {};
                        var n, o, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var o in e)
                                if ({}.hasOwnProperty.call(e, o)) {
                                    if (-1 !== t.indexOf(o)) continue;
                                    n[o] = e[o]
                                }
                            return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (o = 0; o < i.length; o++) n = i[o], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, Bl),
                    s = (0, o.useContext)(i.gI).variants,
                    c = (0, o.useMemo)(function() {
                        var e;
                        return Sl[null !== (e = null == s ? void 0 : s.OutrightEventBox) && void 0 !== e ? e : r.cd.Default]
                    }, [null == s ? void 0 : s.OutrightEventBox]),
                    u = (0, a.Hc)(n.championships, t.champId),
                    p = (0, a.Hc)(n.competitors, t.competitorIds);
                return (0, le.jsx)(c, Ol(Ol({}, d), {}, {
                    index: l,
                    event: t,
                    odds: n.odds,
                    markets: n.markets,
                    competitors: p,
                    sport: null == u ? void 0 : u.sport,
                    category: null == u ? void 0 : u.category,
                    championship: u
                }))
            };

            function Il(e) {
                return Il = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Il(e)
            }

            function Al(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Hl(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Al(Object(n), !0).forEach(function(t) {
                        Pl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Al(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Pl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Il(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Il(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Il(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var _l = function(e, t) {
                    return {
                        OutrightEventBoxDefault: Hl({
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 2 * e.shape.borderRadius,
                            background: e.palette.background.paper,
                            paddingVertical: e.spacing(1.5),
                            paddingHorizontal: e.spacing(1.5),
                            spacing: e.spacing()
                        }, t.OutrightEventBoxDefault),
                        OutrightEventBoxAccordion: Hl({
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 2 * e.shape.borderRadius,
                            background: e.palette.background.paper,
                            paddingVertical: e.spacing(1.5),
                            paddingHorizontal: e.spacing(1.5),
                            spacing: e.spacing()
                        }, t.OutrightEventBoxAccordion),
                        OutrightEventBoxOddName: Hl({
                            color: e.palette.primary.contrastText,
                            textTransform: "none",
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                            borderRadius: e.shape.borderRadius
                        }, t.OutrightEventBoxOddName),
                        OutrightEventBoxOddNameHovered: Hl({
                            color: e.palette.primary.contrastText,
                            background: e.palette.primary.main
                        }, t.OutrightEventBoxOddNameHovered),
                        OutrightEventBoxName: Hl({
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "17px"],
                            color: e.palette.text.primary,
                            textTransform: "unset"
                        }, t.OutrightEventBoxName),
                        OutrightEventBoxDateTime: Hl({
                            color: e.palette.text.primary,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"]
                        }, t.OutrightEventBoxDateTime)
                    }
                },
                Ll = n(23020),
                Nl = (0, c.Ay)(Q).withConfig({
                    displayName: "BoostedEventBoxVariant0styled__EventBoxContainer",
                    componentId: "sc-10hjc6s-0"
                })(["display:grid;grid-row-gap:8px;grid-column-gap:16px;-webkit-tap-highlight-color:transparent;grid-template-columns:2fr 3fr;cursor:pointer;&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr) 4fr;}&[data-resolution='", "']{grid-template-columns:minmax(200px,auto);}", ""], r.Hw.Tablet, r.Hw.Mobile, function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", " ", " ", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                Wl = c.Ay.div.withConfig({
                    displayName: "BoostedEventBoxVariant0styled__EventBoxChampionshipWrapper",
                    componentId: "sc-10hjc6s-1"
                })(["display:grid;grid-template-columns:auto max-content;align-items:center;gap:8px;"]),
                Dl = c.Ay.div.withConfig({
                    displayName: "BoostedEventBoxVariant0styled__EventBoxCompetitorsContainer",
                    componentId: "sc-10hjc6s-2"
                })([""]),
                Tl = c.Ay.div.withConfig({
                    displayName: "BoostedEventBoxVariant0styled__EventBoxInfo",
                    componentId: "sc-10hjc6s-3"
                })(["display:flex;align-items:center;gap:8px;"]),
                Vl = c.Ay.div.withConfig({
                    displayName: "BoostedEventBoxVariant0styled__EventBoxOddsContainer",
                    componentId: "sc-10hjc6s-4"
                })([""]);

            function Ml(e) {
                return Ml = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ml(e)
            }

            function Fl(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function zl(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Fl(Object(n), !0).forEach(function(t) {
                        Rl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Fl(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Rl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ml(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ml(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ml(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var $l = (0, c.Ay)(Q).withConfig({
                    displayName: "BoostedEventBoxVariant1styled__EventBoxContainer",
                    componentId: "sc-6eagvf-0"
                })(["display:grid;grid-row-gap:8px;grid-column-gap:16px;-webkit-tap-highlight-color:transparent;cursor:pointer;", ""], function(e) {
                    var t = e.theme,
                        n = e.index,
                        o = t.preset.EventBox;
                    return (0, c.AH)(["box-shadow:", ";", " ", " ", ""], null == o ? void 0 : o.boxShadow, m.se.getPaddingStyles(o), m.se.getBorderStyles(o), Array.isArray(null == o ? void 0 : o.background) ? (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background[n % (null == o ? void 0 : o.background.length)]) : (0, c.AH)(["background:", ";"], null == o ? void 0 : o.background))
                }),
                Kl = c.Ay.div.withConfig({
                    displayName: "BoostedEventBoxVariant1styled__EventName",
                    componentId: "sc-6eagvf-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ChampionshipListHeader;
                    return (0, c.AH)(["text-transform:", ";color:", ";", ";"], null == t ? void 0 : t.textTransform, null == t ? void 0 : t.color, m.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Yl = c.Ay.div.withConfig({
                    displayName: "BoostedEventBoxVariant1styled__EventBoxOddsContainer",
                    componentId: "sc-6eagvf-2"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.BoostedOddsList;
                    return (0, c.AH)(["grid-gap:", ";"], (0, m.o$)(null == t ? void 0 : t.spacing))
                }),
                Zl = c.Ay.div.withConfig({
                    displayName: "BoostedEventBoxVariant1styled__EventBoxWrapper",
                    componentId: "sc-6eagvf-3"
                })(["display:grid;grid-row-gap:4px;"]),
                Jl = c.Ay.div.withConfig({
                    displayName: "BoostedEventBoxVariant1styled__EventBoxHeader",
                    componentId: "sc-6eagvf-4"
                })(["display:grid;grid-template-columns:1fr max-content;grid-auto-flow:column;grid-column-gap:8px;align-items:center;cursor:pointer;user-select:none;", ""], function(e) {
                    var t, n, o = e.theme.preset,
                        r = o.ChampionshipListHeader,
                        i = o.ChampionshipListHeaderHovered,
                        l = o.ChampionshipListHeaderOpenIndicatorHovered,
                        d = o.ChampionshipListHeaderDate,
                        s = o.ChampionshipListHeaderDateHovered;
                    return (0, c.AH)(["box-shadow:", ";text-shadow:", ";background:", ";", ";", ";", "{color:", ";", ";}", " &[data-is-open='true']{box-shadow:", ";text-shadow:", ";background:", ";", ";", "{color:", ";}", "{color:", ";}", "{color:", ";}}"], null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.textShadow, null == r ? void 0 : r.background, m.se.getPaddingStyles(r), m.se.getBorderStyles(r), O, null == d ? void 0 : d.color, m.se.getFontStyles(null == d ? void 0 : d.font), !a.CN && (0, c.AH)(["@media (hover:hover) and (pointer:fine){:hover{box-shadow:", ";text-shadow:", ";background:", ";", ";", "{color:", ";}", "{color:", ";}", "{color:", ";}}}"], null == i ? void 0 : i.boxShadow, null == i ? void 0 : i.textShadow, null == i ? void 0 : i.background, m.se.getBorderStyles(i), Kl, null == i ? void 0 : i.color, O, null == s ? void 0 : s.color, Gl, null !== (t = null == l ? void 0 : l.color) && void 0 !== t ? t : null == i ? void 0 : i.color), null == i ? void 0 : i.boxShadow, null == i ? void 0 : i.textShadow, null == i ? void 0 : i.background, m.se.getBorderStyles(i), Kl, null == i ? void 0 : i.color, O, null == s ? void 0 : s.color, Gl, null !== (n = null == l ? void 0 : l.color) && void 0 !== n ? n : null == i ? void 0 : i.color)
                }),
                Ul = c.Ay.div.withConfig({
                    displayName: "BoostedEventBoxVariant1styled__EventBoxHeaderInfo",
                    componentId: "sc-6eagvf-5"
                })(["display:flex;flex-wrap:wrap;justify-content:start;align-items:center;gap:8px;"]),
                Gl = (0, c.Ay)(p.QE).withConfig({
                    displayName: "BoostedEventBoxVariant1styled__HeaderOpenIndicator",
                    componentId: "sc-6eagvf-6"
                })(["", ""], function(e) {
                    var t = e.theme.preset.ChampionshipListHeaderOpenIndicator;
                    return (0, c.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                ql = (0, c.Ay)(k).withConfig({
                    displayName: "BoostedEventBoxVariant1styled__EventBoxHeaderDateTimeContainer",
                    componentId: "sc-6eagvf-7"
                })([""]);

            function Ql(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (o = i.call(n)).done) && (l.push(o.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Xl(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Xl(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Xl(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }

            function ed(e) {
                return ed = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ed(e)
            }

            function td(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function nd(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? td(Object(n), !0).forEach(function(t) {
                        od(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : td(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function od(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ed(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != ed(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ed(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function rd(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, a, l = [],
                            d = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                d = !1
                            } else
                                for (; !(d = (o = i.call(n)).done) && (l.push(o.value), l.length !== t); d = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!d && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return id(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? id(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function id(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }

            function ad(e) {
                return ad = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ad(e)
            }

            function ld(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ad(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != ad(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ad(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var dd = ld(ld({}, r.yt.Default, function(e) {
                var t = e.event,
                    n = e.index,
                    a = e.boostedOdds,
                    l = e.championship,
                    s = e.category,
                    c = e.competitors,
                    u = e.sport,
                    p = e.showResults,
                    m = e.showSportIcon,
                    y = e.onOddSelect,
                    f = e.showLogos,
                    h = (0, o.useContext)(i.xu).onEventSelect,
                    b = (0, he.kk)(),
                    w = b.showEventCode,
                    S = b.showEventChampionship,
                    j = void 0 === S || S,
                    B = (0, o.useContext)(i.ws),
                    E = me.V.options.useOptions("boostedOddsOptions"),
                    O = E.scrollerSlideWidth,
                    C = E.scrollerCompactSlideWidth,
                    k = E.useCompactSimpleBoost,
                    I = E.scrollerControls,
                    A = E.showBBIndicator,
                    H = E.scrollerMaxSlideWidth,
                    P = (0, d.sg)(),
                    _ = P.type,
                    L = P.ref,
                    N = _ === r.Hw.Mobile && !j,
                    W = function() {
                        null == h || h(zl(zl({}, t), {}, {
                            event: t,
                            championships: l && [l],
                            categories: s && [s],
                            sport: u
                        }))
                    };
                if (null == a || !a.length) return null;
                var D = k && !a.some(function(e) {
                        return e.isBB
                    }),
                    T = D ? C : O;
                return (0, le.jsx)(g, {
                    children: (0, le.jsx)(i.ws.Provider, {
                        value: zl(zl({}, B), {}, {
                            scrollerControls: I
                        }),
                        children: (0, le.jsxs)(x, {
                            children: [(0, le.jsxs)(Nl, {
                                ref: L,
                                index: n,
                                "data-resolution": _,
                                onClick: W,
                                children: [(0, le.jsxs)(Tl, {
                                    children: [m && (0, le.jsx)(G, {
                                        children: (0, le.jsx)(v.kT, {
                                            iconName: null == u ? void 0 : u.iconName,
                                            sportId: null == u ? void 0 : u.id
                                        })
                                    }), w && t.code && (0, le.jsx)(Pe, {
                                        code: t.code
                                    }), (0, le.jsx)(ge, {
                                        event: t,
                                        children: (0, le.jsx)(xe, {
                                            event: t
                                        })
                                    }), N ? (0, le.jsx)(Ae, {
                                        event: t
                                    }) : null]
                                }), N ? null : (0, le.jsxs)(Wl, {
                                    children: [j ? (0, le.jsx)(de, {
                                        category: s,
                                        championship: l,
                                        extraInfo: null == t ? void 0 : t.extraInfo
                                    }) : (0, le.jsx)("div", {}), (0, le.jsx)(Ae, {
                                        event: t
                                    })]
                                }), (0, le.jsx)(Dl, {
                                    children: (0, le.jsx)(wt, {
                                        showLogos: f,
                                        showResults: p,
                                        competitors: c,
                                        event: t,
                                        sport: u
                                    })
                                }), (0, le.jsx)(Vl, {
                                    onClick: function(e) {
                                        return e.stopPropagation()
                                    },
                                    children: (0, le.jsx)(Ll.$P, {
                                        slideWidth: T,
                                        maxSlideWidth: H,
                                        children: a.map(function(e) {
                                            return (0, le.jsx)(Ll.XV, {
                                                showBBIndicator: A,
                                                isCompact: D,
                                                onSelect: W,
                                                data: e,
                                                children: function(e) {
                                                    var t = e.market,
                                                        n = e.odd;
                                                    return (0, le.jsx)(Ll.TA, {
                                                        variant: r.Pz.Boosted,
                                                        odd: n,
                                                        onOddSelect: function(e, n) {
                                                            return y({
                                                                odd: e,
                                                                market: t
                                                            }, n)
                                                        }
                                                    }, n.id)
                                                }
                                            }, e.id)
                                        })
                                    })
                                })]
                            }), (0, le.jsx)(Le, {
                                eventId: t.id
                            })]
                        })
                    })
                })
            }), r.yt.Accordion, function(e) {
                var t, n, a, l, s, c, u, p, v, m = e.event,
                    y = e.index,
                    f = e.championship,
                    h = e.category,
                    x = e.boostedOdds,
                    b = e.sport,
                    w = e.onOddSelect,
                    S = e.saveOpenState,
                    j = (0, pe.useFavouritesFeatureFlags)().showFavouriteEventsIndicator,
                    B = rd((t = {
                        key: (v = m.id, "boosted-event-".concat(v, "-isOpen")),
                        defaultValue: !0,
                        enabled: S
                    }, n = t.key, a = t.defaultValue, l = t.enabled, s = Ql((0, o.useState)(a), 2), c = s[0], u = s[1], p = (0, o.useCallback)(function(e) {
                        u(function(t) {
                            var o = "function" == typeof e ? e(t) : e;
                            if (l && "undefined" != typeof window) try {
                                sessionStorage.setItem(n, JSON.stringify(o))
                            } catch (r) {}
                            return o
                        })
                    }, [n, l]), (0, o.useState)(function() {
                        if (l && "undefined" != typeof window) try {
                            var e = sessionStorage.getItem(n);
                            null !== e && u(JSON.parse(e))
                        } catch (t) {}
                    }), [c, p]), 2),
                    E = B[0],
                    O = B[1],
                    C = (0, o.useContext)(i.xu).onEventSelect,
                    k = (0, he.kk)().showEventCode,
                    I = (0, d.sg)(),
                    A = I.type,
                    H = I.ref,
                    P = function() {
                        return null == C ? void 0 : C(nd(nd({}, m), {}, {
                            event: m,
                            championships: f && [f],
                            categories: h && [h],
                            sport: b
                        }))
                    };
                return x ? (0, le.jsx)(g, {
                    children: (0, le.jsxs)(Zl, {
                        children: [(0, le.jsxs)(Jl, {
                            "data-show-favorite": Boolean(j),
                            onClick: function() {
                                return O(!E)
                            },
                            "data-is-open": E,
                            children: [(0, le.jsxs)(Ul, {
                                children: [j ? (0, le.jsx)(pe.FavouriteIndicator, {
                                    type: pe.FavouriteIndicatorType.Event,
                                    eventId: m.id
                                }) : null, k && m.code && (0, le.jsx)(Pe, {
                                    code: m.code
                                }), (0, le.jsx)(Kl, {
                                    children: m.name
                                })]
                            }), (0, le.jsxs)(ql, {
                                children: [(0, le.jsx)(xe, {
                                    event: m,
                                    showFavourites: !1
                                }), (0, le.jsx)(ge, {
                                    event: m
                                })]
                            }), (0, le.jsx)(Gl, {
                                isOpen: E
                            })]
                        }), E ? (0, le.jsx)($l, {
                            ref: H,
                            index: y,
                            "data-resolution": A,
                            onClick: P,
                            children: (0, le.jsx)(Yl, {
                                onClick: function(e) {
                                    e.stopPropagation()
                                },
                                children: (0, le.jsx)(Ll.Lk, {
                                    betCards: x,
                                    onSelect: P,
                                    children: function(e) {
                                        var t = e.market,
                                            n = e.odd;
                                        return (0, le.jsx)(Ll.TA, {
                                            variant: r.Pz.Boosted,
                                            odd: n,
                                            onOddSelect: function(e, n) {
                                                return w({
                                                    odd: e,
                                                    market: t
                                                }, n)
                                            }
                                        }, n.id)
                                    }
                                })
                            })
                        }) : null, (0, le.jsx)(Le, {
                            eventId: m.id
                        })]
                    })
                }) : null
            });

            function sd(e) {
                return sd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, sd(e)
            }
            var cd = ["event", "data", "index", "showMarketsPlaceholder"];

            function ud(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function pd(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ud(Object(n), !0).forEach(function(t) {
                        vd(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ud(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function vd(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != sd(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != sd(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == sd(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var md = function(e) {
                var t, n = e.event,
                    l = e.data,
                    d = e.index,
                    s = e.showMarketsPlaceholder,
                    c = void 0 === s || s,
                    u = function(e, t) {
                        if (null == e) return {};
                        var n, o, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var o in e)
                                if ({}.hasOwnProperty.call(e, o)) {
                                    if (-1 !== t.indexOf(o)) continue;
                                    n[o] = e[o]
                                }
                            return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (o = 0; o < i.length; o++) n = i[o], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, cd),
                    p = (0, o.useContext)(i.gI).variants,
                    v = (0, o.useContext)(i.VG).imageType,
                    m = (0, a.Hc)(l.championships, n.champId),
                    y = (0, o.useContext)(i.xu).onOddSelect,
                    h = (0, Jt.Ci)(),
                    g = (0, a.Hc)(l.competitors, n.competitorIds),
                    x = (0, o.useMemo)(function() {
                        var e;
                        return dd[null !== (e = null == p ? void 0 : p.BoostedEventBox) && void 0 !== e ? e : r.yt.Default]
                    }, [p]),
                    b = (0, f.VI)({
                        competitors: g,
                        imageType: v,
                        champId: null == m ? void 0 : m.id,
                        sportId: null == m || null === (t = m.sport) || void 0 === t ? void 0 : t.id
                    });
                return (0, le.jsx)(Ca, {
                    event: n,
                    variant: null == p ? void 0 : p.EventBox,
                    children: (0, le.jsx)(Na.w, {
                        value: null == m ? void 0 : m.sport,
                        children: (0, le.jsx)(x, pd(pd({}, u), {}, {
                            showLogos: b,
                            onOddSelect: function(e, t) {
                                var o = e.odd,
                                    r = e.market,
                                    i = {
                                        odd: o,
                                        event: n,
                                        market: r,
                                        sport: null == m ? void 0 : m.sport,
                                        category: null == m ? void 0 : m.category,
                                        competitors: g,
                                        championship: m,
                                        widgetInfo: h
                                    };
                                Ut.Bt.emit("onOddSelected", {
                                    selection: i,
                                    options: t
                                }), null == y || y(pd(pd({}, o), {}, {
                                    eventId: n.id,
                                    champId: null == m ? void 0 : m.id
                                }))
                            },
                            index: d,
                            event: n,
                            odds: l.odds,
                            markets: l.markets,
                            competitors: g,
                            sport: null == m ? void 0 : m.sport,
                            category: null == m ? void 0 : m.category,
                            championship: m,
                            showMarketsPlaceholder: c,
                            boostedOdds: "boostsByEventId" in l ? l.boostsByEventId[n.id] : null
                        }))
                    })
                })
            };

            function yd(e) {
                return yd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, yd(e)
            }

            function fd(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function hd(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? fd(Object(n), !0).forEach(function(t) {
                        gd(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : fd(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function gd(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != yd(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != yd(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == yd(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var xd = function(e, t) {
                return {
                    EventBoxCode: hd({
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        borderRadius: e.shape.borderRadius,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: e.spacing(.25),
                        background: e.palette.grey.A100,
                        color: e.palette.text.primary
                    }, t.EventBoxCode)
                }
            };

            function bd(e) {
                return bd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, bd(e)
            }

            function wd(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Sd(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? wd(Object(n), !0).forEach(function(t) {
                        jd(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : wd(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function jd(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != bd(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != bd(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == bd(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Bd = function(e, t) {
                return {
                    TotoCorrectScore: Sd({
                        background: e.palette.primary.light,
                        color: e.palette.primary.contrastText,
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 0,
                        borderColor: "unset",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"]
                    }, t.TotoCorrectScore),
                    TotoCorrectScorePicks: Sd({
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(),
                        borderWidth: 1,
                        borderColor: e.palette.grey[500],
                        borderRadius: e.shape.borderRadius,
                        background: e.palette.grey[500],
                        spacing: 1
                    }, t.TotoCorrectScorePicks),
                    TotoCorrectScoreAddButton: Sd(Sd({}, m.Wv), {}, {
                        color: e.palette.text.primary,
                        background: e.palette.primary.light,
                        paddingHorizontal: 8,
                        borderRadius: 4,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.TotoCorrectScoreAddButton),
                    TotoCorrectScoreAddButtonHovered: Sd({
                        color: e.palette.text.primary,
                        background: e.palette.primary.main
                    }, t.TotoCorrectScoreAddButtonHovered),
                    TotoCorrectScoreAddButtonDisabled: Sd({
                        color: e.palette.action.disabled,
                        background: e.palette.action.disabledBackground
                    }, t.TotoCorrectScoreAddButtonDisabled),
                    TotoCorrectScoreOdd: Sd({
                        color: e.palette.text.primary,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        borderColor: e.palette.grey.A100,
                        background: e.palette.grey.A100,
                        paddingVertical: 2,
                        paddingHorizontal: 4,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"]
                    }, t.TotoCorrectScoreOdd),
                    TotoCorrectScoreOddHovered: Sd({
                        background: e.palette.primary.main,
                        color: e.palette.primary.contrastText
                    }, t.TotoCorrectScoreOddHovered)
                }
            }
        }
    }
]);