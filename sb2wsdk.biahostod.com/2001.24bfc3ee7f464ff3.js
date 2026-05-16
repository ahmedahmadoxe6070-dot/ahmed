"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [2001], {
        92001: (t, r, e) => {
            e.r(r), e.d(r, {
                OddsFormatBox: () => x,
                WOddsFormat: () => E,
                WOddsFormatPropsSchema: () => A,
                default: () => D,
                oddsFormatBoxPreset: () => B
            });
            var o = e(14041),
                n = e(24662),
                i = e(59349),
                a = e(131),
                d = e(5240),
                l = n.Ay.div.withConfig({
                    displayName: "OddsFormatBoxstyled__OddsFormatBoxContainer",
                    componentId: "sc-1ueck9d-0"
                })(["overflow:hidden;", ""], function(t) {
                    var r = t.theme.preset.OddsFormatBox;
                    return (0, n.AH)(["box-shadow:", ";background:", ";", ";"], null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.background, i.se.getBorderStyles(r))
                }),
                s = n.Ay.div.withConfig({
                    displayName: "OddsFormatBoxstyled__OddsFormatBoxHeader",
                    componentId: "sc-1ueck9d-1"
                })(["", ""], function(t) {
                    var r = t.theme.preset.OddsFormatBoxHeader;
                    return (0, n.AH)(["", " background:", ";color:", ";box-shadow:", ";text-shadow:", ";text-transform:", ";", ";", ""], i.se.getPaddingStyles(r), null == r ? void 0 : r.background, null == r ? void 0 : r.color, null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.textShadow, null == r ? void 0 : r.textTransform, i.se.getBorderStyles(r), i.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                u = n.Ay.div.withConfig({
                    displayName: "OddsFormatBoxstyled__OddsFormatBoxListContainer",
                    componentId: "sc-1ueck9d-2"
                })(["", ""], function(t) {
                    var r = t.theme.preset.OddsFormatBoxOptions;
                    return (0, n.AH)(["", ""], i.se.getPaddingStyles(r))
                }),
                c = n.Ay.div.withConfig({
                    displayName: "OddsFormatBoxstyled__OddsFormatBoxOptionsContainer",
                    componentId: "sc-1ueck9d-3"
                })(["display:grid;overflow:auto;", ""], function(t) {
                    var r = t.theme.preset.OddsFormatBoxOptions;
                    return (0, n.AH)(["grid-gap:", ";", ""], (0, i.o$)(null == r ? void 0 : r.spacing), i.se.getBorderRadiusStyle(null == r ? void 0 : r.borderRadius))
                }),
                p = n.Ay.div.withConfig({
                    displayName: "OddsFormatBoxstyled__OddsFormatBoxOptionContainer",
                    componentId: "sc-1ueck9d-4"
                })(["grid-template-columns:auto max-content;display:grid;align-items:center;grid-column-gap:12px;user-select:none;cursor:pointer;-webkit-tap-highlight-color:transparent;", ""], function(t) {
                    var r = t.theme.preset,
                        e = r.OddsFormatBoxOption,
                        o = r.OddsFormatBoxOptionHovered;
                    return (0, n.AH)(["", " color:", ";background:", ";", ";", ";", ";", ""], i.se.getPaddingStyles(e), null == e ? void 0 : e.color, null == e ? void 0 : e.background, i.se.getClippedTextStyles(), i.se.getFontStyles(null == e ? void 0 : e.font), i.se.getBorderStyles(e), !d.CN && (0, n.AH)(["@media (hover:hover) and (pointer:fine){:hover{color:", ";background:", ";border-color:", ";}}"], null == o ? void 0 : o.color, null == o ? void 0 : o.background, null == o ? void 0 : o.borderColor))
                }),
                f = n.Ay.span.withConfig({
                    displayName: "OddsFormatBoxstyled__OddsFormatBoxOptionName",
                    componentId: "sc-1ueck9d-5"
                })(["", ""], i.se.getClippedTextStyles()),
                y = (0, n.Ay)(a.QE).withConfig({
                    displayName: "OddsFormatBoxstyled__OddsFormatBoxOpenIndicator",
                    componentId: "sc-1ueck9d-6"
                })([""]),
                m = e(64968),
                b = e(17209),
                g = e(19100),
                O = e(31085);

            function v(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != e) {
                        var o, n, i, a, d = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (e = e.call(t)).next, 0 === r) {
                                if (Object(e) !== e) return;
                                l = !1
                            } else
                                for (; !(l = (o = i.call(e)).done) && (d.push(o.value), d.length !== r); l = !0);
                        } catch (t) {
                            s = !0, n = t
                        } finally {
                            try {
                                if (!l && null != e.return && (a = e.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return d
                    }
                }(t, r) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return h(t, r);
                        var e = {}.toString.call(t).slice(8, -1);
                        return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? h(t, r) : void 0
                    }
                }(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var e = 0, o = Array(r); e < r; e++) o[e] = t[e];
                return o
            }
            var x = function(t) {
                var r = t.oddsFormat,
                    e = t.onOddFormatSelect,
                    n = t.showHeader,
                    i = v((0, o.useState)(!1), 2),
                    a = i[0],
                    d = i[1],
                    h = g.V.options.useOptions("oddsFormatOptions").formats.filter(function(t) {
                        return t !== r
                    });
                return (0, O.jsxs)(l, {
                    children: [n ? (0, O.jsx)(s, {
                        children: (0, O.jsx)(m.K, {
                            messageKey: "Odds format"
                        })
                    }) : null, (0, O.jsx)(u, {
                        children: (0, O.jsxs)(c, {
                            children: [(0, O.jsxs)(p, {
                                onClick: function() {
                                    return d(!a)
                                },
                                children: [(0, O.jsx)(f, {
                                    children: (0, O.jsx)(m.K, {
                                        messageKey: (0, b._T)(r)
                                    })
                                }), (0, O.jsx)(y, {
                                    isOpen: a
                                })]
                            }), a ? h.map(function(t) {
                                return (0, O.jsx)(p, {
                                    onClick: function() {
                                        d(!1), e(t)
                                    },
                                    children: (0, O.jsx)(f, {
                                        children: (0, O.jsx)(m.K, {
                                            messageKey: (0, b._T)(t)
                                        })
                                    })
                                }, t)
                            }) : null]
                        })
                    })]
                })
            };

            function j(t) {
                return j = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, j(t)
            }

            function S(t, r) {
                var e = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(t);
                    r && (o = o.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(t, r).enumerable
                    })), e.push.apply(e, o)
                }
                return e
            }

            function w(t) {
                for (var r = 1; r < arguments.length; r++) {
                    var e = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? S(Object(e), !0).forEach(function(r) {
                        F(t, r, e[r])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : S(Object(e)).forEach(function(r) {
                        Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r))
                    })
                }
                return t
            }

            function F(t, r, e) {
                return (r = function(t) {
                    var r = function(t, r) {
                        if ("object" != j(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var o = e.call(t, r || "default");
                            if ("object" != j(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == j(r) ? r : r + ""
                }(r)) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e, t
            }
            var B = function(t, r) {
                    return {
                        OddsFormatBox: w({
                            borderWidth: 0,
                            borderColor: "unset",
                            background: t.palette.background.paper,
                            borderRadius: 2 * t.shape.borderRadius
                        }, r.OddsFormatBox),
                        OddsFormatBoxHeader: w({
                            background: t.palette.primary.main,
                            font: [t.typography.fontFamily, 16, t.typography.fontStyleNormal, t.typography.fontWeightBold, "normal"],
                            color: t.palette.primary.contrastText,
                            paddingVertical: t.spacing(2),
                            paddingHorizontal: t.spacing(2),
                            borderWidth: 0,
                            borderColor: "unset"
                        }, r.OddsFormatBoxHeader),
                        OddsFormatBoxOptions: w({
                            paddingVertical: t.spacing(2),
                            paddingHorizontal: t.spacing(2),
                            borderRadius: 1.5 * t.shape.borderRadius,
                            spacing: 1
                        }, r.OddsFormatBoxOptions),
                        OddsFormatBoxOption: w({
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"],
                            paddingVertical: 12,
                            paddingHorizontal: t.spacing(2),
                            background: "#ffffff",
                            color: t.palette.text.primary
                        }, r.OddsFormatBoxOption),
                        OddsFormatBoxOptionHovered: w({
                            background: t.palette.grey[50]
                        }, r.OddsFormatBoxOptionHovered)
                    }
                },
                k = e(17266),
                P = e(46195),
                A = P.z.object({
                    showHeader: P.z.boolean().default(!0)
                });

            function C(t) {
                return C = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, C(t)
            }

            function H(t, r) {
                var e = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(t);
                    r && (o = o.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(t, r).enumerable
                    })), e.push.apply(e, o)
                }
                return e
            }

            function _(t, r, e) {
                return (r = function(t) {
                    var r = function(t, r) {
                        if ("object" != C(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var o = e.call(t, r || "default");
                            if ("object" != C(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == C(r) ? r : r + ""
                }(r)) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e, t
            }

            function I(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != e) {
                        var o, n, i, a, d = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (e = e.call(t)).next, 0 === r) {
                                if (Object(e) !== e) return;
                                l = !1
                            } else
                                for (; !(l = (o = i.call(e)).done) && (d.push(o.value), d.length !== r); l = !0);
                        } catch (t) {
                            s = !0, n = t
                        } finally {
                            try {
                                if (!l && null != e.return && (a = e.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return d
                    }
                }(t, r) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return N(t, r);
                        var e = {}.toString.call(t).slice(8, -1);
                        return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? N(t, r) : void 0
                    }
                }(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var e = 0, o = Array(r); e < r; e++) o[e] = t[e];
                return o
            }
            var T = function(t) {
                    var r = t.showHeader,
                        e = I(k.k.useOddsFormat(), 2),
                        o = e[0],
                        n = e[1];
                    return (0, O.jsx)(x, {
                        showHeader: r,
                        oddsFormat: o,
                        onOddFormatSelect: function(t) {
                            return n(t)
                        }
                    })
                },
                E = function(t) {
                    var r = A.safeParse(t);
                    return r.success ? (0, O.jsx)(T, function(t) {
                        for (var r = 1; r < arguments.length; r++) {
                            var e = null != arguments[r] ? arguments[r] : {};
                            r % 2 ? H(Object(e), !0).forEach(function(r) {
                                _(t, r, e[r])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : H(Object(e)).forEach(function(r) {
                                Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r))
                            })
                        }
                        return t
                    }({}, r.data)) : ((0, d.gT)(r.error.errors, "WOddsFormat"), null)
                };
            const D = E
        }
    }
]);