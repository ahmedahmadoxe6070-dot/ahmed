"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [225], {
        30225: (e, t, r) => {
            r.d(t, {
                TA: () => K,
                fM: () => I,
                wx: () => V,
                j3: () => U,
                vb: () => ie,
                nK: () => ue,
                DF: () => ce,
                ME: () => oe,
                nG: () => Z
            });
            var n = r(14041),
                o = r(24662),
                a = r(59349),
                i = o.Ay.div.withConfig({
                    displayName: "WatchersLiveChatstyled__WatchersLiveChatContainer",
                    componentId: "sc-18jlq1w-0"
                })(["display:flex;flex-direction:column;overflow:hidden;&{&[data-apply-shadow='false']{box-shadow:none;}}", ""], function(e) {
                    var t = e.theme.preset.WatchersLiveChat;
                    return (0, o.AH)(["&[data-apply-shadow='true']{box-shadow:", ";}background:", ";", ";"], null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, a.se.getBorderStyles(t))
                }),
                l = o.Ay.div.withConfig({
                    displayName: "WatchersLiveChatstyled__WatchersLiveChatFrameContainer",
                    componentId: "sc-18jlq1w-1"
                })(["display:flex;height:100%;"]),
                u = o.Ay.button.withConfig({
                    displayName: "WatchersLiveChatstyled__WatchersLiveChatButton",
                    componentId: "sc-18jlq1w-2"
                })(["cursor:pointer;display:flex;", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.WatchersLiveChatButton,
                        n = t.WatchersLiveChatButtonHovered;
                    return (0, o.AH)(["", ""], a.se.getButtonStyles({
                        common: r,
                        hovered: n
                    }))
                }),
                c = o.Ay.div.withConfig({
                    displayName: "WatchersLiveChatstyled__WatchersLiveChatPortalWrapper",
                    componentId: "sc-18jlq1w-3"
                })(["z-index:16;display:flex;justify-content:center;position:fixed;align-items:end;transition:all 0.3s ease-in-out;overflow:hidden;background:rgba(0,0,0,0.6);"]),
                s = o.Ay.div.withConfig({
                    displayName: "WatchersLiveChatstyled__WatchersLiveChatPortalContainer",
                    componentId: "sc-18jlq1w-4"
                })(["width:100%;height:100%;"]),
                d = r(32808),
                f = r(29269),
                p = r(69046),
                h = r(13983),
                y = r(8145),
                v = r(58999),
                m = r(64968),
                b = r(131),
                g = o.Ay.div.withConfig({
                    displayName: "WatchersLiveChatHeaderVariant0styled__HeaderContainer",
                    componentId: "sc-1pifsg4-0"
                })(["display:grid;grid-template-columns:auto max-content;align-items:center;cursor:auto;pointer-events:none;&[data-clickable='true']{cursor:pointer;pointer-events:auto;}", ""], function(e) {
                    var t = e.theme.preset,
                        r = t.WatchersLiveChatHeader,
                        n = t.WatchersLiveChat;
                    return (0, o.AH)(["background:", ";box-shadow:", ";text-shadow:", ";color:", ";text-transform:", ";", ";", ";", " &[data-open='false']{", ";}"], null == r ? void 0 : r.background, null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.textShadow, null == r ? void 0 : r.color, null == r ? void 0 : r.textTransform, a.se.getPaddingStyles(r), a.se.getBorderStyles(r), a.se.getFontStyles(null == r ? void 0 : r.font), a.se.getBorderStyles(n))
                }),
                w = (0, o.Ay)(b.QE).withConfig({
                    displayName: "WatchersLiveChatHeaderVariant0styled__HeaderOpenIndicator",
                    componentId: "sc-1pifsg4-1"
                })([""]),
                C = r(31085),
                j = r(52554),
                O = o.Ay.div.withConfig({
                    displayName: "WatchersLiveChatHeaderVariant1styled__HeaderContainer",
                    componentId: "sc-1irvreq-0"
                })(["cursor:pointer;display:grid;justify-items:center;align-content:center;box-sizing:border-box;position:relative;", ""], function(e) {
                    var t = e.theme.preset.WatchersLiveChatHeaderCompact;
                    return (0, o.AH)(["height:", ";width:", ";box-shadow:", ";background:", ";gap:", ";", ";", ";"], (0, a.o$)(null == t ? void 0 : t.height), (0, a.o$)(null == t ? void 0 : t.width), null == t ? void 0 : t.boxShadow, null == t ? void 0 : t.background, (0, a.o$)(null == t ? void 0 : t.spacing), a.se.getPaddingStyles(t), a.se.getBorderStyles(t))
                }),
                x = o.Ay.div.withConfig({
                    displayName: "WatchersLiveChatHeaderVariant1styled__HeaderLabel",
                    componentId: "sc-1irvreq-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.WatchersLiveChatHeaderCompact;
                    return (0, o.AH)(["color:", ";text-transform:", ";", ";"], null == t ? void 0 : t.color, null == t ? void 0 : t.textTransform, a.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                S = (0, o.Ay)(j.Jg).withConfig({
                    displayName: "WatchersLiveChatHeaderVariant1styled__HeaderIcon",
                    componentId: "sc-1irvreq-2"
                })(["", ""], function(e) {
                    var t = e.theme.preset.WatchersLiveChatHeaderCompact;
                    return (0, o.AH)(["", ";color:", ";"], a.se.getSizeStyles({
                        width: null == t ? void 0 : t.iconWidth,
                        height: null == t ? void 0 : t.iconHeight
                    }), null == t ? void 0 : t.iconColor)
                }),
                P = (0, n.createContext)("center"),
                I = P.Provider,
                W = ["variant"];

            function L(e) {
                return L = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, L(e)
            }

            function k(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function H(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != L(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != L(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == L(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var A = H(H({}, v.hH.Default, function(e) {
                    var t = e.isEnabled,
                        r = e.isOpen,
                        n = e.toggle,
                        o = e.renderCloseIcon;
                    return (0, C.jsxs)(g, {
                        "data-clickable": t,
                        "data-open": r || !t,
                        onClick: function() {
                            return n()
                        },
                        children: [(0, C.jsx)(m.K, {
                            messageKey: "liveChat"
                        }), o ? o() : t ? (0, C.jsx)(w, {
                            isOpen: r
                        }) : null]
                    })
                }), v.hH.Compact, function(e) {
                    var t = e.isOpen,
                        r = e.isEnabled,
                        o = e.toggle,
                        a = (0, n.useContext)(P);
                    return (0, C.jsxs)(O, {
                        style: {
                            justifySelf: a
                        },
                        "data-clickable": r,
                        "data-open": t || !r,
                        onClick: function() {
                            return o()
                        },
                        children: [(0, C.jsx)(S, {
                            iconName: "Chat"
                        }), (0, C.jsx)(x, {
                            children: (0, C.jsx)(m.K, {
                                messageKey: "liveChatShort"
                            })
                        })]
                    })
                }),
                N = function(e) {
                    var t = e.variant,
                        r = function(e, t) {
                            if (null == e) return {};
                            var r, n, o = function(e, t) {
                                if (null == e) return {};
                                var r = {};
                                for (var n in e)
                                    if ({}.hasOwnProperty.call(e, n)) {
                                        if (-1 !== t.indexOf(n)) continue;
                                        r[n] = e[n]
                                    }
                                return r
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var a = Object.getOwnPropertySymbols(e);
                                for (n = 0; n < a.length; n++) r = a[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (o[r] = e[r])
                            }
                            return o
                        }(e, W),
                        o = (0, n.useContext)(y.gI).variants,
                        a = (0, n.useMemo)(function() {
                            var e;
                            return A[null !== (e = null != t ? t : null == o ? void 0 : o.WatchersLiveChatHeader) && void 0 !== e ? e : v.hH.Default]
                        }, [null == o ? void 0 : o.WatchersLiveChatHeader, t]);
                    return (0, C.jsx)(a, function(e) {
                        for (var t = 1; t < arguments.length; t++) {
                            var r = null != arguments[t] ? arguments[t] : {};
                            t % 2 ? k(Object(r), !0).forEach(function(t) {
                                H(e, t, r[t])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : k(Object(r)).forEach(function(t) {
                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                            })
                        }
                        return e
                    }({}, r))
                },
                E = r(19100),
                _ = r(90550),
                D = r(17266),
                B = r(83633);

            function z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, a, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (a = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? T(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var R = function(e) {
                    return e.split("-")[0]
                },
                M = function(e) {
                    var t, r = e.eventId,
                        o = e.eventName,
                        a = E.V.theming.useThemeName(),
                        i = z((0, n.useState)(R(_.i.culture)), 2),
                        l = i[0],
                        u = i[1],
                        c = ce(),
                        s = D.k.auth.useEncryptedPlayerId(),
                        d = D.k.auth.useEncryptedExtId(),
                        f = null != c ? c : {},
                        p = f.url,
                        h = f.apiKey,
                        y = f.themeModes,
                        v = void 0 === y ? [] : y,
                        m = f.roomId,
                        b = void 0 === m ? "" : m;
                    (0, B.iX)("onCultureChange", function(e) {
                        var t = e.culture;
                        return u(R(t))
                    });
                    var g = b || (null == r ? void 0 : r.toString());
                    if (!(g && s && d && h && p)) return null;
                    var w = new URL(p);
                    w.searchParams.set("roomId", g), w.searchParams.set("apikey", h), w.searchParams.set("userId", s), w.searchParams.set("extuserId", d), w.searchParams.set("lang", l), b || w.searchParams.set("title", o);
                    var C = null === (t = v.find(function(e) {
                        return e.themeName.toLowerCase() === a.toLowerCase()
                    })) || void 0 === t ? void 0 : t.mode;
                    return C && w.searchParams.set("mode", C), w.toString()
                },
                K = function(e) {
                    var t = e.eventName,
                        r = e.eventId,
                        n = e.onHeaderClick,
                        o = M({
                            eventId: r,
                            eventName: t
                        });
                    return o ? (0, C.jsxs)(i, {
                        "data-apply-shadow": !0,
                        style: {
                            borderBottomRightRadius: 0,
                            borderBottomLeftRadius: 0,
                            height: "100%"
                        },
                        children: [(0, C.jsx)(N, {
                            variant: v.hH.Default,
                            isOpen: !0,
                            isEnabled: !0,
                            toggle: function() {},
                            renderCloseIcon: function() {
                                return (0, C.jsx)(j.Jg, {
                                    iconName: "Close",
                                    onClick: function() {
                                        return null == n ? void 0 : n()
                                    }
                                })
                            }
                        }), (0, C.jsx)(l, {
                            children: (0, C.jsx)(q, {
                                url: o,
                                showContent: !0,
                                height: "100%"
                            })
                        })]
                    }) : null
                },
                V = function(e) {
                    var t = e.eventId,
                        r = e.eventName,
                        o = e.showExpansion,
                        a = M({
                            eventId: t,
                            eventName: r
                        }),
                        l = (0, d.fv)(d.qz.WatchersLiveChat),
                        u = l.isOpen,
                        c = l.toggle,
                        s = l.isInitialized;
                    if (o && !s || !a) return null;
                    var f = u || !o;
                    return (0, C.jsxs)(n.Fragment, {
                        children: [!u && o ? (0, C.jsx)(N, {
                            isEnabled: o,
                            isOpen: u,
                            toggle: function() {
                                return c(!u)
                            }
                        }) : null, (0, C.jsx)(i, {
                            "data-apply-shadow": f,
                            children: (0, C.jsxs)(n.Fragment, {
                                children: [f ? (0, C.jsx)(N, {
                                    variant: v.hH.Default,
                                    isEnabled: Boolean(o),
                                    isOpen: u,
                                    toggle: function() {
                                        return c(!u)
                                    }
                                }) : null, (0, C.jsx)(q, {
                                    url: a,
                                    showContent: f,
                                    height: 420
                                })]
                            })
                        })]
                    })
                },
                q = function(e) {
                    var t = e.url,
                        r = e.height,
                        o = e.showContent,
                        a = (0, h.Ci)();
                    return (0, n.useEffect)(function() {
                        var e = function(e) {
                            (0, f.YW)(e).with({
                                data: {
                                    type: "betRepeat",
                                    body: {
                                        action: "share",
                                        data: {
                                            barcode: f.P.select("betId"),
                                            userid: f.P.select("playerId")
                                        }
                                    }
                                }
                            }, function(e) {
                                var t = e.betId,
                                    r = e.playerId;
                                p.gD.watchersReuse({
                                    betId: Number(t),
                                    widgetInfo: a,
                                    playerId: r
                                })
                            })
                        };
                        return window.addEventListener("message", e),
                            function() {
                                return window.removeEventListener("message", e)
                            }
                    }, [a]), o ? (0, C.jsx)("iframe", {
                        style: {
                            height: r,
                            border: 0,
                            width: "100%"
                        },
                        src: t,
                        allow: "clipboard-read; clipboard-write; microphone;"
                    }) : null
                },
                F = r(17712);

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, a, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (a = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return J(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? J(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function J(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var U = function(e) {
                var t = e.eventId,
                    r = e.eventName,
                    o = e.trigger,
                    a = $(E.V.overlay.useSnap().overlayOffset, 3),
                    i = a[0],
                    l = void 0 === i ? 0 : i,
                    d = a[2],
                    f = void 0 === d ? 0 : d,
                    p = D.k.auth.useAccessToken(),
                    h = $((0, n.useState)(!1), 2),
                    y = h[0],
                    v = h[1],
                    m = (0, n.useRef)(null),
                    g = (0, n.useRef)(null);
                (0, F.Ls)([g], function(e) {
                    e.preventDefault(), w()
                });
                var w = function() {
                    v(!y), B.Bt.emit("onPopupToggle", {
                        isOpen: y
                    })
                };
                return p ? (0, C.jsxs)(n.Fragment, {
                    children: [o ? (0, n.cloneElement)(o, {
                        ref: m,
                        onClick: function() {
                            w()
                        }
                    }) : (0, C.jsx)(u, {
                        ref: m,
                        onClick: w,
                        children: (0, C.jsx)(j.Jg, {
                            iconName: "Chat"
                        })
                    }), y ? (0, C.jsx)(b.ZL, {
                        portalRef: m.current,
                        children: (0, C.jsx)(c, {
                            style: {
                                inset: "".concat(l, "px 0 ").concat(f, "px 0")
                            },
                            children: (0, C.jsx)(s, {
                                ref: g,
                                children: (0, C.jsx)(K, {
                                    eventName: r,
                                    eventId: t,
                                    onHeaderClick: w
                                })
                            })
                        })
                    }) : null]
                }) : null
            };

            function G(e) {
                return G = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, G(e)
            }

            function Q(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function X(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Q(Object(r), !0).forEach(function(t) {
                        Y(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Q(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function Y(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != G(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != G(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == G(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var Z = function(e, t) {
                return {
                    WatchersLiveChat: X({
                        borderColor: "unset",
                        borderWidth: 0,
                        background: e.palette.background.paper,
                        borderRadius: 2 * e.shape.borderRadius
                    }, t.WatchersLiveChat),
                    WatchersLiveChatButton: X(X({}, a.Wv), {}, {
                        background: e.palette.background.default,
                        iconColor: e.palette.primary.main,
                        paddingHorizontal: e.spacing(.75),
                        paddingVertical: e.spacing(.75),
                        borderRadius: e.shape.borderRadius
                    }, t.WatchersLiveChatButton),
                    WatchersLiveChatButtonHovered: X(X({}, a.HR), {}, {
                        background: e.palette.background.paper
                    }, t.WatchersLiveChatButtonHovered)
                }
            };

            function ee(e) {
                return ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ee(e)
            }

            function te(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function re(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? te(Object(r), !0).forEach(function(t) {
                        ne(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : te(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }

            function ne(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ee(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != ee(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ee(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var oe = function(e, t) {
                    return {
                        WatchersLiveChatHeader: re({
                            background: e.palette.primary.main,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                            color: e.palette.primary.contrastText,
                            paddingVertical: e.spacing(2),
                            paddingHorizontal: e.spacing(1.5),
                            textTransform: void 0,
                            borderWidth: 0,
                            borderColor: "unset"
                        }, t.WatchersLiveChatHeader),
                        WatchersLiveChatHeaderCompact: re({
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
                            iconWidth: 18,
                            iconHeight: 18,
                            boxShadow: "0 15px 80px rgba(0, 0, 0, 0.18), 0 1.87823px 10.0172px rgba(0, 0, 0, 0.09)"
                        }, t.WatchersLiveChatHeaderCompact)
                    }
                },
                ae = r(46195),
                ie = ae.z.object({
                    url: ae.z.string().optional(),
                    apiKey: ae.z.string().optional(),
                    themeModes: ae.z.object({
                        themeName: ae.z.string(),
                        mode: ae.z.union([ae.z.literal("dark"), ae.z.literal("light")])
                    }).array().default([]),
                    roomId: ae.z.string().default("")
                }),
                le = (0, n.createContext)({
                    url: "",
                    apiKey: "",
                    themeModes: [],
                    roomId: ""
                }),
                ue = function(e) {
                    var t, r, n = e.children,
                        o = e.value,
                        a = E.V.options.useOptions("watchersChatOptions"),
                        i = {
                            url: (null == o ? void 0 : o.url) || a.url,
                            apiKey: (null == o ? void 0 : o.apiKey) || a.apiKey,
                            roomId: (null == o ? void 0 : o.roomId) || a.roomId,
                            themeModes: (t = null == o ? void 0 : o.themeModes, r = a.themeModes, t && t.length > 0 ? t : r || [])
                        };
                    return (0, C.jsx)(le.Provider, {
                        value: i,
                        children: n
                    })
                },
                ce = function() {
                    return (0, n.useContext)(le)
                }
        }
    }
]);