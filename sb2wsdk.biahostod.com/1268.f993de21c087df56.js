"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [1268, 9303], {
        39303: (r, e, t) => {
            t.d(e, {
                Fc: () => k,
                C0: () => S,
                Wh: () => A,
                iX: () => I
            });
            var o = t(58999),
                n = t(64968),
                i = t(24662),
                l = t(59349),
                c = t(5240);

            function a(r) {
                return a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r) {
                    return typeof r
                } : function(r) {
                    return r && "function" == typeof Symbol && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
                }, a(r)
            }

            function u(r, e, t) {
                return (e = function(r) {
                    var e = function(r, e) {
                        if ("object" != a(r) || !r) return r;
                        var t = r[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var o = t.call(r, e || "default");
                            if ("object" != a(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(r)
                    }(r, "string");
                    return "symbol" == a(e) ? e : e + ""
                }(e)) in r ? Object.defineProperty(r, e, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : r[e] = t, r
            }
            var s = function(r) {
                    var e = r.alertType,
                        t = r.theme.preset,
                        n = t.AlertInfo,
                        i = t.AlertError,
                        l = t.AlertSuccess,
                        c = t.AlertWarning;
                    return u(u(u(u({}, o.vT.Info, n), o.vT.Error, i), o.vT.Success, l), o.vT.Warning, c)[e]
                },
                p = t(52554);

            function f(r) {
                return f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r) {
                    return typeof r
                } : function(r) {
                    return r && "function" == typeof Symbol && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
                }, f(r)
            }

            function y(r, e) {
                var t = Object.keys(r);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(r);
                    e && (o = o.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(r, e).enumerable
                    })), t.push.apply(t, o)
                }
                return t
            }

            function b(r) {
                for (var e = 1; e < arguments.length; e++) {
                    var t = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? y(Object(t), !0).forEach(function(e) {
                        d(r, e, t[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(t)) : y(Object(t)).forEach(function(e) {
                        Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(t, e))
                    })
                }
                return r
            }

            function d(r, e, t) {
                return (e = function(r) {
                    var e = function(r, e) {
                        if ("object" != f(r) || !r) return r;
                        var t = r[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var o = t.call(r, e || "default");
                            if ("object" != f(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(r)
                    }(r, "string");
                    return "symbol" == f(e) ? e : e + ""
                }(e)) in r ? Object.defineProperty(r, e, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : r[e] = t, r
            }
            var m = i.Ay.div.withConfig({
                    displayName: "Alertstyled__AlertMessage",
                    componentId: "sc-327nv7-0"
                })([""]),
                g = (0, i.Ay)(p.Jg).withConfig({
                    displayName: "Alertstyled__AlertSystemIcon",
                    componentId: "sc-327nv7-1"
                })([""]),
                v = i.Ay.button.withConfig({
                    displayName: "Alertstyled__AlertButton",
                    componentId: "sc-327nv7-2"
                })(["cursor:pointer;border:1px solid rgb(102,60,0);border-radius:4px;background:transparent;color:rgb(102,60,0);padding:8px;pointer-events:auto;", " ", ""], !c.CN && (0, i.AH)(["@media (hover:hover) and (pointer:fine){:hover{background:rgba(255,255,255,0.4);}}"]), function(r) {
                    var e = r.theme,
                        t = r.alertType,
                        o = s({
                            alertType: t,
                            theme: e
                        });
                    return (0, i.AH)(["border-color:", ";color:", ";"], null == o ? void 0 : o.borderColor, null == o ? void 0 : o.color)
                }),
                j = (0, i.i7)(["from{opacity:0}to{opacity:1}"]),
                h = (0, i.i7)(["from{opacity:1}to{opacity:0}"]),
                O = i.Ay.div.withConfig({
                    displayName: "Alertstyled__AlertContainer",
                    componentId: "sc-327nv7-3"
                })(["display:grid;grid-auto-flow:column;grid-template-columns:auto 1fr auto;grid-gap:16px;align-items:center;min-height:40px;backdrop-filter:blur(10px);", ""], function(r) {
                    var e = r.theme,
                        t = r.alertType,
                        o = e.preset.Alert,
                        n = s({
                            alertType: t,
                            theme: e
                        });
                    return (0, i.AH)(["", " background:", ";color:", ";", "{color:", ";}", " ", ""], l.se.getPaddingStyles(o), null == n ? void 0 : n.background, null == n ? void 0 : n.color, g, null == n ? void 0 : n.iconColor, l.se.getBorderStyles(b(b({}, o), {}, {
                        borderColor: null == n ? void 0 : n.borderColor
                    })), l.se.getFontStyles(null == o ? void 0 : o.font))
                }),
                w = i.Ay.div.withConfig({
                    displayName: "Alertstyled__AlertsContainer",
                    componentId: "sc-327nv7-4"
                })(["display:grid;grid-gap:8px;transition:all 0.3s ease-in-out;", "{&[data-self-distructable='false']{animation:", " 0.5s ease forwards;}&[data-self-distructable='true']{animation:", " 0.5s ease forwards,", " 0.3s ease forwards 8s;}}"], O, j, j, h),
                S = i.Ay.div.withConfig({
                    displayName: "Alertstyled__AlertProcessedButtons",
                    componentId: "sc-327nv7-5"
                })(["display:grid;grid-gap:8px;grid-auto-flow:column;"]),
                P = t(31085),
                A = function(r) {
                    var e = r.children;
                    return (0, P.jsx)(w, {
                        children: e
                    })
                },
                k = function(r) {
                    var e = r.className,
                        t = r.type,
                        o = r.message,
                        i = r.actions,
                        l = r.autoRemove;
                    return (0, P.jsxs)(O, {
                        alertType: t,
                        className: e,
                        "data-self-distructable": l,
                        children: [(0, P.jsx)(x, {
                            type: t
                        }), o ? (0, P.jsx)(m, {
                            children: (0, P.jsx)(n.K, {
                                messageKey: o.key,
                                values: o.values
                            })
                        }) : null, i.length > 0 ? (0, P.jsx)(S, {
                            children: i.map(function(r) {
                                return (0, P.jsx)(v, {
                                    alertType: t,
                                    onClick: function() {
                                        return r.onClick()
                                    },
                                    children: (0, P.jsx)(n.K, {
                                        messageKey: r.key
                                    })
                                }, r.key)
                            })
                        }) : null]
                    })
                },
                x = function(r) {
                    switch (r.type) {
                        case o.vT.Success:
                            return (0, P.jsx)(g, {
                                iconName: "Check"
                            });
                        case o.vT.Error:
                            return (0, P.jsx)(g, {
                                iconName: "Info"
                            });
                        case o.vT.Warning:
                            return (0, P.jsx)(g, {
                                iconName: "Warning"
                            });
                        case o.vT.Info:
                            return (0, P.jsx)(g, {
                                iconName: "Info"
                            })
                    }
                };

            function C(r) {
                return C = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r) {
                    return typeof r
                } : function(r) {
                    return r && "function" == typeof Symbol && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
                }, C(r)
            }

            function T(r, e) {
                var t = Object.keys(r);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(r);
                    e && (o = o.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(r, e).enumerable
                    })), t.push.apply(t, o)
                }
                return t
            }

            function N(r) {
                for (var e = 1; e < arguments.length; e++) {
                    var t = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? T(Object(t), !0).forEach(function(e) {
                        E(r, e, t[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(t)) : T(Object(t)).forEach(function(e) {
                        Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(t, e))
                    })
                }
                return r
            }

            function E(r, e, t) {
                return (e = function(r) {
                    var e = function(r, e) {
                        if ("object" != C(r) || !r) return r;
                        var t = r[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var o = t.call(r, e || "default");
                            if ("object" != C(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(r)
                    }(r, "string");
                    return "symbol" == C(e) ? e : e + ""
                }(e)) in r ? Object.defineProperty(r, e, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : r[e] = t, r
            }
            var I = function(r, e) {
                return {
                    Alert: N({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: r.shape.borderRadius,
                        font: [r.typography.fontFamily, r.typography.fontSize, r.typography.fontStyleNormal, r.typography.fontWeightRegular, "21px"],
                        paddingHorizontal: r.spacing(2),
                        paddingVertical: r.spacing(2)
                    }, e.Alert),
                    AlertWarning: N({
                        background: r.palette.warning.light,
                        iconColor: r.palette.warning.dark,
                        color: r.palette.warning.contrastText
                    }, e.AlertWarning),
                    AlertInfo: N({
                        background: r.palette.info.light,
                        iconColor: r.palette.info.dark,
                        color: r.palette.info.contrastText
                    }, e.AlertInfo),
                    AlertSuccess: N({
                        background: r.palette.success.light,
                        iconColor: r.palette.success.dark,
                        color: r.palette.success.contrastText
                    }, e.AlertSuccess),
                    AlertError: N({
                        background: r.palette.error.light,
                        iconColor: r.palette.error.dark,
                        color: r.palette.error.contrastText
                    }, e.AlertError)
                }
            }
        },
        51268: (r, e, t) => {
            t.r(e), t.d(e, {
                WAlert: () => y,
                WAlertPropsSchema: () => l,
                default: () => b
            });
            var o = t(39303),
                n = t(5240),
                i = t(88339),
                l = t(46195).z.object({}),
                c = t(31085);

            function a(r) {
                return a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(r) {
                    return typeof r
                } : function(r) {
                    return r && "function" == typeof Symbol && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r
                }, a(r)
            }

            function u(r, e) {
                var t = Object.keys(r);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(r);
                    e && (o = o.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(r, e).enumerable
                    })), t.push.apply(t, o)
                }
                return t
            }

            function s(r) {
                for (var e = 1; e < arguments.length; e++) {
                    var t = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? u(Object(t), !0).forEach(function(e) {
                        p(r, e, t[e])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(t)) : u(Object(t)).forEach(function(e) {
                        Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(t, e))
                    })
                }
                return r
            }

            function p(r, e, t) {
                return (e = function(r) {
                    var e = function(r, e) {
                        if ("object" != a(r) || !r) return r;
                        var t = r[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var o = t.call(r, e || "default");
                            if ("object" != a(o)) return o;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(r)
                    }(r, "string");
                    return "symbol" == a(e) ? e : e + ""
                }(e)) in r ? Object.defineProperty(r, e, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : r[e] = t, r
            }
            var f = function() {
                    var r = i.a.alerts.useSnap().alerts;
                    return 0 === r.length ? null : (0, c.jsx)(o.Wh, {
                        children: r.map(function(r) {
                            return (0, c.jsx)(o.Fc, s({}, r), r.id)
                        })
                    })
                },
                y = function(r) {
                    var e = l.safeParse(r);
                    return e.success ? (0, c.jsx)(f, s({}, e.data)) : ((0, n.gT)(e.error.errors, "WAlert"), null)
                };
            const b = y
        }
    }
]);