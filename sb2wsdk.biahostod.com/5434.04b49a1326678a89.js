"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [5434], {
        75380: (e, t, n) => {
            n.d(t, {
                DR: () => g,
                vA: () => m,
                O4: () => y,
                Ug: () => b,
                dy: () => S
            });
            var r = n(46195),
                o = n(5240),
                i = n(56493),
                a = n(38089),
                l = n(64349),
                c = n(29265),
                s = n(14661),
                u = n(33673),
                d = n(83813),
                p = n(83633),
                h = r.z.string().trim().min(3, {
                    message: "Please type at least 3 letters"
                }),
                f = (0, i.rn)(function(e) {
                    var t = e.clearOnSelect;
                    return (0, a.vt)()((0, i.EW)(function(e, n) {
                        return {
                            data: s.q0.create(),
                            searchString: "",
                            clearOnSelect: t,
                            error: void 0,
                            noEvents: !1,
                            service: new l.hd({
                                useValidation: !0,
                                path: u.T9.search.events,
                                onResponse: function(t) {
                                    e({
                                        data: s.q0.mapSearch(t)
                                    })
                                }
                            }),
                            fetch: (0, o.sg)(function() {
                                var t = n(),
                                    r = t.searchString;
                                !t.error && r.trim() && (e(function(e) {
                                    return (0, d.jM)(e, function(e) {
                                        e.data.isLoading = !0
                                    })
                                }), n().service.fetch({
                                    searchString: r
                                }), p.Bt.emit("onContentSearch", {
                                    query: r
                                }))
                            }, 500),
                            clear: function() {
                                e(function(e) {
                                    return (0, d.jM)(e, function(e) {
                                        e.data = s.q0.create(), e.data.isLoading = !1, e.searchString = ""
                                    })
                                })
                            },
                            onSelect: function() {
                                n().clearOnSelect && n().clear()
                            },
                            setSearchString: function(t) {
                                e(function(e) {
                                    return (0, d.jM)(e, function(e) {
                                        e.searchString = t, t || (e.data = s.q0.create(), e.data.isLoading = !1)
                                    })
                                }), n().fetch()
                            }
                        }
                    }, function(e) {
                        var t = h.safeParse(e.searchString);
                        return {
                            error: e.searchString && !t.success ? t.error.format()._errors[0] : void 0,
                            noEvents: !e.data.isLoading && Boolean(e.searchString.trim()) && 0 === e.data.events.length && 0 === e.data.searchChampionships.length
                        }
                    }))
                }, "EventSearchStoreContext"),
                v = f.useContextStore,
                g = f.Provider,
                y = function() {
                    return v(function(e) {
                        return e.data
                    })
                },
                m = function() {
                    return v((0, c.k)(function(e) {
                        return {
                            onSelect: e.onSelect,
                            clear: e.clear
                        }
                    }))
                },
                b = function() {
                    return v((0, c.k)(function(e) {
                        return {
                            error: e.error,
                            noEvents: e.noEvents
                        }
                    }))
                },
                S = function() {
                    return v((0, c.k)(function(e) {
                        return [e.searchString, e.setSearchString]
                    }))
                }
        },
        75434: (e, t, n) => {
            n.d(t, {
                bs: () => le,
                Cb: () => I,
                Qf: () => pe
            });
            var r = n(14041),
                o = n(75380),
                i = n(58999),
                a = n(33220),
                l = n(24662),
                c = n(5240),
                s = n(59349),
                u = n(17209),
                d = n(8145),
                p = n(58453),
                h = n(19100),
                f = n(90550),
                v = n(52554),
                g = function(e) {
                    var t, n = e.EventSearchInputFocused,
                        r = e.EventSearchInput;
                    return (0, l.AH)(["", "{border-color:", ";background:", ";color:", ";}", "{box-shadow:", ";color:", ";background:", ";border-color:", ";::placeholder{color:", ";}}", "{color:", ";}"], S, null == n ? void 0 : n.borderColor, null == n ? void 0 : n.iconBackground, null !== (t = null == n ? void 0 : n.iconColor) && void 0 !== t ? t : null == r ? void 0 : r.color, m, null == n ? void 0 : n.boxShadow, null == n ? void 0 : n.color, null == n ? void 0 : n.background, null == n ? void 0 : n.borderColor, null == n ? void 0 : n.color, b, null == n ? void 0 : n.color)
                },
                y = l.Ay.div.withConfig({
                    displayName: "EventSearchInputstyled__SearchInputWrapper",
                    componentId: "sc-6snzee-0"
                })(["position:relative;display:grid;align-items:center;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.EventSearchInput,
                        r = t.EventSearchInputFocused;
                    return (0, l.AH)(["box-shadow:", ";", ";&:focus-within{", "}", ""], null == n ? void 0 : n.boxShadow, s.se.getBorderRadiusStyle(null == n ? void 0 : n.borderRadius), g({
                        EventSearchInputFocused: r,
                        EventSearchInput: n
                    }), !c.CN && (0, l.AH)(["@media (hover:hover) and (pointer:fine){&:hover{", "}}"], g({
                        EventSearchInputFocused: r,
                        EventSearchInput: n
                    })))
                }),
                m = l.Ay.input.withConfig({
                    displayName: "EventSearchInputstyled__SearchInput",
                    componentId: "sc-6snzee-1"
                })(["width:100%;box-sizing:border-box;outline:none;margin:0;-webkit-appearance:none;", ""], function(e) {
                    var t, n = e.theme.preset,
                        r = n.EventSearchInput,
                        o = n.EventSearchInputIcon,
                        i = (0, s._h)(r).normalized,
                        a = (0, s._h)({
                            paddingHorizontal: null !== (t = null == o ? void 0 : o.paddingHorizontal) && void 0 !== t ? t : 12
                        }).normalized;
                    return (0, l.AH)(["background:", ";box-shadow:", ";color:", ";", " ", " ", ";", ";padding-inline-start:calc( 16px + ", " + ", " + ", " );padding-inline-end:calc( 18px + ", " );::placeholder{color:", ";}"], null == r ? void 0 : r.background, null == r ? void 0 : r.boxShadow, null == r ? void 0 : r.color, s.se.getBorderStyles(r), s.se.getClippedTextStyles(), s.se.getFontStyles(null == r ? void 0 : r.font), s.se.getPaddingStyles(r), a.left, a.right, i.left, i.right, null == r ? void 0 : r.color)
                }),
                b = (0, l.Ay)(v.Jg).withConfig({
                    displayName: "EventSearchInputstyled__ClearIcon",
                    componentId: "sc-6snzee-2"
                })(["cursor:pointer;position:absolute;", " ", ""], s.se.getSizeStyles({
                    width: "18px"
                }), function(e) {
                    var t = e.theme.preset,
                        n = t.EventSearchInput,
                        r = t.VirtualKeyboardIcon,
                        o = (0, s._h)(n).normalized;
                    return (0, l.AH)(["color:", ";padding-inline-end:", ';inset-inline-end:0;&[data-right-shift="true"]{', "}"], null == n ? void 0 : n.color, o.right, (0, l.AH)(["inset-inline-end:calc( ", " );"], (0, s.o$)((null == r ? void 0 : r.iconWidth) || 16)))
                }),
                S = (0, l.Ay)(v.Jg).withConfig({
                    displayName: "EventSearchInputstyled__SearchIcon",
                    componentId: "sc-6snzee-3"
                })(["display:block;position:absolute;pointer-events:none;", ""], function(e) {
                    var t, n, r = e.theme.preset,
                        o = r.EventSearchInput,
                        i = r.EventSearchInputIcon,
                        a = "rtl" === f.i.direction;
                    return (0, l.AH)(["", " ", ";border-right:none;", ";box-shadow:", ";background:", ";color:", ";border-start-end-radius:0;border-end-end-radius:0;", ""], s.se.getSizeStyles({
                        width: "16px",
                        height: "100%"
                    }), s.se.getBorderRadiusStyle(null == o ? void 0 : o.borderRadius), s.se.getPaddingStyles({
                        paddingHorizontal: null !== (t = null == i ? void 0 : i.paddingHorizontal) && void 0 !== t ? t : 12
                    }), null == i ? void 0 : i.boxShadow, null == i ? void 0 : i.iconBackground, null !== (n = null == i ? void 0 : i.iconColor) && void 0 !== n ? n : null == o ? void 0 : o.color, a ? (0, l.AH)(["right:0;"]) : (0, l.AH)(["left:0;"]))
                }),
                x = n(31085),
                j = function(e) {
                    var t = e.searchString,
                        n = e.showClearButton,
                        o = e.onInputChange,
                        i = e.onClear,
                        a = e.autoFocus,
                        l = (0, u.WD)().translate,
                        c = (0, r.useRef)(null),
                        s = (0, r.useContext)(d.Av),
                        f = h.V.useSnap().resolutionType,
                        v = h.V.options.useVirtualKeyboardOptionsByResolution(f),
                        g = (null != v ? v : s).enabled;
                    return (0, r.useEffect)(function() {
                        var e;
                        a && (null === (e = c.current) || void 0 === e || e.focus())
                    }, [a]), (0, x.jsxs)(y, {
                        children: [(0, x.jsx)(p.$1, {
                            children: (0, x.jsx)(m, {
                                ref: c,
                                value: t,
                                placeholder: l("Enter team or championship name"),
                                onChange: function(e) {
                                    return o(e.target.value)
                                }
                            })
                        }), (0, x.jsx)(S, {
                            iconName: "Search"
                        }), t || n ? (0, x.jsx)(b, {
                            iconName: "Close",
                            onClick: function() {
                                return i()
                            },
                            "data-right-shift": g
                        }) : null]
                    })
                };

            function E(e) {
                return E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, E(e)
            }

            function w(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function C(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? w(Object(n), !0).forEach(function(t) {
                        O(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : w(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function O(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != E(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != E(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == E(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var I = function(e, t) {
                    return {
                        EventSearchInput: C(C({}, s.cH), {}, {
                            background: "#F3F3F4",
                            borderColor: "#F3F3F4",
                            borderRadius: 2 * e.shape.borderRadius,
                            borderWidth: 4,
                            color: e.palette.common.black,
                            font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightRegular, "normal"],
                            paddingHorizontal: e.spacing(2),
                            paddingVertical: e.spacing(1.5)
                        }, t.EventSearchInput),
                        EventSearchInputIcon: C({
                            paddingHorizontal: e.spacing(),
                            iconBackground: e.palette.primary.main,
                            iconColor: e.palette.common.black
                        }, t.EventSearchInputIcon),
                        EventSearchInputError: C({
                            color: "#d32f2f"
                        }, t.EventSearchInputError),
                        EventSearchInputHelper: C({
                            color: e.palette.grey[600],
                            font: [e.typography.fontFamily, 14, e.typography.fontStyleNormal, e.typography.fontWeightMedium, "normal"]
                        }, t.EventSearchInputHelper),
                        EventSearchInputFocused: C({
                            background: "white",
                            borderColor: e.palette.primary.main,
                            color: "currentColor",
                            iconColor: "currentColor",
                            iconBackground: e.palette.primary.main
                        }, t.EventSearchInputFocused)
                    }
                },
                k = l.Ay.div.withConfig({
                    displayName: "EventSearchstyled__HelperText",
                    componentId: "sc-1i9jz37-0"
                })(["display:flex;align-items:center;justify-content:center;text-align:center;min-height:50px;", ""], function(e) {
                    var t, n = e.theme.preset,
                        r = n.EventSearchInput,
                        o = n.EventSearchInputHelper;
                    return (0, l.AH)(["color:", ";", ";"], null !== (t = null == o ? void 0 : o.color) && void 0 !== t ? t : null == r ? void 0 : r.color, s.se.getFontStyles(null == o ? void 0 : o.font))
                }),
                A = (0, l.Ay)(k).withConfig({
                    displayName: "EventSearchstyled__HelperTextError",
                    componentId: "sc-1i9jz37-1"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventSearchInputError;
                    return (0, l.AH)(["color:", ";"], null == t ? void 0 : t.color)
                }),
                P = l.Ay.div.withConfig({
                    displayName: "EventSearchstyled__EventSearchContainer",
                    componentId: "sc-1i9jz37-2"
                })(["display:grid;grid-row-gap:8px;", ""], function(e) {
                    var t = e.theme.preset.EventSearch;
                    return (0, l.AH)(["background:", ";", ";", ";"], null == t ? void 0 : t.background, s.se.getPaddingStyles(t), s.se.getBorderStyles(t))
                }),
                B = l.Ay.div.withConfig({
                    displayName: "EventSearchstyled__EventSearchResultWrapper",
                    componentId: "sc-1i9jz37-3"
                })(["display:flex;flex-direction:column;box-sizing:border-box;z-index:3;", ""], function(e) {
                    var t, n = e.theme,
                        r = e.$offsetX,
                        o = e.$offsetY,
                        i = e.$strategy,
                        a = n.preset.EventSearchResultList;
                    return (0, l.AH)(["box-shadow:", ";background:", ";", ";", ";position:", ";top:", ";left:", ";"], null !== (t = null == a ? void 0 : a.boxShadow) && void 0 !== t ? t : "0 4px 10px rgba(0, 0, 0, 0.2)", null == a ? void 0 : a.background, s.se.getPaddingStyles(a), s.se.getBorderStyles(a), i, (0, s.o$)(null != o ? o : 0), (0, s.o$)(null != r ? r : 0))
                }),
                H = l.Ay.div.withConfig({
                    displayName: "EventSearchstyled__EventSearchResultList",
                    componentId: "sc-1i9jz37-4"
                })(["display:grid;overflow:auto;overscroll-behavior:contain;", ""], function(e) {
                    var t, n = e.theme.preset.EventSearchResultList;
                    return (0, l.AH)(["grid-row-gap:", ";"], (0, s.o$)(null !== (t = null == n ? void 0 : n.spacing) && void 0 !== t ? t : 8))
                }),
                _ = l.Ay.div.withConfig({
                    displayName: "EventSearchstyled__SearchInputContainer",
                    componentId: "sc-1i9jz37-5"
                })(["display:grid;grid-row-gap:6px;", ""], function(e) {
                    var t = e.hasError,
                        n = e.theme.preset.EventSearchInputError;
                    return t && (0, l.AH)(["", "{:focus{border-color:", ";}", "}"], m, null == n ? void 0 : n.color, !c.CN && (0, l.AH)(["@media (hover:hover) and (pointer:fine){:hover{border-color:", ";}}"], null == n ? void 0 : n.color))
                }),
                z = l.Ay.div.withConfig({
                    displayName: "EventSearchstyled__ChampionshipContainer",
                    componentId: "sc-1i9jz37-6"
                })(["cursor:pointer;display:grid;grid-template-columns:auto 1fr;align-items:center;grid-gap:8px;", ""], function(e) {
                    var t = e.theme.preset.EventSearchChampionshipBox;
                    return (0, l.AH)(["", " background:", ";color:", ";", " ", ""], s.se.getPaddingStyles(t), null == t ? void 0 : t.background, null == t ? void 0 : t.color, s.se.getFontStyles(null == t ? void 0 : t.font), s.se.getBorderStyles(t))
                }),
                F = l.Ay.div.withConfig({
                    displayName: "EventSearchstyled__ChampionshipInfo",
                    componentId: "sc-1i9jz37-7"
                })(["display:grid;"]),
                N = l.Ay.span.withConfig({
                    displayName: "EventSearchstyled__SportCategoryWrapper",
                    componentId: "sc-1i9jz37-8"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventSearchChampionshipBoxCategory;
                    return (0, l.AH)(["color:", ";", ""], null == t ? void 0 : t.color, s.se.getFontStyles(null == t ? void 0 : t.font))
                }),
                R = (0, l.Ay)(a.Z$).withConfig({
                    displayName: "EventSearchstyled__SportIconWrapper",
                    componentId: "sc-1i9jz37-9"
                })(["width:24px;height:24px;", ""], function(e) {
                    var t = e.theme.preset.EventSearchChampionshipBox;
                    return (0, a.RX)(t)
                });

            function W(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, l = [],
                            c = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            s = !0, o = e
                        } finally {
                            try {
                                if (!c && null != n.return && (a = n.return(), Object(a) !== a)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return L(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? L(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var D = function(e) {
                    var t = e.autoFocus,
                        n = e.onClose,
                        r = e.showClearButton,
                        i = e.children,
                        a = W((0, o.dy)(), 2),
                        l = a[0],
                        c = a[1],
                        s = (0, o.Ug)().error,
                        u = (0, o.vA)().clear;
                    return (0, x.jsxs)(_, {
                        hasError: Boolean(s),
                        children: [(0, x.jsx)(j, {
                            showClearButton: r,
                            autoFocus: t,
                            searchString: l,
                            onInputChange: function(e) {
                                return c(e)
                            },
                            onClear: function() {
                                u(), null == n || n()
                            }
                        }), i]
                    })
                },
                $ = n(53e3),
                V = n(90492),
                T = function(e) {
                    var t = e.onSelect,
                        n = e.data,
                        r = (0, o.vA)().onSelect,
                        a = function() {
                            r(), null == t || t()
                        };
                    return n.isLoading || 0 === n.events.length ? null : (0, x.jsx)(x.Fragment, {
                        children: (0, x.jsx)($.LD, {
                            headers: [],
                            children: n.events.map(function(e, t) {
                                return (0, x.jsx)(V.sT, {
                                    index: t,
                                    variant: i.YO.Default,
                                    event: e,
                                    data: n,
                                    onClick: a,
                                    showMarketsPlaceholder: !1,
                                    showSportIcon: !0,
                                    showAdditionalSportIcon: !0
                                }, e.id)
                            })
                        })
                    })
                },
                M = function(e) {
                    var t = e.onSelect,
                        n = e.data;
                    return n.isLoading || 0 === n.searchChampionships.length ? null : (0, x.jsx)(x.Fragment, {
                        children: n.searchChampionships.map(function(e) {
                            return (0, x.jsx)(q, {
                                onSelect: t,
                                championship: e
                            }, e.id)
                        })
                    })
                },
                q = function(e) {
                    var t = e.championship,
                        n = e.onSelect,
                        i = (0, r.useContext)(d.xu).onChampionshipSelect,
                        l = t.sport,
                        c = t.category,
                        s = (0, o.vA)().onSelect;
                    return (0, x.jsxs)(z, {
                        onClick: function() {
                            null == i || i({
                                championshipIds: [t.id],
                                sportTypeId: null == l ? void 0 : l.typeId,
                                championships: [t],
                                sport: l,
                                categories: c ? [c] : []
                            }), s(), null == n || n()
                        },
                        children: [(0, x.jsx)(R, {
                            children: (0, x.jsx)(a.kT, {
                                iconName: null == l ? void 0 : l.iconName,
                                sportId: null == l ? void 0 : l.id
                            })
                        }), (0, x.jsxs)(F, {
                            children: [(0, x.jsx)(N, {
                                children: "".concat(null == l ? void 0 : l.name, " \u2022 ").concat(null == c ? void 0 : c.name)
                            }), t.name]
                        })]
                    })
                },
                U = n(29269),
                Y = n(64968),
                K = function() {
                    var e = (0, o.Ug)(),
                        t = e.noEvents,
                        n = e.error;
                    return (0, U.YW)({
                        error: n,
                        noEvents: t
                    }).with({
                        error: U.P.string
                    }, function(e) {
                        var t = e.error;
                        return (0, x.jsx)(A, {
                            children: (0, x.jsx)(Y.K, {
                                messageKey: t
                            })
                        })
                    }).with({
                        noEvents: !0
                    }, function() {
                        return (0, x.jsx)(k, {
                            children: (0, x.jsx)(Y.K, {
                                messageKey: "No events found"
                            })
                        })
                    }).otherwise(function() {
                        return null
                    })
                },
                X = (0, l.Ay)(H).withConfig({
                    displayName: "EventSearchVariant0styled__EventSearchResultList",
                    componentId: "sc-19foxex-0"
                })(["", ""], function(e) {
                    var t = e.theme.preset.EventSearchResultList;
                    return (0, l.AH)(["background:", ";", ";", ";"], null == t ? void 0 : t.background, s.se.getPaddingStyles(t), s.se.getBorderStyles(t))
                }),
                J = function(e) {
                    var t = e.autoFocus,
                        n = e.onSelect,
                        r = e.onClose,
                        i = e.data,
                        a = (0, o.Ug)(),
                        l = a.noEvents,
                        c = a.error,
                        s = i.events.length || i.searchChampionships.length,
                        u = c || l;
                    return (0, x.jsxs)(P, {
                        children: [(0, x.jsx)(D, {
                            onClose: r,
                            autoFocus: t
                        }), s || u ? (0, x.jsx)(X, {
                            children: u ? (0, x.jsx)(K, {}) : (0, x.jsxs)(x.Fragment, {
                                children: [(0, x.jsx)(T, {
                                    data: i,
                                    onSelect: n
                                }), (0, x.jsx)(M, {
                                    data: i,
                                    onSelect: n
                                })]
                            })
                        }) : null]
                    })
                },
                Q = n(8671),
                Z = n(41540),
                G = function(e) {
                    var t = e.onSelect,
                        n = e.onClose,
                        r = e.autoFocus,
                        i = (0, o.O4)(),
                        a = (0, o.Ug)(),
                        l = a.noEvents,
                        s = a.error,
                        u = (0, Q.we)({
                            placement: "bottom-start",
                            whileElementsMounted: Z.ll,
                            middleware: [(0, Z.cY)(2), (0, Z.Ej)({
                                apply: function(e) {
                                    var t = e.availableHeight,
                                        n = e.rects,
                                        r = e.elements;
                                    Object.assign(r.floating.style, {
                                        width: "".concat(n.reference.width, "px"),
                                        maxHeight: "".concat(c.dx ? 500 : Math.min(500, t), "px")
                                    })
                                }
                            })]
                        }),
                        d = u.refs,
                        p = u.x,
                        h = u.y,
                        f = u.strategy,
                        v = i.events.length || i.searchChampionships.length;
                    return (0, x.jsxs)(P, {
                        ref: d.setReference,
                        children: [(0, x.jsx)(D, {
                            showClearButton: !0,
                            onClose: n,
                            autoFocus: r
                        }), s || l || v ? (0, x.jsx)(B, {
                            $offsetX: p,
                            $offsetY: h,
                            $strategy: f,
                            ref: d.setFloating,
                            children: s || l ? (0, x.jsx)(K, {}) : (0, x.jsxs)(H, {
                                children: [(0, x.jsx)(T, {
                                    data: i,
                                    onSelect: t
                                }), (0, x.jsx)(M, {
                                    data: i,
                                    onSelect: t
                                })]
                            })
                        }) : null]
                    })
                },
                ee = l.Ay.div.withConfig({
                    displayName: "EventSearchVariant2styled__EventSearchBox",
                    componentId: "sc-q8k16q-0"
                })(["display:grid;grid-template-columns:max-content 1fr;align-items:stretch;gap:8px;"]),
                te = l.Ay.button.withConfig({
                    displayName: "EventSearchVariant2styled__EventSearchBackButton",
                    componentId: "sc-q8k16q-1"
                })(["aspect-ratio:1 / 1;display:flex;align-items:center;justify-content:center;box-sizing:border-box;cursor:pointer;", ""], function(e) {
                    var t = e.theme.preset,
                        n = t.EventSearchBackButton,
                        r = t.EventSearchBackButtonHovered;
                    return (0, l.AH)(["", ";"], s.se.getButtonStyles({
                        common: n,
                        hovered: r
                    }))
                }),
                ne = function(e) {
                    var t = e.onSelect,
                        n = e.onClose,
                        r = e.autoFocus,
                        i = (0, o.O4)(),
                        a = (0, o.Ug)(),
                        l = a.noEvents,
                        s = a.error,
                        u = (0, Q.we)({
                            placement: "bottom-start",
                            whileElementsMounted: Z.ll,
                            middleware: [(0, Z.cY)(8), (0, Z.Ej)({
                                apply: function(e) {
                                    var t = e.availableHeight,
                                        n = e.rects,
                                        r = e.elements;
                                    Object.assign(r.floating.style, {
                                        width: "".concat(n.reference.width, "px"),
                                        maxHeight: "".concat(c.dx ? 500 : Math.min(500, t), "px")
                                    })
                                }
                            })]
                        }),
                        d = u.refs,
                        p = u.x,
                        h = u.y,
                        f = u.strategy,
                        g = i.events.length || i.searchChampionships.length;
                    return (0, x.jsxs)(P, {
                        ref: d.setReference,
                        children: [(0, x.jsxs)(ee, {
                            children: [(0, x.jsx)(te, {
                                onClick: n,
                                children: (0, x.jsx)(v.Jg, {
                                    iconName: "ArrowBack"
                                })
                            }), (0, x.jsx)(D, {
                                autoFocus: r
                            })]
                        }), s || l || g ? (0, x.jsx)(B, {
                            $offsetX: p,
                            $offsetY: h,
                            $strategy: f,
                            ref: d.setFloating,
                            children: s || l ? (0, x.jsx)(K, {}) : (0, x.jsxs)(H, {
                                children: [(0, x.jsx)(T, {
                                    data: i,
                                    onSelect: t
                                }), (0, x.jsx)(M, {
                                    data: i,
                                    onSelect: t
                                })]
                            })
                        }) : null]
                    })
                };

            function re(e) {
                return re = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, re(e)
            }
            var oe = ["variant"];

            function ie(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ae(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != re(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != re(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == re(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var le = function(e) {
                var t = e.variant,
                    n = function(e, t) {
                        if (null == e) return {};
                        var n, r, o = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var r in e)
                                if ({}.hasOwnProperty.call(e, r)) {
                                    if (-1 !== t.indexOf(r)) continue;
                                    n[r] = e[r]
                                }
                            return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (r = 0; r < i.length; r++) n = i[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (o[n] = e[n])
                        }
                        return o
                    }(e, oe),
                    a = (0, r.useContext)(d.gI).variants,
                    l = (0, o.O4)(),
                    c = (0, r.useMemo)(function() {
                        switch (null != t ? t : null == a ? void 0 : a.EventSearch) {
                            case i.Lr.WithPopup:
                                return G;
                            case i.Lr.WithBackButton:
                                return ne;
                            default:
                                return J
                        }
                    }, [t, a]);
                return (0, x.jsx)(c, function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? ie(Object(n), !0).forEach(function(t) {
                            ae(e, t, n[t])
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ie(Object(n)).forEach(function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                        })
                    }
                    return e
                }({
                    data: l
                }, n))
            };

            function ce(e) {
                return ce = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }, ce(e)
            }

            function se(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, r)
                }
                return n
            }

            function ue(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? se(Object(n), !0).forEach(function(t) {
                        de(e, t, n[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : se(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    })
                }
                return e
            }

            function de(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ce(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != ce(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ce(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var pe = function(e, t) {
                return {
                    EventSearch: ue({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: 0,
                        paddingHorizontal: 0,
                        paddingVertical: 0,
                        background: void 0,
                        spacing: void 0
                    }, t.EventSearch),
                    EventSearchChampionshipBox: ue({
                        borderWidth: 0,
                        borderColor: "unset",
                        borderRadius: 2 * e.shape.borderRadius,
                        paddingVertical: e.spacing(1.5),
                        paddingHorizontal: e.spacing(1.5),
                        font: [e.typography.fontFamily, e.typography.fontSize, e.typography.fontStyleNormal, e.typography.fontWeightBold, "21px"],
                        background: e.palette.background.paper,
                        color: e.palette.text.primary,
                        iconBackground: e.palette.primary.main,
                        iconColor: e.palette.text.primary
                    }, t.EventSearchChampionshipBox),
                    EventSearchChampionshipBoxCategory: ue({
                        font: [e.typography.fontFamily, "12px", e.typography.fontStyleNormal, e.typography.fontWeightBold, "normal"],
                        color: e.palette.grey[500]
                    }, t.EventSearchChampionshipBoxCategory),
                    EventSearchResultList: ue({
                        spacing: 4,
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 0,
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(),
                        borderColor: "unset",
                        background: e.palette.background.default,
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)"
                    }, t.EventSearchResultList),
                    EventSearchBackButton: ue({
                        borderRadius: e.shape.borderRadius,
                        borderWidth: 0,
                        paddingVertical: e.spacing(),
                        paddingHorizontal: e.spacing(),
                        borderColor: "unset",
                        background: e.palette.background.default,
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)"
                    }, t.EventSearchResultList),
                    EventSearchBackButtonHovered: ue({
                        borderColor: "unset",
                        background: e.palette.primary.light,
                        iconColor: e.palette.text.primary
                    }, t.EventSearchResultList)
                }
            }
        }
    }
]);