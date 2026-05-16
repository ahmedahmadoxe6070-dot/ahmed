"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [6381], {
        86381: (e, r, t) => {
            t.r(r), t.d(r, {
                WBetSearch: () => re,
                WBetSearchPropsSchema: () => u,
                betSearchPreset: () => le,
                default: () => te
            });
            var o = t(58999),
                n = t(5240),
                a = t(69046),
                i = t(8145),
                l = t(46195),
                c = t(19694),
                u = l.z.object({
                    enableBetId: l.z.boolean().default(!0),
                    enableBetCode: l.z.boolean().default(!0)
                }).merge(c.Ch).merge(c.fM.pick({
                    onBetSearch: !0
                })).superRefine(function(e, r) {
                    e.enableBetId || e.enableBetCode || r.addIssue({
                        code: l.z.ZodIssueCode.custom,
                        path: ["enableBetId", "enableBetCode"],
                        message: "At least one of the enableBetId or enableBetCode parameters should be enabled"
                    })
                }),
                s = t(14041),
                d = t(64968),
                p = t(17209),
                f = t(58453),
                b = t(29269),
                h = t(131),
                y = t(24662),
                g = t(59349),
                m = t(57715),
                v = t(90550),
                S = t(31085);

            function O(e) {
                return O = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, O(e)
            }
            var j = ["hasError", "reference"];

            function B(e, r) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    r && (o = o.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(e, r).enumerable
                    })), t.push.apply(t, o)
                }
                return t
            }

            function w(e) {
                for (var r = 1; r < arguments.length; r++) {
                    var t = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? B(Object(t), !0).forEach(function(r) {
                        x(e, r, t[r])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : B(Object(t)).forEach(function(r) {
                        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                    })
                }
                return e
            }

            function x(e, r, t) {
                return (r = function(e) {
                    var r = function(e, r) {
                        if ("object" != O(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var o = t.call(e, r || "default");
                            if ("object" != O(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == O(r) ? r : r + ""
                }(r)) in e ? Object.defineProperty(e, r, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[r] = t, e
            }
            var P = y.Ay.div.withConfig({
                    displayName: "BetSearchstyled__BetSearchContainer",
                    componentId: "sc-149vxjz-0"
                })(["overflow:auto;", ""], function(e) {
                    var r = e.theme.preset.BetSearch;
                    return (0, y.AH)(["background:", ";box-shadow:", ";", ";"], null == r ? void 0 : r.background, null == r ? void 0 : r.boxShadow, g.se.getBorderStyles(r))
                }),
                I = y.Ay.div.withConfig({
                    displayName: "BetSearchstyled__BetSearchHeader",
                    componentId: "sc-149vxjz-1"
                })(["", ""], function(e) {
                    var r = e.theme.preset.BetSearchHeader;
                    return (0, y.AH)(["background:", ";box-shadow:", ";color:", ";text-transform:", ";text-shadow:", ";", ";", ";", ";"], null == r ? void 0 : r.background, null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.color, null == r ? void 0 : r.textTransform, null == r ? void 0 : r.textShadow, g.se.getPaddingStyles(r), g.se.getBorderStyles(r), g.se.getFontStyles(null == r ? void 0 : r.font))
                }),
                C = function(e, r) {
                    var t, o = e.preset,
                        a = o.BetSearchInput,
                        i = o.BetSearchInputPlaceholder,
                        l = o.BetSearchInputError,
                        c = o.BetSearchInputFocused,
                        u = o.BetSearchInputDisabled;
                    return (0, y.AH)(["outline:none;-webkit-appearance:none;background:", ";box-shadow:", ";color:", ";text-align:", ";", ";", " ", ";", ";::placeholder{color:", ";}:focus{box-shadow:", ";background:", ";color:", ";border-color:", ";}:disabled{background:", ";color:", ";border-color:", ";&::placeholder{color:", ";}}", ""], null == a ? void 0 : a.background, null == a ? void 0 : a.boxShadow, null == a ? void 0 : a.color, "rtl" === v.i.direction ? "right" : "left", g.se.getPaddingStyles(a), g.se.getBorderStyles(a), g.se.getClippedTextStyles(), g.se.getFontStyles(null == a ? void 0 : a.font), null !== (t = null == i ? void 0 : i.color) && void 0 !== t ? t : null == a ? void 0 : a.color, null == c ? void 0 : c.boxShadow, null == c ? void 0 : c.background, null == c ? void 0 : c.color, r ? null == l ? void 0 : l.color : null == c ? void 0 : c.borderColor, null == u ? void 0 : u.background, null == u ? void 0 : u.color, null == u ? void 0 : u.borderColor, null == u ? void 0 : u.color, !n.CN && (0, y.AH)(["@media (hover:hover) and (pointer:fine){:hover:not(:disabled){box-shadow:", ";background:", ";color:", ";border-color:", ";}}"], null == c ? void 0 : c.boxShadow, null == c ? void 0 : c.background, null == c ? void 0 : c.color, r ? null == l ? void 0 : l.color : null == c ? void 0 : c.borderColor))
                },
                k = (0, y.Ay)(function(e) {
                    e.hasError;
                    var r = e.reference,
                        t = function(e, r) {
                            if (null == e) return {};
                            var t, o, n = function(e, r) {
                                if (null == e) return {};
                                var t = {};
                                for (var o in e)
                                    if ({}.hasOwnProperty.call(e, o)) {
                                        if (-1 !== r.indexOf(o)) continue;
                                        t[o] = e[o]
                                    }
                                return t
                            }(e, r);
                            if (Object.getOwnPropertySymbols) {
                                var a = Object.getOwnPropertySymbols(e);
                                for (o = 0; o < a.length; o++) t = a[o], -1 === r.indexOf(t) && {}.propertyIsEnumerable.call(e, t) && (n[t] = e[t])
                            }
                            return n
                        }(e, j);
                    return (0, S.jsx)(m.HG, w(w({}, t), {}, {
                        type: "tel",
                        getInputRef: r
                    }))
                }).withConfig({
                    displayName: "BetSearchstyled__BetSearchInput",
                    componentId: "sc-149vxjz-2"
                })(["", ""], function(e) {
                    var r = e.theme,
                        t = e.hasError;
                    return C(r, t)
                }),
                A = y.Ay.input.withConfig({
                    displayName: "BetSearchstyled__BetReservationInput",
                    componentId: "sc-149vxjz-3"
                })(["", ""], function(e) {
                    var r = e.theme,
                        t = e.hasError;
                    return C(r, t)
                }),
                E = y.Ay.span.withConfig({
                    displayName: "BetSearchstyled__BetSearchHelper",
                    componentId: "sc-149vxjz-4"
                })(["align-self:center;", ""], function(e) {
                    var r = e.theme,
                        t = e.hasError,
                        o = r.preset,
                        n = o.BetSearchHelper,
                        a = o.BetSearchInputError;
                    return (0, y.AH)(["color:", ";", ";"], t ? null == a ? void 0 : a.color : null == n ? void 0 : n.color, g.se.getFontStyles(null == n ? void 0 : n.font))
                }),
                H = y.Ay.div.withConfig({
                    displayName: "BetSearchstyled__SearchHelperContainer",
                    componentId: "sc-149vxjz-5"
                })(["&[data-show-options='true']{grid-column:2;}"]),
                D = y.Ay.div.withConfig({
                    displayName: "BetSearchstyled__BetSearchWrapper",
                    componentId: "sc-149vxjz-6"
                })(["display:grid;grid-template-columns:40% auto;align-items:stretch;", " &[data-show-options='false']{grid-template-columns:1fr;}& > input{width:100%;box-sizing:border-box;}"], function(e) {
                    var r = e.theme.preset.BetSearch;
                    return (0, y.AH)(["", " grid-gap:", ";"], g.se.getPaddingStyles(r), (0, g.o$)(null == r ? void 0 : r.spacing))
                }),
                N = (0, y.Ay)(h.eB.Header).withConfig({
                    displayName: "BetSearchstyled__SelectedOption",
                    componentId: "sc-149vxjz-7"
                })(["grid-template-columns:auto max-content;display:inline-grid;align-items:center;text-align:start;grid-column-gap:4px;user-select:none;cursor:pointer;-webkit-tap-highlight-color:transparent;", ""], function(e) {
                    var r = e.theme.preset,
                        t = r.BetSearchOption,
                        o = r.BetSearchOptionHovered;
                    return (0, y.AH)(["", ""], g.se.getButtonStyles({
                        common: t,
                        hovered: o
                    }))
                }),
                z = (0, y.Ay)(h.eB.Option).withConfig({
                    displayName: "BetSearchstyled__AvailableOption",
                    componentId: "sc-149vxjz-8"
                })(["grid-template-columns:auto max-content;display:inline-grid;align-items:center;text-align:start;grid-column-gap:4px;user-select:none;cursor:pointer;-webkit-tap-highlight-color:transparent;border:0;", ""], function(e) {
                    var r = e.theme.preset,
                        t = r.BetSearchOption,
                        o = r.BetSearchOptionHovered,
                        n = r.BetSearchOptions;
                    return (0, y.AH)(["", " border-radius:", ";"], g.se.getButtonStyles({
                        common: t,
                        hovered: o
                    }), g.se.getBorderRadiusStyle(null == n ? void 0 : n.borderRadius))
                }),
                _ = (0, y.Ay)(h.eB.Options).withConfig({
                    displayName: "BetSearchstyled__OptionsContainer",
                    componentId: "sc-149vxjz-9"
                })(["z-index:3;overflow:hidden;display:grid;box-sizing:border-box;", ""], function(e) {
                    var r = e.theme.preset.BetSearchOptions;
                    return (0, y.AH)(["background:", ";", ";"], null == r ? void 0 : r.background, g.se.getBorderStyles(r))
                }),
                W = y.Ay.div.withConfig({
                    displayName: "BetSearchstyled__OptionName",
                    componentId: "sc-149vxjz-10"
                })(["", ";"], g.se.getClippedTextStyles()),
                R = function(e) {
                    var r = e.onOptionSelect,
                        t = e.options,
                        o = e.option,
                        n = Object.values(t).filter(function(e) {
                            return e !== o
                        });
                    return (0, S.jsxs)(h.eB, {
                        showOptions: 0 !== n.length,
                        children: [(0, S.jsx)(N, {
                            showOpenIndicator: 0 !== n.length,
                            children: (0, S.jsx)(W, {
                                children: o
                            })
                        }), (0, S.jsx)(_, {
                            children: n.map(function(e) {
                                return (0, S.jsx)(z, {
                                    onClick: function() {
                                        return r(Object.values(t).indexOf(e))
                                    },
                                    children: (0, S.jsx)(W, {
                                        children: e
                                    })
                                }, e)
                            })
                        })]
                    })
                };

            function T(e) {
                return T = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, T(e)
            }

            function q(e, r) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    r && (o = o.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(e, r).enumerable
                    })), t.push.apply(t, o)
                }
                return t
            }

            function F(e, r, t) {
                return (r = function(e) {
                    var r = function(e, r) {
                        if ("object" != T(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var o = t.call(e, r || "default");
                            if ("object" != T(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == T(r) ? r : r + ""
                }(r)) in e ? Object.defineProperty(e, r, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[r] = t, e
            }

            function L(e, r) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, r) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var o, n, a, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (a = (t = t.call(e)).next, 0 === r) {
                                if (Object(t) !== t) return;
                                c = !1
                            } else
                                for (; !(c = (o = a.call(t)).done) && (l.push(o.value), l.length !== r); c = !0);
                        } catch (e) {
                            u = !0, n = e
                        } finally {
                            try {
                                if (!c && null != t.return && (i = t.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw n
                            }
                        }
                        return l
                    }
                }(e, r) || function(e, r) {
                    if (e) {
                        if ("string" == typeof e) return $(e, r);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? $(e, r) : void 0
                    }
                }(e, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(e, r) {
                (null == r || r > e.length) && (r = e.length);
                for (var t = 0, o = Array(r); t < r; t++) o[t] = e[t];
                return o
            }
            var V = function(e) {
                    var r = e.searchTypes,
                        t = e.showOptions,
                        n = (0, a.j5)(),
                        i = L((0, s.useState)(r[0]), 2),
                        l = i[0],
                        c = i[1],
                        u = L((0, s.useState)(!1), 2),
                        f = u[0],
                        b = u[1],
                        h = (0, p.WD)().translate,
                        y = function(e) {
                            for (var r = 1; r < arguments.length; r++) {
                                var t = null != arguments[r] ? arguments[r] : {};
                                r % 2 ? q(Object(t), !0).forEach(function(r) {
                                    F(e, r, t[r])
                                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : q(Object(t)).forEach(function(r) {
                                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                                })
                            }
                            return e
                        }(F({}, o.q0.BetId, h("BetReuse ID")), r.includes(o.q0.BetCode) && F({}, o.q0.BetCode, h("Bet Code"))),
                        g = t || l !== o.q0.BetCode ? "Search bets" : "Reservation code";
                    return (0, S.jsxs)(P, {
                        children: [(0, S.jsx)(I, {
                            children: (0, S.jsx)(d.K, {
                                messageKey: g
                            })
                        }), (0, S.jsxs)(D, {
                            "data-show-options": t,
                            children: [t && (0, S.jsx)(R, {
                                option: y[l],
                                options: y,
                                onOptionSelect: function(e) {
                                    return c(e)
                                }
                            }), l === o.q0.BetId ? (0, S.jsx)(K, {}) : (0, S.jsx)(M, {
                                setShowLengthHelper: b,
                                disabled: 0 !== n.length
                            }), (0, S.jsx)(H, {
                                "data-show-options": t,
                                children: (0, S.jsx)(U, {
                                    searchOption: l,
                                    showLengthHelper: f
                                })
                            })]
                        })]
                    })
                },
                K = function() {
                    var e = (0, p.WD)().translate,
                        r = (0, a.g$)(),
                        t = (0, a.hY)();
                    return (0, S.jsx)(f.$1, {
                        type: f.NU.Numeric,
                        children: (0, S.jsx)(k, {
                            value: null != r ? r : "",
                            hasError: Boolean(t),
                            placeholder: e("Enter bet ID"),
                            onChange: function(e) {
                                return a.gD.setBetId(Number(e.target.value))
                            }
                        })
                    })
                },
                M = function(e) {
                    var r = e.setShowLengthHelper,
                        t = e.disabled,
                        o = (0, p.WD)().translate,
                        i = (0, a.bq)(),
                        l = L((0, s.useState)(""), 2),
                        c = l[0],
                        u = l[1];
                    return (0, S.jsx)(f.$1, {
                        children: (0, S.jsx)(A, {
                            value: c,
                            disabled: t,
                            hasError: Boolean(i),
                            placeholder: o("Enter Bet Reservation Code"),
                            onChange: function(e) {
                                u(e.target.value), (0, n.sg)(function(e) {
                                    return a.EW.findBet(e.target.value), e.target.value ? e.target.value.length < 5 ? r(!0) : void 0 : r(!1)
                                }, 750)(e).catch(console.error)
                            }
                        })
                    })
                },
                U = function(e) {
                    var r = e.searchOption,
                        t = e.showLengthHelper,
                        n = (0, p.WD)().translate,
                        i = (0, a.hY)(),
                        l = (0, a.bq)();
                    return (0, b.YW)({
                        codeError: l,
                        showLengthHelper: t,
                        searchOption: r,
                        reuseError: i
                    }).with({
                        searchOption: o.q0.BetId,
                        reuseError: b.P.nonNullable
                    }, function() {
                        return (0, S.jsx)(E, {
                            hasError: !0,
                            children: n("invalidBetId")
                        })
                    }).with({
                        searchOption: o.q0.BetCode,
                        codeError: b.P.nonNullable
                    }, function() {
                        return (0, S.jsx)(E, {
                            hasError: !0,
                            children: n("reservation code is not found")
                        })
                    }).with({
                        searchOption: o.q0.BetCode,
                        showLengthHelper: !0
                    }, function() {
                        return (0, S.jsx)(E, {
                            children: n("Please type x-letters reservation code", [5])
                        })
                    }).otherwise(function() {
                        return null
                    })
                };

            function Y(e) {
                return Y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Y(e)
            }

            function G(e, r) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    r && (o = o.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(e, r).enumerable
                    })), t.push.apply(t, o)
                }
                return t
            }

            function Z(e) {
                for (var r = 1; r < arguments.length; r++) {
                    var t = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? G(Object(t), !0).forEach(function(r) {
                        J(e, r, t[r])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : G(Object(t)).forEach(function(r) {
                        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                    })
                }
                return e
            }

            function J(e, r, t) {
                return (r = function(e) {
                    var r = function(e, r) {
                        if ("object" != Y(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var o = t.call(e, r || "default");
                            if ("object" != Y(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Y(r) ? r : r + ""
                }(r)) in e ? Object.defineProperty(e, r, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[r] = t, e
            }

            function Q(e) {
                return function(e) {
                    if (Array.isArray(e)) return X(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, r) {
                    if (e) {
                        if ("string" == typeof e) return X(e, r);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? X(e, r) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, r) {
                (null == r || r > e.length) && (r = e.length);
                for (var t = 0, o = Array(r); t < r; t++) o[t] = e[t];
                return o
            }
            var ee = function(e) {
                    var r = e.enableBetId,
                        t = e.enableBetCode,
                        n = (0, a.j5)(),
                        i = r && t,
                        l = !t || i && 0 !== n.length ? [] : [o.q0.BetCode],
                        c = [].concat(l, Q(r ? [o.q0.BetId] : []));
                    return (0, S.jsx)(V, {
                        searchTypes: c,
                        showOptions: i
                    }, c.length)
                },
                re = function(e) {
                    var r = u.safeParse(e);
                    if (!r.success) return (0, n.gT)(r.error.errors, "WBetSearch"), null;
                    var t = r.data.virtualKeyboard,
                        o = [{
                            type: i.cp.VirtualKeyboard,
                            value: t
                        }];
                    return (0, S.jsx)(i.Lo, {
                        providers: o,
                        children: (0, S.jsx)(ee, Z({}, r.data))
                    })
                };
            const te = re;

            function oe(e) {
                return oe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, oe(e)
            }

            function ne(e, r) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    r && (o = o.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(e, r).enumerable
                    })), t.push.apply(t, o)
                }
                return t
            }

            function ae(e) {
                for (var r = 1; r < arguments.length; r++) {
                    var t = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? ne(Object(t), !0).forEach(function(r) {
                        ie(e, r, t[r])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ne(Object(t)).forEach(function(r) {
                        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                    })
                }
                return e
            }

            function ie(e, r, t) {
                return (r = function(e) {
                    var r = function(e, r) {
                        if ("object" != oe(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var o = t.call(e, r || "default");
                            if ("object" != oe(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == oe(r) ? r : r + ""
                }(r)) in e ? Object.defineProperty(e, r, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[r] = t, e
            }
            var le = function(e, r) {
                return {
                    BetSearch: ae({
                        borderWidth: 0,
                        borderColor: "unset",
                        background: e.palette.background.paper,
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing(2),
                        borderRadius: 2 * e.shape.borderRadius,
                        spacing: e.spacing(1)
                    }, r.BetSearch),
                    BetSearchHeader: ae({
                        background: e.palette.primary.main,
                        font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        color: e.palette.primary.contrastText,
                        paddingVertical: e.spacing(2),
                        paddingHorizontal: e.spacing(2),
                        borderWidth: 0,
                        borderColor: "unset"
                    }, r.BetSearchHeader),
                    BetSearchInput: ae(ae({}, g.cH), {}, {
                        background: "#eaeaeb",
                        borderColor: "#eaeaeb",
                        borderRadius: 2 * e.shape.borderRadius,
                        borderWidth: 1,
                        color: e.palette.common.black,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing()
                    }, r.BetSearchInput),
                    BetSearchInputPlaceholder: ae({
                        color: "rgba(0, 0, 0, 0.54)"
                    }, r.BetSearchInputPlaceholder),
                    BetSearchInputError: ae({
                        color: e.palette.error.main
                    }, r.BetSearchInputError),
                    BetSearchInputFocused: ae({
                        background: "white",
                        borderColor: e.palette.primary.main,
                        color: "currentColor"
                    }, r.BetSearchInputFocused),
                    BetSearchInputDisabled: ae({
                        background: e.palette.action.disabledBackground,
                        borderColor: e.palette.action.disabledBackground,
                        color: e.palette.action.disabled
                    }, r.BetSearchInputDisabled),
                    BetSearchOptions: ae({
                        borderWidth: 1,
                        borderColor: e.palette.grey[200],
                        borderRadius: e.shape.borderRadius,
                        background: e.palette.background.paper
                    }, r.BetSearchOptions),
                    BetSearchOption: ae({
                        borderColor: e.palette.common.white,
                        borderWidth: 1,
                        borderRadius: e.shape.borderRadius,
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing(),
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"]
                    }, r.BetSearchOption),
                    BetSearchOptionHovered: ae({
                        borderColor: e.palette.action.hover,
                        background: e.palette.action.hover
                    }, r.BetSearchOptionHovered),
                    BetSearchHelper: ae({
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        color: e.palette.text.primary
                    }, r.BetSearchHelper)
                }
            }
        }
    }
]);