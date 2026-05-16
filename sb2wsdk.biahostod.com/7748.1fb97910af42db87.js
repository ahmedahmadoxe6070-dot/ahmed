"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [605, 2986, 5367, 7748], {
        55367: (t, o, r) => {
            r.d(o, {
                dy: () => u,
                Ip: () => M,
                u7: () => h,
                tT: () => w
            });
            var e = r(58999),
                n = r(64968),
                a = r(24662),
                i = r(59349),
                p = a.Ay.button.withConfig({
                    displayName: "ShowMoreButtonstyled__ShowMoreButtonContainer",
                    componentId: "sc-15hqjzx-0"
                })(["cursor:pointer;", ""], function(t) {
                    var o = t.theme.preset,
                        r = o.ShowMoreButton,
                        e = o.ShowMoreButtonHovered;
                    return (0, a.AH)(["", ";"], i.se.getButtonStyles({
                        common: r,
                        hovered: e
                    }))
                }),
                y = r(3105),
                l = r(31085),
                u = function(t) {
                    var o = t.showButton,
                        r = t.onClick,
                        a = t.sportId,
                        i = (0, y.kk)(),
                        u = i.showMoreButton;
                    return "footer" === i.showMoreButtonPosition && u && o && a !== e.Ns.Others ? (0, l.jsx)(p, {
                        onClick: r,
                        children: (0, l.jsx)(n.K, {
                            messageKey: "View all events"
                        })
                    }) : null
                };

            function c(t) {
                return c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, c(t)
            }

            function s(t, o) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var e = Object.getOwnPropertySymbols(t);
                    o && (e = e.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(t, o).enumerable
                    })), r.push.apply(r, e)
                }
                return r
            }

            function g(t) {
                for (var o = 1; o < arguments.length; o++) {
                    var r = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? s(Object(r), !0).forEach(function(o) {
                        d(t, o, r[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : s(Object(r)).forEach(function(o) {
                        Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(r, o))
                    })
                }
                return t
            }

            function d(t, o, r) {
                return (o = function(t) {
                    var o = function(t, o) {
                        if ("object" != c(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var e = r.call(t, o || "default");
                            if ("object" != c(e)) return e;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == c(o) ? o : o + ""
                }(o)) in t ? Object.defineProperty(t, o, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[o] = r, t
            }
            var h = function(t, o) {
                return {
                    ShowMoreButton: g(g({}, i.Wv), {}, {
                        borderColor: "unset",
                        borderWidth: 0,
                        paddingHorizontal: t.spacing(),
                        paddingVertical: t.spacing(),
                        background: t.palette.background.paper,
                        color: t.palette.text.primary,
                        borderRadius: 2 * t.shape.borderRadius,
                        textTransform: "capitalize",
                        font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightRegular, "normal"]
                    }, o.ShowMoreButton),
                    ShowMoreButtonHovered: g({
                        background: t.palette.grey[300]
                    }, o.ShowMoreButtonHovered)
                }
            };

            function f(t) {
                return f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                }, f(t)
            }

            function m(t, o) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var e = Object.getOwnPropertySymbols(t);
                    o && (e = e.filter(function(o) {
                        return Object.getOwnPropertyDescriptor(t, o).enumerable
                    })), r.push.apply(r, e)
                }
                return r
            }

            function b(t) {
                for (var o = 1; o < arguments.length; o++) {
                    var r = null != arguments[o] ? arguments[o] : {};
                    o % 2 ? m(Object(r), !0).forEach(function(o) {
                        S(t, o, r[o])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : m(Object(r)).forEach(function(o) {
                        Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(r, o))
                    })
                }
                return t
            }

            function S(t, o, r) {
                return (o = function(t) {
                    var o = function(t, o) {
                        if ("object" != f(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var e = r.call(t, o || "default");
                            if ("object" != f(e)) return e;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === o ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == f(o) ? o : o + ""
                }(o)) in t ? Object.defineProperty(t, o, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[o] = r, t
            }
            var w = function(t, o) {
                    return {
                        EventsByChampionshipsShowMoreHeaderButton: b(b({}, i.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            background: "transparent",
                            paddingHorizontal: t.spacing(.5),
                            paddingVertical: t.spacing(.5),
                            color: t.palette.text.primary,
                            textTransform: "capitalize",
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"]
                        }, o.EventsByChampionshipsShowMoreHeaderButton),
                        OutrightsByChampionshipsShowMoreHeaderButton: b(b({}, i.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            background: "transparent",
                            paddingHorizontal: t.spacing(.5),
                            paddingVertical: t.spacing(.5),
                            color: t.palette.text.primary,
                            textTransform: "capitalize",
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"]
                        }, o.OutrightsByChampionshipsShowMoreHeaderButton),
                        LiveNowShowMoreHeaderButton: b(b({}, i.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            background: "transparent",
                            paddingHorizontal: t.spacing(.5),
                            paddingVertical: t.spacing(.5),
                            color: t.palette.text.primary,
                            textTransform: "capitalize",
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"]
                        }, o.LiveNowShowMoreHeaderButton),
                        LiveNowStreamingShowMoreHeaderButton: b(b({}, i.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            background: "transparent",
                            paddingHorizontal: t.spacing(.5),
                            paddingVertical: t.spacing(.5),
                            color: t.palette.text.primary,
                            textTransform: "capitalize",
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"]
                        }, o.LiveNowStreamingShowMoreHeaderButton),
                        UpcomingShowMoreHeaderButton: b(b({}, i.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            background: "transparent",
                            paddingHorizontal: t.spacing(.5),
                            paddingVertical: t.spacing(.5),
                            color: t.palette.text.primary,
                            textTransform: "capitalize",
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"]
                        }, o.UpcomingShowMoreHeaderButton),
                        UpcomingStreamingShowMoreHeaderButton: b(b({}, i.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            background: "transparent",
                            paddingHorizontal: t.spacing(.5),
                            paddingVertical: t.spacing(.5),
                            color: t.palette.text.primary,
                            textTransform: "capitalize",
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"]
                        }, o.UpcomingStreamingShowMoreHeaderButton),
                        HighlightsShowMoreHeaderButton: b(b({}, i.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            background: "transparent",
                            paddingHorizontal: t.spacing(.5),
                            paddingVertical: t.spacing(.5),
                            color: t.palette.text.primary,
                            textTransform: "capitalize",
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"]
                        }, o.HighlightsShowMoreHeaderButton),
                        RewardsSystemShowMoreHeaderButton: b(b({}, i.Wv), {}, {
                            borderColor: "unset",
                            borderWidth: 0,
                            background: "transparent",
                            paddingHorizontal: t.spacing(.5),
                            paddingVertical: t.spacing(.5),
                            color: t.palette.text.primary,
                            textTransform: "capitalize",
                            font: [t.typography.fontFamily, t.typography.fontSize, t.typography.fontStyleNormal, t.typography.fontWeightMedium, "normal"]
                        }, o.RewardsSystemShowMoreHeaderButton)
                    }
                },
                v = a.Ay.button.withConfig({
                    displayName: "ShowMoreHeaderButtonstyled__ShowMoreHeaderButtonContainer",
                    componentId: "sc-1ojqieb-0"
                })(["cursor:pointer;display:flex;align-items:center;gap:4px;", ""], function(t) {
                    var o = t.theme,
                        r = t.variant,
                        e = o.preset;
                    e.UpcomingShowMoreHeaderButton, e.EventsByChampionshipsShowMoreHeaderButton, e.HighlightsShowMoreHeaderButton, e.LiveNowStreamingShowMoreHeaderButton, e.LiveNowShowMoreHeaderButton, e.OutrightsByChampionshipsShowMoreHeaderButton, e.RewardsSystemShowMoreHeaderButton, e.UpcomingStreamingShowMoreHeaderButton;
                    return (0, a.AH)(["", ";"], i.se.getButtonStyles({
                        common: o.preset[r]
                    }))
                }),
                B = r(52554),
                M = function(t) {
                    var o = t.showButton,
                        r = t.onClick,
                        a = t.sportId,
                        i = t.variant,
                        p = (0, y.kk)().showMoreButton;
                    return o && p && a !== e.Ns.Others ? (0, l.jsxs)(v, {
                        variant: i,
                        onClick: r,
                        children: [(0, l.jsx)(n.K, {
                            messageKey: "View all events"
                        }), (0, l.jsx)(B.Jg, {
                            iconName: "ChevronRight"
                        })]
                    }) : null
                }
        }
    }
]);