"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [3421], {
        14534: (e, t, n) => {
            n.d(t, {
                tP: () => $,
                cA: () => H,
                d7: () => w,
                s_: () => j,
                Tw: () => J,
                aY: () => Y
            });
            var o, r = n(64968),
                i = n(32808),
                l = n(69046),
                a = n(59349),
                s = n(24662),
                c = n(14041);

            function u() {
                return u = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var o in n)({}).hasOwnProperty.call(n, o) && (e[o] = n[o])
                    }
                    return e
                }, u.apply(null, arguments)
            }
            var p = function(e, t) {
                    return c.createElement("svg", u({
                        width: 32,
                        height: 32,
                        viewBox: "0 0 50 50",
                        xmlns: "http://www.w3.org/2000/svg",
                        ref: t
                    }, e), o || (o = c.createElement("circle", {
                        cx: 25,
                        cy: 25,
                        r: 20,
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 5
                    })))
                },
                d = (0, c.forwardRef)(p);
            var y = n(52554),
                f = n(31085);

            function g(e) {
                return g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, g(e)
            }

            function m(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function b(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? m(Object(n), !0).forEach(function(t) {
                        h(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function h(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != g(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != g(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == g(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var S = (0, s.Ay)(function(e) {
                    return (0, f.jsx)(y.Jg, b(b({}, e), {}, {
                        iconName: "Bookmark"
                    }))
                }).withConfig({
                    displayName: "BetSlipButtonsstyled__BookIcon",
                    componentId: "sc-d77qxk-0"
                })(["height:18px;"]),
                v = s.Ay.div.withConfig({
                    displayName: "BetSlipButtonsstyled__BetSlipButtonsContainer",
                    componentId: "sc-d77qxk-1"
                })(["display:flex;gap:8px;svg{", "}"], function(e) {
                    var t = e.theme.preset.BetSlipPlaceBetButton;
                    return (0, s.AH)(["filter:drop-shadow(", ");"], null == t ? void 0 : t.textShadow)
                }),
                B = s.Ay.button.withConfig({
                    displayName: "BetSlipButtonsstyled__PlaceBetButton",
                    componentId: "sc-d77qxk-2"
                })(["flex-grow:1;align-items:center;display:grid;grid-auto-flow:row;", ""], function(e) {
                    var t = e.theme,
                        n = e.disabled,
                        o = t.preset,
                        r = o.BetSlipPlaceBetButton,
                        i = o.BetSlipPlaceBetButtonHovered;
                    return (0, s.AH)(["", ";cursor:", ";filter:", ";"], a.se.getButtonStyles({
                        common: r,
                        hovered: i
                    }), n ? "auto" : "pointer", n ? "opacity(30%)" : "")
                }),
                x = s.Ay.div.withConfig({
                    displayName: "BetSlipButtonsstyled__TotalWinLabel",
                    componentId: "sc-d77qxk-3"
                })(["", ""], function(e) {
                    var t, n = e.theme.preset.BetSlipPlaceBetButton;
                    return (0, s.AH)(["font-size:calc( ", " - 2px );"], (0, a.o$)(null == n || null === (t = n.font) || void 0 === t ? void 0 : t[1]))
                }),
                j = (0, s.Ay)(B).withConfig({
                    displayName: "BetSlipButtonsstyled__ToggleTotalsButton",
                    componentId: "sc-d77qxk-4"
                })(["padding:8px 12px;flex-grow:0;place-items:center;"]),
                w = (0, s.Ay)(function(e) {
                    return (0, f.jsx)(y.Jg, b(b({}, e), {}, {
                        iconName: "Delete"
                    }))
                }).withConfig({
                    displayName: "BetSlipButtonsstyled__DeleteIcon",
                    componentId: "sc-d77qxk-5"
                })(["height:18px;"]),
                O = s.Ay.button.withConfig({
                    displayName: "BetSlipButtonsstyled__ReservationButton",
                    componentId: "sc-d77qxk-6"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipReservationButton,
                        o = t.BetSlipReservationButtonHovered;
                    return (0, s.AH)(["", ';&[data-expanded="true"]{flex-grow:1;}'], a.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                C = s.Ay.button.withConfig({
                    displayName: "BetSlipButtonsstyled__DefaultButtonStyles",
                    componentId: "sc-d77qxk-7"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:max-content max-content;grid-column-gap:8px;justify-content:center;align-items:center;cursor:pointer;"]),
                P = (0, s.Ay)(C).withConfig({
                    displayName: "BetSlipButtonsstyled__ClearAllButton",
                    componentId: "sc-d77qxk-8"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipClearAllButton,
                        o = t.BetSlipClearAllButtonHovered;
                    return (0, s.AH)(["", ";"], a.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                A = s.Ay.div.withConfig({
                    displayName: "BetSlipButtonsstyled__ConfirmationButtonsContainer",
                    componentId: "sc-d77qxk-9"
                })(["display:grid;grid-gap:8px;grid-auto-flow:row;width:100%;"]),
                T = (0, s.i7)(["100%{transform:rotate(360deg);}"]),
                k = (0, s.i7)(["0%{stroke-dasharray:1,150;stroke-dashoffset:0;}50%{stroke-dasharray:90,150;stroke-dashoffset:-35;}100%{stroke-dasharray:90,150;stroke-dashoffset:-124;}"]),
                I = (0, s.Ay)(d).withConfig({
                    displayName: "BetSlipButtonsstyled__LoadingIcon",
                    componentId: "sc-d77qxk-10"
                })(["justify-self:center;width:16px;height:16px;animation:", " 2s linear infinite;circle{stroke-linecap:round;animation:", " 1.5s ease-in-out infinite;}"], T, k),
                H = function() {
                    var e = (0, i.fv)(i.qz.BetSlip).reset;
                    return (0, f.jsxs)(P, {
                        onClick: function() {
                            e(), l.kg.clear()
                        },
                        children: [(0, f.jsx)(r.K, {
                            messageKey: "Clear all"
                        }), (0, f.jsx)(w, {})]
                    })
                },
                _ = n(72656),
                N = function() {
                    var e = l.MD.messages.useBetPlacementError(),
                        t = function(e) {
                            l.MD.placement.setConfirmationChoice(e), l.MD.fetch(), l.MD.messages.resetMessage()
                        };
                    return (0, f.jsxs)(A, {
                        children: [null != e && e.isZeroLimit ? null : (0, f.jsx)(B, {
                            onClick: function() {
                                return t(_.Hk.PartiallyPending)
                            },
                            children: (0, f.jsx)(r.K, {
                                messageKey: "SendPartialBetForEvaluationsAction",
                                values: [null == e ? void 0 : e.limitedStake, null == e ? void 0 : e.extraStake]
                            })
                        }), (0, f.jsx)(B, {
                            onClick: function() {
                                return t(_.Hk.FullPending)
                            },
                            children: (0, f.jsx)(r.K, {
                                messageKey: "SendBetForEvaluationsAction",
                                values: [null == e ? void 0 : e.fullStake]
                            })
                        })]
                    })
                },
                R = n(17266),
                E = n(131),
                D = n(58999),
                M = n(13983),
                W = n(23730),
                V = n(8145),
                F = function(e) {
                    var t = e.showTotals,
                        n = e.betType,
                        o = (0, l.ju)(),
                        i = (0, c.useContext)(V.DJ).showReservationButton,
                        a = (0, l.i)(n),
                        s = l.MD.useIsBettingAvailable(),
                        u = l.MD.placement.useSnap().isLoading,
                        p = (0, l.tD)(),
                        d = l.MD.messages.useIsOddsChange(o, n),
                        y = l.MD.messages.useIsConfirmationRequired(o, n),
                        g = (0, l.u7)(),
                        m = (0, M.Ci)(),
                        b = u || p === D.I7.Loading,
                        h = (null == a ? void 0 : a.FinalWinnings) || (null == a ? void 0 : a.TotalPotentialWin),
                        j = y || d;
                    return (0, f.jsxs)(v, {
                        children: [i && g ? (0, f.jsx)(E.wV, {
                            title: "Book",
                            disabledTriggerByClick: !0,
                            children: (0, f.jsx)(O, {
                                onClick: function() {
                                    return l.EW.reserve({
                                        widgetInfo: m
                                    })
                                },
                                children: (0, f.jsx)(S, {})
                            })
                        }) : null, (0, f.jsx)(B, {
                            onClick: function() {
                                b || (y ? l.MD.confirmAndPlace() : l.MD.fetch())
                            },
                            disabled: !s,
                            children: b ? (0, f.jsx)(I, {}) : (0, f.jsxs)(c.Fragment, {
                                children: [(0, f.jsx)(r.K, {
                                    messageKey: j ? "Accept & Place Bets" : "Place bet"
                                }), t && h && !j ? (0, f.jsxs)(x, {
                                    children: [(0, f.jsx)(r.K, {
                                        messageKey: "Total win"
                                    }), ": ", (0, f.jsx)(W.a, {
                                        value: h
                                    })]
                                }) : null]
                            })
                        })]
                    })
                },
                z = function() {
                    var e = (0, c.useContext)(V.DJ).showReservationButton,
                        t = l.MD.placement.useSnap().isLoading,
                        n = (0, l.tD)(),
                        o = (0, l.uZ)(),
                        i = t || n === D.I7.Loading;
                    return (0, f.jsxs)(v, {
                        children: [e && o ? (0, f.jsx)(E.wV, {
                            title: "Book",
                            disabledTriggerByClick: !0,
                            children: (0, f.jsx)(O, {
                                onClick: function() {
                                    return l.EW.reserveToto()
                                },
                                children: (0, f.jsx)(S, {})
                            })
                        }) : null, (0, f.jsx)(B, {
                            onClick: function() {
                                i || l.MD.fetchToto()
                            },
                            children: i ? (0, f.jsx)(I, {}) : (0, f.jsx)(r.K, {
                                messageKey: "Place bet"
                            })
                        })]
                    })
                },
                K = n(83633),
                L = function() {
                    var e = (0, c.useContext)(V.DJ),
                        t = e.showReservationButton,
                        n = e.showSignInButton,
                        o = (0, l.u7)(),
                        i = (0, M.Ci)();
                    return (0, f.jsxs)(v, {
                        children: [t && o ? (0, f.jsx)(E.wV, {
                            title: "Book",
                            disabledTriggerByClick: !0,
                            children: (0, f.jsx)(O, {
                                "data-expanded": !n,
                                onClick: function() {
                                    return l.EW.reserve({
                                        widgetInfo: i
                                    })
                                },
                                children: (0, f.jsx)(S, {})
                            })
                        }) : null, n ? (0, f.jsx)(B, {
                            onClick: function() {
                                return K.Bt.emit("onSignInButtonClick")
                            },
                            children: (0, f.jsx)(r.K, {
                                messageKey: "signInButtonText"
                            })
                        }) : null]
                    })
                },
                q = function() {
                    var e = (0, l.uZ)(),
                        t = (0, c.useContext)(V.DJ),
                        n = t.showReservationButton,
                        o = t.showSignInButton;
                    return (0, f.jsxs)(v, {
                        children: [n && e ? (0, f.jsx)(E.wV, {
                            title: "Book",
                            disabledTriggerByClick: !0,
                            children: (0, f.jsx)(O, {
                                "data-expanded": !o,
                                onClick: function() {
                                    return l.EW.reserveToto()
                                },
                                children: (0, f.jsx)(S, {})
                            })
                        }) : null, o ? (0, f.jsx)(B, {
                            onClick: function() {
                                return K.Bt.emit("onSignInButtonClick")
                            },
                            children: (0, f.jsx)(r.K, {
                                messageKey: "signInButtonText"
                            })
                        }) : null]
                    })
                },
                $ = function(e) {
                    var t = e.showTotals,
                        n = e.betType,
                        o = R.k.auth.useAccessToken(),
                        r = (0, l.ju)(),
                        i = l.MD.messages.useBetMessageType(r, n);
                    return i === _.nX.UserIsLocked ? (0, f.jsx)(F, {
                        showTotals: t,
                        betType: n
                    }) : o ? i === _.nX.PendingAction ? (0, f.jsx)(N, {}) : (0, f.jsx)(F, {
                        showTotals: t,
                        betType: n
                    }) : (0, f.jsx)(L, {})
                },
                J = function() {
                    return R.k.auth.useAccessToken() ? (0, f.jsx)(z, {}) : (0, f.jsx)(q, {})
                };

            function U(e) {
                return U = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, U(e)
            }

            function G(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function X(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? G(Object(n), !0).forEach(function(t) {
                        Q(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : G(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Q(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != U(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != U(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == U(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Y = function(e, t) {
                return {
                    BetSlipPlaceBetButton: X(X({}, a.Wv), {}, {
                        background: e.palette.secondary.main,
                        borderColor: e.palette.secondary.main,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        color: e.palette.secondary.contrastText,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "uppercase"
                    }, t.BetSlipPlaceBetButton),
                    BetSlipPlaceBetButtonHovered: X(X({}, a.HR), {}, {
                        background: e.palette.secondary.dark,
                        borderColor: e.palette.secondary.dark,
                        color: e.palette.secondary.contrastText
                    }, t.BetSlipPlaceBetButtonHovered),
                    BetSlipReservationButton: X(X({}, a.Wv), {}, {
                        background: e.palette.common.white,
                        borderColor: e.palette.common.black,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        color: e.palette.common.black,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "uppercase"
                    }, t.BetSlipReservationButton),
                    BetSlipReservationButtonHovered: X(X({}, a.HR), {}, {
                        background: "rgba(168, 168, 168, 0.16)"
                    }, t.BetSlipReservationButtonHovered),
                    BetSlipClearAllButton: X(X({}, a.Wv), {}, {
                        borderWidth: 0,
                        borderColor: "unset",
                        background: "#f5f5f5",
                        borderRadius: 2 * e.shape.borderRadius,
                        color: e.palette.common.black,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "capitalize"
                    }, t.BetSlipClearAllButton),
                    BetSlipClearAllButtonHovered: X(X({}, a.HR), {}, {
                        background: "rgba(255, 255, 255, 0.4)"
                    }, t.BetSlipClearAllButtonHovered),
                    ReceiptButton: X(X({}, a.Wv), {}, {
                        borderColor: "#E9E9E9",
                        borderWidth: 1,
                        background: "#F4F4F5",
                        borderRadius: 2 * e.shape.borderRadius,
                        color: e.palette.common.black,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "capitalize"
                    }, t.ReceiptButton),
                    ReceiptButtonHovered: X(X({}, a.HR), {}, {
                        background: "#E9E9E9"
                    }, t.ReceiptButtonHovered)
                }
            }
        },
        15151: (e, t, n) => {
            n.d(t, {
                b: () => y
            });
            var o = n(38089),
                r = n(56493),
                i = n(64349),
                l = n(33673),
                a = n(83633),
                s = function() {
                    return "".concat((0, l.GN)().betHistory, "WidgetReports/GetOpenBetsCount")
                };

            function c(e) {
                return c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, c(e)
            }

            function u(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function p(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != c(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != c(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == c(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var d = (0, o.vt)(function(e, t) {
                    return function(e) {
                        for (var t = 1; t < arguments.length; t++) {
                            var n = null != arguments[t] ? arguments[t] : {};
                            t % 2 ? u(Object(n), !0).forEach(function(t) {
                                p(e, t, n[t])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach(function(t) {
                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                            })
                        }
                        return e
                    }({}, function(e, t) {
                        return a.Bt.subEach(["onCashOut", "onBetCancel", "onBetPlacement"], function() {
                            return t().fetch()
                        }), {
                            count: 0,
                            service: new i.hd({
                                method: "POST",
                                path: s,
                                pollingDelay: 6e4,
                                useAuthorizationHeader: !0,
                                onResponse: function(t) {
                                    var n = t.error,
                                        o = t.count;
                                    n || e({
                                        count: o
                                    })
                                }
                            }),
                            fetch: function() {
                                t().service.stop(), t().service.fetch()
                            },
                            stop: function() {
                                t().service.stop()
                            }
                        }
                    }(e, t))
                }),
                y = (0, r.Hu)(d)
        },
        37819: (e, t, n) => {
            n.d(t, {
                lN: () => je,
                iS: () => Ie
            });
            var o, r = n(14041),
                i = n(8145),
                l = n(64968),
                a = n(19100),
                s = n(69046),
                c = n(32808),
                u = n(72656),
                p = n(24662),
                d = n(39303),
                y = n(59349),
                f = n(5240),
                g = n(131);

            function m() {
                return m = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var o in n)({}).hasOwnProperty.call(n, o) && (e[o] = n[o])
                    }
                    return e
                }, m.apply(null, arguments)
            }
            var b = function(e, t) {
                    return r.createElement("svg", m({
                        width: 32,
                        height: 32,
                        viewBox: "0 0 50 50",
                        xmlns: "http://www.w3.org/2000/svg",
                        ref: t
                    }, e), o || (o = r.createElement("circle", {
                        cx: 25,
                        cy: 25,
                        r: 20,
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 5
                    })))
                },
                h = (0, r.forwardRef)(b);
            var S = n(52554),
                v = n(31085);

            function B(e) {
                return B = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, B(e)
            }

            function x(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function j(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? x(Object(n), !0).forEach(function(t) {
                        w(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : x(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function w(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != B(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != B(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == B(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function O(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return C(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? C(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var P = function(e) {
                    var t = O((0, r.useState)(!1), 2),
                        n = t[0],
                        o = t[1],
                        i = a.V.options.useOptions("iconOverrideOptions");
                    return n || null == i || !i.iconName.betSlipShare ? (0, v.jsx)(S.Jg, j({
                        iconName: "Share"
                    }, e)) : (0, v.jsx)("img", j(j({}, e), {}, {
                        src: null == i ? void 0 : i.iconName.betSlipShare,
                        loading: "lazy",
                        alt: "betSlipShare",
                        onError: function() {
                            return o(!0)
                        }
                    }))
                },
                A = n(49476),
                T = n(75735),
                k = p.Ay.div.withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetSlipBetReceiptContainer",
                    componentId: "sc-1wamc3f-0"
                })(["display:grid;grid-row-gap:8px;", ""], function(e) {
                    var t = e.theme,
                        n = e.fitViewport,
                        o = e.offset,
                        r = t.preset,
                        i = r.BetSlipBetReceipt,
                        l = r.BetSlipViewTabSelected,
                        a = r.BetSlip,
                        s = r.BetSlipHeader,
                        c = r.Overlay;
                    return (0, p.AH)(["", " background:", ";color:", ";", ""], y.se.getPaddingStyles(i), null == i ? void 0 : i.background, null == i ? void 0 : i.color, n && (0, g.ed)({
                        BetSlipViewTabSelected: l,
                        BetSlip: a,
                        BetSlipHeader: s,
                        Overlay: c,
                        offset: o
                    }))
                }),
                I = p.Ay.div.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptBetStatusContainer",
                    componentId: "sc-1wamc3f-1"
                })(["white-space:nowrap;justify-self:right;"]),
                H = p.Ay.span.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptBetStatus",
                    componentId: "sc-1wamc3f-2"
                })(["", ""], function(e) {
                    var t = e.betStatus,
                        n = e.theme,
                        o = n.preset.BetStatus;
                    return (0, p.AH)(["text-transform:", ";", ";", ";", ";", ""], null == o ? void 0 : o.textTransform, y.se.getPaddingStyles(o), y.se.getBorderStyles(o), (0, y.XB)(t, n), null != o && o.font ? (0, p.AH)(["", ";"], y.se.getFontStyles(null == o ? void 0 : o.font)) : (0, p.AH)(["font-size:12px;font-weight:600;"]))
                }),
                _ = p.Ay.span.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptValue",
                    componentId: "sc-1wamc3f-3"
                })(["text-align:end;"]),
                N = p.Ay.span.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptBetBoostTitle",
                    componentId: "sc-1wamc3f-4"
                })(["display:flex;gap:4px;align-items:center;"]),
                R = (0, p.Ay)(A.a).withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptBoostIcon",
                    componentId: "sc-1wamc3f-5"
                })(["", ""], function(e) {
                    var t, n, o = e.theme.preset.BetSlipBetReceiptBox;
                    return (0, p.AH)(["", " color:", ";"], y.se.getSizeStyles({
                        width: null !== (t = null == o ? void 0 : o.iconWidth) && void 0 !== t ? t : 16,
                        height: null !== (n = null == o ? void 0 : o.iconHeight) && void 0 !== n ? n : 16
                    }), null == o ? void 0 : o.iconColor)
                }),
                E = p.Ay.span.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptPreBoostValue",
                    componentId: "sc-1wamc3f-6"
                })(["text-decoration:line-through;"]),
                D = p.Ay.span.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptBoostValue",
                    componentId: "sc-1wamc3f-7"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipBetReceiptBoostValue;
                    return (0, p.AH)(["", " background:", ";color:", ";", " ", ""], y.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, y.se.getBorderStyles(t), y.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                M = p.Ay.span.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptBoostValueContainer",
                    componentId: "sc-1wamc3f-8"
                })(["align-self:center;display:flex;gap:4px;justify-content:right;align-items:center;flex-wrap:wrap-reverse;"]),
                W = p.Ay.div.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptBetsContainer",
                    componentId: "sc-1wamc3f-9"
                })(["display:grid;grid-gap:8px;", ""], function(e) {
                    var t, n = e.theme;
                    return y.se.getFontStyles(null === (t = n.preset.BetSlipBetReceipt) || void 0 === t ? void 0 : t.font)
                }),
                V = p.Ay.div.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptBet",
                    componentId: "sc-1wamc3f-10"
                })(["display:grid;grid-template-columns:minmax(0,max-content) 1fr;grid-gap:8px;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipSelectionBox,
                        o = t.BetSlipBetReceiptBox;
                    return (0, p.AH)(["background:", ";", " ", ""], null == n ? void 0 : n.background, y.se.getPaddingStyles(o || n), y.se.getBorderStyles(o || n))
                }),
                F = p.Ay.div.withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetHistoryAndKeepContainer",
                    componentId: "sc-1wamc3f-11"
                })(["display:flex;gap:8px;"]),
                z = p.Ay.button.withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetHistoryButton",
                    componentId: "sc-1wamc3f-12"
                })(["width:100%;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipBetHistoryButton,
                        o = t.BetSlipBetHistoryButtonHovered;
                    return (0, p.AH)(["", ""], y.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                K = p.Ay.button.withConfig({
                    displayName: "BetSlipBetReceiptstyled__KeepSelectionsButton",
                    componentId: "sc-1wamc3f-13"
                })(["width:100%;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipBetHistoryButton,
                        o = t.BetSlipBetHistoryButtonHovered,
                        r = t.BetSlipKeepSelectionsButton,
                        i = t.BetSlipKeepSelectionsButtonHovered;
                    return (0, p.AH)(["", ""], y.se.getButtonStyles({
                        common: null != r ? r : n,
                        hovered: null != i ? i : o
                    }))
                }),
                L = p.Ay.span.withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetReservationBarCode",
                    componentId: "sc-1wamc3f-14"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipBetReceiptBarCode;
                    return (0, p.AH)(["", " color:", ""], y.se.getFontStyles(null == t ? void 0 : t.font), null == t ? void 0 : t.color)
                }),
                q = (0, p.Ay)(T.Ay).withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetReservationQRCode",
                    componentId: "sc-1wamc3f-15"
                })(["height:auto;width:100%;max-width:200px;aspect-ratio:1;"]),
                $ = p.Ay.span.withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetReservationCode",
                    componentId: "sc-1wamc3f-16"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipBetReceiptCode;
                    return (0, p.AH)(["", " color:", ""], y.se.getFontStyles(null == t ? void 0 : t.font), null == t ? void 0 : t.color)
                }),
                J = p.Ay.span.withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetReservationMessage",
                    componentId: "sc-1wamc3f-17"
                })(["display:grid;grid-auto-flow:row;", ""], function(e) {
                    var t = e.theme.preset.BetSlipBetReceiptTitle;
                    return (0, p.AH)(["color:", ";", ""], null == t ? void 0 : t.color, y.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                U = p.Ay.div.withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetReservationInfo",
                    componentId: "sc-1wamc3f-18"
                })(["display:grid;justify-content:center;text-align:center;grid-gap:8px;"]),
                G = p.Ay.div.withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetSlipBetReceiptShareButtonsContainer",
                    componentId: "sc-1wamc3f-19"
                })(["display:grid;background:transparent;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.BetSlipShare;
                    return (0, p.AH)(["gap:", ";", ";"], (0, y.o$)(null == t ? void 0 : t.spacing), y.se.getBorderStyles(t))
                }),
                X = p.Ay.div.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ShareButtonsContainer",
                    componentId: "sc-1wamc3f-20"
                })(["display:grid;grid-template-columns:repeat(auto-fit,28px);justify-content:center;gap:16px;", ""], function(e) {
                    var t = e.theme.preset.BetSlipShare;
                    return (0, p.AH)(["background:", ";", ";"], null == t ? void 0 : t.background, y.se.getPaddingStyles(t))
                }),
                Q = (0, p.Ay)(d.Fc).withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetslipBetReceiptAlert",
                    componentId: "sc-1wamc3f-21"
                })(["display:grid;grid-auto-flow:initial;grid-template-columns:max-content 1fr;", "{grid-column:span 2;}"], d.C0),
                Y = p.Ay.button.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ReceiptButton",
                    componentId: "sc-1wamc3f-22"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:max-content max-content;grid-column-gap:8px;justify-content:center;align-items:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.ReceiptButton,
                        o = t.ReceiptButtonHovered;
                    return (0, p.AH)(["", " color:", ";background:", ";text-transform:", ";", " ", ";", ""], y.se.getPaddingStyles(n), null == n ? void 0 : n.color, null == n ? void 0 : n.background, null == n ? void 0 : n.textTransform, y.se.getBorderStyles(n), y.se.getFontStyles(null == n ? void 0 : n.font), !f.CN && (0, p.AH)(["@media (hover:hover) and (pointer:fine){:hover{color:", ";background:", ";border-color:", ";}}"], null == o ? void 0 : o.color, null == o ? void 0 : o.background, null == o ? void 0 : o.borderColor))
                }),
                Z = (0, p.Ay)(S.Jg).withConfig({
                    displayName: "BetSlipBetReceiptstyled__ShareIcon",
                    componentId: "sc-1wamc3f-23"
                })(["height:18px;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.ReceiptButton,
                        o = t.ReceiptButtonHovered;
                    return (0, p.AH)(["color:", ";", ""], null == n ? void 0 : n.color, !f.CN && (0, p.AH)(["@media (hover:hover) and (pointer:fine){:hover{color:", ";}}"], null == o ? void 0 : o.color))
                }),
                ee = p.Ay.button.withConfig({
                    displayName: "BetSlipBetReceiptstyled__ShareImageButton",
                    componentId: "sc-1wamc3f-24"
                })(["display:flex;gap:8px;align-items:center;justify-content:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipBetShareImageButton,
                        o = t.BetSlipBetShareImageButtonHovered;
                    return (0, p.AH)(["", ""], y.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                te = (0, p.Ay)(P).withConfig({
                    displayName: "BetSlipBetReceiptstyled__BetSlipBetReceiptShareIcon",
                    componentId: "sc-1wamc3f-25"
                })(["width:16px;height:16px;"]),
                ne = (0, p.i7)(["100%{transform:rotate(360deg);}"]),
                oe = (0, p.i7)(["0%{stroke-dasharray:1,150;stroke-dashoffset:0;}50%{stroke-dasharray:90,150;stroke-dashoffset:-35;}100%{stroke-dasharray:90,150;stroke-dashoffset:-124;}"]),
                re = (0, p.Ay)(h).withConfig({
                    displayName: "BetSlipBetReceiptstyled__LoadingIcon",
                    componentId: "sc-1wamc3f-26"
                })(["justify-self:center;width:16px;height:16px;animation:", " 2s linear infinite;circle{stroke-linecap:round;animation:", " 1.5s ease-in-out infinite;}"], ne, oe),
                ie = function() {
                    var e = (0, s.zN)().shareBet;
                    return (0, v.jsxs)(Y, {
                        onClick: function() {
                            return e()
                        },
                        children: [(0, v.jsx)(l.K, {
                            messageKey: "Share"
                        }), (0, v.jsx)(Z, {
                            iconName: "Share"
                        })]
                    })
                },
                le = function(e) {
                    var t = e.bets,
                        n = e.useCustomShare,
                        o = t.filter(function(e) {
                            return e.status === u.oQ.Open
                        }).map(function(e) {
                            return e.id
                        });
                    return n && (null == o ? void 0 : o.length) ? (0, v.jsx)(ie, {}) : null
                },
                ae = n(17209),
                se = n(23730),
                ce = function(e) {
                    var t = e.bets,
                        n = function(e) {
                            var t;
                            return null !== (t = e.taxedWin) && void 0 !== t ? t : e.totalWin
                        };
                    return (0, v.jsx)(W, {
                        children: t.map(function(e) {
                            var t, o, i;
                            return (0, v.jsxs)(r.Fragment, {
                                children: [(0, v.jsxs)(V, {
                                    children: [(0, v.jsx)(l.K, {
                                        messageKey: "ID"
                                    }), " ", e.id, (0, v.jsx)(I, {
                                        children: (0, v.jsx)(H, {
                                            betStatus: e.status,
                                            children: (0, v.jsx)(l.K, {
                                                messageKey: (0, ae.yC)(e.status)
                                            })
                                        })
                                    }), e.regId ? (0, v.jsxs)(r.Fragment, {
                                        children: [(0, v.jsx)(l.K, {
                                            messageKey: "RegId"
                                        }), (0, v.jsx)(_, {
                                            children: e.regId
                                        })]
                                    }) : null, null !== (t = e.boostedBet) && void 0 !== t && t.boostPercentage ? (0, v.jsxs)(r.Fragment, {
                                        children: [(0, v.jsxs)(N, {
                                            children: [(0, v.jsx)(l.K, {
                                                messageKey: "boostTitle"
                                            }), (0, v.jsx)(R, {})]
                                        }), (0, v.jsx)(_, {
                                            children: "+".concat(e.boostedBet.boostPercentage, "%")
                                        })]
                                    }) : null, (0, v.jsx)(l.K, {
                                        messageKey: "Total stake"
                                    }), (0, v.jsx)(_, {
                                        children: (0, v.jsx)(se.a, {
                                            value: e.totalStake,
                                            currency: e.currency
                                        })
                                    }), n(e) > 0 ? (0, v.jsxs)(r.Fragment, {
                                        children: [(0, v.jsx)(l.K, {
                                            messageKey: "Win"
                                        }), null !== (o = e.boostedBet) && void 0 !== o && o.boostPercentage && null !== (i = e.boostedBet) && void 0 !== i && i.preBoostedPotWin ? (0, v.jsxs)(M, {
                                            children: [(0, v.jsx)(E, {
                                                children: (0, v.jsx)(se.a, {
                                                    value: e.boostedBet.preBoostedPotWin,
                                                    currency: e.currency
                                                })
                                            }), (0, v.jsx)(D, {
                                                children: (0, v.jsx)(se.a, {
                                                    value: n(e),
                                                    currency: e.currency
                                                })
                                            })]
                                        }) : (0, v.jsx)(_, {
                                            children: (0, v.jsx)(se.a, {
                                                value: n(e),
                                                currency: e.currency
                                            })
                                        })]
                                    }) : null, (0, v.jsx)("div", {
                                        children: (0, v.jsx)(l.K, {
                                            messageKey: "Type"
                                        })
                                    }), (0, v.jsx)(_, {
                                        children: (0, v.jsx)(l.K, {
                                            messageKey: e.toto ? "Toto" : (0, ae.q$)(e.type)
                                        })
                                    })]
                                }), (0, v.jsx)(ue, {
                                    betId: e.id
                                })]
                            }, e.id)
                        })
                    })
                },
                ue = function(e) {
                    var t = e.betId,
                        n = s.MD.placement.pendingInfo.alerts.useByBetId(t);
                    return n ? (0, v.jsx)(Q, {
                        id: n.id,
                        type: n.type,
                        message: n.message,
                        autoRemove: n.autoRemove,
                        actions: n.actions
                    }) : null
                },
                pe = n(52263),
                de = n(93129),
                ye = n(58999),
                fe = function(e) {
                    var t = e.bets;
                    return (0, s._q)() ? (0, v.jsx)(ge, {
                        bets: t
                    }) : (0, v.jsx)(de.o1, {
                        copyToClipboardComponent: (0, v.jsx)(he, {}),
                        nativeShareComponent: (0, v.jsx)(me, {}),
                        socialShareComponent: (0, v.jsx)(be, {})
                    })
                },
                ge = function(e) {
                    var t = e.bets;
                    return 1 === t.length ? (0, v.jsx)(de.GB, {
                        trigger: (0, v.jsxs)(ee, {
                            children: [(0, v.jsx)(te, {}), (0, v.jsx)(l.K, {
                                messageKey: "Share"
                            })]
                        }),
                        bet: t[0]
                    }) : null
                },
                me = function() {
                    var e = (0, s.MI)(),
                        t = (0, s.zN)().shareBet;
                    return (0, v.jsx)(ee, {
                        onClick: function() {
                            return t(ye.I9.Native)
                        },
                        children: e ? (0, v.jsx)(re, {}) : (0, v.jsxs)(r.Fragment, {
                            children: [(0, v.jsx)(te, {}), (0, v.jsx)(l.K, {
                                messageKey: "Share"
                            })]
                        })
                    })
                },
                be = function() {
                    var e = (0, s.JI)(),
                        t = (0, s.zN)().shareBet;
                    return null != e && e.length ? (0, v.jsx)(G, {
                        children: (0, v.jsx)(X, {
                            children: (0, v.jsx)(pe.RA, {
                                shareTypes: e,
                                onShare: function(e) {
                                    return t(e)
                                }
                            })
                        })
                    }) : null
                },
                he = function() {
                    var e = (0, s.zN)().shareBet,
                        t = (0, de.XW)(function() {
                            return e(ye.I9.Clipboard)
                        }),
                        n = t.isLoading,
                        o = t.isCopied,
                        i = t.copy;
                    return (0, v.jsx)(ee, {
                        onClick: i,
                        children: n ? (0, v.jsx)(re, {}) : (0, v.jsxs)(r.Fragment, {
                            children: [(0, v.jsx)(te, {}), (0, v.jsx)(l.K, {
                                messageKey: o ? "copied" : "shareLink"
                            })]
                        })
                    })
                },
                Se = n(83633),
                ve = n(13983),
                Be = n(4866),
                xe = n(96486),
                je = function(e) {
                    var t = e.bets,
                        n = e.reservationCode,
                        o = a.V.overlay.useWidgetOffset("WBetSlip"),
                        l = (0, r.useContext)(i.DJ).fitViewport;
                    return (0, v.jsxs)(k, {
                        fitViewport: l,
                        offset: o,
                        children: [(0, v.jsx)(Oe, {
                            bets: t
                        }), (0, v.jsx)(Ce, {
                            reservationCode: n
                        })]
                    })
                },
                we = function(e) {
                    var t = e.showHistory,
                        n = (0, ve.tl)().widget,
                        o = (0, c.fv)(c.qz.BetSlip).reset;
                    return (0, v.jsxs)(F, {
                        children: [t ? (0, v.jsx)(z, {
                            onClick: function() {
                                o(), s.MD.placement.clearBets(), s.EW.clear(), s.kg.clear(), Se.Bt.emit("onBetHistoryButtonClick", {
                                    widget: n
                                })
                            },
                            children: (0, v.jsx)(l.K, {
                                messageKey: "Bet history"
                            })
                        }) : null, (0, v.jsx)(K, {
                            onClick: function() {
                                return s.kg.keepSelections()
                            },
                            children: (0, v.jsx)(l.K, {
                                messageKey: "Keep selections"
                            })
                        })]
                    })
                },
                Oe = function(e) {
                    var t = e.bets,
                        n = (0, r.useContext)(i.DJ),
                        o = n.showReceiptMyBetsButton,
                        l = n.showPushNotificationSettings,
                        a = (0, s.qA)().useCustomShare,
                        c = s.MD.useSnap().showBetPlacementInfo,
                        u = s.MD.placement.useSnap().isPending;
                    return null != t && t.length ? (0, v.jsxs)(r.Fragment, {
                        children: [(0, v.jsx)(ce, {
                            bets: t
                        }), (0, v.jsx)(le, {
                            bets: t,
                            useCustomShare: a
                        }), l ? (0, v.jsx)(Be.G1, {}) : null, c && !u ? (0, v.jsxs)(r.Fragment, {
                            children: [(0, v.jsx)(fe, {
                                bets: t
                            }), (0, v.jsx)(we, {
                                showHistory: o
                            })]
                        }) : null]
                    }) : null
                },
                Ce = function(e) {
                    var t, n = e.reservationCode,
                        o = (0, s.qA)().useCustomShare,
                        i = (0, xe.jX)(),
                        a = i.betReservationCodeType,
                        c = i.urlTemplate;
                    return n ? (0, v.jsxs)(r.Fragment, {
                        children: [(0, v.jsxs)(U, {
                            children: [(0, v.jsxs)(J, {
                                children: [(0, v.jsx)(l.K, {
                                    messageKey: "Your code is"
                                }), (0, v.jsx)($, {
                                    children: n
                                })]
                            }), a === ye.Ko.QR ? (0, v.jsx)(q, {
                                value: (t = n, c ? c.replace("{0}", "reservationCode").replace("{1}", t) : t)
                            }) : (0, v.jsx)(L, {
                                children: "*".concat(n, "*")
                            })]
                        }), o ? (0, v.jsx)(ie, {}) : (0, v.jsx)(be, {}), (0, v.jsx)(we, {
                            showHistory: !1
                        })]
                    }) : null
                };

            function Pe(e) {
                return Pe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Pe(e)
            }

            function Ae(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Te(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ae(Object(n), !0).forEach(function(t) {
                        ke(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ae(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ke(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Pe(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Pe(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Pe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Ie = function(e, t) {
                return {
                    BetSlipBetReceipt: Te({
                        background: e.palette.background.paper,
                        color: e.palette.text.primary,
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing(2),
                        iconColor: e.palette.success.main,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "15px"]
                    }, t.BetSlipBetReceipt),
                    BetSlipBetReceiptBarCode: Te({
                        color: e.palette.text.primary,
                        font: ["Libre Barcode 39", 64, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "64px"]
                    }, t.BetSlipBetReceiptBarCode),
                    BetSlipBetReceiptTitle: Te({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "15px"]
                    }, t.BetSlipBetReceiptTitle),
                    BetSlipBetReceiptCode: Te({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "17px"]
                    }, t.BetSlipBetReceiptCode),
                    BetSlipBetReceiptBox: Te({
                        borderWidth: void 0,
                        borderColor: void 0,
                        borderRadius: 2 * e.shape.borderRadius,
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing(2),
                        iconColor: "rgba(255, 152, 0, 1)",
                        iconWidth: 16,
                        iconHeight: 16
                    }, t.BetSlipBetReceiptBox),
                    BetSlipBetHistoryButton: Te(Te({}, y.Wv), {}, {
                        background: e.palette.secondary.main,
                        borderColor: e.palette.secondary.main,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        color: e.palette.secondary.contrastText,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "15px"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "uppercase"
                    }, t.BetSlipBetHistoryButton),
                    BetSlipBetHistoryButtonHovered: Te(Te({}, y.HR), {}, {
                        background: e.palette.secondary.dark,
                        borderColor: e.palette.secondary.dark,
                        color: e.palette.secondary.contrastText
                    }, t.BetSlipBetHistoryButtonHovered),
                    BetSlipKeepSelectionsButton: Te(Te({}, y.Wv), {}, {
                        background: e.palette.secondary.main,
                        borderColor: e.palette.secondary.main,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        color: e.palette.secondary.contrastText,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "15px"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "uppercase"
                    }, t.BetSlipKeepSelectionsButton),
                    BetSlipKeepSelectionsButtonHovered: Te(Te({}, y.HR), {}, {
                        background: e.palette.secondary.dark,
                        borderColor: e.palette.secondary.dark,
                        color: e.palette.secondary.contrastText
                    }, t.BetSlipKeepSelectionsButtonHovered),
                    BetSlipBetShareImageButton: Te(Te({}, y.Wv), {}, {
                        background: e.palette.secondary.main,
                        borderColor: e.palette.secondary.main,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 1,
                        color: e.palette.secondary.contrastText,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "15px"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        textTransform: "uppercase",
                        iconColor: e.palette.secondary.contrastText
                    }, t.BetSlipBetShareImageButton),
                    BetSlipBetShareImageButtonHovered: Te(Te({}, y.HR), {}, {
                        background: e.palette.secondary.dark,
                        borderColor: e.palette.secondary.dark,
                        color: e.palette.secondary.contrastText,
                        iconColor: e.palette.secondary.contrastText
                    }, t.BetSlipBetShareImageButtonHovered),
                    BetSlipShare: Te({
                        borderWidth: 0,
                        borderColor: "unset",
                        background: e.palette.common.white,
                        spacing: 1,
                        borderRadius: 2 * e.shape.borderRadius,
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(2)
                    }, t.BetSlipShare),
                    BetSlipBetReceiptBoostValue: Te({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: e.shape.borderRadius,
                        paddingHorizontal: e.spacing(1),
                        paddingVertical: e.spacing(.5),
                        font: [e.typography.fontFamily, 13, e.typography.fontStyleNormal, e.typography.fontWeightLight, "15px"],
                        color: e.palette.common.white,
                        background: "rgba(98, 180, 96, 1)"
                    }, t.BetSlipBetReceiptBoostValue)
                }
            }
        },
        66651: (e, t, n) => {
            n.d(t, {
                Mt: () => Je,
                $R: () => Vt,
                RA: () => J,
                f7: () => $,
                mC: () => q,
                z2: () => X,
                mo: () => te,
                qN: () => qt
            });
            var o = n(14041),
                r = n(58999),
                i = n(8145),
                l = n(69046),
                a = n(5240),
                s = n(37498),
                c = n(50815),
                u = n(51357),
                p = n(58453),
                d = n(72656),
                y = n(98169),
                f = n(23020),
                g = n(24662),
                m = n(131),
                b = n(59349),
                h = n(33220),
                S = n(52554),
                v = n(67527),
                B = n(91878),
                x = n(31085);

            function j(e) {
                return j = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, j(e)
            }

            function w(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function O(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? w(Object(n), !0).forEach(function(t) {
                        C(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : w(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function C(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != j(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != j(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == j(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var P = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionBoxList",
                    componentId: "sc-l7m0sw-0"
                })(["display:grid;", ""], function(e) {
                    var t, n = e.theme,
                        o = e.$scrollSize,
                        r = n.preset,
                        i = r.BetSlipSelectionsList,
                        l = r.BetSlip;
                    return (0, g.AH)(["&[data-scrollable='true']{overscroll-behavior:contain;max-height:", ";overflow-y:auto;}overflow-x:hidden;gap:", ";"], (0, b.o$)(o), (0, b.o$)(null !== (t = null == i ? void 0 : i.spacing) && void 0 !== t ? t : null == l ? void 0 : l.spacing))
                }),
                A = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionBoxHeader",
                    componentId: "sc-l7m0sw-1"
                })(["display:flex;gap:8px;grid-column:-1 / 1;"]),
                T = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionBoxContainer",
                    componentId: "sc-l7m0sw-2"
                })(["display:grid;grid-template-columns:1fr auto;grid-row-gap:4px;grid-column-gap:8px;transition:background-color 0.4s ease-in-out;&[data-clickable='true']{cursor:pointer;-webkit-tap-highlight-color:transparent;}", " ", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBox;
                    return (0, g.AH)(["background:", ";", " ", ""], null == t ? void 0 : t.background, b.se.getPaddingStyles(t), b.se.getBorderStyles(t))
                }, function(e) {
                    var t, n, o = e.status,
                        i = e.betType,
                        l = e.isEnabled,
                        a = e.showStartingPrice,
                        s = e.showBBSelectionsUnavailable,
                        c = e.theme.preset,
                        u = c.BetSlipSelectionBoxSuspended,
                        y = c.BetSlipSelectionBoxIncompatible;
                    return !a && o === r.tV.Suspended && !s || i === d.b1.System && !l ? (0, g.AH)(["background:", ";", ",", ",", ",", ",", ",", ",", ",", ",", ",", "{filter:opacity(30%);}"], null !== (t = null == u ? void 0 : u.background) && void 0 !== t ? t : "rgb(255, 255, 255, 0.3)", I, N, $, X, K, L, ne, oe, ae, p.Xq) : o === r.tV.Incompatible ? (0, g.AH)(["background:", ";"], null !== (n = null == y ? void 0 : y.background) && void 0 !== n ? n : "rgba(238, 193, 193, 0.4)") : void 0
                }),
                k = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__EventCode",
                    componentId: "sc-l7m0sw-3"
                })(["align-self:flex-start;", ""], function(e) {
                    var t, n, o, r = e.theme.preset,
                        i = r.BetSlipSelectionBoxEventCode,
                        l = r.BetHorseRacingGuidePricesTrigger;
                    return (0, g.AH)(["", " background:", ";color:", ";", " ", ""], b.se.getPaddingStyles(null != i ? i : l), null !== (t = null == i ? void 0 : i.background) && void 0 !== t ? t : null == l ? void 0 : l.background, null !== (n = null == i ? void 0 : i.color) && void 0 !== n ? n : null == l ? void 0 : l.color, b.se.getBorderStyles(null != i ? i : l), b.se.getFontStyles(null !== (o = null == i ? void 0 : i.font) && void 0 !== o ? o : null == l ? void 0 : l.font))
                }),
                I = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__EventName",
                    componentId: "sc-l7m0sw-4"
                })(["display:flex;gap:8px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxEventName;
                    return (0, g.AH)(["color:", ";", ""], null == t ? void 0 : t.color, b.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                H = (0, g.Ay)(I).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__EventNameDefault",
                    componentId: "sc-l7m0sw-5"
                })(["flex:1;"]),
                _ = (0, g.Ay)(I).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionBoxBBCompetitorsContainer",
                    componentId: "sc-l7m0sw-6"
                })(["flex-wrap:wrap;"]),
                N = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionEventDate",
                    componentId: "sc-l7m0sw-7"
                })(["display:flex;gap:8px;justify-items:start;align-items:center;grid-column:1 / 3;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxEventDate;
                    return (0, g.AH)(["color:", ";", ""], null == t ? void 0 : t.color, b.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                R = g.Ay.button.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__RemoveSelectionButton",
                    componentId: "sc-l7m0sw-8"
                })(["display:grid;justify-content:end;align-items:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipRemoveSelectionButton,
                        o = t.BetSlipRemoveSelectionButtonHovered;
                    return (0, g.AH)(["", ";"], b.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                E = (0, g.Ay)(function(e) {
                    return (0, x.jsx)(S.Jg, O(O({}, e), {}, {
                        iconName: "Clear"
                    }))
                }).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__RemoveSelectionIcon",
                    componentId: "sc-l7m0sw-9"
                })(["", ""], function(e) {
                    var t, n, o = e.theme.preset.BetSlipRemoveSelectionButton;
                    return (0, g.AH)(["", ";"], b.se.getSizeStyles({
                        width: null !== (t = null == o ? void 0 : o.iconWidth) && void 0 !== t ? t : 16,
                        height: null !== (n = null == o ? void 0 : o.iconHeight) && void 0 !== n ? n : 16
                    }))
                }),
                D = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__MarketNameBase",
                    componentId: "sc-l7m0sw-10"
                })(["display:grid;gap:8px;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxMarketName;
                    return (0, g.AH)(["color:", ";", ""], null == t ? void 0 : t.color, b.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                M = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BBMarketNameWrapper",
                    componentId: "sc-l7m0sw-11"
                })(["display:flex;gap:8px;justify-items:start;align-items:center;"]),
                W = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BBOddNameWrapper",
                    componentId: "sc-l7m0sw-12"
                })(["display:flex;gap:8px;justify-items:start;align-items:center;"]),
                V = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__MarketNameWrapper",
                    componentId: "sc-l7m0sw-13"
                })(["display:flex;column-gap:8px;row-gap:4px;justify-items:start;align-items:center;flex-wrap:wrap;grid-column:1 / 3;"]),
                F = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionBoostedLabelContainer",
                    componentId: "sc-l7m0sw-14"
                })(["display:flex;grid-column:1 / 3;"]),
                z = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionBoxGuidePricesWrapper",
                    componentId: "sc-l7m0sw-15"
                })(["display:grid;grid-column:span 2;grid-row-gap:4px;"]),
                K = (0, g.Ay)(D).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__MarketName",
                    componentId: "sc-l7m0sw-16"
                })([""]),
                L = (0, g.Ay)(D).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__QuickSingleBetMarketName",
                    componentId: "sc-l7m0sw-18"
                })(["grid-template-columns:auto max-content;"]),
                q = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__OddNameWrapper",
                    componentId: "sc-l7m0sw-19"
                })(["display:flex;gap:8px;align-items:start;"]),
                $ = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__OddName",
                    componentId: "sc-l7m0sw-20"
                })(["padding:2px 0;", ""], function(e) {
                    var t = e.theme,
                        n = e.lineDir,
                        o = t.preset,
                        r = o.BetSlipSelectionBoxOddName,
                        i = o.BetSlipOddChangeUp,
                        l = o.BetSlipOddChangeDown;
                    return (0, g.AH)(["color:", ";", ";", ";"], null == r ? void 0 : r.color, b.se.getFontStyles(null == r ? void 0 : r.font), b.se.getStylesByChangeDir({
                        changeDir: n,
                        OddChangeUp: i,
                        OddChangeDown: l
                    }))
                }),
                J = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__OddContainer",
                    componentId: "sc-l7m0sw-21"
                })(["display:grid;justify-items:end;"]),
                U = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BoostedPriceContainer",
                    componentId: "sc-l7m0sw-22"
                })(["display:grid;grid-auto-flow:column;align-items:center;align-self:start;gap:4px;"]),
                G = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__OddStrikethroughValue",
                    componentId: "sc-l7m0sw-23"
                })(["text-decoration:line-through;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxOddPreBoostedValue;
                    return (0, g.AH)(["", ";"], b.se.getTextStyles(t))
                }),
                X = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__OddValue",
                    componentId: "sc-l7m0sw-24"
                })(["display:grid;gap:4px;grid-auto-flow:column;justify-content:end;align-items:center;align-self:start;padding:2px 0;", ""], function(e) {
                    var t = e.theme,
                        n = e.priceDir,
                        o = t.preset,
                        r = o.BetSlipSelectionBoxOddValue,
                        i = o.BetSlipOddChangeUp,
                        l = o.BetSlipOddChangeDown;
                    return (0, g.AH)(["color:", ";", " ", ";", ";"], null == r ? void 0 : r.color, b.se.getFontStyles(null == r ? void 0 : r.font), b.se.getClippedTextStyles, b.se.getStylesByChangeDir({
                        changeDir: n,
                        OddChangeUp: i,
                        OddChangeDown: l
                    }))
                }),
                Q = (0, g.i7)(["0%{opacity:0;}100%{opacity:1;}"]),
                Y = function() {
                    return (0, g.AH)(["flex-shrink:0;animation:", " 0.5s ease-in-out 0ms 6;width:12px;height:12px;"], Q)
                },
                Z = (0, g.Ay)(S.Jg).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__PriceUpIcon",
                    componentId: "sc-l7m0sw-25"
                })(["color:", ";", ""], function(e) {
                    var t;
                    return null === (t = e.theme.preset.BetSlipOddChangeUp) || void 0 === t ? void 0 : t.iconColor
                }, Y()),
                ee = (0, g.Ay)(S.Jg).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__PriceDownIcon",
                    componentId: "sc-l7m0sw-26"
                })(["color:", ";", ""], function(e) {
                    var t;
                    return null === (t = e.theme.preset.BetSlipOddChangeDown) || void 0 === t ? void 0 : t.iconColor
                }, Y()),
                te = (0, g.Ay)(function(e) {
                    return (0, x.jsx)(S.Jg, O(O({}, e), {}, {
                        iconName: "Lock"
                    }))
                }).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__PriceLockIcon",
                    componentId: "sc-l7m0sw-27"
                })(["height:16px;width:16px;"]),
                ne = (0, g.Ay)(S.Jg).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BankerIcon",
                    componentId: "sc-l7m0sw-28"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset.BetSlipBanker;
                    return (0, g.AH)(["", ";color:", ";"], b.se.getSizeStyles(t), null == t ? void 0 : t.color)
                }),
                oe = (0, g.Ay)(S.Jg).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BankerIconSelected",
                    componentId: "sc-l7m0sw-29"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipBanker,
                        o = t.BetSlipBankerSelected;
                    return (0, g.AH)(["", ";color:", ";"], b.se.getSizeStyles(n), null == o ? void 0 : o.color)
                }),
                re = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__EventNameContainer",
                    componentId: "sc-l7m0sw-30"
                })(["display:flex;gap:8px;&[data-enable-wrap=true]{flex-wrap:wrap;}"]),
                ie = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionButtonsContainer",
                    componentId: "sc-l7m0sw-31"
                })(["display:grid;grid-auto-flow:column;align-items:start;justify-content:end;gap:4px;margin-left:auto;"]),
                le = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__EventExtraInfo",
                    componentId: "sc-l7m0sw-32"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxEventName;
                    return (0, g.AH)(["color:", ";", ""], null == t ? void 0 : t.color, b.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                ae = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetBuilderHeader",
                    componentId: "sc-l7m0sw-33"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxEventName;
                    return (0, g.AH)(["color:", ";", ""], null == t ? void 0 : t.color, b.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                se = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetBuilderOdd",
                    componentId: "sc-l7m0sw-34"
                })(["display:grid;grid-gap:8px;grid-column:1 / 3;grid-template-columns:1fr auto;position:relative;", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.BetSelectionBoxBetBuilder,
                        r = n.BetSlipSelectionBoxOddName,
                        i = null !== (t = null == o ? void 0 : o.borderColor) && void 0 !== t ? t : null == r ? void 0 : r.color;
                    return (0, g.AH)(["", " padding-inline-start:16px;&[data-unavailable='true']{background:rgb(255,255,255,0.3);", ",", ",", "{filter:opacity(30%);}}padding-block-end:", ";padding-inline-start:16px;::before{", "}&[data-timeline='true']{:not(:last-child)::after{", "}}"], b.se.getPaddingStyles({
                        paddingVertical: B.sA.PADDING
                    }), M, R, $, (0, b.o$)(B.sA.PADDING), (0, b.Jt)(i), (0, b.Ox)(i))
                }),
                ce = (0, g.Ay)(I).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__Score",
                    componentId: "sc-l7m0sw-35"
                })(["white-space:nowrap;"]),
                ue = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__CompetitorsWrapper",
                    componentId: "sc-l7m0sw-36"
                })(["display:grid;grid-auto-flow:column;grid-gap:8px;grid-template-columns:1fr max-content 1fr;align-items:start;"]),
                pe = (0, g.Ay)(I).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__CompetitorWithPitcher",
                    componentId: "sc-l7m0sw-37"
                })(["display:grid;"]),
                de = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__CompetitorPitcher",
                    componentId: "sc-l7m0sw-38"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxPitcher;
                    return (0, g.AH)(["", ""], b.se.getTextStyles(t))
                }),
                ye = (0, g.Ay)(m.Sc).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__SelectionCheckbox",
                    componentId: "sc-l7m0sw-39"
                })(["grid-column:1 / -1;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxCheckbox;
                    return (0, g.AH)(["color:", ";", ";svg{color:", ";}"], null == t ? void 0 : t.color, b.se.getFontStyles(null == t ? void 0 : t.font), null == t ? void 0 : t.iconColor)
                }),
                fe = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__SelectionStartingPriceSwitchContainer",
                    componentId: "sc-l7m0sw-40"
                })(["display:grid;align-items:center;grid-template-columns:1fr 1fr;height:max-content;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxStartingPriceSwitch;
                    return (0, g.AH)(["", ";", " background:", ";gap:", ";"], b.se.getBorderStyles(t), b.se.getPaddingStyles(t), null == t ? void 0 : t.background, (0, b.o$)(null == t ? void 0 : t.spacing))
                }),
                ge = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__SelectionStartingPriceToggleContainer",
                    componentId: "sc-l7m0sw-41"
                })(["cursor:pointer;filter:opacity(30%);&[data-active-toogle='true']{filter:opacity(100%);}"]),
                me = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__SelectionStartingPriceToggle",
                    componentId: "sc-l7m0sw-42"
                })(["display:flex;align-items:center;justify-content:center;border:1px solid transparent;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionStartingPriceToggle;
                    return (0, g.AH)(["", ";", ";color:", ";&[data-active-toogle='true']{background:", ";", ";}"], b.se.getFontStyles(null == t ? void 0 : t.font), b.se.getPaddingStyles(t), null == t ? void 0 : t.color, null == t ? void 0 : t.background, b.se.getBorderStyles(t))
                }),
                be = (0, g.Ay)($).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__EachWayLabel",
                    componentId: "sc-l7m0sw-43"
                })(["grid-column:1 / 3;"]),
                he = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__EachWayContainer",
                    componentId: "sc-l7m0sw-44"
                })(["grid-column:1/3;display:flex;gap:8px;align-items:center;"]),
                Se = (0, g.Ay)(h.Z$).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__SportIconWrapper",
                    componentId: "sc-l7m0sw-45"
                })(["width:16px;height:16px;flex-shrink:0;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxSportIcon;
                    return (0, g.AH)(["", ""], (0, h.RX)(t))
                }),
                ve = (0, g.Ay)(v.wp).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionCompetitorImageContainer",
                    componentId: "sc-l7m0sw-46"
                })(["", ""], function(e) {
                    var t, n, o = e.theme.preset.BetSlipSelectionBoxCompetitorLogo;
                    return (0, g.AH)(["overflow:hidden;background:", ";", " ", ""], null == o ? void 0 : o.background, b.se.getBorderStyles(o), b.se.getSizeStyles({
                        width: null !== (t = null == o ? void 0 : o.iconWidth) && void 0 !== t ? t : 16,
                        height: null !== (n = null == o ? void 0 : o.iconHeight) && void 0 !== n ? n : 16
                    }))
                }),
                Be = (0, g.Ay)(v.BE).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipSelectionCompetitorImagePlaceholder",
                    componentId: "sc-l7m0sw-47"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipSelectionBoxCompetitorLogo,
                        o = t.BetSlipSelectionBoxCompetitorLogoPlaceholder;
                    return (0, v.VM)(n, o)
                }),
                xe = (0, g.Ay)(I).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipCompetitorWrapper",
                    componentId: "sc-l7m0sw-48"
                })(["display:flex;gap:6px;align-items:center;&[data-show-logo-firts='true']{", "{order:-1;}}"], ve),
                je = (0, g.Ay)(xe).withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipCompetitorPitcherWrapper",
                    componentId: "sc-l7m0sw-49"
                })(["justify-content:end;flex-wrap:nowrap;word-break:break-word;align-items:start;&[data-show-logo-firts='true']{justify-content:start;}"]),
                we = g.Ay.span.withConfig({
                    displayName: "BetSlipSelectionBoxstyled__BetSlipCompetitorName",
                    componentId: "sc-l7m0sw-50"
                })([""]),
                Oe = n(27322),
                Ce = n(94135),
                Pe = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        r = e.sportId,
                        l = (0, o.useContext)(i.VG).imageType;
                    return t ? (0, x.jsx)(ve, {
                        competitor: t,
                        champId: n,
                        imageType: l,
                        sportId: r,
                        placeholder: (0, x.jsx)(Be, {})
                    }) : null
                },
                Ae = function(e) {
                    var t = e.odd,
                        n = e.competitors;
                    if ("competitorId" in t && t.competitorId) return n.find(function(e) {
                        return e.id === t.competitorId
                    })
                };

            function Te(e) {
                return Te = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Te(e)
            }

            function ke(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Ie(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ke(Object(n), !0).forEach(function(t) {
                        He(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ke(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function He(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Te(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Te(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Te(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var _e = function(e) {
                    var t, n, o, r, i = e.selection,
                        a = (null !== (t = null === (n = i.bbSelections) || void 0 === n ? void 0 : n.length) && void 0 !== t ? t : 0) > 1 && !i.odd.preBoostedPrice,
                        s = (null === (o = i.odd.boostInfo) || void 0 === o ? void 0 : o.property) === Ce.tdc.Golden;
                    return null === (r = i.bbSelections) || void 0 === r ? void 0 : r.map(function(e, t) {
                        var n, o, r, c;
                        return (0, x.jsxs)(se, {
                            "data-unavailable": Boolean(e.isUnavailable),
                            "data-timeline": t + 1 !== (null === (n = i.bbSelections) || void 0 === n ? void 0 : n.length),
                            children: [(0, x.jsxs)(M, {
                                children: [(0, x.jsx)(K, {
                                    children: e.market.name
                                }), "offers" in e.odd && null !== (o = e.odd.offers) && void 0 !== o && o.length && !s ? (0, x.jsx)(Oe.mZ, {
                                    offers: e.odd.offers,
                                    showDescription: !1
                                }) : null]
                            }), a ? (0, x.jsx)(R, {
                                title: "Remove BB",
                                onClick: function() {
                                    return l.Dw.toggle(Ie(Ie({}, i), e))
                                },
                                children: (0, x.jsx)(E, {})
                            }) : (0, x.jsx)("div", {}), (0, x.jsxs)(W, {
                                children: [(0, x.jsx)(Pe, {
                                    competitor: Ae({
                                        odd: e.odd,
                                        competitors: i.competitors
                                    }),
                                    champId: null === (r = i.championship) || void 0 === r ? void 0 : r.id,
                                    sportId: null === (c = i.sport) || void 0 === c ? void 0 : c.id
                                }), (0, x.jsx)($, {
                                    children: e.odd.name
                                })]
                            })]
                        }, e.odd.id)
                    })
                },
                Ne = n(17266),
                Re = n(17209),
                Ee = function(e) {
                    var t = e.selection,
                        n = e.betType,
                        i = Ne.k.useFormatActions().formatOdd,
                        a = (0, Re.WD)().translate,
                        s = "priceType" in t.odd && t.odd.priceType === y.SJ3.SP;
                    if (s && 0 === t.odd.price) return (0, x.jsx)(X, {
                        priceDir: r.AI.None,
                        children: a("hrSP")
                    });
                    var c = function(e) {
                            var t = e.selection;
                            if (t.status === r.tV.Suspended) return (0, x.jsx)(te, {});
                            switch (t.odd.priceDir) {
                                case r.AI.Up:
                                    return (0, x.jsx)(Z, {
                                        iconName: "OddUp"
                                    });
                                case r.AI.Down:
                                    return (0, x.jsx)(ee, {
                                        iconName: "OddDown"
                                    });
                                default:
                                    return null
                            }
                        }({
                            selection: t
                        }),
                        u = t.odd.replacedPrice && n !== d.b1.Single ? i(t.odd.replacedPrice, Boolean(t.bbSelections)) : null,
                        p = i(t.odd.price, Boolean(t.bbSelections));
                    if (s) return (0, x.jsxs)(fe, {
                        onClick: function(e) {
                            e.stopPropagation(), l.JX.changeStartingPrice({
                                selectionId: t.odd.id,
                                isStartingPrice: !t.isStartingPrice
                            })
                        },
                        children: [(0, x.jsx)(ge, {
                            "data-active-toogle": t.isStartingPrice,
                            children: (0, x.jsx)(me, {
                                "data-active-toogle": t.isStartingPrice,
                                children: a("hrSP")
                            })
                        }), (0, x.jsx)(ge, {
                            "data-active-toogle": !t.isStartingPrice,
                            children: c ? (0, x.jsxs)(X, {
                                priceDir: t.odd.priceDir,
                                children: [c, p]
                            }) : (0, x.jsx)(me, {
                                "data-active-toogle": !t.isStartingPrice,
                                children: p
                            })
                        })]
                    });
                    var g = "boostInfo" in t.odd && "preBoostedPrice" in t.odd && t.odd.boostInfo;
                    return g && t.odd.preBoostedPrice ? (0, x.jsxs)(U, {
                        children: [(0, x.jsx)(G, {
                            children: i(t.odd.preBoostedPrice)
                        }), (0, x.jsx)(f.h_, {
                            type: g.property
                        }), u ? (0, x.jsxs)(o.Fragment, {
                            children: [(0, x.jsx)(G, {
                                children: i(t.odd.price)
                            }), (0, x.jsxs)(X, {
                                priceDir: t.odd.priceDir,
                                children: [c, u]
                            })]
                        }) : (0, x.jsxs)(X, {
                            priceDir: t.odd.priceDir,
                            children: [c, p]
                        })]
                    }) : u ? (0, x.jsxs)("div", {
                        style: {
                            display: "flex",
                            gap: 4,
                            alignItems: "center"
                        },
                        children: [(0, x.jsx)(G, {
                            children: i(t.odd.price)
                        }), (0, x.jsxs)(X, {
                            priceDir: t.odd.priceDir,
                            children: [c, u]
                        })]
                    }) : (0, x.jsxs)(X, {
                        priceDir: t.odd.priceDir,
                        children: [c, p]
                    })
                },
                De = n(13087),
                Me = n(3105),
                We = n(64968),
                Ve = function(e) {
                    var t = e.competitors,
                        n = e.event,
                        r = e.champId,
                        l = e.sportId,
                        a = (0, o.useContext)(i.VG),
                        s = a.imageType,
                        c = a.showLogoPlaceholder,
                        u = (0, v.VI)({
                            champId: r,
                            competitors: t,
                            imageType: s,
                            sportId: l
                        });
                    return 2 !== t.length || !u && !c ? (0, x.jsx)(H, {
                        children: n.name
                    }) : (0, x.jsxs)(x.Fragment, {
                        children: [(0, x.jsx)(Fe, {
                            index: 0,
                            competitor: t[0],
                            champId: r,
                            sportId: l
                        }), "score" in n && "liveTime" in n ? (0, x.jsx)(o.Fragment, {
                            children: (0, x.jsx)(ce, {
                                children: n.score.join(" : ")
                            })
                        }) : (0, x.jsx)(ce, {
                            children: n.rc ? "@" : (0, x.jsx)(We.K, {
                                messageKey: "vs"
                            })
                        }), (0, x.jsx)(Fe, {
                            competitor: t[1],
                            champId: r,
                            sportId: l
                        })]
                    })
                },
                Fe = function(e) {
                    var t = e.competitor,
                        n = e.champId,
                        o = e.sportId,
                        r = e.index;
                    return (0, x.jsxs)(xe, {
                        "data-show-logo-firts": 0 === r,
                        children: [(0, x.jsx)(we, {
                            children: t.name
                        }), (0, x.jsx)(Pe, {
                            competitor: t,
                            champId: n,
                            sportId: o
                        })]
                    }, t.id)
                },
                ze = function(e) {
                    var t, n, r, i, s, c = e.selection,
                        u = e.children,
                        p = (0, Me.kk)().showLiveIndicator,
                        d = "liveTime" in c.event;
                    if (c.bbSelections) return (0, x.jsxs)(_, {
                        children: [d && p ? (0, x.jsx)(De.mK, {}) : null, (0, x.jsx)(Ve, {
                            competitors: c.competitors,
                            event: c.event,
                            champId: null === (i = c.championship) || void 0 === i ? void 0 : i.id,
                            sportId: null === (s = c.sport) || void 0 === s ? void 0 : s.id
                        })]
                    });
                    var y = Boolean("hrCast" in c && c.hrCast),
                        f = !(0, l.az)([c]) && "offers" in c.odd && null !== (t = c.odd.offers) && void 0 !== t && t.length ? c.odd.offers : null,
                        g = c.event.et === Ce.wfL.Outright;
                    return (0, x.jsxs)(o.Fragment, {
                        children: [g ? null : (0, x.jsxs)(V, {
                            children: [y ? null : (0, x.jsx)(K, {
                                children: c.market.name
                            }), f ? (0, x.jsx)(Oe.mZ, {
                                offers: f,
                                showDescription: !1
                            }) : null]
                        }), u, (0, x.jsxs)(q, {
                            children: [d && p ? (0, x.jsx)(De.mK, {}) : null, (0, x.jsx)(Pe, {
                                competitor: Ae({
                                    odd: c.odd,
                                    competitors: c.competitors
                                }),
                                champId: null === (n = c.championship) || void 0 === n ? void 0 : n.id,
                                sportId: null === (r = c.sport) || void 0 === r ? void 0 : r.id
                            }), (0, x.jsx)($, {
                                lineDir: c.odd.lineDir,
                                children: "hrCast" in c && c.hrCast ? (0, a.aU)(c.hrCast.runners) : c.odd.name
                            })]
                        })]
                    })
                };

            function Ke(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Le(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Le(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Le(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var qe = function(e) {
                    var t = e.selection,
                        n = e.selectionIndex,
                        o = e.enabledSelectionCount,
                        r = Ke((0, l.Rz)(), 1)[0],
                        i = (0, l.hm)(),
                        a = (0, l.yE)(),
                        s = t.isBanker ? oe : ne,
                        c = function() {
                            l.MD.messages.resetMessage(), l.jA.adjustment.adjustStakes(), l.Is.calculate()
                        };
                    return (0, x.jsxs)(ie, {
                        onClick: function(e) {
                            return e.stopPropagation()
                        },
                        children: [i && r === d.b1.System ? (0, x.jsx)(ye, {
                            onClick: function() {
                                l.JX.toggleEnabled(n), c()
                            },
                            checked: t.isEnabled,
                            disabled: o < 2 && t.isEnabled
                        }) : null, a && r === d.b1.System ? (0, x.jsx)(m.wV, {
                            title: "bankerTooltip",
                            disabledTriggerByClick: !0,
                            children: (0, x.jsx)(s, {
                                iconName: t.isBanker ? "BankerChecked" : "Banker",
                                onClick: function() {
                                    l.JX.toggleBanker(t.event.id), c()
                                }
                            })
                        }) : null, (0, x.jsx)(R, {
                            title: "Remove",
                            onClick: function() {
                                return l.JX.toggle(t)
                            },
                            children: (0, x.jsx)(E, {})
                        })]
                    })
                },
                $e = n(19100),
                Je = function(e) {
                    var t = e.iconName,
                        n = e.id;
                    return (0, Me.kk)().showSportIcon ? (0, x.jsx)(Se, {
                        children: (0, x.jsx)(h.kT, {
                            iconName: t,
                            sportId: n
                        })
                    }) : null
                };

            function Ue(e) {
                return Ue = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ue(e)
            }

            function Ge(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Xe(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ge(Object(n), !0).forEach(function(t) {
                        Qe(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ge(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Qe(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ue(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ue(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ue(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Ye = function(e) {
                    var t = e.selection,
                        n = e.sport,
                        o = (0, Me.kk)().showEventCode,
                        r = !t.event.dbId,
                        i = Boolean(o && t.event.code);
                    return (0, x.jsxs)(re, {
                        "data-enable-wrap": !t.event.pitchers || i,
                        children: [r ? (0, x.jsx)(Je, {
                            id: null == n ? void 0 : n.id,
                            iconName: null == n ? void 0 : n.iconName
                        }) : null, i ? (0, x.jsx)(k, {
                            children: t.event.code
                        }) : null, (0, x.jsx)(Ze, {
                            selection: t
                        }), t.event.extraInfo ? (0, x.jsxs)(le, {
                            children: ["(", t.event.extraInfo, ")"]
                        }) : null]
                    })
                },
                Ze = function(e) {
                    var t, n, r, i = e.selection,
                        l = $e.V.options.useOptions("offerOptions");
                    if (i.bbSelections) {
                        var a = !l.hideOffers.includes(Ce.p4R.BetBuilder);
                        return (0, x.jsx)(ae, {
                            children: a ? (0, x.jsx)(Oe.Hp, {
                                offer: {
                                    type: Ce.p4R.BetBuilder
                                },
                                showDescription: !0,
                                offerOptions: l
                            }) : (0, x.jsx)(We.K, {
                                messageKey: "bet builder"
                            })
                        })
                    }
                    return null !== (t = i.event.pitchers) && void 0 !== t && t.length ? (0, x.jsx)(ue, {
                        children: i.competitors.map(function(e, t, n) {
                            var r, l;
                            return (0, x.jsxs)(o.Fragment, {
                                children: [(0, x.jsxs)(pe, {
                                    style: Xe({}, t === n.length - 1 && {
                                        textAlign: "right"
                                    }),
                                    children: [(0, x.jsxs)(je, {
                                        "data-show-logo-firts": 0 === t,
                                        children: [e.name, (0, x.jsx)(Pe, {
                                            competitor: e,
                                            champId: null === (r = i.event) || void 0 === r ? void 0 : r.champId,
                                            sportId: null === (l = i.sport) || void 0 === l ? void 0 : l.id
                                        })]
                                    }), (0, x.jsx)(et, {
                                        pitchers: i.event.pitchers,
                                        competitorId: e.id
                                    })]
                                }), 0 === t ? (0, x.jsx)(ce, {
                                    children: i.event.rc ? "@" : (0, x.jsx)(We.K, {
                                        messageKey: "vs"
                                    })
                                }) : null]
                            }, e.id)
                        })
                    }) : (0, x.jsx)(Ve, {
                        competitors: i.competitors,
                        event: i.event,
                        champId: null === (n = i.championship) || void 0 === n ? void 0 : n.id,
                        sportId: null === (r = i.sport) || void 0 === r ? void 0 : r.id
                    })
                },
                et = function(e) {
                    var t = e.pitchers,
                        n = e.competitorId,
                        o = (0, Re.WD)().translate,
                        r = null == t ? void 0 : t.find(function(e) {
                            return e.competitorId === n
                        });
                    return r ? (0, x.jsxs)(de, {
                        children: [r.name, " (".concat(o("L" === r.hand ? "Hand left" : "Hand right"), ")")]
                    }) : null
                };

            function tt(e) {
                return tt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, tt(e)
            }

            function nt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function ot(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? nt(Object(n), !0).forEach(function(t) {
                        rt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : nt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function rt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != tt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != tt(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == tt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function it(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return lt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function lt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var at = function(e) {
                    var t = e.selectionIndex,
                        n = e.betType,
                        o = e.eachWay,
                        r = (0, Re.WD)().translate,
                        i = it((0, l.Sq)(), 2),
                        a = i[0],
                        s = i[1].setStakeFromInput,
                        c = a[t];
                    return (0, x.jsxs)(he, {
                        onClick: function(e) {
                            return e.stopPropagation()
                        },
                        children: [n === d.b1.Single ? (0, x.jsx)(m.Sc, {
                            checked: c.useEachWay,
                            onClick: function() {
                                return s(ot(ot({}, c), {}, {
                                    useEachWay: !c.useEachWay
                                }), t)
                            }
                        }) : null, (0, x.jsxs)(be, {
                            children: [r("hrEW"), " 1/", o.denominator, " (", o.places, " ", r("hrPlaces"), ")"]
                        })]
                    })
                },
                st = n(48363),
                ct = function(e) {
                    var t = e.selection,
                        n = (0, st.Ww)().toggleBonusBallCheckBox,
                        o = (0, Re.WD)().translate;
                    return "includedBonusBall" in t ? (0, x.jsx)(ye, {
                        label: o("Bonus Ball"),
                        checked: t.includedBonusBall,
                        onClick: function() {
                            return n(t.odd.id)
                        }
                    }) : null
                },
                ut = n(93129);

            function pt(e) {
                return pt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, pt(e)
            }
            var dt = ["selectionIndex"];

            function yt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function ft(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != pt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != pt(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == pt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function gt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return mt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? mt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function mt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var bt = function(e) {
                    var t, n = e.selectionIndex,
                        o = function(e, t) {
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
                        }(e, dt),
                        r = null === (t = gt((0, l.Sq)(), 1)[0][n]) || void 0 === t ? void 0 : t.value;
                    return (0, x.jsx)(ut.lP, function(e) {
                        for (var t = 1; t < arguments.length; t++) {
                            var n = null != arguments[t] ? arguments[t] : {};
                            t % 2 ? yt(Object(n), !0).forEach(function(t) {
                                ft(e, t, n[t])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yt(Object(n)).forEach(function(t) {
                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                            })
                        }
                        return e
                    }({
                        stake: Number(r)
                    }, o))
                },
                ht = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxVariant1styled__BetSlipSelectionBoxCouponDivider",
                    componentId: "sc-1mbr8zt-0"
                })(["position:relative;height:0;margin:4px 10px;grid-column:-1 / 1;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlip,
                        o = t.BetSlipSelectionBox,
                        r = t.BetSlipSelectionBoxDivider;
                    return (0, g.AH)(["border-top:dashed;border-color:", ";&::before{content:'';position:absolute;top:-12.5px;right:-", "px;width:24px;height:24px;border-radius:50%;background:", ";}&::after{content:'';position:absolute;top:-12.5px;left:-", "px;width:24px;height:24px;border-radius:50%;background:", ";}"], null == r ? void 0 : r.borderColor, 22 + (Number(null == o ? void 0 : o.paddingHorizontal) || 12), (null == n ? void 0 : n.background) || "#FFFFFF", 22 + (Number(null == o ? void 0 : o.paddingHorizontal) || 12), (null == n ? void 0 : n.background) || "#FFFFFF")
                }),
                St = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxVariant1styled__BetSlipSelectionOddContainer",
                    componentId: "sc-1mbr8zt-1"
                })(["margin-left:auto;"]),
                vt = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxVariant1styled__BetSlipSelectionLiveContainer",
                    componentId: "sc-1mbr8zt-2"
                })(["display:flex;gap:8px;align-items:center;"]),
                Bt = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxVariant1styled__BetSlipSelectionOffersContainer",
                    componentId: "sc-1mbr8zt-3"
                })(["grid-column:-1 / 1;"]),
                xt = (0, g.Ay)(p.i8).withConfig({
                    displayName: "BetSlipSelectionBoxVariant1styled__BetSlipSingleStakeWrapper",
                    componentId: "sc-1mbr8zt-4"
                })(["display:flex;flex-direction:row-reverse;"]),
                jt = g.Ay.div.withConfig({
                    displayName: "BetSlipSelectionBoxVariant1styled__BetSlipSelectionBoxBetBuilderContainer",
                    componentId: "sc-1mbr8zt-5"
                })(["display:flex;gap:8px;"]),
                wt = function(e) {
                    var t, n, i, s, c, p = e.selection,
                        y = e.betType,
                        g = e.boostInfo,
                        m = e.children,
                        b = (0, Me.kk)().showLiveIndicator,
                        h = "liveTime" in p.event,
                        S = (0, l.HS)(),
                        v = $e.V.options.useOptions("offerOptions");
                    if (p.bbSelections) {
                        var B = !v.hideOffers.includes(Ce.p4R.BetBuilder);
                        return (0, x.jsxs)(jt, {
                            children: [(0, x.jsx)(ae, {
                                children: B ? (0, x.jsx)(Oe.Hp, {
                                    offer: {
                                        type: Ce.p4R.BetBuilder
                                    },
                                    showDescription: !0,
                                    offerOptions: v
                                }) : (0, x.jsx)(We.K, {
                                    messageKey: "bet builder"
                                })
                            }), g ? (0, x.jsx)(F, {
                                children: (0, x.jsx)(f.Td, {
                                    property: g.property
                                })
                            }) : null, y !== d.b1.Teaser ? (0, x.jsx)(St, {
                                children: (0, x.jsx)(Ee, {
                                    selection: p,
                                    betType: y
                                })
                            }) : null]
                        })
                    }
                    var j = Boolean("hrCast" in p && p.hrCast),
                        w = !(0, l.az)([p]) && "offers" in p.odd && null !== (t = p.odd.offers) && void 0 !== t && t.length ? p.odd.offers : null,
                        O = p.event.et === Ce.wfL.Outright;
                    return (0, x.jsxs)(o.Fragment, {
                        children: [g ? (0, x.jsx)(F, {
                            children: (0, x.jsx)(f.Td, {
                                property: g.property
                            })
                        }) : null, O ? null : (0, x.jsxs)(x.Fragment, {
                            children: [(0, x.jsxs)(V, {
                                children: [j ? null : (0, x.jsx)(K, {
                                    children: p.market.name
                                }), (0, x.jsx)(Pe, {
                                    competitor: Ae({
                                        odd: p.odd,
                                        competitors: p.competitors
                                    }),
                                    champId: null === (n = p.championship) || void 0 === n ? void 0 : n.id,
                                    sportId: null === (i = p.sport) || void 0 === i ? void 0 : i.id
                                }), (0, x.jsx)($, {
                                    lineDir: p.odd.lineDir,
                                    children: "hrCast" in p && p.hrCast ? (0, a.aU)(p.hrCast.runners) : p.odd.name
                                }), y !== d.b1.Teaser ? (0, x.jsx)(St, {
                                    children: (0, x.jsx)(Ee, {
                                        selection: p,
                                        betType: y
                                    })
                                }) : null]
                            }), w ? (0, x.jsx)(Bt, {
                                children: (0, x.jsx)(Oe.mZ, {
                                    offers: w,
                                    showDescription: !1
                                })
                            }) : null]
                        }), O ? (0, x.jsxs)(V, {
                            children: [(0, x.jsx)(Pe, {
                                competitor: Ae({
                                    odd: p.odd,
                                    competitors: p.competitors
                                }),
                                champId: null === (s = p.championship) || void 0 === s ? void 0 : s.id,
                                sportId: null === (c = p.sport) || void 0 === c ? void 0 : c.id
                            }), (0, x.jsx)($, {
                                lineDir: p.odd.lineDir,
                                children: "hrCast" in p && p.hrCast ? (0, a.aU)(p.hrCast.runners) : p.odd.name
                            }), y !== d.b1.Teaser ? (0, x.jsx)(St, {
                                children: (0, x.jsx)(Ee, {
                                    selection: p,
                                    betType: y
                                })
                            }) : null]
                        }) : null, m, (0, x.jsxs)(vt, {
                            children: [h && b ? (0, x.jsx)(De.mK, {}) : null, S ? (0, x.jsx)(N, {
                                children: (0, u.po)(p.event.startDate, r.nY.DateTime)
                            }) : null]
                        })]
                    })
                };

            function Ot(e) {
                return Ot = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ot(e)
            }

            function Ct(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Pt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ct(Object(n), !0).forEach(function(t) {
                        At(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ct(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function At(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ot(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ot(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ot(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Tt = function(e) {
                    var t = e.selection,
                        n = e.sport,
                        o = (0, Me.kk)().showEventCode,
                        r = !t.event.dbId,
                        i = Boolean(o && t.event.code);
                    return (0, x.jsxs)(re, {
                        "data-enable-wrap": !t.event.pitchers || i,
                        children: [r ? (0, x.jsx)(Je, {
                            id: null == n ? void 0 : n.id,
                            iconName: null == n ? void 0 : n.iconName
                        }) : null, i ? (0, x.jsx)(k, {
                            children: t.event.code
                        }) : null, (0, x.jsx)(kt, {
                            selection: t
                        }), t.event.extraInfo ? (0, x.jsxs)(le, {
                            children: ["(", t.event.extraInfo, ")"]
                        }) : null]
                    })
                },
                kt = function(e) {
                    var t, n, r, i, l, a = e.selection;
                    return a.bbSelections ? (0, x.jsx)(Ve, {
                        competitors: a.competitors,
                        event: a.event,
                        champId: null === (i = a.championship) || void 0 === i ? void 0 : i.id,
                        sportId: null === (l = a.sport) || void 0 === l ? void 0 : l.id
                    }) : null !== (t = a.event.pitchers) && void 0 !== t && t.length ? (0, x.jsx)(ue, {
                        children: a.competitors.map(function(e, t, n) {
                            var r, i;
                            return (0, x.jsxs)(o.Fragment, {
                                children: [(0, x.jsxs)(pe, {
                                    style: Pt({}, t === n.length - 1 && {
                                        textAlign: "right"
                                    }),
                                    children: [(0, x.jsxs)(je, {
                                        "data-show-logo-firts": 0 === t,
                                        children: [e.name, (0, x.jsx)(Pe, {
                                            competitor: e,
                                            champId: null === (r = a.event) || void 0 === r ? void 0 : r.champId,
                                            sportId: null === (i = a.sport) || void 0 === i ? void 0 : i.id
                                        })]
                                    }), (0, x.jsx)(It, {
                                        pitchers: a.event.pitchers,
                                        competitorId: e.id
                                    })]
                                }), 0 === t ? (0, x.jsx)(ce, {
                                    children: a.event.rc ? "@" : (0, x.jsx)(We.K, {
                                        messageKey: "vs"
                                    })
                                }) : null]
                            }, e.id)
                        })
                    }) : (0, x.jsx)(Ve, {
                        competitors: a.competitors,
                        event: a.event,
                        champId: null === (n = a.championship) || void 0 === n ? void 0 : n.id,
                        sportId: null === (r = a.sport) || void 0 === r ? void 0 : r.id
                    })
                },
                It = function(e) {
                    var t = e.pitchers,
                        n = e.competitorId,
                        o = (0, Re.WD)().translate,
                        r = null == t ? void 0 : t.find(function(e) {
                            return e.competitorId === n
                        });
                    return r ? (0, x.jsxs)(de, {
                        children: [r.name, " (".concat(o("L" === r.hand ? "Hand left" : "Hand right"), ")")]
                    }) : null
                };

            function Ht(e) {
                return Ht = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ht(e)
            }

            function _t(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ht(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ht(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ht(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Nt = _t(_t({}, r.Jp.Default, function(e) {
                var t = e.selection,
                    n = e.selectionIndex,
                    o = e.betType,
                    i = e.boostInfo,
                    a = e.showEachWay,
                    s = e.onSelectionClick,
                    c = e.isSelectionClickable,
                    g = e.enabledSelectionCount,
                    m = e.showBBSelectionsUnavailable,
                    b = e.sport,
                    h = (0, l.HS)();
                return (0, x.jsxs)(T, {
                    "data-clickable": c(t),
                    onClick: s,
                    betType: o,
                    isEnabled: t.isEnabled,
                    showStartingPrice: "priceType" in t.odd && t.odd.priceType === y.SJ3.SP,
                    showBBSelectionsUnavailable: m,
                    status: t.status,
                    children: [(0, x.jsxs)(A, {
                        children: [(0, x.jsx)(Ye, {
                            selection: t,
                            sport: b
                        }), (0, x.jsx)(qe, {
                            selection: t,
                            selectionIndex: n,
                            enabledSelectionCount: g
                        })]
                    }), h ? (0, x.jsx)(N, {
                        children: (0, u.po)(t.event.startDate, r.nY.DateTime)
                    }) : null, "hrCast" in t && t.hrCast ? (0, x.jsx)(z, {
                        children: (0, x.jsx)(bt, {
                            id: t.odd.id,
                            eventId: t.event.id,
                            runners: t.hrCast.runners,
                            isReversed: t.hrCast.isReversed,
                            marketTypeId: t.market.typeId,
                            triggerTitle: t.market.name,
                            selectionIndex: n
                        })
                    }) : null, i ? (0, x.jsx)(F, {
                        children: (0, x.jsx)(f.Td, {
                            property: i.property
                        })
                    }) : null, (0, x.jsx)(ze, {
                        selection: t,
                        children: t.eachWay && a ? (0, x.jsx)(at, {
                            eachWay: t.eachWay,
                            selectionIndex: n,
                            betType: o
                        }) : null
                    }), o !== d.b1.Teaser ? (0, x.jsx)(Ee, {
                        selection: t,
                        betType: o
                    }) : null, (0, x.jsx)(_e, {
                        selection: t
                    }), (0, x.jsx)(ct, {
                        selection: t
                    }), o === d.b1.Single ? (0, x.jsx)(p.i8, {
                        selectionIndex: n
                    }) : null]
                })
            }), r.Jp.Coupon, function(e) {
                var t = e.selection,
                    n = e.selectionIndex,
                    o = e.betType,
                    i = e.boostInfo,
                    a = e.showEachWay,
                    s = e.onSelectionClick,
                    c = e.isSelectionClickable,
                    p = e.enabledSelectionCount,
                    f = e.showBBSelectionsUnavailable,
                    g = e.sport,
                    m = "liveTime" in t.event,
                    b = (0, l.HS)(),
                    h = (0, Me.kk)().showLiveIndicator;
                return (0, x.jsxs)(T, {
                    "data-clickable": c(t),
                    onClick: s,
                    betType: o,
                    isEnabled: t.isEnabled,
                    showStartingPrice: "priceType" in t.odd && t.odd.priceType === y.SJ3.SP,
                    showBBSelectionsUnavailable: f,
                    status: t.status,
                    children: [(0, x.jsxs)(A, {
                        children: [(0, x.jsx)(Tt, {
                            selection: t,
                            sport: g
                        }), (0, x.jsx)(qe, {
                            selection: t,
                            selectionIndex: n,
                            enabledSelectionCount: p
                        })]
                    }), (0, x.jsx)(ht, {}), (0, x.jsx)(wt, {
                        selection: t,
                        betType: o,
                        boostInfo: i,
                        children: t.eachWay && a ? (0, x.jsx)(at, {
                            eachWay: t.eachWay,
                            selectionIndex: n,
                            betType: o
                        }) : null
                    }), (0, x.jsx)(_e, {
                        selection: t
                    }), t.bbSelections ? (0, x.jsxs)(vt, {
                        children: [m && h ? (0, x.jsx)(De.mK, {}) : null, b ? (0, x.jsx)(N, {
                            children: (0, u.po)(t.event.startDate, r.nY.DateTime)
                        }) : null]
                    }) : null, (0, x.jsx)(ct, {
                        selection: t
                    }), o === d.b1.Single ? (0, x.jsx)(xt, {
                        selectionIndex: n,
                        isBonusReversed: !0
                    }) : null, "hrCast" in t && t.hrCast ? (0, x.jsx)(z, {
                        children: (0, x.jsx)(bt, {
                            id: t.odd.id,
                            eventId: t.event.id,
                            runners: t.hrCast.runners,
                            isReversed: t.hrCast.isReversed,
                            marketTypeId: t.market.typeId,
                            triggerTitle: t.market.name,
                            selectionIndex: n
                        })
                    }) : null]
                })
            });

            function Rt(e) {
                return Rt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Rt(e)
            }

            function Et(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Dt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Et(Object(n), !0).forEach(function(t) {
                        Mt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Et(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Mt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Rt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Rt(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Rt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Wt = function(e) {
                    var t, n, u, p = e.selection,
                        d = (0, o.useContext)(i.gI).variants,
                        y = (0, o.useContext)(i.GV).enableEventRedirect,
                        f = (0, o.useContext)(i.xu),
                        g = f.onEventSelect,
                        m = f.onRaceSelect,
                        b = c.h.useSportTypeByTypeId((null == p || null === (t = p.sport) || void 0 === t ? void 0 : t.typeId) || -1),
                        h = (0, l.YD)(),
                        S = (0, l.DY)(),
                        v = function(e) {
                            return Boolean(y && !e.event.dbId && e.status === r.tV.Ok)
                        },
                        B = "boostInfo" in p.odd && "preBoostedPrice" in p.odd && p.odd.boostInfo,
                        j = "isBB" in p.market && p.market.isBB && Boolean(null === (n = p.bbSelections) || void 0 === n ? void 0 : n.find(function(e) {
                            return e.isUnavailable
                        })),
                        w = !(p.market.typeId !== r.dE.WinnerEW || S && h),
                        O = null !== (u = p.sport) && void 0 !== u && u.iconName ? p.sport : Dt(Dt({}, p.sport), {}, {
                            iconName: null == b ? void 0 : b.iconName
                        }),
                        C = (0, o.useMemo)(function() {
                            var e;
                            return Nt[null !== (e = null == d ? void 0 : d.BetSlipSelectionBox) && void 0 !== e ? e : r.Jp.Default]
                        }, [null == d ? void 0 : d.BetSlipSelectionBox]);
                    return (0, x.jsx)(s.w, {
                        value: O,
                        children: (0, x.jsx)(C, Dt(Dt({}, e), {}, {
                            isSelectionClickable: v,
                            showBBSelectionsUnavailable: j,
                            showEachWay: w,
                            sport: O,
                            boostInfo: B,
                            onSelectionClick: function() {
                                var e, t, n, o, r, i, l, s, c;
                                v(p) && ((0, a.n6)(null === (e = p.sport) || void 0 === e ? void 0 : e.typeId) ? null == m || m({
                                    raceId: null !== (s = p.event.id) && void 0 !== s ? s : 0,
                                    race: {
                                        id: null !== (c = p.event.id) && void 0 !== c ? c : 0,
                                        name: p.event.name
                                    },
                                    championships: p.championship && [p.championship],
                                    categories: p.category && [p.category],
                                    sport: p.sport
                                }) : null == g || g(Dt(Dt({
                                    id: null !== (t = p.event.id) && void 0 !== t ? t : 0,
                                    catId: null !== (n = null === (o = p.category) || void 0 === o ? void 0 : o.id) && void 0 !== n ? n : 0,
                                    champId: null !== (r = null === (i = p.championship) || void 0 === i ? void 0 : i.id) && void 0 !== r ? r : 0
                                }, "liveTime" in p.event && {
                                    liveTime: p.event.liveTime
                                }), {}, {
                                    event: Dt({
                                        id: null !== (l = p.event.id) && void 0 !== l ? l : 0,
                                        name: p.event.name
                                    }, "liveTime" in p.event && {
                                        liveTime: p.event.liveTime
                                    }),
                                    championships: p.championship && [p.championship],
                                    categories: p.category && [p.category],
                                    sport: p.sport
                                })))
                            }
                        }))
                    })
                },
                Vt = function(e) {
                    var t = e.selections,
                        n = e.betType,
                        r = (0, o.useRef)(null),
                        l = (0, o.useContext)(i.DJ).scrollableSelectionListSize;
                    return (0, x.jsx)(P, {
                        ref: r,
                        $scrollSize: l,
                        "data-scrollable": Boolean(l),
                        children: t.map(function(e, o) {
                            return (0, x.jsx)(Wt, {
                                betType: n,
                                selection: e,
                                selectionIndex: o,
                                enabledSelectionCount: t.filter(function(e) {
                                    return e.isEnabled
                                }).length
                            }, e.odd.preBoostedPrice ? "".concat(e.odd.id, "boosted") : e.odd.id)
                        })
                    })
                };

            function Ft(e) {
                return Ft = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ft(e)
            }

            function zt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Kt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? zt(Object(n), !0).forEach(function(t) {
                        Lt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : zt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Lt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ft(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ft(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ft(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var qt = function(e, t) {
                return {
                    BetSlipSelectionsList: Kt({
                        spacing: e.spacing(.5)
                    }, t.BetSlipSelectionsList),
                    BetSlipSelectionBox: Kt({
                        background: e.palette.common.white,
                        borderRadius: 2 * e.shape.borderRadius,
                        borderWidth: void 0,
                        borderColor: void 0,
                        paddingHorizontal: e.spacing(2),
                        paddingVertical: e.spacing(2)
                    }, t.BetSlipSelectionBox),
                    BetSlipSelectionBoxSuspended: Kt({
                        background: "rgb(255, 255, 255, 0.3)"
                    }, t.BetSlipSelectionBoxSuspended),
                    BetSlipSelectionBoxIncompatible: Kt({
                        background: "rgba(238, 193, 193, 0.4)"
                    }, t.BetSlipSelectionBoxIncompatible),
                    BetSlipSelectionBoxPitcher: Kt({
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"],
                        color: e.palette.text.primary
                    }, t.BetSlipSelectionBoxPitcher),
                    BetSlipSelectionBoxOddValue: Kt({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"]
                    }, t.BetSlipSelectionBoxOddValue),
                    BetSlipSelectionBoxOddName: Kt({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"]
                    }, t.BetSlipSelectionBoxOddName),
                    BetSlipSelectionBoxEventDate: Kt({
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"]
                    }, t.BetSlipSelectionBoxEventDate),
                    BetSlipSelectionBoxEventName: Kt({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"]
                    }, t.BetSlipSelectionBoxEventName),
                    BetSlipSelectionBoxBetBuilder: Kt({
                        borderColor: e.palette.secondary.dark
                    }, t.BetSlipSelectionBoxBetBuilder),
                    BetSlipSelectionBoxOddPreBoostedValue: Kt({
                        color: "#7D8BB9",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"]
                    }, t.BetSlipSelectionBoxOddPreBoostedValue),
                    BetSlipSelectionBoxMarketName: Kt({
                        color: e.palette.text.secondary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"]
                    }, t.BetSlipSelectionBoxMarketName),
                    BetSlipSelectionBoxWin: Kt({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"],
                        color: e.palette.text.primary
                    }, t.BetSlipSelectionBoxWin),
                    BetSlipSelectionBoxCheckbox: Kt({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"],
                        color: e.palette.text.primary,
                        iconColor: e.palette.text.primary
                    }, t.BetSlipSelectionBoxCheckbox),
                    BetSlipSelectionBoxSportIcon: Kt({
                        iconColor: e.palette.text.primary
                    }, t.BetSlipSelectionBoxSportIcon),
                    BetSlipRemoveSelectionButton: Kt(Kt({}, b.Wv), {}, {
                        iconWidth: 16,
                        iconHeight: 16,
                        borderColor: "unset",
                        borderWidth: 0,
                        color: "#222",
                        background: "unset",
                        paddingHorizontal: e.spacing(0),
                        paddingVertical: e.spacing(0),
                        borderRadius: e.shape.borderRadius
                    }, t.BetSlipRemoveSelectionButton),
                    BetSlipRemoveSelectionButtonHovered: Kt(Kt({}, b.HR), {}, {
                        color: "#222",
                        background: "unset"
                    }, t.BetSlipRemoveSelectionButtonHovered),
                    BetSlipBanker: Kt({
                        color: e.palette.common.black,
                        height: 16,
                        width: 16
                    }, t.BetSlipBanker),
                    BetSlipBankerSelected: Kt({
                        color: e.palette.common.black
                    }, t.BetSlipBankerSelected),
                    BetSlipOddChangeUp: Kt({
                        borderWidth: 1,
                        borderRadius: e.shape.borderRadius,
                        borderColor: e.palette.success.main,
                        background: e.palette.success.light,
                        color: e.palette.common.black,
                        iconColor: e.palette.success.main
                    }, t.BetSlipOddChangeUp),
                    BetSlipOddChangeDown: Kt({
                        borderWidth: 1,
                        borderRadius: e.shape.borderRadius,
                        borderColor: e.palette.error.main,
                        background: e.palette.error.light,
                        color: e.palette.common.black,
                        iconColor: e.palette.error.main
                    }, t.BetSlipOddChangeDown),
                    BetSlipSelectionBoxStartingPriceSwitch: Kt({
                        borderWidth: 0,
                        borderRadius: e.shape.borderRadius,
                        borderColor: "unset",
                        background: "#eef0f6",
                        paddingHorizontal: e.spacing(.25),
                        paddingVertical: e.spacing(.25),
                        spacing: e.spacing(.25),
                        color: void 0
                    }, t.BetSlipSelectionBoxStartingPriceSwitch),
                    BetSlipSelectionStartingPriceToggle: Kt({
                        borderWidth: 1,
                        borderRadius: e.shape.borderRadius,
                        borderColor: e.palette.primary.main,
                        background: "white",
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"],
                        paddingHorizontal: e.spacing(1),
                        paddingVertical: e.spacing(.25),
                        spacing: void 0
                    }, t.BetSlipSelectionStartingPriceToggle),
                    BetSlipSelectionBoxExpand: Kt({
                        paddingHorizontal: 8,
                        paddingVertical: 6,
                        background: e.palette.background.paper,
                        borderColor: "unset",
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 0,
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "13px"]
                    }, t.BetSlipSelectionBoxExpand),
                    BetSlipSelectionBoxExpandHovered: Kt({
                        color: e.palette.text.primary,
                        background: e.palette.grey.A100,
                        borderColor: "unset"
                    }, t.BetSlipSelectionBoxExpandHovered),
                    BetSlipSelectionBoxEventCode: Kt({
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        borderRadius: e.shape.borderRadius,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: e.spacing(.25),
                        background: e.palette.grey.A100,
                        color: e.palette.text.primary
                    }, t.BetSlipSelectionBoxEventCode),
                    BetSlipSelectionBoxCompetitorLogo: Kt({
                        borderRadius: 100,
                        background: e.palette.grey[50],
                        borderColor: e.palette.grey.A200,
                        borderWidth: 2,
                        iconWidth: 16,
                        iconHeight: 16
                    }, t.BetSlipSelectionBoxCompetitorLogo),
                    BetSlipSelectionBoxCompetitorLogoPlaceholder: Kt({
                        iconWidth: 7,
                        iconHeight: 8,
                        iconColor: e.palette.grey.A200
                    }, t.BetSlipSelectionBoxCompetitorLogoPlaceholder)
                }
            }
        },
        73421: (e, t, n) => {
            n.r(t), n.d(t, {
                BetSlip: () => _i,
                BetSlipHeader: () => wt,
                WBetSlip: () => Ui,
                WBetSlipPropsSchema: () => d,
                betSlipBetHistoryPreset: () => tn,
                betSlipBetReusePreset: () => Y,
                betSlipCustomMessagePreset: () => el,
                betSlipEmptyPreset: () => Be,
                betSlipHeaderPreset: () => Tt,
                betSlipMultipleBonusMessagePreset: () => il,
                betSlipOddsChangeActionPreset: () => so,
                betSlipPreset: () => Mi,
                betSlipSuggestionPreset: () => kl,
                betSlipTabsPreset: () => ue,
                betSlipTeaserPointsPreset: () => ul,
                betSlipTotalsPreset: () => gl,
                betSlipTotoCampaignsPreset: () => vl,
                betSlipTypeTabsPreset: () => He,
                betSlipViewTabsPreset: () => Ol,
                default: () => Gi
            });
            var o = n(14041),
                r = n(8145),
                i = n(5240),
                l = n(32808),
                a = n(96486),
                s = n(17266),
                c = n(69046),
                u = n(4626),
                p = n(15151),
                d = n(19694).Vl,
                y = n(31794),
                f = n(58999),
                g = n(17712),
                m = n(38089),
                b = n(21668),
                h = n(29265),
                S = n(31085),
                v = (0, m.vt)()((0, b.D)(function(e) {
                    return {
                        headerSize: 100,
                        setHeaderSize: function(t) {
                            e({
                                headerSize: t
                            })
                        }
                    }
                })),
                B = function(e) {
                    var t = e.children,
                        n = e.betSlipRef;
                    return (0, S.jsx)(r.I1.Provider, {
                        value: {
                            betSlipRef: n
                        },
                        children: t
                    })
                };

            function x(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return j(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? j(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var w = function(e) {
                    var t = e.ref,
                        n = (0, o.useContext)(r.I1).betSlipRef,
                        i = (0, l.fv)(l.qz.BetSlip).isOpen,
                        a = x(v((0, h.k)(function(e) {
                            return [e.headerSize, e.setHeaderSize]
                        })), 2),
                        s = a[0],
                        u = a[1],
                        p = (0, c.FU)(),
                        d = (0, c.DF)(),
                        y = p > 0 && d > 0;
                    return (0, o.useLayoutEffect)(function() {
                        if (t.current && null != n && n.current && i) {
                            var e, o, r = null === (e = t.current) || void 0 === e ? void 0 : e.getBoundingClientRect().y,
                                l = null === (o = n.current) || void 0 === o ? void 0 : o.getBoundingClientRect().y;
                            u(r - l)
                        }
                    }, [t, n, u, y, i]), {
                        headerSize: s
                    }
                },
                O = function(e) {
                    var t = e.isOpen,
                        n = e.showBetSlip,
                        i = (0, o.useRef)(!1),
                        l = (0, o.useContext)(r.rq).onBetSlipToggle;
                    (0, o.useEffect)(function() {
                        i.current && (t && !n || !t) && (null == l || l(!1)), t && n && (null == l || l(!0), i.current = !0)
                    }, [t, n, l])
                },
                C = function(e, t) {
                    (0, o.useEffect)(function() {
                        if (e) {
                            var n = t.current;
                            if (n) {
                                n.style.pointerEvents = "none";
                                var o = setTimeout(function() {
                                    t.current && (t.current.style.pointerEvents = "")
                                }, 100);
                                return function() {
                                    return clearTimeout(o)
                                }
                            }
                        }
                    }, [e, t])
                },
                P = function(e) {
                    return (0, o.useReducer)(function(e, t) {
                        return "boolean" == typeof t ? t : !e
                    }, e)
                },
                A = n(24662),
                T = n(59349),
                k = n(39303),
                I = A.Ay.div.withConfig({
                    displayName: "BetSlipstyled__BetSlipContainer",
                    componentId: "sc-awyof0-0"
                })(["overflow:auto;align-self:start;", ""], function(e) {
                    var t = e.theme.preset.BetSlip;
                    return (0, A.AH)(["background:", ";box-shadow:", ";", ""], null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow, T.se.getBorderStyles(t))
                }),
                H = (0, A.Ay)(k.Fc).withConfig({
                    displayName: "BetSlipstyled__BetSlipAlert",
                    componentId: "sc-awyof0-1"
                })(["min-height:auto;", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.BetSlipAlert,
                        r = n.Alert;
                    return (0, A.AH)(["", " gap:", ";", " ", ""], T.se.getPaddingStyles(null != o ? o : r), (0, T.o$)(null !== (t = null == o ? void 0 : o.spacing) && void 0 !== t ? t : 8), T.se.getTextStyles(o), T.se.getBorderRadiusStyle(null == o ? void 0 : o.borderRadius))
                }),
                _ = A.Ay.div.withConfig({
                    displayName: "BetSlipstyled__ClearAllButtonWrapper",
                    componentId: "sc-awyof0-2"
                })(["display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));", ""], function(e) {
                    var t = e.theme.preset.BetSlip;
                    return (0, A.AH)(["gap:", ";"], (0, T.o$)(null == t ? void 0 : t.spacing))
                }),
                N = n(37819),
                R = n(59599),
                E = n(93129),
                D = n(64968),
                M = n(19100),
                W = n(131),
                V = A.Ay.div.withConfig({
                    displayName: "BetSlipBetReusestyled__BetSlipBetReuseContainer",
                    componentId: "sc-hrkj7t-0"
                })(["display:grid;grid-row-gap:8px;", ""], function(e) {
                    var t = e.theme,
                        n = e.fitViewport,
                        o = e.offset,
                        r = t.preset,
                        i = r.BetSlip,
                        l = r.BetSlipViewTabSelected,
                        a = r.BetSlipHeader,
                        s = r.Overlay,
                        c = r.BetSlipBetReuse;
                    return (0, A.AH)(["background:", ";", " ", ""], null == i ? void 0 : i.background, T.se.getPaddingStyles(c), n && (0, W.ed)({
                        BetSlipViewTabSelected: l,
                        BetSlip: i,
                        BetSlipHeader: a,
                        Overlay: s,
                        offset: o
                    }))
                }),
                F = A.Ay.button.withConfig({
                    displayName: "BetSlipBetReusestyled__BetSlipBetReuseButton",
                    componentId: "sc-hrkj7t-1"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipBetReuseButton,
                        o = t.BetSlipBetReuseButtonHovered,
                        r = t.BetSlipBetReuseButtonDisabled;
                    return (0, A.AH)(["", ";"], T.se.getButtonStyles({
                        common: n,
                        hovered: o,
                        disabled: r
                    }))
                }),
                z = n(13983);

            function K(e) {
                return K = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, K(e)
            }

            function L(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function q(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? L(Object(n), !0).forEach(function(t) {
                        $(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : L(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function $(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != K(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != K(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == K(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var J = function(e) {
                var t = e.bet,
                    n = M.V.overlay.useWidgetOffset("WBetSlip"),
                    l = (0, o.useContext)(r.DJ).fitViewport,
                    a = (0, z.Ci)(),
                    s = (0, c.EN)();
                return (0, S.jsxs)(V, {
                    fitViewport: l,
                    offset: n,
                    children: [(0, S.jsx)(E.Pb, {
                        useBetsOverlay: !i.Xb,
                        bet: q(q({}, t), {}, {
                            isCancelAllowed: !1
                        }),
                        showOpenIndicator: !1,
                        isOpen: !0
                    }), (0, S.jsx)(F, {
                        onClick: function() {
                            return c.gD.reuseSelections({
                                widgetInfo: a
                            }), void c.gD.clear()
                        },
                        disabled: !s,
                        children: (0, S.jsx)(D.K, {
                            messageKey: "Re use selections"
                        })
                    })]
                })
            };

            function U(e) {
                return U = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, U(e)
            }

            function G(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function X(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? G(Object(n), !0).forEach(function(t) {
                        Q(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : G(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Q(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != U(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != U(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == U(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Y = function(e, t) {
                    return {
                        BetSlipBetReuseButton: X(X({}, T.Wv), {}, {
                            background: e.palette.secondary.main,
                            borderColor: e.palette.secondary.main,
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            color: e.palette.secondary.contrastText,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                            paddingHorizontal: e.spacing(1.5),
                            paddingVertical: e.spacing(1.5),
                            textTransform: "uppercase"
                        }, t.BetSlipBetReuseButton),
                        BetSlipBetReuseButtonHovered: X(X({}, T.HR), {}, {
                            background: e.palette.secondary.dark,
                            borderColor: e.palette.secondary.dark,
                            color: e.palette.secondary.contrastText
                        }, t.BetSlipBetReuseButtonHovered),
                        BetSlipBetReuseButtonDisabled: X({
                            background: e.palette.secondary.dark,
                            borderColor: e.palette.secondary.dark,
                            color: e.palette.grey.A100,
                            iconColor: void 0
                        }, t.BetSlipBetReuseButtonDisabled),
                        BetSlipBetReuse: X({
                            paddingHorizontal: e.spacing(2),
                            paddingVertical: e.spacing(2)
                        }, t.BetSlipBetReuse)
                    }
                },
                Z = n(17209),
                ee = A.Ay.button.withConfig({
                    displayName: "BetSlipTabsstyled__BetSlipTab",
                    componentId: "sc-zmvais-0"
                })(["cursor:pointer;touch-action:manipulation;width:100%;height:100%;", ""], function(e) {
                    var t = e.theme,
                        n = e.selected,
                        o = t.preset,
                        r = o.BetSlipTab,
                        i = o.BetSlipTabSelected,
                        l = o.BetSlipTabDisabled;
                    return (0, A.AH)(["", ";"], (0, W.k5)({
                        common: r,
                        selected: i,
                        disabled: l,
                        isSelected: n
                    }))
                }),
                te = A.Ay.div.withConfig({
                    displayName: "BetSlipTabsstyled__BetSlipTabsWrapper",
                    componentId: "sc-zmvais-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipTabsWrapper;
                    return (0, A.AH)(["background:", ";", ";"], null == t ? void 0 : t.background, T.se.getPaddingStyles(t))
                }),
                ne = (0, A.Ay)(W.tU).withConfig({
                    displayName: "BetSlipTabsstyled__BetSlipTabsContainer",
                    componentId: "sc-zmvais-2"
                })(["overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipTab,
                        o = t.BetSlip,
                        r = t.BetSlipTabs;
                    return (0, A.AH)(["background:", ";", ""], null == o ? void 0 : o.background, (0, W.qE)({
                        tabsContainer: r,
                        tab: n
                    }))
                });

            function oe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return re(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? re(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function re(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var ie = function() {
                var e = oe((0, c.Rz)(), 2),
                    t = e[0],
                    n = e[1],
                    o = (0, c.Q1)();
                return (0, S.jsx)(te, {
                    children: (0, S.jsx)(ne, {
                        fullWidth: !0,
                        selectedTab: null == o ? void 0 : o.findIndex(function(e) {
                            return e.betType === t
                        }),
                        children: o.map(function(e) {
                            var o = e.betType,
                                r = e.isDisabled;
                            return e.isVisible ? (0, S.jsx)(ee, {
                                selected: o === t,
                                disabled: r,
                                onClick: function() {
                                    return n(o)
                                },
                                children: (0, S.jsx)(D.K, {
                                    messageKey: (0, Z.q$)(o)
                                })
                            }, o) : null
                        })
                    })
                })
            };

            function le(e) {
                return le = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, le(e)
            }

            function ae(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function se(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ae(Object(n), !0).forEach(function(t) {
                        ce(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ae(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ce(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != le(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != le(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == le(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ue = function(e, t) {
                    return {
                        BetSlipTabsWrapper: se({
                            paddingVertical: "6px 12px",
                            paddingHorizontal: e.spacing(2),
                            background: e.palette.primary.main
                        }, t.BetSlipTabsWrapper),
                        BetSlipTabs: se({
                            borderWidth: 0,
                            borderColor: "unset",
                            background: e.palette.warning.light,
                            borderRadius: 1.5 * e.shape.borderRadius,
                            paddingVertical: e.spacing(.5),
                            paddingHorizontal: e.spacing(1),
                            spacing: void 0
                        }, t.BetSlipTabs),
                        BetSlipTab: se(se({}, T.TV), {}, {
                            borderRadius: 1.5 * e.shape.borderRadius,
                            borderWidth: 0,
                            borderColor: "unset",
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                            color: e.palette.text.secondary,
                            background: "transparent",
                            textTransform: "capitalize",
                            paddingHorizontal: 0,
                            paddingVertical: 8
                        }, t.BetSlipTab),
                        BetSlipTabSelected: se(se({}, T.ki), {}, {
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                            background: e.palette.primary.main,
                            color: e.palette.text.primary
                        }, t.BetSlipTabSelected),
                        BetSlipTabDisabled: se({
                            color: "rgba(0, 0, 0, 0.2)",
                            background: void 0
                        }, t.BetSlipTabDisabled)
                    }
                },
                pe = n(52554),
                de = A.Ay.input.withConfig({
                    displayName: "BetSlipEmptystyled__BetSlipReservationInput",
                    componentId: "sc-pltlxq-0"
                })(["outline:none;text-align:center;-webkit-appearance:none;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipReservationInput,
                        o = t.BetSlipReservationInputPlaceholder,
                        r = t.BetSlipReservationInputFocused;
                    return (0, A.AH)(["", " ", " background:", ";box-shadow:", ";color:", ";", " ", " ", "::placeholder{color:", ";}:focus{box-shadow:", ";background:", ";color:", ";border-color:", ";}", ""], T.se.getSizeStyles(n), T.se.getPaddingStyles(n), null == n ? void 0 : n.background, null == n ? void 0 : n.boxShadow, null == n ? void 0 : n.color, T.se.getClippedTextStyles(), T.se.getBorderStyles(n), T.se.getFontStyles(null == n ? void 0 : n.font), null == o ? void 0 : o.color, null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.background, null == r ? void 0 : r.color, null == r ? void 0 : r.borderColor, !i.CN && (0, A.AH)(["@media (hover:hover) and (pointer:fine){:hover{box-shadow:", ";background:", ";color:", ";border-color:", ";}}"], null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.background, null == r ? void 0 : r.color, null == r ? void 0 : r.borderColor))
                }),
                ye = A.Ay.div.withConfig({
                    displayName: "BetSlipEmptystyled__BetSlipEmptyContainer",
                    componentId: "sc-pltlxq-1"
                })(["display:grid;justify-items:center;", ""], function(e) {
                    var t = e.theme.preset.BetSlipEmpty;
                    return (0, A.AH)(["", " color:", ";grid-row-gap:", ";", ""], T.se.getPaddingStyles(t), null == t ? void 0 : t.color, (0, T.o$)(null == t ? void 0 : t.spacing), T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                fe = A.Ay.div.withConfig({
                    displayName: "BetSlipEmptystyled__BetSlipEmptyMessage",
                    componentId: "sc-pltlxq-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipEmpty;
                    return (0, A.AH)(["color:", ";", ""], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                ge = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipEmptystyled__BetSlipEmptyIcon",
                    componentId: "sc-pltlxq-3"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipEmpty;
                    return (0, A.AH)(["", " color:", ";"], T.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }), null == t ? void 0 : t.iconColor)
                }),
                me = function() {
                    var e = (0, Z.WD)().translate,
                        t = (0, c.y0)();
                    return (0, S.jsxs)(ye, {
                        children: [(0, S.jsx)(ge, {
                            iconName: "BetSlipEmptyPlaceholder"
                        }), (0, S.jsx)(fe, {
                            children: (0, S.jsx)(D.K, {
                                messageKey: "No selections in the betslip"
                            })
                        }), t ? (0, S.jsx)(de, {
                            placeholder: e("Enter Bet Reservation Code"),
                            onChange: function(e) {
                                return c.EW.findBet(e.target.value)
                            }
                        }) : null]
                    })
                };

            function be(e) {
                return be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, be(e)
            }

            function he(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Se(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? he(Object(n), !0).forEach(function(t) {
                        ve(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : he(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ve(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != be(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != be(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == be(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Be = function(e, t) {
                    return {
                        BetSlipReservationInput: Se(Se({}, T.cH), {}, {
                            background: "#E8E8E8",
                            borderColor: "#F3F3F4",
                            borderRadius: e.shape.borderRadius,
                            borderWidth: 1,
                            color: e.palette.common.black,
                            font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                            paddingHorizontal: e.spacing(),
                            paddingVertical: e.spacing(1.5),
                            width: void 0
                        }, t.BetSlipReservationInput),
                        BetSlipReservationInputPlaceholder: Se({
                            color: void 0
                        }, t.BetSlipReservationInputPlaceholder),
                        BetSlipReservationInputFocused: Se({
                            background: "white",
                            borderColor: e.palette.primary.main,
                            color: "currentColor"
                        }, t.BetSlipReservationInputFocused),
                        BetSlipEmpty: Se({
                            paddingHorizontal: e.spacing(2),
                            paddingVertical: e.spacing(3),
                            spacing: e.spacing(2),
                            font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                            color: e.palette.text.secondary,
                            iconWidth: 100,
                            iconHeight: 100,
                            iconColor: e.palette.text.secondary
                        }, t.BetSlipEmpty)
                    }
                },
                xe = A.Ay.button.withConfig({
                    displayName: "BetSlipTypeTabsstyled__BetSlipTypeTab",
                    componentId: "sc-1cyq654-0"
                })(["cursor:pointer;touch-action:manipulation;width:100%;", ""], function(e) {
                    var t = e.theme,
                        n = e.selected,
                        o = t.preset,
                        r = o.BetSlipTypeTab,
                        i = o.BetSlipTypeTabSelected,
                        l = o.BetSlipTypeTabDisabled;
                    return (0, A.AH)(["", ";"], (0, W.k5)({
                        common: r,
                        selected: i,
                        disabled: l,
                        isSelected: n
                    }))
                }),
                je = (0, A.Ay)(W.tU).withConfig({
                    displayName: "BetSlipTypeTabsstyled__BetSlipTypeTabsContainer",
                    componentId: "sc-1cyq654-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipTypeTabs,
                        o = t.BetSlipTypeTab;
                    return (0, A.AH)(["", " ", "{overflow-x:hidden;}"], (0, W.qE)({
                        tabsContainer: n,
                        tab: o
                    }), W.aW)
                }),
                we = A.Ay.div.withConfig({
                    displayName: "BetSlipTypeTabsstyled__BetSlipTypeTabsWrapper",
                    componentId: "sc-1cyq654-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipTypeTabsWrapper;
                    return (0, A.AH)(["background:", ";", ";"], null == t ? void 0 : t.background, T.se.getPaddingStyles(t))
                });

            function Oe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ce(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ce(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ce(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var Pe = function() {
                var e = Oe((0, c.Fh)(), 2),
                    t = e[0],
                    n = e[1],
                    o = c.MD.placement.useSnap().isLoading,
                    r = (0, c.FU)(),
                    i = (0, c.DF)(),
                    l = [{
                        id: f.Mt.Sport,
                        name: "Sport",
                        show: r > 0
                    }, {
                        id: f.Mt.Toto,
                        name: "Toto",
                        show: i > 0
                    }].filter(function(e) {
                        return e.show
                    });
                return l.length < 2 ? null : (0, S.jsx)(we, {
                    children: (0, S.jsx)(je, {
                        fullWidth: !0,
                        selectedTab: null == l ? void 0 : l.findIndex(function(e) {
                            return e.id === t
                        }),
                        children: l.map(function(e) {
                            return (0, S.jsx)(xe, {
                                selected: e.id === t,
                                disabled: o,
                                onClick: function() {
                                    return n(e.id)
                                },
                                children: (0, S.jsx)(D.K, {
                                    messageKey: e.name
                                })
                            }, e.id)
                        })
                    })
                })
            };

            function Ae(e) {
                return Ae = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ae(e)
            }

            function Te(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function ke(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Te(Object(n), !0).forEach(function(t) {
                        Ie(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Te(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Ie(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ae(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ae(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ae(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var He = function(e, t) {
                return {
                    BetSlipTypeTabsWrapper: ke({
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(2),
                        background: e.palette.primary.main
                    }, t.BetSlipTypeTabsWrapper),
                    BetSlipTypeTabs: ke({
                        borderWidth: 0,
                        borderColor: "unset",
                        background: e.palette.warning.light,
                        borderRadius: 1.5 * e.shape.borderRadius,
                        paddingVertical: e.spacing(.5),
                        paddingHorizontal: e.spacing(1)
                    }, t.BetSlipTypeTabs),
                    BetSlipTypeTab: ke(ke({}, T.TV), {}, {
                        borderRadius: 1.5 * e.shape.borderRadius,
                        borderWidth: 0,
                        borderColor: "unset",
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        color: e.palette.text.secondary,
                        background: "transparent",
                        textTransform: "capitalize",
                        paddingHorizontal: 0,
                        paddingVertical: 8
                    }, t.BetSlipTypeTab),
                    BetSlipTypeTabSelected: ke(ke({}, T.ki), {}, {
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        background: e.palette.primary.main,
                        color: e.palette.text.primary
                    }, t.BetSlipTypeTabSelected),
                    BetSlipTypeTabDisabled: ke({
                        color: "rgba(0, 0, 0, 0.2)",
                        background: void 0
                    }, t.BetSlipTypeTabDisabled)
                }
            };

            function _e(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ne(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ne(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ne(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var Re = function(e) {
                    var t = e.showTabs,
                        n = e.bets,
                        r = e.betToReuse,
                        i = e.reservationCode,
                        l = e.selections,
                        a = e.totoCampaigns,
                        s = e.sportContent,
                        u = e.totoContent,
                        p = _e((0, c.Fh)(), 1)[0],
                        d = c.MD.useSnap().showBetPlacementInfo,
                        y = n.filter(function(e) {
                            return e.status !== R.oQr.Open
                        });
                    return Boolean(0 !== n.length && (d || 0 !== y.length) || i) ? (0, S.jsx)(N.lN, {
                        bets: d ? n : y,
                        reservationCode: i
                    }) : r ? (0, S.jsx)(J, {
                        bet: r
                    }) : 0 !== l.length || 0 !== a.length ? (0, S.jsxs)(o.Fragment, {
                        children: [t ? (0, S.jsxs)(o.Fragment, {
                            children: [(0, S.jsx)(Pe, {}), p === f.Mt.Sport ? (0, S.jsx)(ie, {}) : null]
                        }) : null, p === f.Mt.Toto ? u() : s()]
                    }) : (0, S.jsx)(me, {})
                },
                Ee = n(40858),
                De = (0, A.Ay)(Ee.P.div).withConfig({
                    displayName: "BetSlipHeaderstyled__BetSlipHeaderContainer",
                    componentId: "sc-1ef7yo2-0"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:auto max-content;align-items:center;justify-content:space-between;cursor:auto;box-sizing:border-box;&[data-clickable='true']{cursor:pointer;}", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipHeader,
                        o = t.BetSlipViewTabSelected,
                        r = t.BetSlip;
                    return (0, A.AH)(["box-shadow:", ";background:", " padding-box;grid-column-gap:", ";", ";", ";", ";&[data-open='false']{", ";}"], null == n ? void 0 : n.boxShadow, null == n ? void 0 : n.background, (0, T.o$)(null == n ? void 0 : n.spacing), T.se.getPaddingStyles(n), T.se.getBorderStyles(n), T.se.getFontStyles(null == o ? void 0 : o.font), T.se.getBorderStyles(r))
                }),
                Me = A.Ay.div.withConfig({
                    displayName: "BetSlipHeaderstyled__BetSlipSelectionCount",
                    componentId: "sc-1ef7yo2-1"
                })(["display:flex;align-items:center;justify-content:center;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionCount;
                    return (0, A.AH)(["", " background:", ";color:", ";", " ", " ", ""], T.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, T.se.getBorderStyles(t), T.se.getFontStyles(null == t ? void 0 : t.font), T.se.getSizeStyles({
                        width: null == t ? void 0 : t.width,
                        height: null == t ? void 0 : t.height
                    }))
                }),
                We = (0, A.Ay)(W.QE).withConfig({
                    displayName: "BetSlipHeaderstyled__BetSlipOpenIndicator",
                    componentId: "sc-1ef7yo2-2"
                })(["grid-column-start:3;justify-self:end;", ""], function(e) {
                    var t = e.theme.preset.BetSlipHeaderOpenIndicator;
                    return (0, A.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                Ve = A.Ay.div.withConfig({
                    displayName: "BetSlipHeaderstyled__BetSlipHeaderButtonsContainer",
                    componentId: "sc-1ef7yo2-3"
                })(["display:flex;align-items:center;gap:16px;cursor:pointer;pointer-events:auto;", ""], function(e) {
                    var t = e.theme.preset.BetSlipViewTabSelected;
                    return (0, A.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                Fe = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipHeaderstyled__BetSlipHeaderButtonIcon",
                    componentId: "sc-1ef7yo2-4"
                })(["height:18px;"]),
                ze = n(72656),
                Ke = function(e) {
                    var t = e.children,
                        n = e.bets,
                        o = e.reservationCode,
                        r = e.isBetToReuse,
                        i = (0, Z.WD)().translate,
                        u = (0, a.cM)(),
                        p = u.enableBookPrint,
                        d = u.printBooking,
                        y = (0, a.jX)(),
                        g = (0, a.VL)(),
                        m = s.k.systemParameters.useData().isAutomatedPrintEnabled,
                        b = (0, l.fv)(l.qz.BetSlip).reset,
                        h = c.MD.placement.useSnap().isPending,
                        v = n.filter(function(e) {
                            return e.status === ze.oQ.Open
                        }).map(function(e) {
                            return e.id
                        }),
                        B = y.isBetSlipPrintingEnabled && (null == v ? void 0 : v.length) && !m,
                        x = Boolean(0 !== n.length || o);
                    return (0, S.jsxs)(Ve, {
                        children: [B ? (0, S.jsx)(Fe, {
                            iconName: "Print",
                            onClick: function(e) {
                                e.stopPropagation(), g({
                                    betPrintingType: f.$$.PrintCoupon,
                                    betIds: v
                                })
                            }
                        }) : null, p && o ? (0, S.jsx)(Fe, {
                            iconName: "Print",
                            onClick: function(e) {
                                e.stopPropagation(), d({
                                    title: i("Your code is"),
                                    code: o
                                })
                            }
                        }) : null, t, x && !h || r ? (0, S.jsx)(Fe, {
                            iconName: "Clear",
                            onClick: function(e) {
                                e.stopPropagation(), x && !h ? (c.MD.placement.clearBets(), c.EW.clear(), c.kg.clear(), b()) : c.gD.clear()
                            }
                        }) : null]
                    })
                },
                Le = (0, A.Ay)(Me).withConfig({
                    displayName: "BetSlipViewTabsstyled__BetSlipViewTabCount",
                    componentId: "sc-j87ilg-0"
                })(["display:flex;align-items:center;justify-content:center;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipViewTabCount,
                        o = t.BetSlipViewTabSelectedCount;
                    return (0, A.AH)(["", " ", " background:", ";color:", ";", " ", " box-shadow:", ";text-shadow:", ";&[data-selected='true']{background:", ";color:", ";box-shadow:", ";text-shadow:", ";", " ", "}"], T.se.getPaddingStyles(n), T.se.getSizeStyles({
                        width: null == n ? void 0 : n.width,
                        height: null == n ? void 0 : n.height
                    }), null == n ? void 0 : n.background, null == n ? void 0 : n.color, T.se.getBorderStyles(n), T.se.getFontStyles(null == n ? void 0 : n.font), null == n ? void 0 : n.boxShadow, null == n ? void 0 : n.textShadow, null == o ? void 0 : o.background, null == o ? void 0 : o.color, null == o ? void 0 : o.boxShadow, null == o ? void 0 : o.textShadow, T.se.getBorderStyles(o), T.se.getFontStyles(null == n ? void 0 : n.font))
                }),
                qe = A.Ay.button.withConfig({
                    displayName: "BetSlipViewTabsstyled__BetSlipViewTab",
                    componentId: "sc-j87ilg-1"
                })(["display:grid;grid-auto-flow:column;align-items:center;touch-action:manipulation;pointer-events:none;&[data-clickable='true']{pointer-events:auto;cursor:pointer;}", ""], function(e) {
                    var t = e.theme,
                        n = e.selected,
                        o = t.preset,
                        r = o.BetSlipViewTab,
                        i = o.BetSlipViewTabSelected;
                    return (0, A.AH)(["gap:", ";", ";"], (0, T.o$)(null == r ? void 0 : r.spacing), (0, W.k5)({
                        common: r,
                        selected: i,
                        isSelected: n
                    }))
                }),
                $e = A.Ay.div.withConfig({
                    displayName: "BetSlipViewTabsstyled__BetSlipViewTabsContainer",
                    componentId: "sc-j87ilg-2"
                })(["display:flex;align-items:center;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.BetSlipViewTabs;
                    return (0, A.AH)(["", " ", " gap:", ";"], T.se.getPaddingStyles(t), T.se.getBorderStyles(t), (0, T.o$)(null == t ? void 0 : t.spacing))
                }),
                Je = A.Ay.span.withConfig({
                    displayName: "BetSlipViewTabsstyled__BetSlipViewTabLabel",
                    componentId: "sc-j87ilg-3"
                })(["", ";", ""], T.se.getClippedTextStyles(), function(e) {
                    var t, n = e.theme.preset.BetSlipViewTab;
                    if ("italic" === (null == n || null === (t = n.font) || void 0 === t ? void 0 : t[2])) return (0, A.AH)(["padding-inline-end:2px"])
                });

            function Ue(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ge(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ge(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ge(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var Xe = function(e) {
                    var t = e.selectionCount,
                        n = e.totalOdds,
                        i = e.showMyBets,
                        l = Ue((0, c.aS)(), 2),
                        a = l[0],
                        u = l[1],
                        d = c.MD.placement.useSnap().isLoading,
                        y = (0, c.s2)(),
                        g = s.k.auth.useAccessToken(),
                        m = p.b.useCount(),
                        b = (0, o.useContext)(r.DJ),
                        h = b.myBetsEnabled,
                        v = b.showReceiptSelectionCount,
                        B = Boolean(i && h && g);
                    (0, o.useEffect)(function() {
                        B || f.Jj.MyBets !== a || u(f.Jj.BetSlip)
                    }, [B, a, u]);
                    var x = !y || v,
                        j = [{
                            id: f.Jj.BetSlip,
                            name: String(null != n ? n : "Betslip"),
                            show: !0,
                            count: x ? t : 0
                        }, {
                            id: f.Jj.MyBets,
                            name: "My Bets",
                            show: B,
                            count: m
                        }].filter(function(e) {
                            return e.show
                        });
                    return (0, S.jsx)($e, {
                        children: j.map(function(e) {
                            return (0, S.jsxs)(qe, {
                                "data-clickable": B,
                                selected: e.id === a,
                                disabled: d,
                                onClick: function(t) {
                                    t.stopPropagation(), u(e.id)
                                },
                                children: [(0, S.jsx)(Je, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: e.name
                                    })
                                }), e.count ? (0, S.jsx)(Le, {
                                    "data-selected": e.id === a,
                                    children: e.count
                                }) : null]
                            }, e.id)
                        })
                    })
                },
                Qe = n(77375),
                Ye = (0, A.Ay)(Me).withConfig({
                    displayName: "BetSlipHeaderVariant1styled__BetSlipHeaderSelectionCountBadge",
                    componentId: "sc-kkhij2-0"
                })(["--badge-width:15px;", " position:absolute;aspect-ratio:1;top:var(--badge-offset);right:var(--badge-offset);"], function(e) {
                    var t, n, o = e.theme,
                        r = e.containerHeight,
                        i = o.preset.BetSlipHeaderCompact;
                    return (t = null == i ? void 0 : i.borderRadius, (n = Array.isArray(t) ? t[1] : t) ? "string" != typeof n ? n : n.includes("%") ? Number(n.replace("%", "")) : Number(n.replace("px", "")) : 0) <= r / 4 ? (0, A.AH)(["--badge-offset:calc(0px - calc(var(--badge-width) / 2));"]) : (0, A.AH)(["--badge-offset:calc(0px + calc(var(--badge-width) / 6));"])
                }),
                Ze = A.Ay.div.withConfig({
                    displayName: "BetSlipHeaderVariant1styled__BetSlipHeaderLabel",
                    componentId: "sc-kkhij2-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipHeaderCompact;
                    return (0, A.AH)(["color:", ";text-transform:", ";", ";"], null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                et = (0, A.Ay)(Ze).withConfig({
                    displayName: "BetSlipHeaderVariant1styled__BetSlipHeaderTotalOdds",
                    componentId: "sc-kkhij2-2"
                })(["font-weight:400;font-size:12px;"]),
                tt = (0, A.Ay)(Ee.P.div).withConfig({
                    displayName: "BetSlipHeaderVariant1styled__BetSlipHeaderContainer",
                    componentId: "sc-kkhij2-3"
                })(["cursor:pointer;display:grid;justify-items:center;align-content:center;box-sizing:border-box;position:relative;", ""], function(e) {
                    var t = e.theme.preset.BetSlipHeaderCompact;
                    return (0, A.AH)(["height:", ";width:", ";box-shadow:", ";background:", ";gap:", ";", ";"], (0, T.o$)(null == t ? void 0 : t.height), (0, T.o$)(null == t ? void 0 : t.width), null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, (0, T.o$)(null == t ? void 0 : t.spacing), T.se.getBorderStyles(t))
                }),
                nt = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipHeaderVariant1styled__BetSlipIcon",
                    componentId: "sc-kkhij2-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipHeaderCompact;
                    return (0, A.AH)(["", ";color:", ";"], T.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }), null == t ? void 0 : t.iconColor)
                });

            function ot(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return rt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? rt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function rt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var it = (0, A.i7)(["0%{left:-75px;}100%{left:120%;}"]),
                lt = (0, A.i7)(["0%{opacity:0;}30%{opacity:0.12;}100%{opacity:0;}"]),
                at = (0, A.Ay)(Ee.P.div).withConfig({
                    displayName: "BetSlipHeaderVariant3styled__BetSlipHeaderContainer",
                    componentId: "sc-1feadyf-0"
                })(["display:flex;align-items:center;position:relative;overflow:hidden;cursor:auto;pointer-events:none;justify-content:space-between;&[data-clickable='true']{cursor:pointer;pointer-events:auto;}", ""], function(e) {
                    var t, n, o, r, i = e.theme.preset,
                        l = i.BetSlipHeader,
                        a = i.BetSlipViewTabSelected,
                        s = i.BetSlip,
                        c = i.BetSlipSelectionCount;
                    return (0, A.AH)(["background:", ";box-shadow:", ";color:", ";grid-column-gap:", ";text-transform:", ";", ";", ";", " &[data-animate='true']{&::before{animation:", " 0.7s ease forwards;}&::after{left:120%;animation:", " 0.7s ease forwards;}", "{animation:", " 0.7s ease;}}&::after{background:linear-gradient( to right,rgba(255,255,255,0.13) 0%,rgba(255,255,255,0.13) 77%,rgba(255,255,255,0.5) 92%,rgba(255,255,255,0.0) 100% );content:'';height:155px;left:-75px;position:absolute;opacity:0.7;top:-50px;transform:rotate(30deg);width:50px;z-index:100;}&::before{content:\"\";position:absolute;top:0;left:0;right:0;bottom:0;background-color:rgba(255,255,255);opacity:0;}"], null == l ? void 0 : l.background, null == l ? void 0 : l.boxShadow, null == a ? void 0 : a.color, (0, T.o$)(null == l ? void 0 : l.spacing), null == a ? void 0 : a.textTransform, T.se.getPaddingStyles(l), T.se.getBorderStyles(s), T.se.getFontStyles(null == a ? void 0 : a.font), lt, it, Me, (o = (0, T.o$)(null == c || null === (t = c.font) || void 0 === t ? void 0 : t[1]), r = (0, T.o$)(null == c || null === (n = c.font) || void 0 === n ? void 0 : n[4]), (0, A.i7)(["0%{font-size:", ";}50%{font-size:", ";}100%{font-size:", ";}"], o, r, o)))
                }),
                st = A.Ay.div.withConfig({
                    displayName: "BetSlipHeaderVariant3styled__BetSlipHeaderLabelContainer",
                    componentId: "sc-1feadyf-1"
                })(["display:flex;align-items:center;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.BetSlipViewTab;
                    return (0, A.AH)(["gap:", ";"], (0, T.o$)(null == t ? void 0 : t.spacing))
                }),
                ct = A.Ay.div.withConfig({
                    displayName: "BetSlipHeaderVariant3styled__BetSlipHeaderLabel",
                    componentId: "sc-1feadyf-2"
                })([""]),
                ut = A.Ay.div.withConfig({
                    displayName: "BetSlipHeaderVariant3styled__BetSlipHeaderTotalOdds",
                    componentId: "sc-1feadyf-3"
                })(["display:flex;justify-content:end;gap:4px;"]),
                pt = A.Ay.div.withConfig({
                    displayName: "BetSlipHeaderVariant3styled__BetSlipHeaderTotalOddsLabel",
                    componentId: "sc-1feadyf-4"
                })(["font-weight:400;font-size:12px;"]),
                dt = A.Ay.div.withConfig({
                    displayName: "BetSlipHeaderVariant3styled__BetSlipHeaderTotalOddsValue",
                    componentId: "sc-1feadyf-5"
                })(["font-size:12px;"]);

            function yt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ft(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ft(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ft(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }

            function gt(e) {
                return gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, gt(e)
            }

            function mt(e, t, n) {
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
            var bt = mt(mt(mt({}, f.lU.Default, function(e) {
                    var t = e.selectionCount,
                        n = e.isOpen,
                        o = e.toggle,
                        r = e.isEnabled,
                        i = e.bets,
                        l = e.reservationCode,
                        a = e.isBetToReuse,
                        s = e.totalOdds,
                        c = e.setReference,
                        u = e.useAnimation;
                    return (0, S.jsx)(Qe.rO, {
                        animationType: "shrink",
                        useAnimation: u,
                        children: (0, S.jsxs)(De, {
                            ref: c,
                            onClick: function() {
                                return o()
                            },
                            "data-clickable": r,
                            "data-open": n || !r,
                            children: [(0, S.jsx)(Xe, {
                                totalOdds: s,
                                showMyBets: n || !r,
                                selectionCount: t
                            }), (0, S.jsx)(Ke, {
                                bets: i,
                                reservationCode: l,
                                isBetToReuse: a,
                                children: r ? (0, S.jsx)(We, {
                                    isOpen: n
                                }) : null
                            })]
                        })
                    })
                }), f.lU.Compact, function(e) {
                    var t = e.selectionCount,
                        n = e.toggle,
                        i = e.setReference,
                        l = e.totalOdds,
                        a = ot((0, o.useState)(0), 2),
                        s = a[0],
                        c = a[1],
                        u = (0, o.useContext)(r.DJ).headerPosition,
                        p = M.V.options.useOptions("animationOptions").betSlipHeader;
                    return (0, S.jsx)(Qe.rO, {
                        animationType: "bubble",
                        useAnimation: p,
                        children: (0, S.jsxs)(tt, {
                            style: {
                                justifySelf: u
                            },
                            ref: function(e) {
                                i(e), e && e.clientHeight !== s && c(e.clientHeight)
                            },
                            onClick: function() {
                                return n()
                            },
                            children: [t > 0 ? (0, S.jsx)(Ye, {
                                containerHeight: s,
                                children: t
                            }) : null, l ? (0, S.jsx)(et, {
                                children: l
                            }) : (0, S.jsxs)(o.Fragment, {
                                children: [(0, S.jsx)(nt, {
                                    iconName: "BetslipCompact"
                                }), (0, S.jsx)(Ze, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "BetslipShort"
                                    })
                                })]
                            })]
                        })
                    })
                }), f.lU.WithAnimation, function(e) {
                    var t = e.selectionCount,
                        n = e.toggle,
                        r = e.isEnabled,
                        i = e.totalOdds,
                        l = (0, o.useRef)(0),
                        a = yt((0, o.useState)(!1), 2),
                        s = a[0],
                        c = a[1];
                    return (0, o.useEffect)(function() {
                        c(!0), l.current = window.setTimeout(function() {
                            c(!1), window.clearTimeout(l.current)
                        }, 1500)
                    }, [t]), (0, S.jsxs)(at, {
                        "data-animate": s,
                        "data-clickable": r,
                        onClick: function() {
                            return n()
                        },
                        children: [(0, S.jsxs)(st, {
                            children: [(0, S.jsx)(ct, {
                                children: (0, S.jsx)(D.K, {
                                    messageKey: "Betslip"
                                })
                            }), t > 0 ? (0, S.jsx)(Me, {
                                children: t
                            }) : null]
                        }), (0, S.jsxs)(st, {
                            children: [i ? (0, S.jsxs)(ut, {
                                children: [(0, S.jsx)(pt, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "Total odds"
                                    })
                                }), (0, S.jsx)(dt, {
                                    children: i
                                })]
                            }) : null, r ? (0, S.jsx)(We, {
                                isOpen: !1
                            }) : null]
                        })]
                    })
                }),
                ht = n(31348);

            function St(e) {
                return St = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, St(e)
            }
            var vt = ["variant", "showTotalOdds"];

            function Bt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function xt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Bt(Object(n), !0).forEach(function(t) {
                        jt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Bt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function jt(e, t, n) {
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
            var wt = function(e) {
                var t = e.variant,
                    n = e.showTotalOdds,
                    i = function(e, t) {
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
                    }(e, vt),
                    l = (0, o.useContext)(r.gI).variants,
                    a = (0, o.useMemo)(function() {
                        var e;
                        return bt[null !== (e = null != t ? t : null == l ? void 0 : l.BetSlipHeader) && void 0 !== e ? e : f.lU.Default]
                    }, [t, null == l ? void 0 : l.BetSlipHeader]),
                    u = function() {
                        var e = (0, c.ju)(),
                            t = s.k.useFormatActions().formatTotalOdds,
                            n = (0, o.useContext)(r.DJ).showHeaderTotalOdds && e.length > 0,
                            i = c.kg.getBetMarkets(e).map(function(e) {
                                var t;
                                return null === (t = e.odds) || void 0 === t ? void 0 : t.map(function(e) {
                                    var t = e.price;
                                    return null != t ? t : 1
                                }).sort()
                            }).reduce(function(e, t) {
                                return t ? e * t[t.length - 1] : e
                            }, 1);
                        return n ? t(i) : null
                    }();
                return (0, S.jsx)(o.Suspense, {
                    fallback: (0, S.jsx)("div", {}),
                    children: (0, S.jsx)(a, xt({
                        totalOdds: n ? u : null,
                        setReference: function(e) {
                            ht.W.methods.setBetSlipHeaderRef(e)
                        }
                    }, i))
                })
            };

            function Ot(e) {
                return Ot = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ot(e)
            }

            function Ct(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Pt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ct(Object(n), !0).forEach(function(t) {
                        At(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ct(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function At(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ot(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ot(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ot(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Tt = function(e, t) {
                    return {
                        BetSlipHeader: Pt({
                            borderColor: "unset",
                            borderWidth: 0,
                            borderRadius: 0,
                            paddingVertical: e.spacing(1.5),
                            paddingHorizontal: e.spacing(2),
                            spacing: e.spacing(),
                            background: e.palette.primary.main
                        }, t.BetSlipHeader),
                        BetSlipHeaderOpenIndicator: Pt({
                            color: e.palette.primary.contrastText
                        }, t.BetSlipHeaderOpenIndicator),
                        BetSlipHeaderCompact: Pt({
                            borderColor: "unset",
                            borderWidth: 0,
                            borderRadius: 34,
                            width: 56,
                            height: 56,
                            font: [e.typography.fontFamily, 10, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "14px"],
                            spacing: e.spacing(.25),
                            textTransform: "uppercase",
                            background: e.palette.primary.main,
                            color: e.palette.primary.contrastText,
                            iconColor: e.palette.primary.contrastText,
                            iconBackground: void 0,
                            iconWidth: 28,
                            iconHeight: 28
                        }, t.BetSlipHeaderCompact),
                        BetSlipHeaderCompactMobile: Pt({
                            borderColor: "unset",
                            borderWidth: 0,
                            borderRadius: "50%",
                            width: 56,
                            height: 56,
                            font: [e.typography.fontFamily, 10, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "14px"],
                            spacing: e.spacing(.25),
                            textTransform: "uppercase",
                            background: e.palette.primary.main,
                            color: e.palette.primary.contrastText,
                            iconColor: e.palette.primary.contrastText,
                            iconBackground: void 0,
                            iconWidth: 16,
                            iconHeight: 16
                        }, t.BetSlipHeaderCompactMobile)
                    }
                },
                kt = A.Ay.div.withConfig({
                    displayName: "BetSlipBetTypesstyled__BetSlipMain",
                    componentId: "sc-1ccyvb4-0"
                })(["display:grid;", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.BetSlip,
                        r = n.BetSlipMain;
                    return (0, A.AH)(["", ";gap:", ";padding-top:0;"], T.se.getPaddingStyles(null != r ? r : o), (0, T.o$)(null !== (t = null == r ? void 0 : r.spacing) && void 0 !== t ? t : 8))
                }),
                It = A.Ay.div.withConfig({
                    displayName: "BetSlipBetTypesstyled__BetSlipContainerBase",
                    componentId: "sc-1ccyvb4-1"
                })(["display:grid;overflow:auto;box-sizing:border-box;", ""], function(e) {
                    var t = e.theme,
                        n = e.fitViewport,
                        o = e.offset,
                        r = e.headerSize,
                        i = t.preset,
                        l = i.Overlay,
                        a = i.BetSlipViewTabSelected;
                    return (0, A.AH)(["", ""], n && (0, A.AH)(["overscroll-behavior:contain;", ""], (0, W.ed)({
                        BetSlip: void 0,
                        BetSlipHeader: void 0,
                        BetSlipViewTabSelected: a,
                        Overlay: l,
                        offset: o,
                        headerSize: r
                    })))
                }),
                Ht = (0, A.Ay)(It).withConfig({
                    displayName: "BetSlipBetTypesstyled__BetSlipBetTypeContainer",
                    componentId: "sc-1ccyvb4-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlip;
                    return (0, A.AH)(["", " grid-gap:", ";"], T.se.getPaddingStyles(t), (0, T.o$)(null == t ? void 0 : t.spacing))
                }),
                _t = (0, A.Ay)(Ht).withConfig({
                    displayName: "BetSlipBetTypesstyled__BetSlipBetTypeCompactContainer",
                    componentId: "sc-1ccyvb4-3"
                })(["padding:0;"]);

            function Nt(e) {
                return Nt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Nt(e)
            }

            function Rt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Et(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Rt(Object(n), !0).forEach(function(t) {
                        Dt(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Rt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Dt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Nt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Nt(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Nt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Mt = (0, A.Ay)(It).withConfig({
                    displayName: "BetSlipBetHistorystyled__BetSlipBetHistoryContainer",
                    componentId: "sc-bsl4cg-0"
                })(["display:grid;overflow:auto;", ""], function(e) {
                    var t = e.theme.preset.BetSlipBetHistory;
                    return (0, A.AH)(["", " background:", ";gap:", ";"], T.se.getPaddingStyles(t), null == t ? void 0 : t.background, (0, T.o$)(null == t ? void 0 : t.spacing))
                }),
                Wt = (0, A.Ay)(te).withConfig({
                    displayName: "BetSlipBetHistorystyled__BetSlipBetHistoryTabsWrapper",
                    componentId: "sc-bsl4cg-1"
                })([""]),
                Vt = (0, A.Ay)(ne).withConfig({
                    displayName: "BetSlipBetHistorystyled__BetSlipBetHistoryTabsContainer",
                    componentId: "sc-bsl4cg-2"
                })([""]),
                Ft = (0, A.Ay)(ee).withConfig({
                    displayName: "BetSlipBetHistorystyled__BetSlipBetHistoryTab",
                    componentId: "sc-bsl4cg-3"
                })(["display:grid;justify-content:center;"]),
                zt = A.Ay.button.withConfig({
                    displayName: "BetSlipBetHistorystyled__BetSlipBetHistoryShowMoreBetsButton",
                    componentId: "sc-bsl4cg-4"
                })(["width:100%;justify-self:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipBetHistoryShowMoreBetsButton,
                        o = t.BetSlipBetHistoryShowMoreBetsButtonHovered,
                        r = t.BetHistoryShowMoreButton,
                        i = t.BetHistoryShowMoreButtonHovered;
                    return (0, A.AH)(["", ""], T.se.getButtonStyles({
                        common: null != n ? n : r,
                        hovered: null != o ? o : i
                    }))
                }),
                Kt = A.Ay.div.withConfig({
                    displayName: "BetSlipBetHistorystyled__BetSlipBetHistoryBetsContainer",
                    componentId: "sc-bsl4cg-5"
                })(["display:grid;grid-template-columns:repeat(auto-fill,minmax(400px,1fr));&[data-resolution='", "']{grid-template-columns:minmax(200px,1fr);}", ""], f.Hw.Mobile, function(e) {
                    var t, n = e.theme.preset.BetSlipBetHistoryBets;
                    return (0, A.AH)(["grid-gap:", ""], (0, T.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 8))
                }),
                Lt = A.Ay.span.withConfig({
                    displayName: "BetSlipBetHistorystyled__HelperText",
                    componentId: "sc-bsl4cg-6"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipBetHistoryEmpty;
                    return (0, A.AH)(["", ";color:", ";"], T.se.getFontStyles(null == t ? void 0 : t.font), null == t ? void 0 : t.color)
                }),
                qt = (0, A.Ay)(function(e) {
                    return (0, S.jsx)(pe.Jg, Et(Et({}, e), {}, {
                        iconName: "HistoryPlaceholder"
                    }))
                }).withConfig({
                    displayName: "BetSlipBetHistorystyled__BetHistoryEmptyIcon",
                    componentId: "sc-bsl4cg-7"
                })(["", ""], function(e) {
                    var t, n, o = e.theme.preset.BetSlipBetHistoryEmptyIcon;
                    return (0, A.AH)(["", " color:", ";"], T.se.getSizeStyles({
                        width: null !== (t = null == o ? void 0 : o.iconWidth) && void 0 !== t ? t : 64,
                        height: null !== (n = null == o ? void 0 : o.iconHeight) && void 0 !== n ? n : 64
                    }), null == o ? void 0 : o.iconColor)
                }),
                $t = n(83633),
                Jt = function() {
                    var e = (0, o.useContext)(r.DJ).fitViewport,
                        t = M.V.overlay.useWidgetOffset("WBetSlip"),
                        n = (0, u.Kn)(),
                        i = (0, g.sg)(),
                        l = i.type,
                        a = i.ref,
                        s = n.useSnap(),
                        c = s.bets,
                        p = s.isLoading,
                        d = n.detail.useSnap().bet,
                        f = w({
                            ref: a
                        }).headerSize;
                    return (0, u.ao)(), (0, u.hp)(), (0, S.jsx)(Mt, {
                        headerSize: f,
                        ref: a,
                        offset: t,
                        fitViewport: e,
                        children: p ? (0, S.jsx)(y.em, {}) : (0, S.jsx)(E.um, {
                            type: l,
                            bets: c,
                            betDetails: d,
                            showChildrenOnEmpty: !0,
                            useBetsOverlay: !1,
                            emptyMessage: (0, S.jsxs)(S.Fragment, {
                                children: [(0, S.jsx)(qt, {}), (0, S.jsx)(Lt, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "You have no open bets"
                                    })
                                })]
                            }),
                            Container: Kt,
                            children: (0, S.jsx)(Ut, {})
                        })
                    })
                },
                Ut = function() {
                    var e = (0, z.tl)().widget,
                        t = (0, l.fv)(l.qz.BetSlip).toggle;
                    return (0, S.jsx)(zt, {
                        onClick: function() {
                            $t.Bt.emit("onBetHistoryButtonClick", {
                                widget: e
                            }), i.Xb && t(!1)
                        },
                        children: (0, S.jsx)(D.K, {
                            messageKey: "showMoreBets"
                        })
                    })
                },
                Gt = n(13087),
                Xt = function() {
                    var e = (0, u.Kn)(),
                        t = e.filters.useSnap().betHistoryView,
                        n = (0, c.Fj)(),
                        o = [{
                            id: f.jX.All,
                            name: "All"
                        }, {
                            id: f.jX.Live,
                            name: "Live"
                        }];
                    return n ? (0, S.jsx)(Wt, {
                        children: (0, S.jsx)(Vt, {
                            fullWidth: !0,
                            selectedTab: null == o ? void 0 : o.findIndex(function(e) {
                                return e.id === t
                            }),
                            children: o.map(function(n) {
                                return (0, S.jsx)(Ft, {
                                    selected: n.id === t,
                                    onClick: function() {
                                        e.filters.setBetHistoryView(n.id), e.clearAndFetch()
                                    },
                                    children: n.id === f.jX.Live ? (0, S.jsx)(Gt.mK, {}) : (0, S.jsx)(D.K, {
                                        messageKey: n.name
                                    })
                                }, n.id)
                            })
                        })
                    }) : null
                };

            function Qt(e) {
                return Qt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Qt(e)
            }

            function Yt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Zt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Yt(Object(n), !0).forEach(function(t) {
                        en(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Yt(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function en(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Qt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Qt(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Qt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var tn = function(e, t) {
                    return {
                        BetSlipBetHistory: Zt({
                            paddingHorizontal: e.spacing(1.5),
                            paddingVertical: e.spacing(1.5),
                            background: e.palette.background.default,
                            spacing: e.spacing(1)
                        }, t.BetSlipBetHistory),
                        BetSlipBetHistoryShowMoreBetsButton: Zt(Zt({}, T.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            borderRadius: e.shape.borderRadius,
                            background: e.palette.background.paper,
                            color: e.palette.text.primary,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                            paddingHorizontal: e.spacing(),
                            paddingVertical: e.spacing(),
                            textTransform: "uppercase"
                        }, t.BetSlipBetHistoryShowMoreBetsButton),
                        BetSlipBetHistoryShowMoreBetsButtonHovered: Zt({
                            background: e.palette.grey[300],
                            color: e.palette.text.primary
                        }, t.BetSlipBetHistoryShowMoreBetsButtonHovered),
                        BetSlipBetHistoryBets: Zt({
                            spacing: 8
                        }, t.BetSlipBetHistoryBets)
                    }
                },
                nn = n(29269),
                on = n(74331),
                rn = n(58453),
                ln = n(14534),
                an = n(66651),
                sn = (0, A.Ay)(W.eB.Header).withConfig({
                    displayName: "BetSlipTeaserPointsstyled__SelectedTeaserPoint",
                    componentId: "sc-84nhtg-0"
                })(["display:grid;grid-template-columns:1fr auto;user-select:none;align-items:center;text-align:start;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.TeaserPointSelected,
                        o = t.TeaserPoint;
                    return (0, A.AH)(["", ";", ";"], T.se.getButtonStyles({
                        common: n
                    }), T.se.getPaddingStyles(o))
                }),
                cn = (0, A.Ay)(W.eB.Options).withConfig({
                    displayName: "BetSlipTeaserPointsstyled__AvailableTeaserPoints",
                    componentId: "sc-84nhtg-1"
                })(["display:grid;z-index:2;box-sizing:border-box;", ""], function(e) {
                    var t = e.theme.preset.AvailableTeaserPoints;
                    return (0, A.AH)(["gap:", ";background:", ";", ";", ";box-shadow:", ";"], (0, T.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, T.se.getPaddingStyles(t), T.se.getBorderStyles(t), null == t ? void 0 : t.boxShadow)
                }),
                un = (0, A.Ay)(W.eB.Option).withConfig({
                    displayName: "BetSlipTeaserPointsstyled__AvailableTeaserPoint",
                    componentId: "sc-84nhtg-2"
                })(["cursor:pointer;text-align:start;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.TeaserPointHovered,
                        o = t.TeaserPoint;
                    return (0, A.AH)(["", ";"], T.se.getButtonStyles({
                        common: o,
                        hovered: n
                    }))
                });

            function pn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return dn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? dn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function dn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var yn = function() {
                    var e = (0, Z.WD)().translate,
                        t = (0, c.uE)(),
                        n = (0, c.Pk)(),
                        o = pn((0, c.Ai)(), 2),
                        r = o[0],
                        i = o[1],
                        l = n.filter(function(e) {
                            return e !== r
                        }),
                        a = function(n) {
                            return "".concat(t, " ").concat(e("Teams"), " ").concat(n, "pt ").concat(e("Teaser"))
                        };
                    return (0, S.jsxs)(W.eB, {
                        showOptions: 0 !== l.length,
                        children: [(0, S.jsx)(sn, {
                            children: a(r)
                        }), (0, S.jsx)(cn, {
                            children: l.slice().map(function(e) {
                                return (0, S.jsx)(un, {
                                    onClick: function() {
                                        return i(e)
                                    },
                                    children: a(e)
                                }, e)
                            })
                        })]
                    })
                },
                fn = A.Ay.div.withConfig({
                    displayName: "BetSlipTotalsstyled__BetSlipTotalsWrapper",
                    componentId: "sc-18pox11-0"
                })(["display:flex;flex-direction:column;", ""], function(e) {
                    var t = e.theme.preset.BetSlipTotals;
                    return (0, A.AH)(["", " gap:", ";background:", ";", ""], T.se.getPaddingStyles(t), (0, T.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background, T.se.getBorderStyles(t))
                }),
                gn = A.Ay.div.withConfig({
                    displayName: "BetSlipTotalsstyled__TotalsContainerBase",
                    componentId: "sc-18pox11-1"
                })(["display:grid;align-items:center;grid-template-columns:2fr 1fr;", ""], function(e) {
                    var t = e.theme.preset.BetSlipTotals;
                    return (0, A.AH)(["grid-gap:", ";color:", ";", ""], (0, T.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                mn = A.Ay.span.withConfig({
                    displayName: "BetSlipTotalsstyled__TotalsLabel",
                    componentId: "sc-18pox11-2"
                })([""]),
                bn = A.Ay.span.withConfig({
                    displayName: "BetSlipTotalsstyled__TotalsValue",
                    componentId: "sc-18pox11-3"
                })(["text-align:end;align-self:center;", ""], function(e) {
                    var t = e.theme.preset.BetSlipTotalsValue;
                    return (0, A.AH)(["color:", ";", ""], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                hn = A.Ay.div.withConfig({
                    displayName: "BetSlipTotalsstyled__TotalsDivider",
                    componentId: "sc-18pox11-4"
                })(["grid-column:1 / 3;", ""], function(e) {
                    var t = e.theme.preset.BetSlipTotalsDivider;
                    return (0, A.AH)(["", " background:", ";"], T.se.getSizeStyles(t), null == t ? void 0 : t.background)
                }),
                Sn = A.Ay.div.withConfig({
                    displayName: "BetSlipTotalsstyled__BetSlipButtonsWrapper",
                    componentId: "sc-18pox11-5"
                })(["grid-column:1 / 3;"]),
                vn = A.Ay.span.withConfig({
                    displayName: "BetSlipTotalsstyled__TotalWinLabel",
                    componentId: "sc-18pox11-6"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipTotalsWinLabel;
                    return (0, A.AH)(["color:", ";", ""], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Bn = A.Ay.span.withConfig({
                    displayName: "BetSlipTotalsstyled__TotalPreBoostWinValue",
                    componentId: "sc-18pox11-7"
                })(["text-decoration:line-through;", ""], function(e) {
                    var t = e.theme.preset.BetSlipTotalsWinLabel;
                    return (0, A.AH)(["color:", ";", ""], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                xn = A.Ay.span.withConfig({
                    displayName: "BetSlipTotalsstyled__TotalBoostWinValue",
                    componentId: "sc-18pox11-8"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipBoostValue;
                    return (0, A.AH)(["", " background:", ";color:", ";", " ", ""], T.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, T.se.getBorderStyles(t), T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                jn = A.Ay.span.withConfig({
                    displayName: "BetSlipTotalsstyled__TotalWinValueContainer",
                    componentId: "sc-18pox11-9"
                })(["align-self:center;display:flex;gap:4px;justify-content:right;align-items:center;"]),
                wn = A.Ay.span.withConfig({
                    displayName: "BetSlipTotalsstyled__TotalWinValue",
                    componentId: "sc-18pox11-10"
                })(["text-align:end;align-self:center;", ""], function(e) {
                    var t = e.theme.preset.BetSlipTotalsWinValue;
                    return (0, A.AH)(["color:", ";", ""], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                On = (0, A.Ay)(bn).withConfig({
                    displayName: "BetSlipTotalsstyled__TotalBonusValue",
                    componentId: "sc-18pox11-11"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:max-content max-content;grid-column-gap:8px;align-items:center;justify-self:end;"]),
                Cn = n(25923),
                Pn = n(23730),
                An = function(e) {
                    var t = e.betType,
                        n = s.k.useFormatActions().formatTotalOdds,
                        r = (0, c.i)(t),
                        i = (0, c.r4)(),
                        l = (0, c.$e)();
                    return (0, S.jsxs)(o.Fragment, {
                        children: [
                            [ze.b1.Multiple, ze.b1.Teaser].includes(t) && null != r && r.MaxOdds ? (0, S.jsxs)(o.Fragment, {
                                children: [(0, S.jsx)(mn, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "Total odds"
                                    })
                                }), (0, S.jsx)(bn, {
                                    children: (null == r ? void 0 : r.MaxOdds) && n(null == r ? void 0 : r.MaxOdds)
                                })]
                            }) : null, t === ze.b1.System && (0, S.jsxs)(o.Fragment, {
                                children: [(0, S.jsx)(mn, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "Number of bets"
                                    })
                                }), (0, S.jsx)(bn, {
                                    children: i
                                })]
                            }), (0, S.jsx)(mn, {
                                children: (0, S.jsx)(D.K, {
                                    messageKey: "Total stake"
                                })
                            }), (0, S.jsx)(bn, {
                                children: r && (0, S.jsx)(Pn.a, {
                                    value: r.TotalStake
                                })
                            }), null != r && r.StakePercent ? (0, S.jsxs)(o.Fragment, {
                                children: [(0, S.jsx)(mn, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "Stake tax",
                                        values: [null == r ? void 0 : r.StakePercent]
                                    })
                                }), (0, S.jsx)(bn, {
                                    children: r && (0, S.jsx)(Pn.a, {
                                        value: r.TaxedStake
                                    })
                                }), (0, S.jsx)(mn, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "Final stake"
                                    })
                                }), (0, S.jsx)(bn, {
                                    children: r && (0, S.jsx)(Pn.a, {
                                        value: r.FinalStake
                                    })
                                })]
                            }) : null, t === ze.b1.System && null != r && r.MinWin ? (0, S.jsxs)(o.Fragment, {
                                children: [(0, S.jsx)(mn, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "Min win"
                                    })
                                }), (0, S.jsx)(bn, {
                                    children: (0, S.jsx)(Pn.a, {
                                        value: r.MinWin
                                    })
                                })]
                            }) : null, null != r && r.TotalPotentialWin ? (0, S.jsx)(hn, {}) : null, null != r && r.MaxBonus ? (0, S.jsxs)(o.Fragment, {
                                children: [(0, S.jsx)(mn, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "Extra Winnings"
                                    })
                                }), (0, S.jsxs)(On, {
                                    children: [(0, S.jsx)(Cn.Vo, {
                                        showMax: Boolean((null == l ? void 0 : l.maxExtraWinnings) && (null == r ? void 0 : r.MaxBonus) && l.maxExtraWinnings <= r.MaxBonus)
                                    }), (0, S.jsx)(Pn.a, {
                                        value: r.MaxBonus
                                    })]
                                })]
                            }) : null, null != r && r.TotalPotentialWin ? (0, S.jsxs)(o.Fragment, {
                                children: [(0, S.jsx)(vn, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: null != r && r.TaxedWinnings ? "Winnings before fee" : "Total win"
                                    })
                                }), null != r && r.TotalPreBoostedWin ? (0, S.jsxs)(jn, {
                                    children: [(0, S.jsx)(Bn, {
                                        children: (0, S.jsx)(Pn.a, {
                                            value: r.TotalPreBoostedWin
                                        })
                                    }), (0, S.jsx)(xn, {
                                        children: r && (0, S.jsx)(Pn.a, {
                                            value: r.TotalPotentialWin
                                        })
                                    })]
                                }) : (0, S.jsx)(wn, {
                                    children: r && (0, S.jsx)(Pn.a, {
                                        value: r.TotalPotentialWin
                                    })
                                })]
                            }) : null, null != r && r.TaxedWinnings ? (0, S.jsxs)(o.Fragment, {
                                children: [(0, S.jsx)(vn, {
                                    children: r.WinningsPercent ? (0, S.jsx)(D.K, {
                                        messageKey: "Fee",
                                        values: [r.WinningsPercent]
                                    }) : (0, S.jsx)(D.K, {
                                        messageKey: "clearFee"
                                    })
                                }), (0, S.jsx)(wn, {
                                    children: r && (0, S.jsx)(Pn.a, {
                                        value: r.TaxedWinnings
                                    })
                                }), (0, S.jsx)(vn, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "Total win"
                                    })
                                }), (0, S.jsx)(wn, {
                                    children: r && (0, S.jsx)(Pn.a, {
                                        value: r.FinalWinnings
                                    })
                                })]
                            }) : null
                        ]
                    })
                },
                Tn = (0, A.Ay)(gn).withConfig({
                    displayName: "BetSlipTotalsVariant0styled__TotalsContainer",
                    componentId: "sc-1exmyg1-0"
                })([""]),
                kn = A.Ay.div.withConfig({
                    displayName: "BetSlipTotalsVariant1styled__TotalsContainer",
                    componentId: "sc-1kau2fv-0"
                })(["display:grid;gap:8px;"]),
                In = A.Ay.div.withConfig({
                    displayName: "BetSlipTotalsVariant1styled__TotalsButtonWrapper",
                    componentId: "sc-1kau2fv-1"
                })(["display:grid;grid-template-columns:1fr auto;gap:8px;"]),
                Hn = (0, A.Ay)(gn).withConfig({
                    displayName: "BetSlipTotalsVariant1styled__TotalsWrapper",
                    componentId: "sc-1kau2fv-2"
                })([""]);

            function _n(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Nn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Nn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Nn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var Rn = (0, A.Ay)(gn).withConfig({
                    displayName: "BetSlipTotalsVariant2styled__TotalsContainer",
                    componentId: "sc-74lzuo-0"
                })([""]),
                En = A.Ay.div.withConfig({
                    displayName: "BetSlipTotalsVariant3styled__TotalsContainer",
                    componentId: "sc-qdgh18-0"
                })(["display:grid;gap:8px;"]),
                Dn = A.Ay.div.withConfig({
                    displayName: "BetSlipTotalsVariant3styled__TotalsButtonWrapper",
                    componentId: "sc-qdgh18-1"
                })(["display:grid;grid-template-columns:1fr auto;gap:8px;"]),
                Mn = (0, A.Ay)(gn).withConfig({
                    displayName: "BetSlipTotalsVariant3styled__TotalsWrapper",
                    componentId: "sc-qdgh18-2"
                })([""]);

            function Wn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Vn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Vn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Vn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }

            function Fn(e) {
                return Fn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Fn(e)
            }

            function zn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Fn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Fn(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Fn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Kn = zn(zn(zn(zn({}, f.gM.Default, function(e) {
                var t = e.betType;
                return (0, S.jsxs)(Tn, {
                    children: [(0, S.jsx)(An, {
                        betType: t
                    }), (0, S.jsx)(Sn, {
                        children: (0, S.jsx)(ln.tP, {
                            showTotals: !1,
                            betType: t
                        })
                    })]
                })
            }), f.gM.Compact, function(e) {
                var t = e.betType,
                    n = _n(P(!1), 2),
                    o = n[0],
                    r = n[1];
                return (0, S.jsxs)(kn, {
                    children: [(0, S.jsxs)(In, {
                        children: [(0, S.jsx)(ln.tP, {
                            showTotals: !0,
                            betType: t
                        }), (0, S.jsx)(ln.s_, {
                            onClick: function() {
                                return r()
                            },
                            children: (0, S.jsx)(W.QE, {
                                isOpen: o
                            })
                        })]
                    }), o ? (0, S.jsx)(Hn, {
                        children: (0, S.jsx)(An, {
                            betType: t
                        })
                    }) : null]
                })
            }), f.gM.Toto, function(e) {
                var t = e.campaigns,
                    n = (0, c.DZ)(),
                    o = n.totalStake,
                    r = n.totalWin,
                    i = 0 !== t.length ? t[0].toto.currencySign : "",
                    l = t.every(function(e) {
                        return e.toto.currencySign === i
                    });
                return (0, S.jsxs)(Rn, {
                    children: [(0, S.jsx)(mn, {
                        children: (0, S.jsx)(D.K, {
                            messageKey: "Total stake"
                        })
                    }), (0, S.jsx)(bn, {
                        children: (0, S.jsx)(Pn.A, {
                            value: o,
                            currencySign: l ? i : ""
                        })
                    }), r ? (0, S.jsx)(hn, {}) : null, (0, S.jsx)(vn, {
                        children: (0, S.jsx)(D.K, {
                            messageKey: "Total win"
                        })
                    }), (0, S.jsx)(wn, {
                        children: (0, S.jsx)(Pn.A, {
                            value: r,
                            currencySign: l ? i : ""
                        })
                    }), (0, S.jsx)(Sn, {
                        children: (0, S.jsx)(ln.Tw, {})
                    })]
                })
            }), f.gM.TotoCompact, function(e) {
                var t = e.campaigns,
                    n = (0, c.DZ)(),
                    o = n.totalStake,
                    r = n.totalWin,
                    i = 0 !== t.length ? t[0].toto.currencySign : "",
                    l = t.every(function(e) {
                        return e.toto.currencySign === i
                    }),
                    a = Wn(P(!1), 2),
                    s = a[0],
                    u = a[1];
                return (0, S.jsxs)(En, {
                    children: [(0, S.jsxs)(Dn, {
                        children: [(0, S.jsx)(ln.Tw, {}), (0, S.jsx)(ln.s_, {
                            onClick: function() {
                                return u()
                            },
                            children: (0, S.jsx)(W.QE, {
                                isOpen: s
                            })
                        })]
                    }), s ? (0, S.jsxs)(Mn, {
                        children: [(0, S.jsx)(mn, {
                            children: (0, S.jsx)(D.K, {
                                messageKey: "Total stake"
                            })
                        }), (0, S.jsx)(bn, {
                            children: (0, S.jsx)(Pn.A, {
                                value: o,
                                currencySign: l ? i : ""
                            })
                        }), r ? (0, S.jsx)(hn, {}) : null, (0, S.jsx)(vn, {
                            children: (0, S.jsx)(D.K, {
                                messageKey: "Total win"
                            })
                        }), (0, S.jsx)(wn, {
                            children: (0, S.jsx)(Pn.A, {
                                value: r,
                                currencySign: l ? i : ""
                            })
                        })]
                    }) : null]
                })
            });

            function Ln(e) {
                return Ln = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ln(e)
            }
            var qn = ["variant"];

            function $n(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Jn(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? $n(Object(n), !0).forEach(function(t) {
                        Un(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $n(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Un(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ln(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ln(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ln(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Gn = function(e) {
                    var t = e.variant,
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
                        }(e, qn),
                        r = (0, o.useMemo)(function() {
                            return Kn[t]
                        }, [t]);
                    return (0, S.jsx)(o.Suspense, {
                        fallback: (0, S.jsx)("div", {}),
                        children: (0, S.jsxs)(fn, {
                            children: [(0, S.jsx)(E._1, {
                                type: "totals"
                            }), (0, S.jsx)(r, Jn({}, n))]
                        })
                    })
                },
                Xn = A.Ay.span.withConfig({
                    displayName: "BetSlipOddsChangeActionstyled__SelectedOddsChangeAction",
                    componentId: "sc-187fdsa-0"
                })(["text-align:start;", ""], T.se.getClippedTextStyles()),
                Qn = (0, A.Ay)(W.eB.Options).withConfig({
                    displayName: "BetSlipOddsChangeActionstyled__AvailableActions",
                    componentId: "sc-187fdsa-1"
                })(["display:grid;gap:1px;z-index:12;box-sizing:border-box;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.BetSlipOddsChangeActionOptions;
                    return (0, A.AH)(["background:", ";box-shadow:", ";", ";"], null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow, T.se.getBorderStyles(t))
                }),
                Yn = (0, A.Ay)(W.eB.Option).withConfig({
                    displayName: "BetSlipOddsChangeActionstyled__OddsChangeActionButton",
                    componentId: "sc-187fdsa-2"
                })(["cursor:pointer;justify-content:start;text-align:start;:disabled{filter:opacity(0.5);cursor:not-allowed;pointer-events:none;}", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipOddsChangeActionButton,
                        o = t.BetSlipOddsChangeActionButtonHovered;
                    return (0, A.AH)(["", ";border:0;border-radius:0;"], T.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                Zn = (0, A.Ay)(W.eB.Header).withConfig({
                    displayName: "BetSlipOddsChangeActionstyled__OddsChangeActionHeader",
                    componentId: "sc-187fdsa-3"
                })(["display:grid;grid-template-columns:auto 1fr;gap:8px;align-items:center;cursor:pointer;justify-content:start;text-align:start;:disabled{filter:opacity(0.5);cursor:not-allowed;pointer-events:none;}", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipOddsChangeActionButton,
                        o = t.BetSlipOddsChangeActionButtonHovered;
                    return (0, A.AH)(["", ""], T.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                eo = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipOddsChangeActionstyled__SettingsIcon",
                    componentId: "sc-187fdsa-4"
                })(["width:18px;"]);

            function to(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return no(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? no(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function no(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var oo = function() {
                var e = s.k.systemParameters.useData().betAcceptance,
                    t = null == e ? void 0 : e.oddsChangeSettings,
                    n = to((0, c.ID)(), 2),
                    o = n[0],
                    r = n[1],
                    i = c.MD.placement.useSnap().isLoading,
                    l = (null != t ? t : []).filter(function(e) {
                        return e !== o
                    });
                return (0, S.jsxs)(W.eB, {
                    showOptions: 0 !== l.length,
                    disabled: i,
                    children: [(0, S.jsxs)(Zn, {
                        showOpenIndicator: !1,
                        children: [(0, S.jsx)(eo, {
                            iconName: "Settings"
                        }), (0, S.jsx)(Xn, {
                            children: (0, S.jsx)(D.K, {
                                messageKey: (0, Z.IM)(o)
                            })
                        })]
                    }), (0, S.jsx)(Qn, {
                        children: l.map(function(e) {
                            return (0, S.jsx)(Yn, {
                                onClick: function() {
                                    return r(e)
                                },
                                children: (0, S.jsx)(D.K, {
                                    messageKey: (0, Z.IM)(e)
                                })
                            }, e)
                        })
                    })]
                })
            };

            function ro(e) {
                return ro = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ro(e)
            }

            function io(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function lo(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? io(Object(n), !0).forEach(function(t) {
                        ao(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : io(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function ao(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ro(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != ro(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ro(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var so = function(e, t) {
                    return {
                        BetSlipOddsChangeActionOptions: lo({
                            background: e.palette.common.white,
                            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
                            borderWidth: 0,
                            borderRadius: 2 * e.shape.borderRadius,
                            borderColor: "unset"
                        }, t.BetSlipOddsChangeActionOptions),
                        BetSlipOddsChangeActionButton: lo(lo({}, T.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            borderRadius: 2 * e.shape.borderRadius,
                            background: e.palette.common.white,
                            color: e.palette.text.primary,
                            paddingHorizontal: e.spacing(2),
                            paddingVertical: e.spacing(),
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"]
                        }, t.BetSlipOddsChangeActionButton),
                        BetSlipOddsChangeActionButtonHovered: lo(lo({}, T.HR), {}, {
                            background: "rgba(0, 0, 0, 0.02)"
                        }, t.BetSlipOddsChangeActionButtonHovered)
                    }
                },
                co = A.Ay.div.withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__BetSlipMultipleBonusMessageContainer",
                    componentId: "sc-ao6739-0"
                })(["display:grid;gap:8px;grid-template-columns:auto 1fr;align-items:center;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.BetSlipMultipleBonusMessage;
                    return (0, A.AH)(["background:", ";", ";", ";"], null == t ? void 0 : t.background, T.se.getPaddingStyles(t), T.se.getBorderStyles(t))
                }),
                uo = (0, A.Ay)(co).withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__BetSlipMultipleBonusMessageCompleteContainer",
                    componentId: "sc-ao6739-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipMultipleBonusMessageComplete;
                    return (0, A.AH)(["background:", ";"], null == t ? void 0 : t.background)
                }),
                po = A.Ay.div.withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__BetSlipMultipleBonusMessageIconContainer",
                    componentId: "sc-ao6739-2"
                })(["display:flex;align-items:center;gap:4px;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipMultipleBonusMessage,
                        o = t.BetSlipMultipleBonusMessageComplete;
                    return (0, A.AH)(["color:", ";", ";"], null == o ? void 0 : o.color, T.se.getFontStyles(null == n ? void 0 : n.font))
                }),
                yo = A.Ay.div.withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__MultipleBonusMessage",
                    componentId: "sc-ao6739-3"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipMultipleBonusMessage;
                    return (0, A.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                fo = (0, A.Ay)(yo).withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__MultipleBonusMessageComplete",
                    componentId: "sc-ao6739-4"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipMultipleBonusMessageComplete;
                    return (0, A.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                go = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__BonusIcon",
                    componentId: "sc-ao6739-5"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipMultipleBonusMessage;
                    return (0, A.AH)(["", " color:", ";"], T.se.getSizeStyles({
                        height: null == t ? void 0 : t.iconHeight,
                        width: null == t ? void 0 : t.iconWidth
                    }), null == t ? void 0 : t.iconColor)
                }),
                mo = A.Ay.div.withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__BetSlipMultipleBonusMessageWrapper",
                    componentId: "sc-ao6739-6"
                })(["display:grid;gap:4px;grid-auto-flow:row;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBox;
                    return (0, A.AH)(["background:", ";", " ", ""], null == t ? void 0 : t.background, T.se.getPaddingStyles(t), T.se.getBorderStyles(t))
                }),
                bo = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__MaxBonusIcon",
                    componentId: "sc-ao6739-7"
                })(["", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipMultipleBonusMessage,
                        o = t.BetSlipMultipleBonusMessageComplete;
                    return (0, A.AH)(["", " color:", ";"], T.se.getSizeStyles({
                        height: null == n ? void 0 : n.iconHeight,
                        width: null == n ? void 0 : n.iconWidth
                    }), null == o ? void 0 : o.iconColor)
                }),
                ho = A.Ay.div.withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__ProgressBarWrapper",
                    componentId: "sc-ao6739-8"
                })(["overflow:hidden;"]),
                So = A.Ay.div.withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__ProgressBar",
                    componentId: "sc-ao6739-9"
                })(["align-items:end;overflow:hidden;", ""], function(e) {
                    var t = e.theme.preset.BetSlipMultipleBonusProgressBar;
                    return (0, A.AH)(["background:", ";", ";", ";"], null == t ? void 0 : t.background, T.se.getBorderStyles(t), T.se.getSizeStyles({
                        height: null == t ? void 0 : t.height
                    }))
                }),
                vo = (0, A.Ay)(Ee.P.div).withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__Shine",
                    componentId: "sc-ao6739-10"
                })(["position:absolute;top:0;left:0;height:100%;width:100%;background:linear-gradient( to right,rgba(255,255,255,0.33) 0%,rgba(255,255,255,0.33) 77%,rgba(255,255,255,0.7) 92%,rgba(255,255,255,0) 100% );z-index:3;"]),
                Bo = (0, A.Ay)(Ee.P.div).withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__ProgressFill",
                    componentId: "sc-ao6739-11"
                })(["width:0;height:100%;position:relative;z-index:2;", ""], function(e) {
                    var t = e.theme.preset.BetSlipMultipleBonusProgressBarFill;
                    return (0, A.AH)(["background:", ";", ";"], null == t ? void 0 : t.background, T.se.getBorderStyles(t))
                }),
                xo = (0, A.Ay)(Ee.P.div).withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__ProgressValue",
                    componentId: "sc-ao6739-12"
                })(["position:absolute;top:-20px;transform:translateX(-50%);white-space:nowrap;text-align:center;&[data-complete=true]{transform:translateX(0);}", ""], function(e) {
                    var t = e.theme.preset.BetSlipMultipleBonusProgressBarLabel;
                    return (0, A.AH)(["", ";", ";", ";background:", ";"], T.se.getTextStyles(t), T.se.getPaddingStyles(t), T.se.getBorderStyles(t), null == t ? void 0 : t.background)
                }),
                jo = (0, A.Ay)(Ee.P.div).withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__ProgressMax",
                    componentId: "sc-ao6739-13"
                })(["transition:all 0.2s ease-out;&[data-hide=true]{opacity:0;right:10px;}opacity:1;position:absolute;top:-20px;right:0;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipMultipleBonusProgressBar,
                        o = t.BetSlipMultipleBonusProgressBarLabel;
                    return (0, A.AH)(["", ";", ";"], T.se.getTextStyles(n), T.se.getPaddingStyles(o))
                }),
                wo = A.Ay.div.withConfig({
                    displayName: "BetSlipMultipleBonusMessagestyled__ProgressBarContainer",
                    componentId: "sc-ao6739-14"
                })(["position:relative;margin-top:20px;grid-column:1 / 3;display:grid;grid-template-columns:1fr max-content;align-items:center;"]),
                Oo = n(58769);

            function Co(e) {
                return Co = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Co(e)
            }

            function Po(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Ao(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Po(Object(n), !0).forEach(function(t) {
                        To(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Po(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function To(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Co(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Co(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Co(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ko(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Io(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Io(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Io(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var Ho = {
                    duration: .2,
                    ease: [.4, 0, .2, 1]
                },
                _o = function(e) {
                    var t = e.bonus,
                        n = (0, c.$e)(),
                        r = (0, o.useRef)(null),
                        l = (0, o.useRef)(null),
                        a = (0, o.useRef)(null),
                        s = ko((0, o.useState)(0), 2),
                        u = s[0],
                        p = s[1],
                        d = ko((0, o.useState)(100), 2),
                        y = d[0],
                        f = d[1];
                    if ((0, o.useEffect)(function() {
                            if (r.current && l.current && a.current && t) {
                                var e = r.current.getBoundingClientRect(),
                                    n = l.current.getBoundingClientRect(),
                                    o = a.current.getBoundingClientRect(),
                                    i = o.width * (m / b) + e.width / 2 + 4;
                                if (f((o.width - e.width) / o.width * 100), i > o.width - n.width) {
                                    var s = o.width - n.width - e.width / 2 - 4;
                                    p(s / o.width * 100)
                                } else p(m / b * 100)
                            }
                        }, [null == t ? void 0 : t.percent, null == t ? void 0 : t.count]), null == n || !n.bonuses || !t) return null;
                    var g = t.percent,
                        m = t.count,
                        b = n.bonuses[n.bonuses.length - 1].lowBound,
                        h = "".concat((0, i.LI)({
                            value: 100 * (n.bonuses[n.bonuses.length - 1].value - 1),
                            digits: 2,
                            method: Oo.HC.Round
                        }), "%"),
                        v = m / b * 100,
                        B = b <= m;
                    return (0, S.jsx)(ho, {
                        children: (0, S.jsxs)(wo, {
                            children: [(0, S.jsxs)(So, {
                                ref: a,
                                children: [(0, S.jsx)(vo, {
                                    initial: {
                                        x: "-100%"
                                    },
                                    animate: {
                                        x: "100%"
                                    },
                                    transition: {
                                        duration: .6,
                                        ease: "linear"
                                    }
                                }, g), (0, S.jsx)(Bo, {
                                    animate: {
                                        width: "".concat(v, "%")
                                    },
                                    transition: Ao({}, Ho)
                                })]
                            }), (0, S.jsx)(xo, {
                                ref: r,
                                animate: B ? {
                                    left: "".concat(y, "%"),
                                    transform: "translateX(0)"
                                } : {
                                    left: "".concat(u, "%"),
                                    transform: "translateX(-50%)"
                                },
                                "data-complete": B,
                                transition: Ao({}, Ho),
                                children: "".concat(g, "%")
                            }), (0, S.jsx)(jo, {
                                ref: l,
                                "data-hide": B,
                                children: h
                            })]
                        })
                    })
                },
                No = function(e) {
                    var t = e.betType,
                        n = e.selectionCount,
                        o = (0, c.j2)(),
                        r = (0, c.cP)(),
                        i = r.showMultipleBonusMessage,
                        l = r.showMultipleBonusBar;
                    if (!o || !i && !l) return null;
                    var a = o.isMaxBonusLimit || o.isMaxBonusPercent,
                        s = i && (t === ze.b1.Multiple || t === ze.b1.Single && n < 2) && (o.nextBonus || a),
                        u = l && t === ze.b1.Multiple && o.currentBonus && !o.isMaxBonusLimit;
                    return s || u ? (0, S.jsxs)(mo, {
                        children: [s ? (0, S.jsx)(Ro, {
                            isMaxBonusPercent: o.isMaxBonusPercent,
                            isMaxBonusLimit: o.isMaxBonusLimit,
                            bonus: o.nextBonus
                        }) : null, u ? (0, S.jsx)(_o, {
                            bonus: o.currentBonus
                        }) : null]
                    }) : null
                },
                Ro = function(e) {
                    var t = e.isMaxBonusPercent,
                        n = e.isMaxBonusLimit,
                        o = e.bonus,
                        r = s.k.useFormatActions().formatOdd;
                    if (n) return (0, S.jsxs)(uo, {
                        children: [(0, S.jsxs)(po, {
                            children: [(0, S.jsx)(bo, {
                                iconName: "Gift"
                            }), (0, S.jsx)(D.K, {
                                messageKey: "Max"
                            })]
                        }), (0, S.jsx)(fo, {
                            children: (0, S.jsx)(D.K, {
                                messageKey: "multipleMaxBonusLimitMessage"
                            })
                        })]
                    });
                    if (t) return (0, S.jsxs)(uo, {
                        children: [(0, S.jsx)(bo, {
                            iconName: "Gift"
                        }), (0, S.jsx)(fo, {
                            children: (0, S.jsx)(D.K, {
                                messageKey: "multipleMaxBonusPercentMessage"
                            })
                        })]
                    });
                    if (!o) return null;
                    var i = o.percent,
                        l = o.count,
                        a = o.minPrice;
                    return (0, S.jsxs)(co, {
                        children: [(0, S.jsx)(go, {
                            iconName: "Gift"
                        }), (0, S.jsx)(yo, {
                            children: (0, S.jsx)(D.K, {
                                messageKey: "Additional message for multiple bonuses",
                                values: [l, r(a), i]
                            })
                        })]
                    })
                },
                Eo = A.Ay.div.withConfig({
                    displayName: "BetSlipCustomMessagestyled__BetSlipCustomMessageContainer",
                    componentId: "sc-1aw4sb5-0"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipCustomMessage;
                    return (0, A.AH)(["color:", ";background:", ";gap:", ";", ";", ";", ";"], null == t ? void 0 : t.color, null == t ? void 0 : t.background, (0, T.o$)(null == t ? void 0 : t.spacing), T.se.getPaddingStyles(t), T.se.getBorderStyles(t), T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Do = function() {
                    var e = (0, c.JU)();
                    return e ? (0, S.jsx)(Eo, {
                        children: e
                    }) : null
                },
                Mo = n(90550),
                Wo = n(33220),
                Vo = n(35475),
                Fo = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionContainer",
                    componentId: "sc-d8vngq-0"
                })(["display:grid;grid-column:1 / -1;overflow:hidden;&[data-loading='true']{pointer-events:none;}", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestion;
                    return (0, A.AH)(["", ";", ";background:", ";box-shadow:", ";;gap:", ";"], T.se.getBorderStyles(t), T.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.boxShadow, (0, T.o$)(null == t ? void 0 : t.spacing))
                }),
                zo = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionHeader",
                    componentId: "sc-d8vngq-1"
                })(["display:grid;grid-template-columns:1fr max-content;user-select:none;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionHeader;
                    return (0, A.AH)(["", ";"], T.se.getTextStyles(t))
                }),
                Ko = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBox",
                    componentId: "sc-d8vngq-2"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionBox;
                    return (0, A.AH)(["", ";", ";gap:", ";background:", ";"], T.se.getPaddingStyles(t), T.se.getBorderStyles(t), (0, T.o$)(null == t ? void 0 : t.spacing), null == t ? void 0 : t.background)
                }),
                Lo = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipSuggestionstyled__IconReload",
                    componentId: "sc-d8vngq-3"
                })(["cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionHeader;
                    return (0, A.AH)(["", " color:", ";"], T.se.getSizeStyles({
                        height: null == t ? void 0 : t.iconHeight,
                        width: null == t ? void 0 : t.iconWidth
                    }), null == t ? void 0 : t.color)
                }),
                qo = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBoxInfo",
                    componentId: "sc-d8vngq-4"
                })(["display:flex;align-items:center;justify-content:space-between;"]),
                $o = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__LiveTimeWrapper",
                    componentId: "sc-d8vngq-5"
                })(["display:grid;grid-auto-flow:column;grid-gap:8px;align-items:center;grid-template-columns:max-content auto;"]),
                Jo = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBoxEvent",
                    componentId: "sc-d8vngq-6"
                })(["display:grid;grid-template-columns:max-content 1fr;align-items:center;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionBoxEvent;
                    return (0, A.AH)(["gap:", ";"], (0, T.o$)(null == t ? void 0 : t.spacing))
                }),
                Uo = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBoxEventName",
                    componentId: "sc-d8vngq-7"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionBoxEvent;
                    return (0, A.AH)(["word-break:break-word;", " ", ""], T.se.getTextStyles(t), T.se.getClippedMultiLineTextStyles())
                }),
                Go = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBoxEventDate",
                    componentId: "sc-d8vngq-8"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionBoxDate;
                    return (0, A.AH)(["", ""], T.se.getTextStyles(t))
                }),
                Xo = (0, A.Ay)(Vo.d5).withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBoxLiveTime",
                    componentId: "sc-d8vngq-9"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionBoxDate;
                    return (0, A.AH)(["", ""], T.se.getTextStyles(t))
                }),
                Qo = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBoxSelection",
                    componentId: "sc-d8vngq-10"
                })(["display:grid;gap:8px;grid-template-columns:1fr max-content;"]),
                Yo = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBoxSelectionContainer",
                    componentId: "sc-d8vngq-11"
                })(["display:grid;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionBoxSelection;
                    return (0, A.AH)(["gap:", ";"], (0, T.o$)(null == t ? void 0 : t.spacing))
                }),
                Zo = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBoxSelectionName",
                    componentId: "sc-d8vngq-12"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionBoxSelection;
                    return (0, A.AH)(["", " ", ""], T.se.getTextStyles(t), T.se.getClippedMultiLineTextStyles())
                }),
                er = A.Ay.div.withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionBoxMarketName",
                    componentId: "sc-d8vngq-13"
                })(["display:flex;align-items:center;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionBoxMarketName;
                    return (0, A.AH)(["", " ", ""], T.se.getTextStyles(t), T.se.getFadedTextStyles("rtl" === Mo.i.direction))
                }),
                tr = (0, A.Ay)(Wo.Z$).withConfig({
                    displayName: "BetSlipSuggestionstyled__BetSlipSuggestionSportIconWrapper",
                    componentId: "sc-d8vngq-14"
                })(["flex-shrink:0;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSuggestionBoxEvent;
                    return (0, Wo.D)(t)
                }),
                nr = n(41591),
                or = n(51357),
                rr = n(27322),
                ir = n(94135),
                lr = n(3105),
                ar = n(37498);

            function sr(e) {
                return sr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, sr(e)
            }

            function cr(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function ur(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? cr(Object(n), !0).forEach(function(t) {
                        pr(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : cr(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function pr(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != sr(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != sr(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == sr(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var dr = function(e) {
                var t, n = e.betType,
                    i = (0, o.useContext)(r.DJ).showSuggestions,
                    l = (0, lr.kk)().showLiveIndicator,
                    a = c.Hs.customHooks.useSuggestionType(),
                    s = (0, z.Ci)({
                        suggestionType: a
                    }),
                    u = c.Hs.hooks.useIsLoading(),
                    p = (0, o.useContext)(r.xu).onOddSelect,
                    d = c.Hs.customHooks.useCurrentSuggestion();
                if (n === ze.b1.Teaser || !i || !d) return null;
                var y = d.event,
                    g = d.odd,
                    m = d.market,
                    b = d.sport,
                    h = d.championship,
                    v = d.category,
                    B = d.competitors,
                    x = Boolean(null == y ? void 0 : y.liveTime),
                    j = (null !== (t = null == g ? void 0 : g.offers) && void 0 !== t ? t : []).filter(function(e) {
                        return [ir.p4R.EarlyPayout, ir.p4R.BoreDraw].includes(e.type)
                    });
                return (0, S.jsx)(ar.w, {
                    value: b,
                    children: (0, S.jsxs)(Fo, {
                        "data-loading": u,
                        children: [(0, S.jsxs)(zo, {
                            children: [(0, S.jsx)(D.K, {
                                messageKey: "betSlipSuggestionHeader"
                            }), (0, S.jsx)(Lo, {
                                iconName: "Undo",
                                onClick: function() {
                                    return c.Hs.methods.update()
                                }
                            })]
                        }), (0, S.jsxs)(Ko, {
                            children: [(0, S.jsxs)(qo, {
                                children: [x ? (0, S.jsxs)($o, {
                                    children: [l ? (0, S.jsx)(Gt.mK, {}) : null, (0, S.jsx)(Xo, {
                                        liveTime: y.liveTime,
                                        lst: y.lst,
                                        rtp: y.rtp,
                                        rt: y.rt
                                    })]
                                }) : (0, S.jsx)(Go, {
                                    children: (0, or.po)(y.startDate, f.nY.DayMonthTime)
                                }), (0, S.jsx)(rr.mZ, {
                                    offers: j
                                })]
                            }), (0, S.jsxs)(Jo, {
                                children: [(0, S.jsx)(tr, {
                                    children: (0, S.jsx)(Wo.kT, {
                                        iconName: null == b ? void 0 : b.iconName,
                                        sportId: null == b ? void 0 : b.id
                                    })
                                }), (0, S.jsx)(Uo, {
                                    children: null == y ? void 0 : y.name
                                })]
                            }), (0, S.jsxs)(Qo, {
                                children: [(0, S.jsxs)(Yo, {
                                    children: [(0, S.jsx)(Zo, {
                                        children: null == g ? void 0 : g.name
                                    }), (0, S.jsx)(er, {
                                        children: null == m ? void 0 : m.name
                                    })]
                                }), (0, S.jsx)(nr.Z9, {
                                    variant: f.TF.OddValueOnly,
                                    odd: g,
                                    onOddSelect: function(e, t) {
                                        if (e && m) {
                                            var n = {
                                                odd: e,
                                                event: y,
                                                sport: b,
                                                category: v,
                                                competitors: B,
                                                championship: h,
                                                market: m,
                                                widgetInfo: s
                                            };
                                            $t.Bt.emit("onOddSelected", {
                                                selection: n,
                                                options: t
                                            }), null == p || p(ur(ur({}, e), {}, {
                                                eventId: y.id,
                                                champId: null == h ? void 0 : h.id
                                            }))
                                        }
                                    }
                                }, null == g ? void 0 : g.id)]
                            })]
                        })]
                    })
                })
            };

            function yr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return fr(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fr(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function fr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var gr = A.Ay.div.withConfig({
                    displayName: "BetSlipCompactMultiplestyled__BetSlipCompactMultipleContainer",
                    componentId: "sc-1ayidr1-0"
                })(["display:grid;grid-template-columns:1fr 1fr;border:0;grid-row-gap:8px;", " ", "{grid-column:span 1;}", "{grid-template-columns:1fr max-content;padding:0;}", "{padding:0;}"], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipSelectionBoxMarketName,
                        o = t.BetSlipSelectionBox;
                    return (0, A.AH)(["", " background:", ";", ";padding-top:0;"], T.se.getFontStyles(null == n ? void 0 : n.font), null == o ? void 0 : o.background, T.se.getPaddingStyles(o))
                }, rn.aM, rn.cV, rn.g9),
                mr = (0, A.Ay)(rn.fS).withConfig({
                    displayName: "BetSlipCompactMultiplestyled__BetSlipCompactMultipleStakeInput",
                    componentId: "sc-1ayidr1-1"
                })(["width:auto;"]);

            function br(e) {
                return br = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, br(e)
            }

            function hr(e, t) {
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
                    t % 2 ? hr(Object(n), !0).forEach(function(t) {
                        vr(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : hr(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function vr(e, t, n) {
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

            function Br(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return xr(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xr(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function xr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var jr = function() {
                var e, t, n = Br((0, c.Nn)(), 2),
                    r = n[0],
                    i = n[1].setStakeFromInput,
                    l = (0, c.i)(ze.b1.Multiple),
                    a = (0, c.$e)(),
                    u = (0, c.ju)(),
                    p = s.k.useFormatActions().formatTotalOdds,
                    d = (0, c.nv)(),
                    y = (0, c.H$)(),
                    g = (0, c.tD)(),
                    m = (0, c.U0)(),
                    b = c.MD.useMultipleStakeError(),
                    h = null == a ? void 0 : a.maxExtraWinnings,
                    v = u.find(function(e) {
                        return e.status === f.tV.Suspended
                    }),
                    B = (0, rn.Fr)({
                        stake: r,
                        onSetStake: function(e) {
                            return i(Sr(Sr({}, r), {}, {
                                isHighlighted: !1,
                                value: (0, rn.RS)(e, r.value)
                            }))
                        }
                    }),
                    x = B.inputProps,
                    j = B.keyboardProps,
                    w = (null == y ? void 0 : y.amount) && g === f.I7.Enabled && !d;
                return (0, S.jsxs)(gr, {
                    children: [(0, S.jsx)(an.mC, {
                        children: (0, S.jsxs)(an.f7, {
                            children: [(0, S.jsx)(D.K, {
                                messageKey: null != m ? m : "Combo"
                            }), " ", (0, S.jsxs)(rn.Lw, {
                                children: [null !== (e = null == l ? void 0 : l.LinesCount) && void 0 !== e ? e : 0, " x"]
                            })]
                        })
                    }), (0, S.jsx)(an.RA, {
                        children: (0, S.jsxs)(an.z2, {
                            children: [v && (0, S.jsx)(an.mo, {}), null != l && l.MaxOdds ? p(l.MaxOdds) : null]
                        })
                    }), (0, S.jsx)(rn.xM, {}), (0, S.jsx)(rn.VJ, {}), w ? null : (0, S.jsxs)(o.Fragment, {
                        children: [j ? (0, S.jsx)(mr, Sr({}, x)) : (0, S.jsx)(rn.$1, {
                            type: rn.NU.Numeric,
                            children: (0, S.jsx)(mr, Sr(Sr({}, x), {}, {
                                $isHighlighted: Boolean(r.isHighlighted || b)
                            }))
                        }), null != l && l.MaxBonus ? (0, S.jsx)(rn.T0, {
                            children: (0, S.jsx)(Cn.rP, {
                                bonusPercent: null == l || null === (t = l.BonusFormatted) || void 0 === t ? void 0 : t[0],
                                showPercent: !(h && h <= l.MaxBonus)
                            })
                        }) : null, j && (0, S.jsx)(rn.lI, Sr({}, j))]
                    })]
                })
            };

            function wr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Or(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Or(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Or(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }

            function Cr(e) {
                return Cr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Cr(e)
            }

            function Pr(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Cr(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Cr(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Cr(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Ar = Pr(Pr({}, f.uM.Default, function(e) {
                var t = e.message,
                    n = e.selections,
                    i = M.V.overlay.useWidgetOffset("WBetSlip"),
                    l = yr((0, c.Rz)(), 1)[0],
                    a = s.k.auth.useAccessToken(),
                    u = s.k.systemParameters.useData().betAcceptance,
                    p = null == u ? void 0 : u.oddsChangeSettings,
                    d = (0, o.useContext)(r.DJ),
                    y = d.fitViewport,
                    g = d.suggestionsPosition,
                    m = n.length,
                    b = (0, o.useRef)(null),
                    h = w({
                        ref: b
                    }).headerSize;
                return (0, S.jsxs)(Ht, {
                    headerSize: h,
                    ref: b,
                    fitViewport: y,
                    offset: i,
                    children: [(0, S.jsx)(an.$R, {
                        selections: n,
                        betType: l
                    }), (0, S.jsx)(No, {
                        betType: l,
                        selectionCount: m
                    }), l === ze.b1.Teaser ? (0, S.jsx)(yn, {}) : null, (0, S.jsx)(ln.cA, {}), (0, S.jsx)(Do, {}), t ? (0, S.jsx)(H, {
                        id: (0, on.Ak)(),
                        type: f.vT.Warning,
                        message: t,
                        autoRemove: !1,
                        actions: []
                    }) : null, (0, nn.YW)({
                        betType: l,
                        selectionCount: m
                    }).with({
                        betType: ze.b1.Single,
                        selectionCount: 1
                    }, function() {
                        return (0, S.jsx)(rn.yx, {})
                    }).with({
                        betType: ze.b1.Multiple
                    }, function() {
                        return (0, S.jsx)(rn.eO, {})
                    }).with({
                        betType: ze.b1.System
                    }, function() {
                        return (0, S.jsx)(rn.Gy, {})
                    }).with({
                        betType: ze.b1.Teaser
                    }, function() {
                        return (0, S.jsx)(rn.m0, {})
                    }).otherwise(function() {
                        return null
                    }), g === f.Ah.Default ? (0, S.jsx)(dr, {
                        betType: l
                    }) : null, (0, S.jsx)(Gn, {
                        variant: f.gM.Default,
                        betType: l
                    }), g === f.Ah.BelowPlaceButton ? (0, S.jsx)(dr, {
                        betType: l
                    }) : null, a && null != p && p.length ? (0, S.jsx)(oo, {}) : null]
                })
            }), f.uM.Compact, function(e) {
                var t = e.message,
                    n = e.selections,
                    i = (0, l.fv)(l.qz.BetSlip).isOpen,
                    a = M.V.overlay.useWidgetOffset("WBetSlip"),
                    u = wr((0, c.Rz)(), 1)[0],
                    p = s.k.auth.useAccessToken(),
                    d = s.k.systemParameters.useData().betAcceptance,
                    y = null == d ? void 0 : d.oddsChangeSettings,
                    g = (0, o.useContext)(r.DJ),
                    m = g.fitViewport,
                    b = g.suggestionsPosition,
                    h = n.length,
                    v = (0, o.useRef)(null),
                    B = w({
                        ref: v
                    }).headerSize;
                return (0, S.jsxs)(_t, {
                    ref: v,
                    headerSize: B,
                    fitViewport: m,
                    offset: a,
                    children: [(0, nn.YW)({
                        betType: u,
                        isOpen: i
                    }).with({
                        isOpen: !0
                    }, function() {
                        return (0, S.jsx)(an.$R, {
                            selections: n,
                            betType: u
                        })
                    }).with({
                        betType: ze.b1.Single
                    }, function() {
                        return (0, S.jsx)(an.$R, {
                            selections: n,
                            betType: u
                        })
                    }).with({
                        betType: ze.b1.Multiple
                    }, function() {
                        return (0, S.jsx)(jr, {})
                    }).otherwise(function() {
                        return null
                    }), (0, S.jsxs)(kt, {
                        children: [(0, S.jsx)(No, {
                            betType: u,
                            selectionCount: h
                        }), u === ze.b1.Teaser ? (0, S.jsx)(yn, {}) : null, i && h > 1 ? (0, S.jsxs)(_, {
                            children: [(0, S.jsx)(ln.cA, {}), p && null != y && y.length ? (0, S.jsx)(oo, {}) : null]
                        }) : null, b === f.Ah.Default ? (0, S.jsx)(dr, {
                            betType: u
                        }) : null, (0, nn.YW)({
                            betType: u,
                            selectionCount: h,
                            isOpen: i
                        }).with({
                            betType: ze.b1.Single,
                            selectionCount: 1
                        }, function() {
                            return (0, S.jsx)(rn.yx, {})
                        }).with({
                            betType: ze.b1.Multiple,
                            isOpen: !0
                        }, function() {
                            return (0, S.jsx)(rn.eO, {})
                        }).with({
                            betType: ze.b1.System
                        }, function() {
                            return (0, S.jsx)(rn.nt, {})
                        }).with({
                            betType: ze.b1.Teaser
                        }, function() {
                            return (0, S.jsx)(rn.m0, {})
                        }).otherwise(function() {
                            return null
                        }), (0, S.jsx)(Do, {}), t ? (0, S.jsx)(H, {
                            id: (0, on.Ak)(),
                            type: f.vT.Warning,
                            message: t,
                            autoRemove: !1,
                            actions: []
                        }) : null, (0, S.jsx)(Gn, {
                            variant: f.gM.Compact,
                            betType: u
                        }), b === f.Ah.BelowPlaceButton ? (0, S.jsx)(dr, {
                            betType: u
                        }) : null]
                    })]
                })
            });

            function Tr(e) {
                return Tr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Tr(e)
            }

            function kr(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Ir(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? kr(Object(n), !0).forEach(function(t) {
                        Hr(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : kr(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Hr(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Tr(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Tr(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Tr(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var _r = function(e) {
                    var t = (0, o.useContext)(r.gI).variants,
                        n = c.MD.useBetMessageByType(),
                        i = (0, o.useMemo)(function() {
                            var e;
                            return Ar[null !== (e = null == t ? void 0 : t.BetSlip) && void 0 !== e ? e : f.uM.Default]
                        }, [null == t ? void 0 : t.BetSlip]);
                    return (0, S.jsx)(o.Suspense, {
                        fallback: (0, S.jsx)("div", {}),
                        children: (0, S.jsx)(i, Ir({
                            message: n
                        }, e))
                    })
                },
                Nr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__BetSlipTotoCampaign",
                    componentId: "sc-5xy3qr-0"
                })(["display:grid;grid-template-columns:1fr auto;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBox;
                    return (0, A.AH)(["background:", ";", " ", ""], null == t ? void 0 : t.background, T.se.getPaddingStyles(t), T.se.getBorderStyles(t))
                }),
                Rr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__BetSlipTotoCampaignHeader",
                    componentId: "sc-5xy3qr-1"
                })(["grid-column:1 / -1;display:flex;gap:8px;"]),
                Er = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__BetSlipTotoDate",
                    componentId: "sc-5xy3qr-2"
                })(["display:flex;gap:8px;justify-items:start;align-items:center;grid-column:1 / -1;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxEventDate;
                    return (0, A.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Dr = A.Ay.button.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__RemoveTotoCampaignButton",
                    componentId: "sc-5xy3qr-3"
                })(["display:grid;justify-self:end;justify-content:center;align-items:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipRemoveSelectionButton,
                        o = t.BetSlipRemoveSelectionButtonHovered;
                    return (0, A.AH)(["", ";"], T.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                Mr = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__RemoveTotoCampaignIcon",
                    componentId: "sc-5xy3qr-4"
                })(["", ""], function(e) {
                    var t, n, o = e.theme.preset.BetSlipRemoveSelectionButton;
                    return (0, A.AH)(["", ";"], T.se.getSizeStyles({
                        width: null !== (t = null == o ? void 0 : o.iconWidth) && void 0 !== t ? t : 16,
                        height: null !== (n = null == o ? void 0 : o.iconHeight) && void 0 !== n ? n : 16
                    }))
                }),
                Wr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__BetSlipTotoType",
                    componentId: "sc-5xy3qr-5"
                })(["display:flex;gap:8px;align-items:center;flex:1 1;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxEventName;
                    return (0, A.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Vr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__BetSlipTotoName",
                    componentId: "sc-5xy3qr-6"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxOddName;
                    return (0, A.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Fr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__BetSlipTotoWinnings",
                    componentId: "sc-5xy3qr-7"
                })(["text-align:end;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxOddValue;
                    return (0, A.AH)(["color:", ";", ""], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                zr = A.Ay.button.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__ClearAllButton",
                    componentId: "sc-5xy3qr-8"
                })(["display:flex;gap:8px;justify-content:center;align-items:center;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipClearAllButton,
                        o = t.BetSlipClearAllButtonHovered;
                    return (0, A.AH)(["", ";"], T.se.getButtonStyles({
                        common: n,
                        hovered: o
                    }))
                }),
                Kr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoSelectionsContainer",
                    componentId: "sc-5xy3qr-9"
                })(["grid-column:1 / -1;display:grid;", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.BetSlipTotoCampaignSelections,
                        r = n.BetHorseRacingGuidePrices,
                        i = null != o ? o : r;
                    return (0, A.AH)(["gap:", ";background:", ";", ";", ";"], (0, T.o$)(null !== (t = null == i ? void 0 : i.spacing) && void 0 !== t ? t : 4), null == i ? void 0 : i.background, T.se.getPaddingStyles(i), T.se.getBorderStyles(i))
                }),
                Lr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoSelection",
                    componentId: "sc-5xy3qr-10"
                })(["display:grid;gap:4px;padding:4px 6px;", ""], function(e) {
                    var t, n, o = e.theme.preset,
                        r = o.BetSlipTotoCampaignSelection,
                        i = o.BetHorseRacingGuidePrices,
                        l = o.BetHorseRacingGuidePricesData;
                    return (0, A.AH)(["color:", ";background:", ";", ";", ";", " ", ""], null !== (t = null == r ? void 0 : r.color) && void 0 !== t ? t : null == l ? void 0 : l.color, null == r ? void 0 : r.background, T.se.getPaddingStyles(null != r ? r : i), T.se.getBorderStyles(null != r ? r : i), T.se.getFontStyles(null !== (n = null == r ? void 0 : r.font) && void 0 !== n ? n : null == l ? void 0 : l.font), !r && (0, A.AH)(["border-left:2px solid ", ";border-radius:4px;"], null == l ? void 0 : l.color))
                }),
                qr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoSelectionEventName",
                    componentId: "sc-5xy3qr-11"
                })([""]),
                $r = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoSelectionOdds",
                    componentId: "sc-5xy3qr-12"
                })(["display:flex;flex-wrap:wrap;gap:8px;", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.BetSlipTotoCampaignSelectionOdd,
                        r = n.BetHorseRacingGuidePricesData;
                    return (0, A.AH)(["color:", ";"], null !== (t = null == o ? void 0 : o.color) && void 0 !== t ? t : null == r ? void 0 : r.color)
                }),
                Jr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoSelectionsExpandTitle",
                    componentId: "sc-5xy3qr-13"
                })(["display:flex;align-items:center;gap:4px;", ";"], T.se.getClippedTextStyles()),
                Ur = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoSelectionsExpand",
                    componentId: "sc-5xy3qr-14"
                })(["grid-column:1 / -1;display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipSelectionBoxExpand,
                        o = t.BetSlipSelectionBoxExpandHovered,
                        r = t.BetHorseRacingGuidePricesTrigger,
                        l = null != n ? n : r,
                        a = null != o ? o : r;
                    return (0, A.AH)(["color:", ";background:", ";", ";", ";", ";", ""], null == l ? void 0 : l.color, null == l ? void 0 : l.background, T.se.getPaddingStyles(l), T.se.getBorderStyles(l), T.se.getFontStyles(null == l ? void 0 : l.font), !i.CN && (0, A.AH)(["@media (hover:hover) and (pointer:fine){:hover{color:", ";background:", ";}}"], null == a ? void 0 : a.color, null == a ? void 0 : a.background))
                }),
                Gr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoSelectionOddName",
                    componentId: "sc-5xy3qr-15"
                })([""]),
                Xr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoSelectionsCompactContainer",
                    componentId: "sc-5xy3qr-16"
                })(["grid-column:1 / -1;display:grid;grid-template-columns:1fr 1fr;gap:8px;"]),
                Qr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoSelectionsCompact",
                    componentId: "sc-5xy3qr-17"
                })(["user-select:none;", ""], function(e) {
                    var t, n, o = e.theme.preset,
                        r = o.BetSlipTotoCampaignCompact,
                        i = o.BetSlipSelectionBoxExpand,
                        l = o.BetHorseRacingGuidePricesTrigger,
                        a = null != i ? i : l;
                    return (0, A.AH)(["color:", ";background:", ";", ";", ";", ";", ";"], null === (t = null != r ? r : a) || void 0 === t ? void 0 : t.color, null == a ? void 0 : a.background, T.se.getPaddingStyles(a), T.se.getBorderStyles(a), T.se.getFontStyles(null === (n = null != r ? r : a) || void 0 === n ? void 0 : n.font), T.se.getClippedTextStyles())
                }),
                Yr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotalsWrapper",
                    componentId: "sc-5xy3qr-18"
                })(["display:grid;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BetSlip;
                    return (0, A.AH)(["", ";"], T.se.getPaddingStyles(t))
                }),
                Zr = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotoCampaignsListContainer",
                    componentId: "sc-5xy3qr-19"
                })(["display:grid;", ""], function(e) {
                    var t, n = e.theme.preset,
                        o = n.BetSlipSelectionsList,
                        r = n.BetSlip;
                    return (0, A.AH)(["gap:", ";"], (0, T.o$)(null !== (t = null == o ? void 0 : o.spacing) && void 0 !== t ? t : null == r ? void 0 : r.spacing))
                }),
                ei = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__BetSlipTotoCampaignIcons",
                    componentId: "sc-5xy3qr-20"
                })(["display:grid;gap:8px;grid-auto-flow:column;align-items:start;"]),
                ti = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotalGoalGameIcon",
                    componentId: "sc-5xy3qr-21"
                })(["height:16px;", ""], function(e) {
                    var t = e.theme.preset.BetSlipTotoCampaignSelections;
                    return (0, A.AH)(["color:", ";"], null == t ? void 0 : t.iconColor)
                }),
                ni = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotalGoalGameContainer",
                    componentId: "sc-5xy3qr-22"
                })(["grid-column:1 / -1;display:grid;gap:8px;"]),
                oi = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotalGoalGameTitle",
                    componentId: "sc-5xy3qr-23"
                })(["", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxEventDate;
                    return (0, A.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                ri = A.Ay.div.withConfig({
                    displayName: "BetSlipTotoCampaignsstyled__TotalGoalGameOdds",
                    componentId: "sc-5xy3qr-24"
                })(["display:flex;flex-wrap:wrap;gap:8px;", ""], function(e) {
                    var t = e.theme.preset.BetSlipSelectionBoxOddValue;
                    return (0, A.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                ii = n(62037);

            function li(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ai(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ai(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ai(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var si = function(e) {
                    var t = e.selections,
                        n = e.toto,
                        r = li((0, o.useState)(!1), 2),
                        i = r[0],
                        l = r[1],
                        a = t.reduce(function(e, t) {
                            return e[t.event.id] || (e[t.event.id] = []), e[t.event.id].push(t), e
                        }, {}),
                        s = Object.keys(a);
                    return (0, S.jsxs)(o.Fragment, {
                        children: [(0, S.jsxs)(Ur, {
                            onClick: function() {
                                return l(!i)
                            },
                            children: [(0, S.jsxs)(Jr, {
                                children: [(0, S.jsx)(Pn.A, {
                                    value: n.winnings,
                                    currencySign: n.currencySign
                                }), " ", "\u2022 ", n.name]
                            }), (0, S.jsx)(W.QE, {
                                isOpen: i
                            })]
                        }), i ? (0, S.jsx)(Kr, {
                            children: s.map(function(e) {
                                return (0, S.jsxs)(Lr, {
                                    children: [(0, S.jsx)($r, {
                                        children: a[e].map(function(e) {
                                            var t = e.odd;
                                            return (0, S.jsx)(Gr, {
                                                children: t.name
                                            }, t.id)
                                        })
                                    }), (0, S.jsx)(qr, {
                                        children: a[e][0].event.name
                                    })]
                                }, e)
                            })
                        }) : null]
                    })
                },
                ci = function(e) {
                    return e.market.typeId === f.dE.TotalGoalGame
                },
                ui = function(e) {
                    var t = e.totoCampaigns;
                    return (0, S.jsx)(Zr, {
                        children: t.map(function(e) {
                            var t, n, o, r = e.toto,
                                l = e.selections;
                            return (0, S.jsxs)(Nr, {
                                children: [(0, S.jsxs)(Rr, {
                                    children: [(0, S.jsx)(an.Mt, {
                                        id: null === (t = r.sport) || void 0 === t ? void 0 : t.id,
                                        iconName: null === (n = r.sport) || void 0 === n ? void 0 : n.iconName
                                    }), (0, S.jsx)(Wr, {
                                        children: (0, i.Zg)({
                                            sportName: null === (o = r.sport) || void 0 === o ? void 0 : o.name,
                                            type: Z.P9.translate(Z.Eq[r.typeId]),
                                            campaignName: r.campaignName
                                        })
                                    }), (0, S.jsxs)(ei, {
                                        children: [l.some(ci) ? (0, S.jsx)(ti, {
                                            iconName: "TotalGoalRange"
                                        }) : null, (0, S.jsx)(Dr, {
                                            onClick: function() {
                                                return c.JX.removeToto({
                                                    toto: r,
                                                    selections: l
                                                })
                                            },
                                            children: (0, S.jsx)(Mr, {
                                                iconName: "Clear"
                                            })
                                        })]
                                    })]
                                }), (0, S.jsxs)(Er, {
                                    children: [(0, S.jsx)(D.K, {
                                        messageKey: "until"
                                    }), " ", (0, or.po)(r.endDate, f.nY.DayMonthTime)]
                                }), (0, S.jsx)(si, {
                                    toto: r,
                                    selections: l.filter(function(e) {
                                        return e.market.typeId !== f.dE.TotalGoalGame
                                    })
                                }), (0, S.jsx)(pi, {
                                    selections: l
                                }), (0, S.jsx)(hn, {}), (0, S.jsx)(Vr, {
                                    children: (0, S.jsx)(D.K, {
                                        messageKey: "Stake"
                                    })
                                }), (0, S.jsx)(Fr, {
                                    children: (0, S.jsx)(Pn.A, {
                                        value: r.totalStake,
                                        currencySign: r.currencySign
                                    })
                                })]
                            }, r.id)
                        })
                    })
                },
                pi = function(e) {
                    var t = function(e) {
                        var t = e.filter(function(e) {
                            return e.market.typeId === f.dE.TotalGoalGame
                        });
                        return (0, ii.U)(t, function(e) {
                            return e.odd.id
                        })
                    }(e.selections);
                    return 0 !== t.length ? (0, S.jsxs)(ni, {
                        children: [(0, S.jsx)(oi, {
                            children: (0, S.jsx)(D.K, {
                                messageKey: "totalGoalRange"
                            })
                        }), (0, S.jsx)(ri, {
                            children: t.map(function(e) {
                                var t = e.odd;
                                return (0, S.jsx)("span", {
                                    children: t.name
                                }, t.id)
                            })
                        })]
                    }) : null
                },
                di = function(e) {
                    var t = e.totoCampaigns;
                    return (0, S.jsx)(Nr, {
                        children: (0, S.jsx)(Xr, {
                            children: t.slice(0, 4).map(function(e, t) {
                                var n, o = e.toto;
                                return (0, S.jsxs)(Qr, {
                                    children: [(0, S.jsx)(Pn.A, {
                                        value: o.winnings,
                                        currencySign: o.currencySign
                                    }), " ", "\u2022 ", null !== (n = o.campaignName) && void 0 !== n ? n : o.name]
                                }, t)
                            })
                        })
                    })
                };

            function yi(e) {
                return yi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, yi(e)
            }

            function fi(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != yi(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != yi(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == yi(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var gi = fi(fi({}, f.uM.Default, function(e) {
                var t = e.totoCampaigns,
                    n = (0, o.useContext)(r.DJ).fitViewport,
                    i = M.V.overlay.useWidgetOffset("WBetSlip"),
                    l = c.MD.useBetMessageByType(),
                    a = (0, c.H$)(),
                    s = (0, o.useRef)(null),
                    u = w({
                        ref: s
                    }).headerSize;
                return (0, S.jsxs)(Ht, {
                    headerSize: u,
                    ref: s,
                    fitViewport: n,
                    offset: i,
                    children: [(0, S.jsx)(ui, {
                        totoCampaigns: t
                    }), (0, S.jsxs)(zr, {
                        onClick: function() {
                            return c.JX.clear()
                        },
                        children: [(0, S.jsx)(D.K, {
                            messageKey: "Clear all"
                        }), (0, S.jsx)(ln.d7, {})]
                    }), l ? (0, S.jsx)(H, {
                        id: (0, on.Ak)(),
                        type: f.vT.Warning,
                        message: l,
                        autoRemove: !1,
                        actions: []
                    }) : null, null != a && a.amount ? (0, S.jsx)(rn.cV, {
                        children: (0, S.jsx)(rn.b3, {})
                    }) : null, (0, S.jsx)(Gn, {
                        variant: f.gM.Toto,
                        campaigns: t
                    })]
                })
            }), f.uM.Compact, function(e) {
                var t = e.totoCampaigns,
                    n = (0, o.useContext)(r.DJ).fitViewport,
                    i = M.V.overlay.useWidgetOffset("WBetSlip"),
                    a = c.MD.useBetMessageByType(),
                    s = (0, c.H$)(),
                    u = (0, o.useRef)(null),
                    p = w({
                        ref: u
                    }).headerSize,
                    d = (0, l.fv)(l.qz.BetSlip).isOpen;
                return (0, S.jsxs)(_t, {
                    headerSize: p,
                    ref: u,
                    fitViewport: n,
                    offset: i,
                    children: [(0, nn.YW)({
                        isOpen: d,
                        campaignsCount: t.length
                    }).with({
                        campaignsCount: 1
                    }, function() {
                        return (0, S.jsx)(ui, {
                            totoCampaigns: t
                        })
                    }).with({
                        isOpen: !0
                    }, function() {
                        return (0, S.jsxs)(o.Fragment, {
                            children: [(0, S.jsx)(ui, {
                                totoCampaigns: t
                            }), (0, S.jsxs)(zr, {
                                onClick: function() {
                                    return c.JX.clear()
                                },
                                children: [(0, S.jsx)(D.K, {
                                    messageKey: "Clear all"
                                }), (0, S.jsx)(ln.d7, {})]
                            })]
                        })
                    }).otherwise(function() {
                        return (0, S.jsx)(di, {
                            totoCampaigns: t
                        })
                    }), (0, S.jsxs)(Yr, {
                        children: [null != s && s.amount ? (0, S.jsx)(rn.cV, {
                            children: (0, S.jsx)(rn.b3, {})
                        }) : null, a ? (0, S.jsx)(H, {
                            id: (0, on.Ak)(),
                            type: f.vT.Warning,
                            message: a,
                            autoRemove: !1,
                            actions: []
                        }) : null, (0, S.jsx)(Gn, {
                            variant: f.gM.TotoCompact,
                            campaigns: t
                        })]
                    })]
                })
            });

            function mi(e) {
                return mi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, mi(e)
            }

            function bi(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function hi(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? bi(Object(n), !0).forEach(function(t) {
                        Si(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : bi(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Si(e, t, n) {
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
            var vi = function(e) {
                var t = (0, o.useContext)(r.gI).variants,
                    n = (0, o.useMemo)(function() {
                        var e;
                        return gi[null !== (e = null == t ? void 0 : t.BetSlip) && void 0 !== e ? e : f.uM.Default]
                    }, [null == t ? void 0 : t.BetSlip]);
                return (0, S.jsx)(o.Suspense, {
                    fallback: (0, S.jsx)("div", {}),
                    children: (0, S.jsx)(n, hi({}, e))
                })
            };

            function Bi(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return xi(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xi(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function xi(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var ji = A.Ay.div.withConfig({
                    displayName: "BetSlipVariant1Headerstyled__BetSlipHeaderTitle",
                    componentId: "sc-e2mwyf-0"
                })(["display:flex;align-items:center;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipHeader,
                        o = t.BetSlipViewTabSelected;
                    return (0, A.AH)(["color:", ";text-transform:", ";grid-column-gap:", ";", ";"], null == o ? void 0 : o.color, null == o ? void 0 : o.textTransform, (0, T.o$)(null == n ? void 0 : n.spacing), T.se.getFontStyles(null == o ? void 0 : o.font))
                }),
                wi = A.Ay.div.withConfig({
                    displayName: "BetSlipVariant1Headerstyled__BetSlipHeaderCompactContainer",
                    componentId: "sc-e2mwyf-1"
                })(["display:grid;align-items:center;grid-template-columns:max-content auto;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.BetSlipSelectionBoxMarketName,
                        o = t.BetSlipSelectionBox;
                    return (0, A.AH)(["background:", ";color:", ";", ";", ";font-weight:700;"], null == o ? void 0 : o.background, null == n ? void 0 : n.color, T.se.getPaddingStyles(o), T.se.getFontStyles(null == n ? void 0 : n.font))
                }),
                Oi = A.Ay.div.withConfig({
                    displayName: "BetSlipVariant1Headerstyled__BetSlipHeaderSelections",
                    componentId: "sc-e2mwyf-2"
                })(["display:grid;cursor:pointer;align-items:center;grid-column-gap:4px;grid-auto-flow:column;", ""], function(e) {
                    var t = e.theme.preset.BetSlipCompactHeader;
                    return (0, A.AH)(["color:", ";", ";"], null == t ? void 0 : t.color, T.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                Ci = (0, A.Ay)(pe.Jg).withConfig({
                    displayName: "BetSlipVariant1Headerstyled__CloseIcon",
                    componentId: "sc-e2mwyf-3"
                })(["cursor:pointer;width:16px;height:16px;justify-self:end;"]),
                Pi = function(e) {
                    var t = e.isOpen,
                        n = e.isEnabled,
                        o = e.selectionCount,
                        r = e.reservationCode,
                        i = e.isBetToReuse,
                        l = e.isMultipleAvailable,
                        a = e.bets,
                        s = e.toggle,
                        u = e.isDefaultHeaderVisible;
                    return t || !l || u ? (0, S.jsxs)(De, {
                        onClick: function() {
                            return s()
                        },
                        "data-clickable": n,
                        "data-open": t || !n,
                        children: [(0, S.jsxs)(ji, {
                            children: [o ? (0, S.jsx)(Me, {
                                children: o
                            }) : null, (0, S.jsx)(D.K, {
                                messageKey: "Selections"
                            })]
                        }), (0, S.jsx)(Ke, {
                            bets: a,
                            reservationCode: r,
                            isBetToReuse: i,
                            children: n ? (0, S.jsx)(We, {
                                isOpen: t
                            }) : null
                        })]
                    }) : (0, S.jsxs)(wi, {
                        children: [(0, S.jsxs)(Oi, {
                            onClick: function() {
                                return s()
                            },
                            children: [o, " ", (0, S.jsx)(D.K, {
                                messageKey: "Selections"
                            }), (0, S.jsx)(W.QE, {
                                isOpen: t
                            })]
                        }), (0, S.jsx)(Ci, {
                            iconName: "Clear",
                            onClick: function() {
                                return c.kg.clear()
                            }
                        })]
                    })
                };

            function Ai(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ti(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ti(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ti(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }

            function ki(e) {
                return ki = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ki(e)
            }

            function Ii(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ki(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != ki(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ki(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Hi = Ii(Ii({}, f.uM.Default, function(e) {
                    var t = e.showBetSlip,
                        n = e.selections,
                        i = e.totoCampaigns,
                        a = e.betToReuse,
                        s = e.bets,
                        u = e.reservationCode,
                        p = M.V.options.useOptions("animationOptions").betSlipHeader,
                        d = (0, l.fv)(l.qz.BetSlip),
                        y = d.isOpen,
                        m = d.toggle,
                        b = d.isEnabled,
                        h = (0, o.useContext)(r.DJ).showHeader,
                        v = Bi((0, c.aS)(), 1)[0],
                        x = (0, c.ds)();
                    O({
                        isOpen: y,
                        showBetSlip: t
                    }), (0, o.useEffect)(function() {
                        a && !y && m(!0)
                    }, [y, a, m]);
                    var j = Boolean(h || 0 !== s.length || u || a),
                        w = (0, o.useRef)(null),
                        P = c.XF.customHooks.useIsBetSlipPortalsOpen();
                    return C(n.length, w), (0, g.Ls)([w], function() {
                        x && !P && y && m(!1)
                    }, {
                        leaveDefaultActions: !x || P
                    }), t ? (0, S.jsxs)(B, {
                        betSlipRef: w,
                        children: [!y && b ? (0, S.jsx)(wt, {
                            showTotalOdds: !0,
                            useAnimation: p,
                            selectionCount: n.length + i.length,
                            isEnabled: b,
                            isOpen: y,
                            toggle: function() {
                                return m(!y)
                            },
                            bets: s,
                            reservationCode: u,
                            isBetToReuse: Boolean(a)
                        }) : null, y || !b ? (0, S.jsxs)(I, {
                            ref: w,
                            children: [j ? (0, S.jsx)(wt, {
                                useAnimation: !1,
                                variant: f.lU.Default,
                                selectionCount: n.length + i.length,
                                isEnabled: b,
                                isOpen: y,
                                toggle: function() {
                                    return m(!y)
                                },
                                bets: s,
                                reservationCode: u,
                                isBetToReuse: Boolean(a)
                            }) : null, v === f.Jj.MyBets ? (0, S.jsxs)(o.Fragment, {
                                children: [(0, S.jsx)(Xt, {}), (0, S.jsx)(Jt, {})]
                            }) : (0, S.jsx)(Re, {
                                showTabs: !0,
                                bets: s,
                                reservationCode: u,
                                betToReuse: a,
                                selections: n,
                                totoCampaigns: i,
                                sportContent: function() {
                                    return (0, S.jsx)(_r, {
                                        selections: n
                                    })
                                },
                                totoContent: function() {
                                    return (0, S.jsx)(vi, {
                                        totoCampaigns: i
                                    })
                                }
                            })]
                        }) : null]
                    }) : null
                }), f.uM.Compact, function(e) {
                    var t = e.showBetSlip,
                        n = e.selections,
                        i = e.totoCampaigns,
                        a = e.bets,
                        s = e.betToReuse,
                        u = e.reservationCode,
                        p = Ai((0, c.Rz)(), 1)[0],
                        d = Ai((0, c.Fh)(), 1)[0],
                        y = (0, c.yd)(),
                        m = (0, l.fv)(l.qz.BetSlip),
                        b = m.isOpen,
                        h = m.toggle,
                        v = m.isEnabled,
                        x = (0, o.useContext)(r.DJ).showHeader,
                        j = (0, c.ds)();
                    O({
                        isOpen: b,
                        showBetSlip: t
                    }), (0, o.useEffect)(function() {
                        s && !b && h(!0)
                    }, [b, s, h]);
                    var w = n.length,
                        P = i.length,
                        A = d === f.Mt.Sport && p === ze.b1.Multiple && w >= f.F6.Multiple.Min && y || d === f.Mt.Toto && P > 0,
                        T = Boolean(0 !== a.length || u || Boolean(s)),
                        k = w + P > 1,
                        H = x && k || T,
                        _ = T && (b || !v) || !T && (b || !v || p === ze.b1.Single && 1 === w || A),
                        N = (0, o.useRef)(null),
                        R = c.XF.customHooks.useIsBetSlipPortalsOpen();
                    return C(n.length, N), (0, g.Ls)([N], function() {
                        j && !R && b && h(!1)
                    }, {
                        leaveDefaultActions: !j || R
                    }), t && (H || _) ? (0, S.jsx)(B, {
                        betSlipRef: N,
                        children: (0, S.jsxs)(I, {
                            ref: N,
                            children: [H ? (0, S.jsx)(Pi, {
                                isOpen: b,
                                isEnabled: v,
                                toggle: function() {
                                    return h(!b)
                                },
                                isMultipleAvailable: A,
                                bets: a,
                                selectionCount: w + P,
                                isBetToReuse: Boolean(s),
                                reservationCode: u,
                                isDefaultHeaderVisible: T
                            }) : null, _ ? (0, S.jsx)(Re, {
                                showTabs: k && b,
                                bets: a,
                                reservationCode: u,
                                betToReuse: s,
                                selections: n,
                                totoCampaigns: i,
                                sportContent: function() {
                                    return (0, S.jsx)(_r, {
                                        selections: n
                                    })
                                },
                                totoContent: function() {
                                    return (0, S.jsx)(vi, {
                                        totoCampaigns: i
                                    })
                                }
                            }) : null]
                        })
                    }) : null
                }),
                _i = function() {
                    var e = (0, o.useContext)(r.gI).variants,
                        t = c.MD.placement.useSnap().bets,
                        n = (0, c.cQ)(),
                        i = (0, c.YU)(),
                        l = (0, c.ju)(),
                        a = (0, c.rM)(),
                        s = (0, c.Go)(),
                        u = (0, o.useMemo)(function() {
                            var t;
                            return Hi[null !== (t = null == e ? void 0 : e.BetSlip) && void 0 !== t ? t : f.uM.Default]
                        }, [null == e ? void 0 : e.BetSlip]);
                    return (0, S.jsx)(o.Suspense, {
                        fallback: (0, S.jsx)(y.jl, {}),
                        children: (0, S.jsx)(u, {
                            showBetSlip: s,
                            reservationCode: n,
                            bets: t,
                            betToReuse: i,
                            selections: l,
                            totoCampaigns: a
                        })
                    })
                };

            function Ni(e) {
                return Ni = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Ni(e)
            }

            function Ri(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Ei(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ri(Object(n), !0).forEach(function(t) {
                        Di(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ri(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Di(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ni(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Ni(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ni(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Mi = function(e, t) {
                    return {
                        BetSlip: Ei({
                            borderWidth: 0,
                            borderColor: "unset",
                            borderRadius: 2 * e.shape.borderRadius,
                            background: e.palette.background.paper,
                            paddingHorizontal: e.spacing(2),
                            paddingVertical: e.spacing(),
                            spacing: e.spacing()
                        }, t.BetSlip),
                        BetSlipMain: Ei({
                            paddingHorizontal: e.spacing(2),
                            paddingVertical: e.spacing(),
                            spacing: e.spacing()
                        }, t.BetSlipMain),
                        BetSlipSelectionCount: Ei({
                            borderColor: "unset",
                            borderWidth: 0,
                            borderRadius: "50%",
                            color: e.palette.text.primary,
                            background: e.palette.common.white,
                            paddingHorizontal: e.spacing(.5),
                            paddingVertical: e.spacing(.5),
                            font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"],
                            width: 16,
                            height: 16
                        }, t.BetSlipSelectionCount),
                        BetSlipAlert: Ei({
                            borderRadius: e.shape.borderRadius,
                            borderWidth: void 0,
                            borderColor: void 0,
                            paddingHorizontal: e.spacing(2),
                            paddingVertical: e.spacing(2),
                            spacing: e.spacing(),
                            font: [void 0, void 0, void 0, void 0, void 0]
                        }, t.BetSlipAlert),
                        BetSlipCompactHeader: Ei({
                            color: e.palette.text.secondary,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "18px"]
                        }, t.BetSlipCompactHeader)
                    }
                },
                Wi = n(33737),
                Vi = n(23798);

            function Fi(e) {
                return Fi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Fi(e)
            }

            function zi(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Ki(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? zi(Object(n), !0).forEach(function(t) {
                        Li(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : zi(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Li(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Fi(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Fi(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Fi(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function qi(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var o, r, i, l, a = [],
                            s = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (o = i.call(n)).done) && (a.push(o.value), a.length !== t); s = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!s && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return a
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return $i(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $i(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
                return o
            }
            var Ji = function(e) {
                    var t = e.onShareCode,
                        n = e.betTypes,
                        r = e.enableReservation,
                        i = e.enableTotoReservation,
                        u = e.enableExpansion,
                        d = e.expand,
                        y = e.isPrintingEnabled,
                        f = e.enableBookPrint,
                        g = void 0 !== f && f,
                        m = e.showEmpty,
                        b = void 0 === m || m,
                        h = e.showBetOnEveryone,
                        v = e.showSplitStake,
                        B = e.selectAllFoldsOnAdjustment,
                        x = e.enableFullCover,
                        j = e.showVirtualKeyboard,
                        w = e.showStakeAdjustments,
                        O = e.enableVKClearOnEnter,
                        C = e.showMultipleBonusMessage,
                        P = e.device,
                        A = e.showEventDate,
                        T = e.maxSelectionCount,
                        k = e.oddsChangeAction,
                        I = e.resetStrategy,
                        H = e.showBanker,
                        _ = e.showSystemCheckbox,
                        N = e.useCustomPrint,
                        R = e.showExpandedBackLayer,
                        E = e.isHistoryPrintingEnabled,
                        D = e.isHistoryCombinationsPrintingEnabled,
                        M = e.showBetPlacementInfo,
                        W = e.enableCloseOnOutsideClick,
                        V = e.fireSelectionCountChangeInReceipt,
                        F = e.showSuggestions,
                        z = e.showMultipleBonusBar,
                        K = e.showHistoryTabs,
                        L = (0, o.useRef)({
                            onShareCode: t
                        }),
                        q = qi((0, a.Gu)(), 2)[1],
                        $ = s.k.auth.useAccessToken();
                    return (0, o.useEffect)(function() {
                        c.Hs.methods.setIsEnabled(F)
                    }, [F]), (0, o.useEffect)(function() {
                        return c.MD.oddStates.fetch(),
                            function() {
                                return c.MD.oddStates.stop()
                            }
                    }, []), (0, o.useEffect)(function() {
                        (0, l.KV)(l.qz.BetSlip, {
                            expand: d,
                            enableExpansion: u,
                            resetStrategy: I
                        })
                    }, [u, d, I]), (0, o.useEffect)(function() {
                        c.Oo.setDefaultOddsChangeAction(k)
                    }, [k]), (0, o.useEffect)(function() {
                        void 0 !== P && c.MD.placement.setDevice(P)
                    }, [P]), (0, o.useEffect)(function() {
                        T && s.k.systemParameters.setMaxSelectionCount(T)
                    }, [T]), (0, o.useEffect)(function() {
                        c.Oo.setFireSelectionCountChangeInReceipt(V)
                    }, [V]), (0, o.useEffect)(function() {
                        c.Oo.initCallbacks(L.current)
                    }, []), (0, o.useEffect)(function() {
                        c.kg.setEnabledBetTypes(n)
                    }, [n]), (0, o.useEffect)(function() {
                        c.kg.setShowEmpty(b)
                    }, [b]), (0, o.useEffect)(function() {
                        c.jA.adjustment.setOptions({
                            showSplitStake: Boolean(v),
                            showBetOnEveryone: Boolean(h),
                            selectAllFoldsOnAdjustment: Boolean(B)
                        })
                    }, [h, v, B]), (0, o.useEffect)(function() {
                        (0, a.ZA)({
                            enableBookPrint: g,
                            isBetSlipPrintingEnabled: y,
                            useCustomPrint: N
                        })
                    }, [g, y, N]), (0, o.useEffect)(function() {
                        q({
                            isBetHistoryPrintingEnabled: E,
                            isBetHistoryCombinationsPrintingEnabled: D
                        })
                    }, [E, D, q]), (0, o.useEffect)(function() {
                        c.Oo.setShowEventDate(A)
                    }, [A]), (0, o.useEffect)(function() {
                        c.Oo.setShowBanker(H)
                    }, [H]), (0, o.useEffect)(function() {
                        c.Oo.setSystemCheckbox(_)
                    }, [_]), (0, o.useEffect)(function() {
                        c.EW.setReservationBetTypes(r)
                    }, [r]), (0, o.useEffect)(function() {
                        c.EW.setTotoReservation(i)
                    }, [i]), (0, o.useEffect)(function() {
                        c.N1.setIsEnabled(Boolean(x))
                    }, [x]), (0, o.useEffect)(function() {
                        c.Oo.setVirtualKeyboardOptions({
                            isEnabled: j || w,
                            showStakeAdjustments: w,
                            showVirtualKeyboard: j,
                            enableClearingOnFirstPress: O
                        })
                    }, [j, w, O]), (0, o.useEffect)(function() {
                        c.Wi.setShowMultipleBonusMessage(Boolean(C))
                    }, [C]), (0, o.useEffect)(function() {
                        c.Wi.setShowMultipleBonusBar(Boolean(z))
                    }, [z]), (0, o.useEffect)(function() {
                        c.Oo.setShowExpandedBackLayer(R)
                    }, [R]), (0, o.useEffect)(function() {
                        c.Oo.setShowHistoryTabs(K)
                    }, [K]), (0, o.useEffect)(function() {
                        c.MD.setShowBetPlacementInfo(M)
                    }, [M]), (0, o.useEffect)(function() {
                        c.Oo.setEnableCloseOnOutsideClick(W)
                    }, [W]), (0, o.useEffect)(function() {
                        return $ ? p.b.fetch() : p.b.stop(),
                            function() {
                                return p.b.stop()
                            }
                    }, [$]), c.Hs.customHooks.useInitSuggestion(), (0, S.jsx)(_i, {})
                },
                Ui = function(e) {
                    var t = d.safeParse(e);
                    if (!t.success) return (0, i.gT)(t.error.errors, "WBetSlip"), null;
                    var n = t.data,
                        o = n.enableEventRedirect,
                        l = n.onEventSelect,
                        s = n.onRaceSelect,
                        c = n.onOddSelect,
                        p = n.onSignInButtonClick,
                        y = n.onBetHistoryButtonClick,
                        f = n.onBetSlipToggle,
                        g = n.variants,
                        m = n.showHeader,
                        b = n.scrollableSelectionListSize,
                        h = n.headerPosition,
                        v = n.fitViewport,
                        B = n.brandLogo,
                        x = n.virtualKeyboard,
                        j = n.myBetsEnabled,
                        w = n.showLiveIndicator,
                        O = n.showReceiptMyBetsButton,
                        C = n.showCashOutWarning,
                        P = n.onShareImage,
                        A = n.showEventCode,
                        T = n.enableBetHistoryReuse,
                        k = n.showReceiptSelectionCount,
                        I = n.betShareTypes,
                        H = n.betShareURL,
                        _ = n.betShareImageLogo,
                        N = n.useCustomShare,
                        R = n.onShareCode,
                        E = n.showSportIcon,
                        D = n.showHeaderTotalOdds,
                        M = n.showSuggestions,
                        W = n.showCashOutInPreview,
                        V = n.showReservationButton,
                        F = n.imageType,
                        z = n.showLogoPlaceholder,
                        K = n.showSignInButton,
                        L = n.showPushNotificationSettings,
                        q = n.suggestionsPosition,
                        $ = [{
                            type: r.cp.BettingCallbacks,
                            value: {
                                onSignInButtonClick: p,
                                onBetHistoryButtonClick: y,
                                onBetSlipToggle: f,
                                onShareImage: P,
                                onShareCode: R
                            }
                        }, {
                            type: r.cp.Variants,
                            value: {
                                variants: g
                            }
                        }, {
                            type: r.cp.BettingFeatures,
                            value: {
                                enableEventRedirect: o,
                                showCashOutWarning: C,
                                enableBetHistoryReuse: T
                            }
                        }, {
                            type: r.cp.SportContentCallbacks,
                            value: {
                                onEventSelect: l,
                                onRaceSelect: s,
                                onOddSelect: c
                            }
                        }, {
                            type: r.cp.BetSlipParameters,
                            value: {
                                showReservationButton: V,
                                showHeader: m,
                                showSuggestions: M,
                                headerPosition: h,
                                fitViewport: v,
                                myBetsEnabled: j,
                                showReceiptMyBetsButton: O,
                                showReceiptSelectionCount: k,
                                scrollableSelectionListSize: b,
                                showHeaderTotalOdds: D,
                                showSignInButton: K,
                                showPushNotificationSettings: L,
                                suggestionsPosition: q
                            }
                        }, {
                            type: r.cp.BrandLogo,
                            value: B
                        }, {
                            type: r.cp.VirtualKeyboard,
                            value: x
                        }, {
                            type: r.cp.BetShareOptions,
                            value: {
                                betShareTypes: I,
                                betShareURL: H,
                                betShareImageLogo: _,
                                useCustomShare: N
                            }
                        }, {
                            type: r.cp.LogoParameters,
                            value: {
                                imageType: F,
                                showLogoPlaceholder: z
                            }
                        }, (0, r.Qd)(Wi.J, {
                            value: {
                                enableFiat: !0
                            }
                        }), (0, r.Qd)(a.ov, {
                            instanceKey: "betSlip"
                        }), (0, r.Qd)(u.dS, {
                            value: {
                                instanceKey: "betSlip",
                                showCashOutInPreview: W
                            }
                        }), (0, r.Qd)(Vi.w, {
                            instanceKey: "WBetSlip"
                        }), (0, r.Qd)(lr.Gx, {
                            value: {
                                showLiveIndicator: w,
                                showEventCode: A,
                                showSportIcon: E
                            }
                        })];
                    return (0, S.jsx)(r.Lo, {
                        providers: $,
                        children: (0, S.jsx)(Ji, Ki({}, t.data))
                    })
                };
            const Gi = Ui;

            function Xi(e) {
                return Xi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Xi(e)
            }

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

            function Yi(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Qi(Object(n), !0).forEach(function(t) {
                        Zi(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Qi(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Zi(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Xi(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Xi(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Xi(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var el = function(e, t) {
                return {
                    BetSlipCustomMessage: Yi({
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: e.shape.borderRadius,
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing(1.5),
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"],
                        spacing: e.spacing(),
                        background: e.palette.info.light,
                        color: e.palette.info.contrastText,
                        textTransform: "unset"
                    }, t.BetSlipCustomMessage)
                }
            };

            function tl(e) {
                return tl = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, tl(e)
            }

            function nl(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function ol(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? nl(Object(n), !0).forEach(function(t) {
                        rl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : nl(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function rl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != tl(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != tl(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == tl(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var il = function(e, t) {
                return {
                    BetSlipMultipleBonusMessage: ol({
                        background: e.palette.success.light,
                        color: e.palette.success.contrastText,
                        iconColor: e.palette.success.contrastText,
                        iconWidth: 16,
                        iconHeight: 16,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"],
                        paddingHorizontal: e.spacing(),
                        paddingVertical: e.spacing(),
                        borderColor: e.palette.success.light,
                        borderWidth: 1,
                        borderRadius: e.shape.borderRadius
                    }, t.BetSlipMultipleBonusMessage),
                    BetSlipMultipleBonusProgressBar: ol({
                        background: "#CED3E4",
                        color: "#2744A3",
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"],
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: 2 * e.shape.borderRadius,
                        height: 8
                    }, t.BetSlipMultipleBonusProgressBar),
                    BetSlipMultipleBonusProgressBarFill: ol({
                        background: "#4caf50",
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: 0
                    }, t.BetSlipMultipleBonusProgressBarFill),
                    BetSlipMultipleBonusProgressBarLabel: ol({
                        background: "#4caf50",
                        color: e.palette.common.white,
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"],
                        paddingHorizontal: 6,
                        paddingVertical: 2,
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: e.shape.borderRadius
                    }, t.BetSlipMultipleBonusProgressBarLabel)
                }
            };

            function ll(e) {
                return ll = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ll(e)
            }

            function al(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function sl(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? al(Object(n), !0).forEach(function(t) {
                        cl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : al(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function cl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ll(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != ll(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ll(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ul = function(e, t) {
                return {
                    TeaserPointSelected: sl({
                        borderColor: "unset",
                        borderWidth: 0,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        background: e.palette.common.white,
                        color: e.palette.text.primary,
                        iconColor: e.palette.text.primary,
                        borderRadius: 2 * e.shape.borderRadius
                    }, t.TeaserPointSelected),
                    AvailableTeaserPoints: sl({
                        borderWidth: 1,
                        borderColor: e.palette.background.paper,
                        borderRadius: e.shape.borderRadius,
                        spacing: e.spacing(.5),
                        background: e.palette.common.white,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: e.spacing(.5),
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)"
                    }, t.AvailableTeaserPoints),
                    TeaserPoint: sl({
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: e.shape.borderRadius,
                        color: e.palette.text.primary,
                        background: e.palette.common.white,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "21px"],
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(2)
                    }, t.TeaserPoint),
                    TeaserPointHovered: sl({
                        background: e.palette.primary.main,
                        color: e.palette.primary.contrastText,
                        borderColor: void 0
                    }, t.TeaserPointHovered)
                }
            };

            function pl(e) {
                return pl = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, pl(e)
            }

            function dl(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function yl(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? dl(Object(n), !0).forEach(function(t) {
                        fl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : dl(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function fl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != pl(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != pl(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == pl(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var gl = function(e, t) {
                return {
                    BetSlipTotals: yl({
                        borderColor: "unset",
                        borderWidth: 0,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                        color: void 0,
                        spacing: e.spacing(),
                        background: e.palette.common.white,
                        paddingVertical: e.spacing(2),
                        paddingHorizontal: e.spacing(2),
                        borderRadius: 2 * e.shape.borderRadius
                    }, t.BetSlipTotals),
                    BetSlipTotalsValue: yl({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        color: void 0
                    }, t.BetSlipTotalsValue),
                    BetSlipTotalsWinValue: yl({
                        font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"],
                        color: void 0
                    }, t.BetSlipTotalsWinValue),
                    BetSlipTotalsDivider: yl({
                        background: "rgba(0, 0, 0, 0.12)",
                        height: 1,
                        width: "100%"
                    }, t.BetSlipTotalsDivider),
                    BetSlipTotalsWinLabel: yl({
                        font: [e.typography.fontFamily, 16, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                        color: void 0
                    }, t.BetSlipTotalsWinLabel)
                }
            };

            function ml(e) {
                return ml = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ml(e)
            }

            function bl(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function hl(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? bl(Object(n), !0).forEach(function(t) {
                        Sl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : bl(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Sl(e, t, n) {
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
            var vl = function(e, t) {
                return {
                    BetSlipTotoCampaignSelection: hl({
                        color: e.palette.text.primary,
                        background: "unset",
                        borderWidth: "0 0 0 2px",
                        paddingVertical: e.spacing(.5),
                        paddingHorizontal: e.spacing(1.5),
                        borderColor: e.palette.text.primary,
                        borderRadius: 4,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.BetSlipTotoCampaignSelection),
                    BetSlipTotoCampaignSelections: hl({
                        borderRadius: 4,
                        background: e.palette.background.paper,
                        borderColor: "unset",
                        borderWidth: 0,
                        paddingVertical: e.spacing(.5),
                        paddingHorizontal: e.spacing(.5),
                        spacing: e.spacing(.5)
                    }, t.BetSlipTotoCampaignSelections),
                    BetSlipTotoCampaignSelectionOdd: hl({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.BetSlipTotoCampaignSelectionOdd),
                    BetSlipTotoCampaignCompact: hl({
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                        color: e.palette.text.primary
                    }, t.BetSlipTotoCampaignCompact)
                }
            };

            function Bl(e) {
                return Bl = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Bl(e)
            }

            function xl(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function jl(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? xl(Object(n), !0).forEach(function(t) {
                        wl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xl(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function wl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Bl(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Bl(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Bl(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var Ol = function(e, t) {
                return {
                    BetSlipViewTabs: jl({
                        borderRadius: 0,
                        borderWidth: 0,
                        borderColor: "unset",
                        spacing: e.spacing(1.5)
                    }, t.BetSlipViewTabs),
                    BetSlipViewTab: jl({
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: 0,
                        paddingVertical: e.spacing(0),
                        paddingHorizontal: e.spacing(0),
                        font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightBold, "24px"],
                        spacing: e.spacing(),
                        background: e.palette.primary.main,
                        color: e.palette.text.secondary
                    }, t.BetSlipViewTab),
                    BetSlipViewTabSelected: jl({
                        borderColor: e.palette.primary.main,
                        color: e.palette.primary.contrastText
                    }, t.BetSlipViewTabSelected),
                    BetSlipViewTabCount: jl({
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: "50%",
                        color: e.palette.primary.main,
                        background: e.palette.text.secondary,
                        paddingHorizontal: e.spacing(.5),
                        paddingVertical: e.spacing(.5),
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"],
                        width: 16,
                        height: 16
                    }, t.BetSlipViewTabCount),
                    BetSlipViewTabSelectedCount: jl({
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: "50%",
                        color: e.palette.text.primary,
                        background: e.palette.common.white,
                        font: [e.typography.fontFamily, 12, e.typography.fontStyleNormal, e.typography.fontWeightBold, "14px"]
                    }, t.BetSlipViewTabCount)
                }
            };

            function Cl(e) {
                return Cl = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, Cl(e)
            }

            function Pl(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, o)
                }
                return n
            }

            function Al(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Pl(Object(n), !0).forEach(function(t) {
                        Tl(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Pl(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function Tl(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Cl(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var o = n.call(e, t || "default");
                            if ("object" != Cl(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Cl(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var kl = function(e, t) {
                return {
                    BetSlipSuggestion: Al({
                        spacing: e.spacing(),
                        background: e.palette.common.white,
                        borderColor: "unset",
                        borderWidth: 0,
                        borderRadius: e.shape.borderRadius,
                        paddingHorizontal: e.spacing(1.5),
                        paddingVertical: e.spacing(1.5)
                    }, t.BetSlipSuggestion),
                    BetSlipSuggestionHeader: Al({
                        color: e.palette.primary.contrastText,
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"],
                        iconWidth: 16,
                        iconHeight: 16
                    }, t.BetSlipSuggestionHeader),
                    BetSlipSuggestionBox: Al({
                        background: "#EEF0F6",
                        paddingHorizontal: e.spacing(.75),
                        paddingVertical: e.spacing(.75),
                        spacing: e.spacing(.75),
                        borderRadius: e.shape.borderRadius,
                        borderColor: "unset",
                        borderWidth: 0
                    }, t.BetSlipSuggestionBox),
                    BetSlipSuggestionBoxEvent: Al({
                        spacing: e.spacing(.5),
                        color: e.palette.primary.contrastText,
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightMedium, "15px"],
                        iconColor: "currentcolor",
                        iconWidth: 16,
                        iconHeight: 16
                    }, t.BetSlipSuggestionBoxEvent),
                    BetSlipSuggestionBoxDate: Al({
                        color: e.palette.grey.A200,
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightRegular, "15px"]
                    }, t.BetSlipSuggestionBoxEvent),
                    BetSlipSuggestionBoxSelection: Al({
                        spacing: e.spacing(.5),
                        color: e.palette.grey.A200,
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.BetSlipSuggestionBoxSelection),
                    BetSlipSuggestionBoxMarketName: Al({
                        color: e.palette.text.primary,
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"]
                    }, t.BetSlipSuggestionBoxMarketName)
                }
            }
        }
    }
]);