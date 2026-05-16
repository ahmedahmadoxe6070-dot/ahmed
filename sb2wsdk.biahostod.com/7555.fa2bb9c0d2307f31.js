"use strict";
(self.webpackChunkwsdk = self.webpackChunkwsdk || []).push([
    [7555], {
        211: (t, e, n) => {
            n.d(e, {
                Fl: () => r,
                Kg: () => a,
                SY: () => i,
                aj: () => s,
                ne: () => o
            });
            const s = t => Math.round(1e5 * t) / 1e5,
                i = /(-)?([\d]*\.?[\d])+/g,
                o = /(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,
                r = /^(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;

            function a(t) {
                return "string" == typeof t
            }
        },
        1185: (t, e, n) => {
            n.d(e, {
                U: () => s,
                _: () => i
            });
            const s = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
                i = ["initial", ...s]
        },
        1186: (t, e, n) => {
            n.d(e, {
                d: () => a
            });
            var s = n(14041),
                i = n(17170),
                o = n(95989),
                r = n(29164);

            function a(t) {
                const e = (0, r.M)(() => (0, i.OQ)(t)),
                    {
                        isStatic: n
                    } = (0, s.useContext)(o.Q);
                if (n) {
                    const [, n] = (0, s.useState)(t);
                    (0, s.useEffect)(() => e.on("change", n), [])
                }
                return e
            }
        },
        3146: (t, e, n) => {
            n.d(e, {
                l: () => s
            });
            const s = t => t
        },
        4984: (t, e, n) => {
            n.d(e, {
                y: () => a
            });
            var s = n(211),
                i = n(19131),
                o = n(42946),
                r = n(58678);
            const a = {
                test: t => r.B.test(t) || i.u.test(t) || o.V.test(t),
                parse: t => r.B.test(t) ? r.B.parse(t) : o.V.test(t) ? o.V.parse(t) : i.u.parse(t),
                transform: t => (0, s.Kg)(t) ? t : t.hasOwnProperty("red") ? r.B.transform(t) : o.V.transform(t)
            }
        },
        5536: (t, e, n) => {
            n.d(e, {
                TM: () => x,
                $z: () => b,
                Uo: () => g,
                VI: () => y
            });
            var s = n(61071),
                i = n(10545),
                o = n(26794),
                r = n(17170),
                a = n(67865),
                l = n(28165),
                u = n(4984),
                c = n(73608),
                h = n(70082);
            const d = [...c.T, u.y, a.f],
                p = t => d.find((0, h.w)(t));
            var m = n(32066);

            function f(t, e, n) {
                t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, (0, r.OQ)(n))
            }

            function g(t, e) {
                const n = (0, m.K)(t, e);
                let {
                    transitionEnd: s = {},
                    transition: i = {},
                    ...r
                } = n ? t.makeTargetAnimatable(n, !1) : {};
                r = { ...r,
                    ...s
                };
                for (const a in r) {
                    f(t, a, (0, o.K)(r[a]))
                }
            }

            function v(t, e) {
                [...e].reverse().forEach(n => {
                    const s = t.getVariant(n);
                    s && g(t, s), t.variantChildren && t.variantChildren.forEach(t => {
                        v(t, e)
                    })
                })
            }

            function y(t, e) {
                return Array.isArray(e) ? v(t, e) : "string" == typeof e ? v(t, [e]) : void g(t, e)
            }

            function x(t, e, n) {
                var o, u;
                const c = Object.keys(e).filter(e => !t.hasValue(e)),
                    h = c.length;
                if (h)
                    for (let d = 0; d < h; d++) {
                        const h = c[d],
                            m = e[h];
                        let f = null;
                        Array.isArray(m) && (f = m[0]), null === f && (f = null !== (u = null !== (o = n[h]) && void 0 !== o ? o : t.readValue(h)) && void 0 !== u ? u : e[h]), null != f && ("string" == typeof f && ((0, s.i)(f) || (0, i.$)(f)) ? f = parseFloat(f) : !p(f) && a.f.test(m) && (f = (0, l.J)(h, m)), t.addValue(h, (0, r.OQ)(f, {
                            owner: t
                        })), void 0 === n[h] && (n[h] = f), null !== f && t.setBaseTarget(h, f))
                    }
            }

            function P(t, e) {
                if (!e) return;
                return (e[t] || e.default || e).from
            }

            function b(t, e, n) {
                const s = {};
                for (const i in t) {
                    const t = P(i, e);
                    if (void 0 !== t) s[i] = t;
                    else {
                        const t = n.getValue(i);
                        t && (s[i] = t.get())
                    }
                }
                return s
            }
        },
        5590: (t, e, n) => {
            n.d(e, {
                n: () => s
            });
            const s = t => "string" == typeof t && "svg" === t.toLowerCase()
        },
        5822: (t, e, n) => {
            n.d(e, {
                x: () => r
            });
            var s = n(41115),
                i = n(90063),
                o = n(97631);

            function r(t, e) {
                const n = (0, i.x)(t, e);
                for (const i in t)
                    if ((0, s.S)(t[i]) || (0, s.S)(e[i])) {
                        n[-1 !== o.U.indexOf(i) ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i] = t[i]
                    }
                return n
            }
        },
        6134: (t, e, n) => {
            n.d(e, {
                V: () => s
            });
            const s = t => e => e <= .5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2
        },
        6632: (t, e, n) => {
            n.d(e, {
                k: () => i
            });
            var s = n(41115);

            function i(t) {
                return Boolean((0, s.S)(t) && t.add)
            }
        },
        7639: (t, e, n) => {
            n.d(e, {
                p: () => s
            });
            const s = t => Array.isArray(t)
        },
        7699: (t, e, n) => {
            n.d(e, {
                q: () => s
            });
            const s = (t, e, n) => {
                const s = e - t;
                return 0 === s ? 1 : (n - t) / s
            }
        },
        8483: (t, e, n) => {
            n.d(e, {
                B: () => l
            });
            var s = n(71703),
                i = n(54238);

            function o(t, e, n) {
                return "string" == typeof t ? t : i.px.transform(e + n * t)
            }
            const r = {
                    offset: "stroke-dashoffset",
                    array: "stroke-dasharray"
                },
                a = {
                    offset: "strokeDashoffset",
                    array: "strokeDasharray"
                };

            function l(t, {
                attrX: e,
                attrY: n,
                attrScale: l,
                originX: u,
                originY: c,
                pathLength: h,
                pathSpacing: d = 1,
                pathOffset: p = 0,
                ...m
            }, f, g, v) {
                if ((0, s.O)(t, m, f, v), g) return void(t.style.viewBox && (t.attrs.viewBox = t.style.viewBox));
                t.attrs = t.style, t.style = {};
                const {
                    attrs: y,
                    style: x,
                    dimensions: P
                } = t;
                y.transform && (P && (x.transform = y.transform), delete y.transform), P && (void 0 !== u || void 0 !== c || x.transform) && (x.transformOrigin = function(t, e, n) {
                    return `${o(e,t.x,t.width)} ${o(n,t.y,t.height)}`
                }(P, void 0 !== u ? u : .5, void 0 !== c ? c : .5)), void 0 !== e && (y.x = e), void 0 !== n && (y.y = n), void 0 !== l && (y.scale = l), void 0 !== h && function(t, e, n = 1, s = 0, o = !0) {
                    t.pathLength = 1;
                    const l = o ? r : a;
                    t[l.offset] = i.px.transform(-s);
                    const u = i.px.transform(e),
                        c = i.px.transform(n);
                    t[l.array] = `${u} ${c}`
                }(y, h, d, p, !1)
            }
        },
        9947: (t, e, n) => {
            n.d(e, {
                G: () => s
            });
            const s = t => e => 1 - t(1 - e)
        },
        10545: (t, e, n) => {
            n.d(e, {
                $: () => s
            });
            const s = t => /^0[^.\s]+$/.test(t)
        },
        11125: (t, e, n) => {
            n.d(e, {
                o: () => y
            });
            var s = n(55638),
                i = n(12825),
                o = n(69791),
                r = n(19239);
            const a = .001,
                l = .01,
                u = 10,
                c = .05,
                h = 1;

            function d({
                duration: t = 800,
                bounce: e = .25,
                velocity: n = 0,
                mass: i = 1
            }) {
                let d, f;
                (0, o.$)(t <= (0, s.f)(u), "Spring duration must be 10 seconds or less");
                let g = 1 - e;
                g = (0, r.q)(c, h, g), t = (0, r.q)(l, u, (0, s.X)(t)), g < 1 ? (d = e => {
                    const s = e * g,
                        i = s * t,
                        o = s - n,
                        r = m(e, g),
                        l = Math.exp(-i);
                    return a - o / r * l
                }, f = e => {
                    const s = e * g * t,
                        i = s * n + n,
                        o = Math.pow(g, 2) * Math.pow(e, 2) * t,
                        r = Math.exp(-s),
                        l = m(Math.pow(e, 2), g);
                    return (-d(e) + a > 0 ? -1 : 1) * ((i - o) * r) / l
                }) : (d = e => Math.exp(-e * t) * ((e - n) * t + 1) - a, f = e => Math.exp(-e * t) * (t * t * (n - e)));
                const v = function(t, e, n) {
                    let s = n;
                    for (let i = 1; i < p; i++) s -= t(s) / e(s);
                    return s
                }(d, f, 5 / t);
                if (t = (0, s.f)(t), isNaN(v)) return {
                    stiffness: 100,
                    damping: 10,
                    duration: t
                }; {
                    const e = Math.pow(v, 2) * i;
                    return {
                        stiffness: e,
                        damping: 2 * g * Math.sqrt(i * e),
                        duration: t
                    }
                }
            }
            const p = 12;

            function m(t, e) {
                return t * Math.sqrt(1 - e * e)
            }
            const f = ["duration", "bounce"],
                g = ["stiffness", "damping", "mass"];

            function v(t, e) {
                return e.some(e => void 0 !== t[e])
            }

            function y({
                keyframes: t,
                restDelta: e,
                restSpeed: n,
                ...o
            }) {
                const r = t[0],
                    a = t[t.length - 1],
                    l = {
                        done: !1,
                        value: r
                    },
                    {
                        stiffness: u,
                        damping: c,
                        mass: h,
                        duration: p,
                        velocity: y,
                        isResolvedFromDuration: x
                    } = function(t) {
                        let e = {
                            velocity: 0,
                            stiffness: 100,
                            damping: 10,
                            mass: 1,
                            isResolvedFromDuration: !1,
                            ...t
                        };
                        if (!v(t, g) && v(t, f)) {
                            const n = d(t);
                            e = { ...e,
                                ...n,
                                mass: 1
                            }, e.isResolvedFromDuration = !0
                        }
                        return e
                    }({ ...o,
                        velocity: -(0, s.X)(o.velocity || 0)
                    }),
                    P = y || 0,
                    b = c / (2 * Math.sqrt(u * h)),
                    S = a - r,
                    T = (0, s.X)(Math.sqrt(u / h)),
                    w = Math.abs(S) < 5;
                let V;
                if (n || (n = w ? .01 : 2), e || (e = w ? .005 : .5), b < 1) {
                    const t = m(T, b);
                    V = e => {
                        const n = Math.exp(-b * T * e);
                        return a - n * ((P + b * T * S) / t * Math.sin(t * e) + S * Math.cos(t * e))
                    }
                } else if (1 === b) V = t => a - Math.exp(-T * t) * (S + (P + T * S) * t);
                else {
                    const t = T * Math.sqrt(b * b - 1);
                    V = e => {
                        const n = Math.exp(-b * T * e),
                            s = Math.min(t * e, 300);
                        return a - n * ((P + b * T * S) * Math.sinh(s) + t * S * Math.cosh(s)) / t
                    }
                }
                return {
                    calculatedDuration: x && p || null,
                    next: t => {
                        const s = V(t);
                        if (x) l.done = t >= p;
                        else {
                            let o = P;
                            0 !== t && (o = b < 1 ? (0, i.Y)(V, t, s) : 0);
                            const r = Math.abs(o) <= n,
                                u = Math.abs(a - s) <= e;
                            l.done = r && u
                        }
                        return l.value = l.done ? a : s, l
                    }
                }
            }
        },
        12825: (t, e, n) => {
            n.d(e, {
                Y: () => o
            });
            var s = n(96898);
            const i = 5;

            function o(t, e, n) {
                const o = Math.max(e - i, 0);
                return (0, s.f)(n - t(o), e - o)
            }
        },
        13001: (t, e, n) => {
            function s(t, {
                style: e,
                vars: n
            }, s, i) {
                Object.assign(t.style, e, i && i.getProjectionStyles(s));
                for (const o in n) t.style.setProperty(o, n[o])
            }
            n.d(e, {
                e: () => s
            })
        },
        13596: (t, e, n) => {
            n.d(e, {
                O: () => a,
                e: () => r
            });
            var s = n(38741),
                i = n(51200),
                o = n(1185);

            function r(t) {
                return (0, s.N)(t.animate) || o._.some(e => (0, i.w)(t[e]))
            }

            function a(t) {
                return Boolean(r(t) || t.variants)
            }
        },
        17068: (t, e, n) => {
            n.d(e, {
                e: () => s
            });
            const s = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"])
        },
        17170: (t, e, n) => {
            n.d(e, {
                OQ: () => a,
                bt: () => r
            });
            var s = n(73955),
                i = n(96898),
                o = n(80051);
            const r = {
                current: void 0
            };
            class MotionValue {
                constructor(t, e = {}) {
                    var n;
                    this.version = "10.18.0", this.timeDelta = 0, this.lastUpdated = 0, this.canTrackVelocity = !1, this.events = {}, this.updateAndNotify = (t, e = !0) => {
                        this.prev = this.current, this.current = t;
                        const {
                            delta: n,
                            timestamp: s
                        } = o.uv;
                        this.lastUpdated !== s && (this.timeDelta = n, this.lastUpdated = s, o.Gt.postRender(this.scheduleVelocityCheck)), this.prev !== this.current && this.events.change && this.events.change.notify(this.current), this.events.velocityChange && this.events.velocityChange.notify(this.getVelocity()), e && this.events.renderRequest && this.events.renderRequest.notify(this.current)
                    }, this.scheduleVelocityCheck = () => o.Gt.postRender(this.velocityCheck), this.velocityCheck = ({
                        timestamp: t
                    }) => {
                        t !== this.lastUpdated && (this.prev = this.current, this.events.velocityChange && this.events.velocityChange.notify(this.getVelocity()))
                    }, this.hasAnimated = !1, this.prev = this.current = t, this.canTrackVelocity = (n = this.current, !isNaN(parseFloat(n))), this.owner = e.owner
                }
                onChange(t) {
                    return this.on("change", t)
                }
                on(t, e) {
                    this.events[t] || (this.events[t] = new s.v);
                    const n = this.events[t].add(e);
                    return "change" === t ? () => {
                        n(), o.Gt.read(() => {
                            this.events.change.getSize() || this.stop()
                        })
                    } : n
                }
                clearListeners() {
                    for (const t in this.events) this.events[t].clear()
                }
                attach(t, e) {
                    this.passiveEffect = t, this.stopPassiveEffect = e
                }
                set(t, e = !0) {
                    e && this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t, e)
                }
                setWithVelocity(t, e, n) {
                    this.set(e), this.prev = t, this.timeDelta = n
                }
                jump(t) {
                    this.updateAndNotify(t), this.prev = t, this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
                }
                get() {
                    return r.current && r.current.push(this), this.current
                }
                getPrevious() {
                    return this.prev
                }
                getVelocity() {
                    return this.canTrackVelocity ? (0, i.f)(parseFloat(this.current) - parseFloat(this.prev), this.timeDelta) : 0
                }
                start(t) {
                    return this.stop(), new Promise(e => {
                        this.hasAnimated = !0, this.animation = t(e), this.events.animationStart && this.events.animationStart.notify()
                    }).then(() => {
                        this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
                    })
                }
                stop() {
                    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
                }
                isAnimating() {
                    return !!this.animation
                }
                clearAnimation() {
                    delete this.animation
                }
                destroy() {
                    this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
                }
            }

            function a(t, e) {
                return new MotionValue(t, e)
            }
        },
        18711: (t, e, n) => {
            n.d(e, {
                $: () => i,
                q: () => o
            });
            var s = n(211);
            const i = (t, e) => n => Boolean((0, s.Kg)(n) && s.Fl.test(n) && n.startsWith(t) || e && Object.prototype.hasOwnProperty.call(n, e)),
                o = (t, e, n) => i => {
                    if (!(0, s.Kg)(i)) return i;
                    const [o, r, a, l] = i.match(s.SY);
                    return {
                        [t]: parseFloat(o),
                        [e]: parseFloat(r),
                        [n]: parseFloat(a),
                        alpha: void 0 !== l ? parseFloat(l) : 1
                    }
                }
        },
        19131: (t, e, n) => {
            n.d(e, {
                u: () => i
            });
            var s = n(58678);
            const i = {
                test: (0, n(18711).$)("#"),
                parse: function(t) {
                    let e = "",
                        n = "",
                        s = "",
                        i = "";
                    return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), s = t.substring(5, 7), i = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), s = t.substring(3, 4), i = t.substring(4, 5), e += e, n += n, s += s, i += i), {
                        red: parseInt(e, 16),
                        green: parseInt(n, 16),
                        blue: parseInt(s, 16),
                        alpha: i ? parseInt(i, 16) / 255 : 1
                    }
                },
                transform: s.B.transform
            }
        },
        19239: (t, e, n) => {
            n.d(e, {
                q: () => s
            });
            const s = (t, e, n) => Math.min(Math.max(n, t), e)
        },
        21626: (t, e, n) => {
            n.d(e, {
                OU: () => u,
                Ql: () => h,
                Ww: () => f,
                hq: () => o,
                o4: () => l
            });
            var s = n(24384),
                i = n(23103);

            function o(t, e, n) {
                return n + e * (t - n)
            }

            function r(t, e, n, s, i) {
                return void 0 !== i && (t = o(t, i, s)), o(t, n, s) + e
            }

            function a(t, e = 0, n = 1, s, i) {
                t.min = r(t.min, e, n, s, i), t.max = r(t.max, e, n, s, i)
            }

            function l(t, {
                x: e,
                y: n
            }) {
                a(t.x, e.translate, e.scale, e.originPoint), a(t.y, n.translate, n.scale, n.originPoint)
            }

            function u(t, e, n, s = !1) {
                const o = n.length;
                if (!o) return;
                let r, a;
                e.x = e.y = 1;
                for (let u = 0; u < o; u++) {
                    r = n[u], a = r.projectionDelta;
                    const o = r.instance;
                    o && o.style && "contents" === o.style.display || (s && r.options.layoutScroll && r.scroll && r !== r.root && f(t, {
                        x: -r.scroll.offset.x,
                        y: -r.scroll.offset.y
                    }), a && (e.x *= a.x.scale, e.y *= a.y.scale, l(t, a)), s && (0, i.HD)(r.latestValues) && f(t, r.latestValues))
                }
                e.x = c(e.x), e.y = c(e.y)
            }

            function c(t) {
                return Number.isInteger(t) || t > 1.0000000000001 || t < .999999999999 ? t : 1
            }

            function h(t, e) {
                t.min = t.min + e, t.max = t.max + e
            }

            function d(t, e, [n, i, o]) {
                const r = void 0 !== e[o] ? e[o] : .5,
                    l = (0, s.j)(t.min, t.max, r);
                a(t, e[n], e[i], l, e.scale)
            }
            const p = ["x", "scaleX", "originX"],
                m = ["y", "scaleY", "originY"];

            function f(t, e) {
                d(t.x, e, p), d(t.y, e, m)
            }
        },
        22741: (t, e, n) => {
            n.d(e, {
                B: () => s
            });
            const s = "undefined" != typeof document
        },
        23103: (t, e, n) => {
            function s(t) {
                return void 0 === t || 1 === t
            }

            function i({
                scale: t,
                scaleX: e,
                scaleY: n
            }) {
                return !s(t) || !s(e) || !s(n)
            }

            function o(t) {
                return i(t) || r(t) || t.z || t.rotate || t.rotateX || t.rotateY
            }

            function r(t) {
                return a(t.x) || a(t.y)
            }

            function a(t) {
                return t && "0%" !== t
            }
            n.d(e, {
                HD: () => o,
                vF: () => r,
                vk: () => i
            })
        },
        23794: (t, e, n) => {
            n.d(e, {
                W: () => r
            });
            var s = n(48411),
                i = n(54238);
            const o = { ...s.ai,
                    transform: Math.round
                },
                r = {
                    borderWidth: i.px,
                    borderTopWidth: i.px,
                    borderRightWidth: i.px,
                    borderBottomWidth: i.px,
                    borderLeftWidth: i.px,
                    borderRadius: i.px,
                    radius: i.px,
                    borderTopLeftRadius: i.px,
                    borderTopRightRadius: i.px,
                    borderBottomRightRadius: i.px,
                    borderBottomLeftRadius: i.px,
                    width: i.px,
                    maxWidth: i.px,
                    height: i.px,
                    maxHeight: i.px,
                    size: i.px,
                    top: i.px,
                    right: i.px,
                    bottom: i.px,
                    left: i.px,
                    padding: i.px,
                    paddingTop: i.px,
                    paddingRight: i.px,
                    paddingBottom: i.px,
                    paddingLeft: i.px,
                    margin: i.px,
                    marginTop: i.px,
                    marginRight: i.px,
                    marginBottom: i.px,
                    marginLeft: i.px,
                    rotate: i.uj,
                    rotateX: i.uj,
                    rotateY: i.uj,
                    rotateZ: i.uj,
                    scale: s.hs,
                    scaleX: s.hs,
                    scaleY: s.hs,
                    scaleZ: s.hs,
                    skew: i.uj,
                    skewX: i.uj,
                    skewY: i.uj,
                    distance: i.px,
                    translateX: i.px,
                    translateY: i.px,
                    translateZ: i.px,
                    x: i.px,
                    y: i.px,
                    z: i.px,
                    perspective: i.px,
                    transformPerspective: i.px,
                    opacity: s.X4,
                    originX: i.gQ,
                    originY: i.gQ,
                    originZ: i.px,
                    zIndex: o,
                    fillOpacity: s.X4,
                    strokeOpacity: s.X4,
                    numOctaves: o
                }
        },
        24384: (t, e, n) => {
            n.d(e, {
                j: () => s
            });
            const s = (t, e, n) => -n * t + n * e + t
        },
        26794: (t, e, n) => {
            n.d(e, {
                B: () => i,
                K: () => o
            });
            var s = n(7639);
            const i = t => Boolean(t && "object" == typeof t && t.mix && t.toValue),
                o = t => (0, s.p)(t) ? t[t.length - 1] || 0 : t
        },
        28165: (t, e, n) => {
            n.d(e, {
                J: () => r
            });
            var s = n(67865),
                i = n(79397),
                o = n(49568);

            function r(t, e) {
                let n = (0, o.D)(t);
                return n !== i.p && (n = s.f), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0
            }
        },
        29164: (t, e, n) => {
            n.d(e, {
                M: () => i
            });
            var s = n(14041);

            function i(t) {
                const e = (0, s.useRef)(null);
                return null === e.current && (e.current = t()), e.current
            }
        },
        29171: (t, e, n) => {
            n.d(e, {
                po: () => o,
                tn: () => a,
                yT: () => r
            });
            var s = n(6134),
                i = n(9947);
            const o = t => 1 - Math.sin(Math.acos(t)),
                r = (0, i.G)(o),
                a = (0, s.V)(o)
        },
        30842: (t, e, n) => {
            n.d(e, {
                f: () => o
            });
            var s = n(24384),
                i = n(7699);

            function o(t, e) {
                const n = t[t.length - 1];
                for (let o = 1; o <= e; o++) {
                    const r = (0, i.q)(0, e, o);
                    t.push((0, s.j)(n, 1, r))
                }
            }
        },
        32066: (t, e, n) => {
            n.d(e, {
                K: () => i
            });
            var s = n(96158);

            function i(t, e, n) {
                const i = t.getProps();
                return (0, s.a)(i, e, void 0 !== n ? n : i.custom, function(t) {
                    const e = {};
                    return t.values.forEach((t, n) => e[n] = t.get()), e
                }(t), function(t) {
                    const e = {};
                    return t.values.forEach((t, n) => e[n] = t.getVelocity()), e
                }(t))
            }
        },
        32302: (t, e, n) => {
            n.d(e, {
                F: () => i
            });
            const s = (t, e) => n => e(t(n)),
                i = (...t) => t.reduce(s)
        },
        33628: (t, e, n) => {
            function s(t) {
                let e;
                return () => (void 0 === e && (e = t()), e)
            }
            n.d(e, {
                p: () => s
            })
        },
        35291: (t, e, n) => {
            n.d(e, {
                B: () => i
            });
            const s = {
                    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
                    exit: ["exit"],
                    drag: ["drag", "dragControls"],
                    focus: ["whileFocus"],
                    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
                    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
                    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
                    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
                    layout: ["layout", "layoutId"]
                },
                i = {};
            for (const o in s) i[o] = {
                isEnabled: t => s[o].some(e => !!t[e])
            }
        },
        35950: (t, e, n) => {
            n.d(e, {
                z: () => o
            });
            var s = n(79556),
                i = n(97631);

            function o(t, {
                layout: e,
                layoutId: n
            }) {
                return i.f.has(t) || t.startsWith("origin") || (e || void 0 !== n) && (!!s.H[t] || "opacity" === t)
            }
        },
        37156: (t, e, n) => {
            n.d(e, {
                t: () => s
            });
            const s = (0, n(14041).createContext)(null)
        },
        38741: (t, e, n) => {
            function s(t) {
                return null !== t && "object" == typeof t && "function" == typeof t.start
            }
            n.d(e, {
                N: () => s
            })
        },
        40858: (t, e, n) => {
            n.d(e, {
                P: () => Dn
            });
            var s = n(14041),
                i = n(95989);
            const o = (0, s.createContext)({});
            var r = n(37156),
                a = n(80471);
            const l = (0, s.createContext)({
                strict: !1
            });
            var u = n(54037);
            var c = n(65006);
            var h = n(51200),
                d = n(13596);

            function p(t) {
                const {
                    initial: e,
                    animate: n
                } = function(t, e) {
                    if ((0, d.e)(t)) {
                        const {
                            initial: e,
                            animate: n
                        } = t;
                        return {
                            initial: !1 === e || (0, h.w)(e) ? e : void 0,
                            animate: (0, h.w)(n) ? n : void 0
                        }
                    }
                    return !1 !== t.inherit ? e : {}
                }(t, (0, s.useContext)(o));
                return (0, s.useMemo)(() => ({
                    initial: e,
                    animate: n
                }), [m(e), m(n)])
            }

            function m(t) {
                return Array.isArray(t) ? t.join(" ") : t
            }
            var f = n(35291);
            var g = n(22741),
                v = n(72252);
            const y = (0, s.createContext)({}),
                x = Symbol.for("motionComponentSymbol");

            function P({
                preloadedFeatures: t,
                createVisualElement: e,
                useRender: n,
                useVisualState: h,
                Component: d
            }) {
                t && function(t) {
                    for (const e in t) f.B[e] = { ...f.B[e],
                        ...t[e]
                    }
                }(t);
                const m = (0, s.forwardRef)(function(m, f) {
                    let v;
                    const x = { ...(0, s.useContext)(i.Q),
                            ...m,
                            layoutId: b(m)
                        },
                        {
                            isStatic: P
                        } = x,
                        S = p(m),
                        T = h(m, P);
                    if (!P && g.B) {
                        S.visualElement = function(t, e, n, c) {
                            const {
                                visualElement: h
                            } = (0, s.useContext)(o), d = (0, s.useContext)(l), p = (0, s.useContext)(r.t), m = (0, s.useContext)(i.Q).reducedMotion, f = (0, s.useRef)();
                            c = c || d.renderer, !f.current && c && (f.current = c(t, {
                                visualState: e,
                                parent: h,
                                props: n,
                                presenceContext: p,
                                blockInitialAnimation: !!p && !1 === p.initial,
                                reducedMotionConfig: m
                            }));
                            const g = f.current;
                            (0, s.useInsertionEffect)(() => {
                                g && g.update(n, p)
                            });
                            const v = (0, s.useRef)(Boolean(n[u.n] && !window.HandoffComplete));
                            return (0, a.E)(() => {
                                g && (g.render(), v.current && g.animationState && g.animationState.animateChanges())
                            }), (0, s.useEffect)(() => {
                                g && (g.updateFeatures(), !v.current && g.animationState && g.animationState.animateChanges(), v.current && (v.current = !1, window.HandoffComplete = !0))
                            }), g
                        }(d, T, x, e);
                        const n = (0, s.useContext)(y),
                            c = (0, s.useContext)(l).strict;
                        S.visualElement && (v = S.visualElement.loadFeatures(x, c, t, n))
                    }
                    return s.createElement(o.Provider, {
                        value: S
                    }, v && S.visualElement ? s.createElement(v, {
                        visualElement: S.visualElement,
                        ...x
                    }) : null, n(d, m, function(t, e, n) {
                        return (0, s.useCallback)(s => {
                            s && t.mount && t.mount(s), e && (s ? e.mount(s) : e.unmount()), n && ("function" == typeof n ? n(s) : (0, c.X)(n) && (n.current = s))
                        }, [e])
                    }(T, S.visualElement, f), T, P, S.visualElement))
                });
                return m[x] = d, m
            }

            function b({
                layoutId: t
            }) {
                const e = (0, s.useContext)(v.L).id;
                return e && void 0 !== t ? e + "-" + t : t
            }

            function S(t) {
                function e(e, n = {}) {
                    return P(t(e, n))
                }
                if ("undefined" == typeof Proxy) return e;
                const n = new Map;
                return new Proxy(e, {
                    get: (t, s) => (n.has(s) || n.set(s, e(s)), n.get(s))
                })
            }
            const T = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

            function w(t) {
                return "string" == typeof t && !t.includes("-") && !!(T.indexOf(t) > -1 || /[A-Z]/.test(t))
            }
            var V = n(35950),
                A = n(41115),
                E = n(71703);
            const C = () => ({
                style: {},
                transform: {},
                transformOrigin: {},
                vars: {}
            });

            function M(t, e, n) {
                for (const s in e)(0, A.S)(e[s]) || (0, V.z)(s, n) || (t[s] = e[s])
            }

            function D(t, e, n) {
                const i = {};
                return M(i, t.style || {}, t), Object.assign(i, function({
                    transformTemplate: t
                }, e, n) {
                    return (0, s.useMemo)(() => {
                        const s = {
                            style: {},
                            transform: {},
                            transformOrigin: {},
                            vars: {}
                        };
                        return (0, E.O)(s, e, {
                            enableHardwareAcceleration: !n
                        }, t), Object.assign({}, s.vars, s.style)
                    }, [e])
                }(t, e, n)), t.transformValues ? t.transformValues(i) : i
            }

            function j(t, e, n) {
                const s = {},
                    i = D(t, e, n);
                return t.drag && !1 !== t.dragListener && (s.draggable = !1, i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none", i.touchAction = !0 === t.drag ? "none" : "pan-" + ("x" === t.drag ? "y" : "x")), void 0 === t.tabIndex && (t.onTap || t.onTapStart || t.whileTap) && (s.tabIndex = 0), s.style = i, s
            }
            const k = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "transformValues", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

            function B(t) {
                return t.startsWith("while") || t.startsWith("drag") && "draggable" !== t || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || k.has(t)
            }
            let L = t => !B(t);
            try {
                (R = require("@emotion/is-prop-valid").default) && (L = t => t.startsWith("on") ? !B(t) : R(t))
            } catch (jn) {}
            var R;
            var F = n(8483);
            const O = () => ({
                style: {},
                transform: {},
                transformOrigin: {},
                vars: {},
                attrs: {}
            });
            var U = n(5590);

            function I(t, e, n, i) {
                const o = (0, s.useMemo)(() => {
                    const n = {
                        style: {},
                        transform: {},
                        transformOrigin: {},
                        vars: {},
                        attrs: {}
                    };
                    return (0, F.B)(n, e, {
                        enableHardwareAcceleration: !1
                    }, (0, U.n)(i), t.transformTemplate), { ...n.attrs,
                        style: { ...n.style
                        }
                    }
                }, [e]);
                if (t.style) {
                    const e = {};
                    M(e, t.style, t), o.style = { ...e,
                        ...o.style
                    }
                }
                return o
            }

            function G(t = !1) {
                return (e, n, i, {
                    latestValues: o
                }, r) => {
                    const a = (w(e) ? I : j)(n, o, r, e),
                        l = function(t, e, n) {
                            const s = {};
                            for (const i in t) "values" === i && "object" == typeof t.values || (L(i) || !0 === n && B(i) || !e && !B(i) || t.draggable && i.startsWith("onDrag")) && (s[i] = t[i]);
                            return s
                        }(n, "string" == typeof e, t),
                        u = { ...l,
                            ...a,
                            ref: i
                        },
                        {
                            children: c
                        } = n,
                        h = (0, s.useMemo)(() => (0, A.S)(c) ? c.get() : c, [c]);
                    return (0, s.createElement)(e, { ...u,
                        children: h
                    })
                }
            }
            var N = n(40940),
                W = n(5822),
                $ = n(38741),
                H = n(96158),
                X = n(29164),
                q = n(26794);

            function z(t) {
                const e = (0, A.S)(t) ? t.get() : t;
                return (0, q.B)(e) ? e.toValue() : e
            }
            const Y = t => (e, n) => {
                const i = (0, s.useContext)(o),
                    a = (0, s.useContext)(r.t),
                    l = () => function({
                        scrapeMotionValuesFromProps: t,
                        createRenderState: e,
                        onMount: n
                    }, s, i, o) {
                        const r = {
                            latestValues: K(s, i, o, t),
                            renderState: e()
                        };
                        return n && (r.mount = t => n(s, t, r)), r
                    }(t, e, i, a);
                return n ? l() : (0, X.M)(l)
            };

            function K(t, e, n, s) {
                const i = {},
                    o = s(t, {});
                for (const d in o) i[d] = z(o[d]);
                let {
                    initial: r,
                    animate: a
                } = t;
                const l = (0, d.e)(t),
                    u = (0, d.O)(t);
                e && u && !l && !1 !== t.inherit && (void 0 === r && (r = e.initial), void 0 === a && (a = e.animate));
                let c = !!n && !1 === n.initial;
                c = c || !1 === r;
                const h = c ? a : r;
                if (h && "boolean" != typeof h && !(0, $.N)(h)) {
                    (Array.isArray(h) ? h : [h]).forEach(e => {
                        const n = (0, H.a)(t, e);
                        if (!n) return;
                        const {
                            transitionEnd: s,
                            transition: o,
                            ...r
                        } = n;
                        for (const t in r) {
                            let e = r[t];
                            if (Array.isArray(e)) {
                                e = e[c ? e.length - 1 : 0]
                            }
                            null !== e && (i[t] = e)
                        }
                        for (const t in s) i[t] = s[t]
                    })
                }
                return i
            }
            var Q = n(80051);
            const Z = {
                useVisualState: Y({
                    scrapeMotionValuesFromProps: W.x,
                    createRenderState: O,
                    onMount: (t, e, {
                        renderState: n,
                        latestValues: s
                    }) => {
                        Q.Gt.read(() => {
                            try {
                                n.dimensions = "function" == typeof e.getBBox ? e.getBBox() : e.getBoundingClientRect()
                            } catch (t) {
                                n.dimensions = {
                                    x: 0,
                                    y: 0,
                                    width: 0,
                                    height: 0
                                }
                            }
                        }), Q.Gt.render(() => {
                            (0, F.B)(n, s, {
                                enableHardwareAcceleration: !1
                            }, (0, U.n)(e.tagName), t.transformTemplate), (0, N.d)(e, n)
                        })
                    }
                })
            };
            const _ = {
                useVisualState: Y({
                    scrapeMotionValuesFromProps: n(90063).x,
                    createRenderState: C
                })
            };

            function J(t, e, n, s = {
                passive: !0
            }) {
                return t.addEventListener(e, n, s), () => t.removeEventListener(e, n)
            }
            const tt = t => "mouse" === t.pointerType ? "number" != typeof t.button || t.button <= 0 : !1 !== t.isPrimary;

            function et(t, e = "page") {
                return {
                    point: {
                        x: t[e + "X"],
                        y: t[e + "Y"]
                    }
                }
            }

            function nt(t, e, n, s) {
                return J(t, e, (t => e => tt(e) && t(e, et(e)))(n), s)
            }
            var st = n(32302);

            function it(t) {
                let e = null;
                return () => {
                    const n = () => {
                        e = null
                    };
                    return null === e && (e = t, n)
                }
            }
            const ot = it("dragHorizontal"),
                rt = it("dragVertical");

            function at(t) {
                let e = !1;
                if ("y" === t) e = rt();
                else if ("x" === t) e = ot();
                else {
                    const t = ot(),
                        n = rt();
                    t && n ? e = () => {
                        t(), n()
                    } : (t && t(), n && n())
                }
                return e
            }

            function lt() {
                const t = at(!0);
                return !t || (t(), !1)
            }
            class Feature {
                constructor(t) {
                    this.isMounted = !1, this.node = t
                }
                update() {}
            }

            function ut(t, e) {
                const n = "pointer" + (e ? "enter" : "leave"),
                    s = "onHover" + (e ? "Start" : "End");
                return nt(t.current, n, (n, i) => {
                    if ("touch" === n.pointerType || lt()) return;
                    const o = t.getProps();
                    t.animationState && o.whileHover && t.animationState.setActive("whileHover", e), o[s] && Q.Gt.update(() => o[s](n, i))
                }, {
                    passive: !t.getProps()[s]
                })
            }
            const ct = (t, e) => !!e && (t === e || ct(t, e.parentElement));
            var ht = n(3146);

            function dt(t, e) {
                if (!e) return;
                const n = new PointerEvent("pointer" + t);
                e(n, et(n))
            }
            const pt = new WeakMap,
                mt = new WeakMap,
                ft = t => {
                    const e = pt.get(t.target);
                    e && e(t)
                },
                gt = t => {
                    t.forEach(ft)
                };

            function vt(t, e, n) {
                const s = function({
                    root: t,
                    ...e
                }) {
                    const n = t || document;
                    mt.has(n) || mt.set(n, {});
                    const s = mt.get(n),
                        i = JSON.stringify(e);
                    return s[i] || (s[i] = new IntersectionObserver(gt, {
                        root: t,
                        ...e
                    })), s[i]
                }(e);
                return pt.set(t, n), s.observe(t), () => {
                    pt.delete(t), s.unobserve(t)
                }
            }
            const yt = {
                some: 0,
                all: 1
            };
            const xt = {
                inView: {
                    Feature: class InViewFeature extends Feature {
                        constructor() {
                            super(...arguments), this.hasEnteredView = !1, this.isInView = !1
                        }
                        startObserver() {
                            this.unmount();
                            const {
                                viewport: t = {}
                            } = this.node.getProps(), {
                                root: e,
                                margin: n,
                                amount: s = "some",
                                once: i
                            } = t, o = {
                                root: e ? e.current : void 0,
                                rootMargin: n,
                                threshold: "number" == typeof s ? s : yt[s]
                            };
                            return vt(this.node.current, o, t => {
                                const {
                                    isIntersecting: e
                                } = t;
                                if (this.isInView === e) return;
                                if (this.isInView = e, i && !e && this.hasEnteredView) return;
                                e && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", e);
                                const {
                                    onViewportEnter: n,
                                    onViewportLeave: s
                                } = this.node.getProps(), o = e ? n : s;
                                o && o(t)
                            })
                        }
                        mount() {
                            this.startObserver()
                        }
                        update() {
                            if ("undefined" == typeof IntersectionObserver) return;
                            const {
                                props: t,
                                prevProps: e
                            } = this.node;
                            ["amount", "margin", "root"].some(function({
                                viewport: t = {}
                            }, {
                                viewport: e = {}
                            } = {}) {
                                return n => t[n] !== e[n]
                            }(t, e)) && this.startObserver()
                        }
                        unmount() {}
                    }
                },
                tap: {
                    Feature: class PressGesture extends Feature {
                        constructor() {
                            super(...arguments), this.removeStartListeners = ht.l, this.removeEndListeners = ht.l, this.removeAccessibleListeners = ht.l, this.startPointerPress = (t, e) => {
                                if (this.isPressing) return;
                                this.removeEndListeners();
                                const n = this.node.getProps(),
                                    s = nt(window, "pointerup", (t, e) => {
                                        if (!this.checkPressEnd()) return;
                                        const {
                                            onTap: n,
                                            onTapCancel: s,
                                            globalTapTarget: i
                                        } = this.node.getProps();
                                        Q.Gt.update(() => {
                                            i || ct(this.node.current, t.target) ? n && n(t, e) : s && s(t, e)
                                        })
                                    }, {
                                        passive: !(n.onTap || n.onPointerUp)
                                    }),
                                    i = nt(window, "pointercancel", (t, e) => this.cancelPress(t, e), {
                                        passive: !(n.onTapCancel || n.onPointerCancel)
                                    });
                                this.removeEndListeners = (0, st.F)(s, i), this.startPress(t, e)
                            }, this.startAccessiblePress = () => {
                                const t = J(this.node.current, "keydown", t => {
                                        if ("Enter" !== t.key || this.isPressing) return;
                                        this.removeEndListeners(), this.removeEndListeners = J(this.node.current, "keyup", t => {
                                            "Enter" === t.key && this.checkPressEnd() && dt("up", (t, e) => {
                                                const {
                                                    onTap: n
                                                } = this.node.getProps();
                                                n && Q.Gt.update(() => n(t, e))
                                            })
                                        }), dt("down", (t, e) => {
                                            this.startPress(t, e)
                                        })
                                    }),
                                    e = J(this.node.current, "blur", () => {
                                        this.isPressing && dt("cancel", (t, e) => this.cancelPress(t, e))
                                    });
                                this.removeAccessibleListeners = (0, st.F)(t, e)
                            }
                        }
                        startPress(t, e) {
                            this.isPressing = !0;
                            const {
                                onTapStart: n,
                                whileTap: s
                            } = this.node.getProps();
                            s && this.node.animationState && this.node.animationState.setActive("whileTap", !0), n && Q.Gt.update(() => n(t, e))
                        }
                        checkPressEnd() {
                            this.removeEndListeners(), this.isPressing = !1;
                            return this.node.getProps().whileTap && this.node.animationState && this.node.animationState.setActive("whileTap", !1), !lt()
                        }
                        cancelPress(t, e) {
                            if (!this.checkPressEnd()) return;
                            const {
                                onTapCancel: n
                            } = this.node.getProps();
                            n && Q.Gt.update(() => n(t, e))
                        }
                        mount() {
                            const t = this.node.getProps(),
                                e = nt(t.globalTapTarget ? window : this.node.current, "pointerdown", this.startPointerPress, {
                                    passive: !(t.onTapStart || t.onPointerStart)
                                }),
                                n = J(this.node.current, "focus", this.startAccessiblePress);
                            this.removeStartListeners = (0, st.F)(e, n)
                        }
                        unmount() {
                            this.removeStartListeners(), this.removeEndListeners(), this.removeAccessibleListeners()
                        }
                    }
                },
                focus: {
                    Feature: class FocusGesture extends Feature {
                        constructor() {
                            super(...arguments), this.isActive = !1
                        }
                        onFocus() {
                            let t = !1;
                            try {
                                t = this.node.current.matches(":focus-visible")
                            } catch (e) {
                                t = !0
                            }
                            t && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
                        }
                        onBlur() {
                            this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
                        }
                        mount() {
                            this.unmount = (0, st.F)(J(this.node.current, "focus", () => this.onFocus()), J(this.node.current, "blur", () => this.onBlur()))
                        }
                        unmount() {}
                    }
                },
                hover: {
                    Feature: class HoverGesture extends Feature {
                        mount() {
                            this.unmount = (0, st.F)(ut(this.node, !0), ut(this.node, !1))
                        }
                        unmount() {}
                    }
                }
            };
            var Pt = n(7639);

            function bt(t, e) {
                if (!Array.isArray(e)) return !1;
                const n = e.length;
                if (n !== t.length) return !1;
                for (let s = 0; s < n; s++)
                    if (e[s] !== t[s]) return !1;
                return !0
            }
            var St = n(32066),
                Tt = n(1185),
                wt = n(85783);
            const Vt = [...Tt.U].reverse(),
                At = Tt.U.length;

            function Et(t) {
                let e = function(t) {
                    return e => Promise.all(e.map(({
                        animation: e,
                        options: n
                    }) => (0, wt._)(t, e, n)))
                }(t);
                const n = {
                    animate: Mt(!0),
                    whileInView: Mt(),
                    whileHover: Mt(),
                    whileTap: Mt(),
                    whileDrag: Mt(),
                    whileFocus: Mt(),
                    exit: Mt()
                };
                let s = !0;
                const i = (e, n) => {
                    const s = (0, St.K)(t, n);
                    if (s) {
                        const {
                            transition: t,
                            transitionEnd: n,
                            ...i
                        } = s;
                        e = { ...e,
                            ...i,
                            ...n
                        }
                    }
                    return e
                };

                function o(o, r) {
                    const a = t.getProps(),
                        l = t.getVariantContext(!0) || {},
                        u = [],
                        c = new Set;
                    let d = {},
                        p = 1 / 0;
                    for (let e = 0; e < At; e++) {
                        const m = Vt[e],
                            f = n[m],
                            g = void 0 !== a[m] ? a[m] : l[m],
                            v = (0, h.w)(g),
                            y = m === r ? f.isActive : null;
                        !1 === y && (p = e);
                        let x = g === l[m] && g !== a[m] && v;
                        if (x && s && t.manuallyAnimateOnMount && (x = !1), f.protectedKeys = { ...d
                            }, !f.isActive && null === y || !g && !f.prevProp || (0, $.N)(g) || "boolean" == typeof g) continue;
                        let P = Ct(f.prevProp, g) || m === r && f.isActive && !x && v || e > p && v,
                            b = !1;
                        const S = Array.isArray(g) ? g : [g];
                        let T = S.reduce(i, {});
                        !1 === y && (T = {});
                        const {
                            prevResolvedValues: w = {}
                        } = f, V = { ...w,
                            ...T
                        }, A = t => {
                            P = !0, c.has(t) && (b = !0, c.delete(t)), f.needsAnimating[t] = !0
                        };
                        for (const t in V) {
                            const e = T[t],
                                n = w[t];
                            if (d.hasOwnProperty(t)) continue;
                            let s = !1;
                            s = (0, Pt.p)(e) && (0, Pt.p)(n) ? !bt(e, n) : e !== n, s ? void 0 !== e ? A(t) : c.add(t) : void 0 !== e && c.has(t) ? A(t) : f.protectedKeys[t] = !0
                        }
                        f.prevProp = g, f.prevResolvedValues = T, f.isActive && (d = { ...d,
                            ...T
                        }), s && t.blockInitialAnimation && (P = !1), !P || x && !b || u.push(...S.map(t => ({
                            animation: t,
                            options: {
                                type: m,
                                ...o
                            }
                        })))
                    }
                    if (c.size) {
                        const e = {};
                        c.forEach(n => {
                            const s = t.getBaseTarget(n);
                            void 0 !== s && (e[n] = s)
                        }), u.push({
                            animation: e
                        })
                    }
                    let m = Boolean(u.length);
                    return !s || !1 !== a.initial && a.initial !== a.animate || t.manuallyAnimateOnMount || (m = !1), s = !1, m ? e(u) : Promise.resolve()
                }
                return {
                    animateChanges: o,
                    setActive: function(e, s, i) {
                        var r;
                        if (n[e].isActive === s) return Promise.resolve();
                        null === (r = t.variantChildren) || void 0 === r || r.forEach(t => {
                            var n;
                            return null === (n = t.animationState) || void 0 === n ? void 0 : n.setActive(e, s)
                        }), n[e].isActive = s;
                        const a = o(i, e);
                        for (const t in n) n[t].protectedKeys = {};
                        return a
                    },
                    setAnimateFunction: function(n) {
                        e = n(t)
                    },
                    getState: () => n
                }
            }

            function Ct(t, e) {
                return "string" == typeof e ? e !== t : !!Array.isArray(e) && !bt(e, t)
            }

            function Mt(t = !1) {
                return {
                    isActive: t,
                    protectedKeys: {},
                    needsAnimating: {},
                    prevResolvedValues: {}
                }
            }
            let Dt = 0;
            const jt = {
                animation: {
                    Feature: class AnimationFeature extends Feature {
                        constructor(t) {
                            super(t), t.animationState || (t.animationState = Et(t))
                        }
                        updateAnimationControlsSubscription() {
                            const {
                                animate: t
                            } = this.node.getProps();
                            this.unmount(), (0, $.N)(t) && (this.unmount = t.subscribe(this.node))
                        }
                        mount() {
                            this.updateAnimationControlsSubscription()
                        }
                        update() {
                            const {
                                animate: t
                            } = this.node.getProps(), {
                                animate: e
                            } = this.node.prevProps || {};
                            t !== e && this.updateAnimationControlsSubscription()
                        }
                        unmount() {}
                    }
                },
                exit: {
                    Feature: class ExitAnimationFeature extends Feature {
                        constructor() {
                            super(...arguments), this.id = Dt++
                        }
                        update() {
                            if (!this.node.presenceContext) return;
                            const {
                                isPresent: t,
                                onExitComplete: e,
                                custom: n
                            } = this.node.presenceContext, {
                                isPresent: s
                            } = this.node.prevPresenceContext || {};
                            if (!this.node.animationState || t === s) return;
                            const i = this.node.animationState.setActive("exit", !t, {
                                custom: null != n ? n : this.node.getProps().custom
                            });
                            e && !t && i.then(() => e(this.id))
                        }
                        mount() {
                            const {
                                register: t
                            } = this.node.presenceContext || {};
                            t && (this.unmount = t(this.id))
                        }
                        unmount() {}
                    }
                }
            };
            var kt = n(69791),
                Bt = n(55638);
            const Lt = (t, e) => Math.abs(t - e);
            class PanSession {
                constructor(t, e, {
                    transformPagePoint: n,
                    contextWindow: s,
                    dragSnapToOrigin: i = !1
                } = {}) {
                    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
                            if (!this.lastMoveEvent || !this.lastMoveEventInfo) return;
                            const t = Ot(this.lastMoveEventInfo, this.history),
                                e = null !== this.startEvent,
                                n = function(t, e) {
                                    const n = Lt(t.x, e.x),
                                        s = Lt(t.y, e.y);
                                    return Math.sqrt(n ** 2 + s ** 2)
                                }(t.offset, {
                                    x: 0,
                                    y: 0
                                }) >= 3;
                            if (!e && !n) return;
                            const {
                                point: s
                            } = t, {
                                timestamp: i
                            } = Q.uv;
                            this.history.push({ ...s,
                                timestamp: i
                            });
                            const {
                                onStart: o,
                                onMove: r
                            } = this.handlers;
                            e || (o && o(this.lastMoveEvent, t), this.startEvent = this.lastMoveEvent), r && r(this.lastMoveEvent, t)
                        }, this.handlePointerMove = (t, e) => {
                            this.lastMoveEvent = t, this.lastMoveEventInfo = Rt(e, this.transformPagePoint), Q.Gt.update(this.updatePoint, !0)
                        }, this.handlePointerUp = (t, e) => {
                            this.end();
                            const {
                                onEnd: n,
                                onSessionEnd: s,
                                resumeAnimation: i
                            } = this.handlers;
                            if (this.dragSnapToOrigin && i && i(), !this.lastMoveEvent || !this.lastMoveEventInfo) return;
                            const o = Ot("pointercancel" === t.type ? this.lastMoveEventInfo : Rt(e, this.transformPagePoint), this.history);
                            this.startEvent && n && n(t, o), s && s(t, o)
                        }, !tt(t)) return;
                    this.dragSnapToOrigin = i, this.handlers = e, this.transformPagePoint = n, this.contextWindow = s || window;
                    const o = Rt(et(t), this.transformPagePoint),
                        {
                            point: r
                        } = o,
                        {
                            timestamp: a
                        } = Q.uv;
                    this.history = [{ ...r,
                        timestamp: a
                    }];
                    const {
                        onSessionStart: l
                    } = e;
                    l && l(t, Ot(o, this.history)), this.removeListeners = (0, st.F)(nt(this.contextWindow, "pointermove", this.handlePointerMove), nt(this.contextWindow, "pointerup", this.handlePointerUp), nt(this.contextWindow, "pointercancel", this.handlePointerUp))
                }
                updateHandlers(t) {
                    this.handlers = t
                }
                end() {
                    this.removeListeners && this.removeListeners(), (0, Q.WG)(this.updatePoint)
                }
            }

            function Rt(t, e) {
                return e ? {
                    point: e(t.point)
                } : t
            }

            function Ft(t, e) {
                return {
                    x: t.x - e.x,
                    y: t.y - e.y
                }
            }

            function Ot({
                point: t
            }, e) {
                return {
                    point: t,
                    delta: Ft(t, It(e)),
                    offset: Ft(t, Ut(e)),
                    velocity: Gt(e, .1)
                }
            }

            function Ut(t) {
                return t[0]
            }

            function It(t) {
                return t[t.length - 1]
            }

            function Gt(t, e) {
                if (t.length < 2) return {
                    x: 0,
                    y: 0
                };
                let n = t.length - 1,
                    s = null;
                const i = It(t);
                for (; n >= 0 && (s = t[n], !(i.timestamp - s.timestamp > (0, Bt.f)(e)));) n--;
                if (!s) return {
                    x: 0,
                    y: 0
                };
                const o = (0, Bt.X)(i.timestamp - s.timestamp);
                if (0 === o) return {
                    x: 0,
                    y: 0
                };
                const r = {
                    x: (i.x - s.x) / o,
                    y: (i.y - s.y) / o
                };
                return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r
            }
            var Nt = n(7699),
                Wt = n(24384);

            function $t(t) {
                return t.max - t.min
            }

            function Ht(t, e = 0, n = .01) {
                return Math.abs(t - e) <= n
            }

            function Xt(t, e, n, s = .5) {
                t.origin = s, t.originPoint = (0, Wt.j)(e.min, e.max, t.origin), t.scale = $t(n) / $t(e), (Ht(t.scale, 1, 1e-4) || isNaN(t.scale)) && (t.scale = 1), t.translate = (0, Wt.j)(n.min, n.max, t.origin) - t.originPoint, (Ht(t.translate) || isNaN(t.translate)) && (t.translate = 0)
            }

            function qt(t, e, n, s) {
                Xt(t.x, e.x, n.x, s ? s.originX : void 0), Xt(t.y, e.y, n.y, s ? s.originY : void 0)
            }

            function zt(t, e, n) {
                t.min = n.min + e.min, t.max = t.min + $t(e)
            }

            function Yt(t, e, n) {
                t.min = e.min - n.min, t.max = t.min + $t(e)
            }

            function Kt(t, e, n) {
                Yt(t.x, e.x, n.x), Yt(t.y, e.y, n.y)
            }
            var Qt = n(19239);

            function Zt(t, e, n) {
                return {
                    min: void 0 !== e ? t.min + e : void 0,
                    max: void 0 !== n ? t.max + n - (t.max - t.min) : void 0
                }
            }

            function _t(t, e) {
                let n = e.min - t.min,
                    s = e.max - t.max;
                return e.max - e.min < t.max - t.min && ([n, s] = [s, n]), {
                    min: n,
                    max: s
                }
            }
            const Jt = .35;

            function te(t, e, n) {
                return {
                    min: ee(t, e),
                    max: ee(t, n)
                }
            }

            function ee(t, e) {
                return "number" == typeof t ? t : t[e] || 0
            }
            var ne = n(64611);

            function se(t) {
                return [t("x"), t("y")]
            }
            var ie = n(83460),
                oe = n(61149),
                re = n(54238),
                ae = n(57714);
            const le = ({
                    current: t
                }) => t ? t.ownerDocument.defaultView : null,
                ue = new WeakMap;
            class VisualElementDragControls {
                constructor(t) {
                    this.openGlobalLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
                        x: 0,
                        y: 0
                    }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = (0, ne.ge)(), this.visualElement = t
                }
                start(t, {
                    snapToCursor: e = !1
                } = {}) {
                    const {
                        presenceContext: n
                    } = this.visualElement;
                    if (n && !1 === n.isPresent) return;
                    const {
                        dragSnapToOrigin: s
                    } = this.getProps();
                    this.panSession = new PanSession(t, {
                        onSessionStart: t => {
                            const {
                                dragSnapToOrigin: n
                            } = this.getProps();
                            n ? this.pauseAnimation() : this.stopAnimation(), e && this.snapToCursor(et(t, "page").point)
                        },
                        onStart: (t, e) => {
                            const {
                                drag: n,
                                dragPropagation: s,
                                onDragStart: i
                            } = this.getProps();
                            if (n && !s && (this.openGlobalLock && this.openGlobalLock(), this.openGlobalLock = at(n), !this.openGlobalLock)) return;
                            this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), se(t => {
                                let e = this.getAxisMotionValue(t).get() || 0;
                                if (re.KN.test(e)) {
                                    const {
                                        projection: n
                                    } = this.visualElement;
                                    if (n && n.layout) {
                                        const s = n.layout.layoutBox[t];
                                        if (s) {
                                            e = $t(s) * (parseFloat(e) / 100)
                                        }
                                    }
                                }
                                this.originPoint[t] = e
                            }), i && Q.Gt.update(() => i(t, e), !1, !0);
                            const {
                                animationState: o
                            } = this.visualElement;
                            o && o.setActive("whileDrag", !0)
                        },
                        onMove: (t, e) => {
                            const {
                                dragPropagation: n,
                                dragDirectionLock: s,
                                onDirectionLock: i,
                                onDrag: o
                            } = this.getProps();
                            if (!n && !this.openGlobalLock) return;
                            const {
                                offset: r
                            } = e;
                            if (s && null === this.currentDirection) return this.currentDirection = function(t, e = 10) {
                                let n = null;
                                Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x");
                                return n
                            }(r), void(null !== this.currentDirection && i && i(this.currentDirection));
                            this.updateAxis("x", e.point, r), this.updateAxis("y", e.point, r), this.visualElement.render(), o && o(t, e)
                        },
                        onSessionEnd: (t, e) => this.stop(t, e),
                        resumeAnimation: () => se(t => {
                            var e;
                            return "paused" === this.getAnimationState(t) && (null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.play())
                        })
                    }, {
                        transformPagePoint: this.visualElement.getTransformPagePoint(),
                        dragSnapToOrigin: s,
                        contextWindow: le(this.visualElement)
                    })
                }
                stop(t, e) {
                    const n = this.isDragging;
                    if (this.cancel(), !n) return;
                    const {
                        velocity: s
                    } = e;
                    this.startAnimation(s);
                    const {
                        onDragEnd: i
                    } = this.getProps();
                    i && Q.Gt.update(() => i(t, e))
                }
                cancel() {
                    this.isDragging = !1;
                    const {
                        projection: t,
                        animationState: e
                    } = this.visualElement;
                    t && (t.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
                    const {
                        dragPropagation: n
                    } = this.getProps();
                    !n && this.openGlobalLock && (this.openGlobalLock(), this.openGlobalLock = null), e && e.setActive("whileDrag", !1)
                }
                updateAxis(t, e, n) {
                    const {
                        drag: s
                    } = this.getProps();
                    if (!n || !ce(t, s, this.currentDirection)) return;
                    const i = this.getAxisMotionValue(t);
                    let o = this.originPoint[t] + n[t];
                    this.constraints && this.constraints[t] && (o = function(t, {
                        min: e,
                        max: n
                    }, s) {
                        return void 0 !== e && t < e ? t = s ? (0, Wt.j)(e, t, s.min) : Math.max(t, e) : void 0 !== n && t > n && (t = s ? (0, Wt.j)(n, t, s.max) : Math.min(t, n)), t
                    }(o, this.constraints[t], this.elastic[t])), i.set(o)
                }
                resolveConstraints() {
                    var t;
                    const {
                        dragConstraints: e,
                        dragElastic: n
                    } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : null === (t = this.visualElement.projection) || void 0 === t ? void 0 : t.layout, i = this.constraints;
                    e && (0, c.X)(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : this.constraints = !(!e || !s) && function(t, {
                        top: e,
                        left: n,
                        bottom: s,
                        right: i
                    }) {
                        return {
                            x: Zt(t.x, n, i),
                            y: Zt(t.y, e, s)
                        }
                    }(s.layoutBox, e), this.elastic = function(t = Jt) {
                        return !1 === t ? t = 0 : !0 === t && (t = Jt), {
                            x: te(t, "left", "right"),
                            y: te(t, "top", "bottom")
                        }
                    }(n), i !== this.constraints && s && this.constraints && !this.hasMutatedConstraints && se(t => {
                        this.getAxisMotionValue(t) && (this.constraints[t] = function(t, e) {
                            const n = {};
                            return void 0 !== e.min && (n.min = e.min - t.min), void 0 !== e.max && (n.max = e.max - t.min), n
                        }(s.layoutBox[t], this.constraints[t]))
                    })
                }
                resolveRefConstraints() {
                    const {
                        dragConstraints: t,
                        onMeasureDragConstraints: e
                    } = this.getProps();
                    if (!t || !(0, c.X)(t)) return !1;
                    const n = t.current;
                    (0, kt.V)(null !== n, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");
                    const {
                        projection: s
                    } = this.visualElement;
                    if (!s || !s.layout) return !1;
                    const i = (0, ie.L)(n, s.root, this.visualElement.getTransformPagePoint());
                    let o = function(t, e) {
                        return {
                            x: _t(t.x, e.x),
                            y: _t(t.y, e.y)
                        }
                    }(s.layout.layoutBox, i);
                    if (e) {
                        const t = e((0, oe.pA)(o));
                        this.hasMutatedConstraints = !!t, t && (o = (0, oe.FY)(t))
                    }
                    return o
                }
                startAnimation(t) {
                    const {
                        drag: e,
                        dragMomentum: n,
                        dragElastic: s,
                        dragTransition: i,
                        dragSnapToOrigin: o,
                        onDragTransitionEnd: r
                    } = this.getProps(), a = this.constraints || {}, l = se(r => {
                        if (!ce(r, e, this.currentDirection)) return;
                        let l = a && a[r] || {};
                        o && (l = {
                            min: 0,
                            max: 0
                        });
                        const u = s ? 200 : 1e6,
                            c = s ? 40 : 1e7,
                            h = {
                                type: "inertia",
                                velocity: n ? t[r] : 0,
                                bounceStiffness: u,
                                bounceDamping: c,
                                timeConstant: 750,
                                restDelta: 1,
                                restSpeed: 10,
                                ...i,
                                ...l
                            };
                        return this.startAxisValueAnimation(r, h)
                    });
                    return Promise.all(l).then(r)
                }
                startAxisValueAnimation(t, e) {
                    const n = this.getAxisMotionValue(t);
                    return n.start((0, ae.f)(t, n, 0, e))
                }
                stopAnimation() {
                    se(t => this.getAxisMotionValue(t).stop())
                }
                pauseAnimation() {
                    se(t => {
                        var e;
                        return null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.pause()
                    })
                }
                getAnimationState(t) {
                    var e;
                    return null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.state
                }
                getAxisMotionValue(t) {
                    const e = "_drag" + t.toUpperCase(),
                        n = this.visualElement.getProps(),
                        s = n[e];
                    return s || this.visualElement.getValue(t, (n.initial ? n.initial[t] : void 0) || 0)
                }
                snapToCursor(t) {
                    se(e => {
                        const {
                            drag: n
                        } = this.getProps();
                        if (!ce(e, n, this.currentDirection)) return;
                        const {
                            projection: s
                        } = this.visualElement, i = this.getAxisMotionValue(e);
                        if (s && s.layout) {
                            const {
                                min: n,
                                max: o
                            } = s.layout.layoutBox[e];
                            i.set(t[e] - (0, Wt.j)(n, o, .5))
                        }
                    })
                }
                scalePositionWithinConstraints() {
                    if (!this.visualElement.current) return;
                    const {
                        drag: t,
                        dragConstraints: e
                    } = this.getProps(), {
                        projection: n
                    } = this.visualElement;
                    if (!(0, c.X)(e) || !n || !this.constraints) return;
                    this.stopAnimation();
                    const s = {
                        x: 0,
                        y: 0
                    };
                    se(t => {
                        const e = this.getAxisMotionValue(t);
                        if (e) {
                            const n = e.get();
                            s[t] = function(t, e) {
                                let n = .5;
                                const s = $t(t),
                                    i = $t(e);
                                return i > s ? n = (0, Nt.q)(e.min, e.max - s, t.min) : s > i && (n = (0, Nt.q)(t.min, t.max - i, e.min)), (0, Qt.q)(0, 1, n)
                            }({
                                min: n,
                                max: n
                            }, this.constraints[t])
                        }
                    });
                    const {
                        transformTemplate: i
                    } = this.visualElement.getProps();
                    this.visualElement.current.style.transform = i ? i({}, "") : "none", n.root && n.root.updateScroll(), n.updateLayout(), this.resolveConstraints(), se(e => {
                        if (!ce(e, t, null)) return;
                        const n = this.getAxisMotionValue(e),
                            {
                                min: i,
                                max: o
                            } = this.constraints[e];
                        n.set((0, Wt.j)(i, o, s[e]))
                    })
                }
                addListeners() {
                    if (!this.visualElement.current) return;
                    ue.set(this.visualElement, this);
                    const t = nt(this.visualElement.current, "pointerdown", t => {
                            const {
                                drag: e,
                                dragListener: n = !0
                            } = this.getProps();
                            e && n && this.start(t)
                        }),
                        e = () => {
                            const {
                                dragConstraints: t
                            } = this.getProps();
                            (0, c.X)(t) && (this.constraints = this.resolveRefConstraints())
                        },
                        {
                            projection: n
                        } = this.visualElement,
                        s = n.addEventListener("measure", e);
                    n && !n.layout && (n.root && n.root.updateScroll(), n.updateLayout()), e();
                    const i = J(window, "resize", () => this.scalePositionWithinConstraints()),
                        o = n.addEventListener("didUpdate", ({
                            delta: t,
                            hasLayoutChanged: e
                        }) => {
                            this.isDragging && e && (se(e => {
                                const n = this.getAxisMotionValue(e);
                                n && (this.originPoint[e] += t[e].translate, n.set(n.get() + t[e].translate))
                            }), this.visualElement.render())
                        });
                    return () => {
                        i(), t(), s(), o && o()
                    }
                }
                getProps() {
                    const t = this.visualElement.getProps(),
                        {
                            drag: e = !1,
                            dragDirectionLock: n = !1,
                            dragPropagation: s = !1,
                            dragConstraints: i = !1,
                            dragElastic: o = Jt,
                            dragMomentum: r = !0
                        } = t;
                    return { ...t,
                        drag: e,
                        dragDirectionLock: n,
                        dragPropagation: s,
                        dragConstraints: i,
                        dragElastic: o,
                        dragMomentum: r
                    }
                }
            }

            function ce(t, e, n) {
                return !(!0 !== e && e !== t || null !== n && n !== t)
            }
            const he = t => (e, n) => {
                t && Q.Gt.update(() => t(e, n))
            };
            const de = {
                hasAnimatedSinceResize: !0,
                hasEverUpdated: !1
            };

            function pe(t, e) {
                return e.max === e.min ? 0 : t / (e.max - e.min) * 100
            }
            const me = {
                correct: (t, e) => {
                    if (!e.target) return t;
                    if ("string" == typeof t) {
                        if (!re.px.test(t)) return t;
                        t = parseFloat(t)
                    }
                    return `${pe(t,e.target.x)}% ${pe(t,e.target.y)}%`
                }
            };
            var fe = n(67865);
            const ge = {
                correct: (t, {
                    treeScale: e,
                    projectionDelta: n
                }) => {
                    const s = t,
                        i = fe.f.parse(t);
                    if (i.length > 5) return s;
                    const o = fe.f.createTransformer(t),
                        r = "number" != typeof i[0] ? 1 : 0,
                        a = n.x.scale * e.x,
                        l = n.y.scale * e.y;
                    i[0 + r] /= a, i[1 + r] /= l;
                    const u = (0, Wt.j)(a, l, .5);
                    return "number" == typeof i[2 + r] && (i[2 + r] /= u), "number" == typeof i[3 + r] && (i[3 + r] /= u), o(i)
                }
            };
            var ve = n(79556);
            class MeasureLayoutWithContext extends s.Component {
                componentDidMount() {
                    const {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: n,
                        layoutId: s
                    } = this.props, {
                        projection: i
                    } = t;
                    (0, ve.$)(xe), i && (e.group && e.group.add(i), n && n.register && s && n.register(i), i.root.didUpdate(), i.addEventListener("animationComplete", () => {
                        this.safeToRemove()
                    }), i.setOptions({ ...i.options,
                        onExitComplete: () => this.safeToRemove()
                    })), de.hasEverUpdated = !0
                }
                getSnapshotBeforeUpdate(t) {
                    const {
                        layoutDependency: e,
                        visualElement: n,
                        drag: s,
                        isPresent: i
                    } = this.props, o = n.projection;
                    return o ? (o.isPresent = i, s || t.layoutDependency !== e || void 0 === e ? o.willUpdate() : this.safeToRemove(), t.isPresent !== i && (i ? o.promote() : o.relegate() || Q.Gt.postRender(() => {
                        const t = o.getStack();
                        t && t.members.length || this.safeToRemove()
                    })), null) : null
                }
                componentDidUpdate() {
                    const {
                        projection: t
                    } = this.props.visualElement;
                    t && (t.root.didUpdate(), queueMicrotask(() => {
                        !t.currentAnimation && t.isLead() && this.safeToRemove()
                    }))
                }
                componentWillUnmount() {
                    const {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: n
                    } = this.props, {
                        projection: s
                    } = t;
                    s && (s.scheduleCheckAfterUnmount(), e && e.group && e.group.remove(s), n && n.deregister && n.deregister(s))
                }
                safeToRemove() {
                    const {
                        safeToRemove: t
                    } = this.props;
                    t && t()
                }
                render() {
                    return null
                }
            }

            function ye(t) {
                const [e, n] = function() {
                    const t = (0, s.useContext)(r.t);
                    if (null === t) return [!0, null];
                    const {
                        isPresent: e,
                        onExitComplete: n,
                        register: i
                    } = t, o = (0, s.useId)();
                    return (0, s.useEffect)(() => i(o), []), !e && n ? [!1, () => n && n(o)] : [!0]
                }(), i = (0, s.useContext)(v.L);
                return s.createElement(MeasureLayoutWithContext, { ...t,
                    layoutGroup: i,
                    switchLayoutGroup: (0, s.useContext)(y),
                    isPresent: e,
                    safeToRemove: n
                })
            }
            const xe = {
                borderRadius: { ...me,
                    applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
                },
                borderTopLeftRadius: me,
                borderTopRightRadius: me,
                borderBottomLeftRadius: me,
                borderBottomRightRadius: me,
                boxShadow: ge
            };
            var Pe = n(73955),
                be = n(29171);
            const Se = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
                Te = Se.length,
                we = t => "string" == typeof t ? parseFloat(t) : t,
                Ve = t => "number" == typeof t || re.px.test(t);

            function Ae(t, e) {
                return void 0 !== t[e] ? t[e] : t.borderRadius
            }
            const Ee = Me(0, .5, be.yT),
                Ce = Me(.5, .95, ht.l);

            function Me(t, e, n) {
                return s => s < t ? 0 : s > e ? 1 : n((0, Nt.q)(t, e, s))
            }

            function De(t, e) {
                t.min = e.min, t.max = e.max
            }

            function je(t, e) {
                De(t.x, e.x), De(t.y, e.y)
            }
            var ke = n(21626);

            function Be(t, e, n, s, i) {
                return t -= e, t = (0, ke.hq)(t, 1 / n, s), void 0 !== i && (t = (0, ke.hq)(t, 1 / i, s)), t
            }

            function Le(t, e, [n, s, i], o, r) {
                ! function(t, e = 0, n = 1, s = .5, i, o = t, r = t) {
                    re.KN.test(e) && (e = parseFloat(e), e = (0, Wt.j)(r.min, r.max, e / 100) - r.min);
                    if ("number" != typeof e) return;
                    let a = (0, Wt.j)(o.min, o.max, s);
                    t === o && (a -= e), t.min = Be(t.min, e, n, a, i), t.max = Be(t.max, e, n, a, i)
                }(t, e[n], e[s], e[i], e.scale, o, r)
            }
            const Re = ["x", "scaleX", "originX"],
                Fe = ["y", "scaleY", "originY"];

            function Oe(t, e, n, s) {
                Le(t.x, e, Re, n ? n.x : void 0, s ? s.x : void 0), Le(t.y, e, Fe, n ? n.y : void 0, s ? s.y : void 0)
            }
            var Ue = n(61813);

            function Ie(t) {
                return 0 === t.translate && 1 === t.scale
            }

            function Ge(t) {
                return Ie(t.x) && Ie(t.y)
            }

            function Ne(t, e) {
                return Math.round(t.x.min) === Math.round(e.x.min) && Math.round(t.x.max) === Math.round(e.x.max) && Math.round(t.y.min) === Math.round(e.y.min) && Math.round(t.y.max) === Math.round(e.y.max)
            }

            function We(t) {
                return $t(t.x) / $t(t.y)
            }
            var $e = n(44261);
            class NodeStack {
                constructor() {
                    this.members = []
                }
                add(t) {
                    (0, $e.Kq)(this.members, t), t.scheduleRender()
                }
                remove(t) {
                    if ((0, $e.Ai)(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
                        const t = this.members[this.members.length - 1];
                        t && this.promote(t)
                    }
                }
                relegate(t) {
                    const e = this.members.findIndex(e => t === e);
                    if (0 === e) return !1;
                    let n;
                    for (let s = e; s >= 0; s--) {
                        const t = this.members[s];
                        if (!1 !== t.isPresent) {
                            n = t;
                            break
                        }
                    }
                    return !!n && (this.promote(n), !0)
                }
                promote(t, e) {
                    const n = this.lead;
                    if (t !== n && (this.prevLead = n, this.lead = t, t.show(), n)) {
                        n.instance && n.scheduleRender(), t.scheduleRender(), t.resumeFrom = n, e && (t.resumeFrom.preserveOpacity = !0), n.snapshot && (t.snapshot = n.snapshot, t.snapshot.latestValues = n.animationValues || n.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
                        const {
                            crossfade: s
                        } = t.options;
                        !1 === s && n.hide()
                    }
                }
                exitAnimationComplete() {
                    this.members.forEach(t => {
                        const {
                            options: e,
                            resumingFrom: n
                        } = t;
                        e.onExitComplete && e.onExitComplete(), n && n.options.onExitComplete && n.options.onExitComplete()
                    })
                }
                scheduleRender() {
                    this.members.forEach(t => {
                        t.instance && t.scheduleRender(!1)
                    })
                }
                removeLeadSnapshot() {
                    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
                }
            }

            function He(t, e, n) {
                let s = "";
                const i = t.x.translate / e.x,
                    o = t.y.translate / e.y;
                if ((i || o) && (s = `translate3d(${i}px, ${o}px, 0) `), 1 === e.x && 1 === e.y || (s += `scale(${1/e.x}, ${1/e.y}) `), n) {
                    const {
                        rotate: t,
                        rotateX: e,
                        rotateY: i
                    } = n;
                    t && (s += `rotate(${t}deg) `), e && (s += `rotateX(${e}deg) `), i && (s += `rotateY(${i}deg) `)
                }
                const r = t.x.scale * e.x,
                    a = t.y.scale * e.y;
                return 1 === r && 1 === a || (s += `scale(${r}, ${a})`), s || "none"
            }
            var Xe = n(23103);
            const qe = (t, e) => t.depth - e.depth;
            class FlatTree {
                constructor() {
                    this.children = [], this.isDirty = !1
                }
                add(t) {
                    (0, $e.Kq)(this.children, t), this.isDirty = !0
                }
                remove(t) {
                    (0, $e.Ai)(this.children, t), this.isDirty = !0
                }
                forEach(t) {
                    this.isDirty && this.children.sort(qe), this.isDirty = !1, this.children.forEach(t)
                }
            }
            var ze = n(47844),
                Ye = n(96420);
            const Ke = ["", "X", "Y", "Z"],
                Qe = {
                    visibility: "hidden"
                };
            let Ze = 0;
            const _e = {
                type: "projectionFrame",
                totalNodes: 0,
                resolvedTargetDeltas: 0,
                recalculatedProjection: 0
            };

            function Je({
                attachResizeListener: t,
                defaultParent: e,
                measureScroll: n,
                checkIsScrollRoot: s,
                resetTransform: i
            }) {
                return class ProjectionNode {
                    constructor(t = {}, n = (null == e ? void 0 : e())) {
                        this.id = Ze++, this.animationId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.treeScale = {
                            x: 1,
                            y: 1
                        }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.updateScheduled = !1, this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                            this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
                        }, this.updateProjection = () => {
                            var t;
                            this.projectionUpdateScheduled = !1, _e.totalNodes = _e.resolvedTargetDeltas = _e.recalculatedProjection = 0, this.nodes.forEach(nn), this.nodes.forEach(cn), this.nodes.forEach(hn), this.nodes.forEach(sn), t = _e, window.MotionDebug && window.MotionDebug.record(t)
                        }, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = t, this.root = n ? n.root || n : this, this.path = n ? [...n.path, n] : [], this.parent = n, this.depth = n ? n.depth + 1 : 0;
                        for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
                        this.root === this && (this.nodes = new FlatTree)
                    }
                    addEventListener(t, e) {
                        return this.eventHandlers.has(t) || this.eventHandlers.set(t, new Pe.v), this.eventHandlers.get(t).add(e)
                    }
                    notifyListeners(t, ...e) {
                        const n = this.eventHandlers.get(t);
                        n && n.notify(...e)
                    }
                    hasListeners(t) {
                        return this.eventHandlers.has(t)
                    }
                    mount(e, n = this.root.hasTreeAnimated) {
                        if (this.instance) return;
                        this.isSVG = (0, ze.x)(e), this.instance = e;
                        const {
                            layoutId: s,
                            layout: i,
                            visualElement: o
                        } = this.options;
                        if (o && !o.current && o.mount(e), this.root.nodes.add(this), this.parent && this.parent.children.add(this), n && (i || s) && (this.isLayoutDirty = !0), t) {
                            let n;
                            const s = () => this.root.updateBlockedByResize = !1;
                            t(e, () => {
                                this.root.updateBlockedByResize = !0, n && n(), n = function(t, e) {
                                    const n = performance.now(),
                                        s = ({
                                            timestamp: i
                                        }) => {
                                            const o = i - n;
                                            o >= e && ((0, Q.WG)(s), t(o - e))
                                        };
                                    return Q.Gt.read(s, !0), () => (0, Q.WG)(s)
                                }(s, 250), de.hasAnimatedSinceResize && (de.hasAnimatedSinceResize = !1, this.nodes.forEach(un))
                            })
                        }
                        s && this.root.registerSharedNode(s, this), !1 !== this.options.animate && o && (s || i) && this.addEventListener("didUpdate", ({
                            delta: t,
                            hasLayoutChanged: e,
                            hasRelativeTargetChanged: n,
                            layout: s
                        }) => {
                            if (this.isTreeAnimationBlocked()) return this.target = void 0, void(this.relativeTarget = void 0);
                            const i = this.options.transition || o.getDefaultTransition() || vn,
                                {
                                    onLayoutAnimationStart: r,
                                    onLayoutAnimationComplete: a
                                } = o.getProps(),
                                l = !this.targetLayout || !Ne(this.targetLayout, s) || n,
                                u = !e && n;
                            if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || u || e && (l || !this.currentAnimation)) {
                                this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0), this.setAnimationOrigin(t, u);
                                const e = { ...(0, Ue.r)(i, "layout"),
                                    onPlay: r,
                                    onComplete: a
                                };
                                (o.shouldReduceMotion || this.options.layoutRoot) && (e.delay = 0, e.type = !1), this.startAnimation(e)
                            } else e || un(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                            this.targetLayout = s
                        })
                    }
                    unmount() {
                        this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
                        const t = this.getStack();
                        t && t.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, (0, Q.WG)(this.updateProjection)
                    }
                    blockUpdate() {
                        this.updateManuallyBlocked = !0
                    }
                    unblockUpdate() {
                        this.updateManuallyBlocked = !1
                    }
                    isUpdateBlocked() {
                        return this.updateManuallyBlocked || this.updateBlockedByResize
                    }
                    isTreeAnimationBlocked() {
                        return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
                    }
                    startUpdate() {
                        this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(dn), this.animationId++)
                    }
                    getTransformTemplate() {
                        const {
                            visualElement: t
                        } = this.options;
                        return t && t.getProps().transformTemplate
                    }
                    willUpdate(t = !0) {
                        if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) return void(this.options.onExitComplete && this.options.onExitComplete());
                        if (!this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
                        this.isLayoutDirty = !0;
                        for (let i = 0; i < this.path.length; i++) {
                            const t = this.path[i];
                            t.shouldResetTransform = !0, t.updateScroll("snapshot"), t.options.layoutRoot && t.willUpdate(!1)
                        }
                        const {
                            layoutId: e,
                            layout: n
                        } = this.options;
                        if (void 0 === e && !n) return;
                        const s = this.getTransformTemplate();
                        this.prevTransformTemplateValue = s ? s(this.latestValues, "") : void 0, this.updateSnapshot(), t && this.notifyListeners("willUpdate")
                    }
                    update() {
                        this.updateScheduled = !1;
                        if (this.isUpdateBlocked()) return this.unblockUpdate(), this.clearAllSnapshots(), void this.nodes.forEach(rn);
                        this.isUpdating || this.nodes.forEach(an), this.isUpdating = !1, this.nodes.forEach(ln), this.nodes.forEach(tn), this.nodes.forEach(en), this.clearAllSnapshots();
                        const t = performance.now();
                        Q.uv.delta = (0, Qt.q)(0, 1e3 / 60, t - Q.uv.timestamp), Q.uv.timestamp = t, Q.uv.isProcessing = !0, Q.Ci.update.process(Q.uv), Q.Ci.preRender.process(Q.uv), Q.Ci.render.process(Q.uv), Q.uv.isProcessing = !1
                    }
                    didUpdate() {
                        this.updateScheduled || (this.updateScheduled = !0, queueMicrotask(() => this.update()))
                    }
                    clearAllSnapshots() {
                        this.nodes.forEach(on), this.sharedNodes.forEach(pn)
                    }
                    scheduleUpdateProjection() {
                        this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Q.Gt.preRender(this.updateProjection, !1, !0))
                    }
                    scheduleCheckAfterUnmount() {
                        Q.Gt.postRender(() => {
                            this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
                        })
                    }
                    updateSnapshot() {
                        !this.snapshot && this.instance && (this.snapshot = this.measure())
                    }
                    updateLayout() {
                        if (!this.instance) return;
                        if (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead() || this.isLayoutDirty)) return;
                        if (this.resumeFrom && !this.resumeFrom.instance)
                            for (let n = 0; n < this.path.length; n++) {
                                this.path[n].updateScroll()
                            }
                        const t = this.layout;
                        this.layout = this.measure(!1), this.layoutCorrected = (0, ne.ge)(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
                        const {
                            visualElement: e
                        } = this.options;
                        e && e.notify("LayoutMeasure", this.layout.layoutBox, t ? t.layoutBox : void 0)
                    }
                    updateScroll(t = "measure") {
                        let e = Boolean(this.options.layoutScroll && this.instance);
                        this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t && (e = !1), e && (this.scroll = {
                            animationId: this.root.animationId,
                            phase: t,
                            isRoot: s(this.instance),
                            offset: n(this.instance)
                        })
                    }
                    resetTransform() {
                        if (!i) return;
                        const t = this.isLayoutDirty || this.shouldResetTransform,
                            e = this.projectionDelta && !Ge(this.projectionDelta),
                            n = this.getTransformTemplate(),
                            s = n ? n(this.latestValues, "") : void 0,
                            o = s !== this.prevTransformTemplateValue;
                        t && (e || (0, Xe.HD)(this.latestValues) || o) && (i(this.instance, s), this.shouldResetTransform = !1, this.scheduleRender())
                    }
                    measure(t = !0) {
                        const e = this.measurePageBox();
                        let n = this.removeElementScroll(e);
                        var s;
                        return t && (n = this.removeTransform(n)), Pn((s = n).x), Pn(s.y), {
                            animationId: this.root.animationId,
                            measuredBox: e,
                            layoutBox: n,
                            latestValues: {},
                            source: this.id
                        }
                    }
                    measurePageBox() {
                        const {
                            visualElement: t
                        } = this.options;
                        if (!t) return (0, ne.ge)();
                        const e = t.measureViewportBox(),
                            {
                                scroll: n
                            } = this.root;
                        return n && ((0, ke.Ql)(e.x, n.offset.x), (0, ke.Ql)(e.y, n.offset.y)), e
                    }
                    removeElementScroll(t) {
                        const e = (0, ne.ge)();
                        je(e, t);
                        for (let n = 0; n < this.path.length; n++) {
                            const s = this.path[n],
                                {
                                    scroll: i,
                                    options: o
                                } = s;
                            if (s !== this.root && i && o.layoutScroll) {
                                if (i.isRoot) {
                                    je(e, t);
                                    const {
                                        scroll: n
                                    } = this.root;
                                    n && ((0, ke.Ql)(e.x, -n.offset.x), (0, ke.Ql)(e.y, -n.offset.y))
                                }(0, ke.Ql)(e.x, i.offset.x), (0, ke.Ql)(e.y, i.offset.y)
                            }
                        }
                        return e
                    }
                    applyTransform(t, e = !1) {
                        const n = (0, ne.ge)();
                        je(n, t);
                        for (let s = 0; s < this.path.length; s++) {
                            const t = this.path[s];
                            !e && t.options.layoutScroll && t.scroll && t !== t.root && (0, ke.Ww)(n, {
                                x: -t.scroll.offset.x,
                                y: -t.scroll.offset.y
                            }), (0, Xe.HD)(t.latestValues) && (0, ke.Ww)(n, t.latestValues)
                        }
                        return (0, Xe.HD)(this.latestValues) && (0, ke.Ww)(n, this.latestValues), n
                    }
                    removeTransform(t) {
                        const e = (0, ne.ge)();
                        je(e, t);
                        for (let n = 0; n < this.path.length; n++) {
                            const t = this.path[n];
                            if (!t.instance) continue;
                            if (!(0, Xe.HD)(t.latestValues)) continue;
                            (0, Xe.vk)(t.latestValues) && t.updateSnapshot();
                            const s = (0, ne.ge)();
                            je(s, t.measurePageBox()), Oe(e, t.latestValues, t.snapshot ? t.snapshot.layoutBox : void 0, s)
                        }
                        return (0, Xe.HD)(this.latestValues) && Oe(e, this.latestValues), e
                    }
                    setTargetDelta(t) {
                        this.targetDelta = t, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
                    }
                    setOptions(t) {
                        this.options = { ...this.options,
                            ...t,
                            crossfade: void 0 === t.crossfade || t.crossfade
                        }
                    }
                    clearMeasurements() {
                        this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
                    }
                    forceRelativeParentToResolveTarget() {
                        this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Q.uv.timestamp && this.relativeParent.resolveTargetDelta(!0)
                    }
                    resolveTargetDelta(t = !1) {
                        var e;
                        const n = this.getLead();
                        this.isProjectionDirty || (this.isProjectionDirty = n.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = n.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = n.isSharedProjectionDirty);
                        const s = Boolean(this.resumingFrom) || this !== n;
                        if (!(t || s && this.isSharedProjectionDirty || this.isProjectionDirty || (null === (e = this.parent) || void 0 === e ? void 0 : e.isProjectionDirty) || this.attemptToResolveRelativeTarget)) return;
                        const {
                            layout: i,
                            layoutId: o
                        } = this.options;
                        if (this.layout && (i || o)) {
                            if (this.resolvedRelativeTargetAt = Q.uv.timestamp, !this.targetDelta && !this.relativeTarget) {
                                const t = this.getClosestProjectingParent();
                                t && t.layout && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, ne.ge)(), this.relativeTargetOrigin = (0, ne.ge)(), Kt(this.relativeTargetOrigin, this.layout.layoutBox, t.layout.layoutBox), je(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                            }
                            if (this.relativeTarget || this.targetDelta) {
                                var r, a, l;
                                if (this.target || (this.target = (0, ne.ge)(), this.targetWithTransforms = (0, ne.ge)()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), r = this.target, a = this.relativeTarget, l = this.relativeParent.target, zt(r.x, a.x, l.x), zt(r.y, a.y, l.y)) : this.targetDelta ? (Boolean(this.resumingFrom) ? this.target = this.applyTransform(this.layout.layoutBox) : je(this.target, this.layout.layoutBox), (0, ke.o4)(this.target, this.targetDelta)) : je(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget) {
                                    this.attemptToResolveRelativeTarget = !1;
                                    const t = this.getClosestProjectingParent();
                                    t && Boolean(t.resumingFrom) === Boolean(this.resumingFrom) && !t.options.layoutScroll && t.target && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, ne.ge)(), this.relativeTargetOrigin = (0, ne.ge)(), Kt(this.relativeTargetOrigin, this.target, t.target), je(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                                }
                                _e.resolvedTargetDeltas++
                            }
                        }
                    }
                    getClosestProjectingParent() {
                        if (this.parent && !(0, Xe.vk)(this.parent.latestValues) && !(0, Xe.vF)(this.parent.latestValues)) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
                    }
                    isProjecting() {
                        return Boolean((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
                    }
                    calcProjection() {
                        var t;
                        const e = this.getLead(),
                            n = Boolean(this.resumingFrom) || this !== e;
                        let s = !0;
                        if ((this.isProjectionDirty || (null === (t = this.parent) || void 0 === t ? void 0 : t.isProjectionDirty)) && (s = !1), n && (this.isSharedProjectionDirty || this.isTransformDirty) && (s = !1), this.resolvedRelativeTargetAt === Q.uv.timestamp && (s = !1), s) return;
                        const {
                            layout: i,
                            layoutId: o
                        } = this.options;
                        if (this.isTreeAnimating = Boolean(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !i && !o) return;
                        je(this.layoutCorrected, this.layout.layoutBox);
                        const r = this.treeScale.x,
                            a = this.treeScale.y;
                        (0, ke.OU)(this.layoutCorrected, this.treeScale, this.path, n), !e.layout || e.target || 1 === this.treeScale.x && 1 === this.treeScale.y || (e.target = e.layout.layoutBox);
                        const {
                            target: l
                        } = e;
                        if (!l) return void(this.projectionTransform && (this.projectionDelta = (0, ne.xU)(), this.projectionTransform = "none", this.scheduleRender()));
                        this.projectionDelta || (this.projectionDelta = (0, ne.xU)(), this.projectionDeltaWithTransform = (0, ne.xU)());
                        const u = this.projectionTransform;
                        qt(this.projectionDelta, this.layoutCorrected, l, this.latestValues), this.projectionTransform = He(this.projectionDelta, this.treeScale), this.projectionTransform === u && this.treeScale.x === r && this.treeScale.y === a || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", l)), _e.recalculatedProjection++
                    }
                    hide() {
                        this.isVisible = !1
                    }
                    show() {
                        this.isVisible = !0
                    }
                    scheduleRender(t = !0) {
                        if (this.options.scheduleRender && this.options.scheduleRender(), t) {
                            const t = this.getStack();
                            t && t.scheduleRender()
                        }
                        this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
                    }
                    setAnimationOrigin(t, e = !1) {
                        const n = this.snapshot,
                            s = n ? n.latestValues : {},
                            i = { ...this.latestValues
                            },
                            o = (0, ne.xU)();
                        this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !e;
                        const r = (0, ne.ge)(),
                            a = (n ? n.source : void 0) !== (this.layout ? this.layout.source : void 0),
                            l = this.getStack(),
                            u = !l || l.members.length <= 1,
                            c = Boolean(a && !u && !0 === this.options.crossfade && !this.path.some(gn));
                        let h;
                        this.animationProgress = 0, this.mixTargetDelta = e => {
                            const n = e / 1e3;
                            var l, d, p, m, f, g;
                            mn(o.x, t.x, n), mn(o.y, t.y, n), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Kt(r, this.layout.layoutBox, this.relativeParent.layout.layoutBox), p = this.relativeTarget, m = this.relativeTargetOrigin, f = r, g = n, fn(p.x, m.x, f.x, g), fn(p.y, m.y, f.y, g), h && (l = this.relativeTarget, d = h, l.x.min === d.x.min && l.x.max === d.x.max && l.y.min === d.y.min && l.y.max === d.y.max) && (this.isProjectionDirty = !1), h || (h = (0, ne.ge)()), je(h, this.relativeTarget)), a && (this.animationValues = i, function(t, e, n, s, i, o) {
                                i ? (t.opacity = (0, Wt.j)(0, void 0 !== n.opacity ? n.opacity : 1, Ee(s)), t.opacityExit = (0, Wt.j)(void 0 !== e.opacity ? e.opacity : 1, 0, Ce(s))) : o && (t.opacity = (0, Wt.j)(void 0 !== e.opacity ? e.opacity : 1, void 0 !== n.opacity ? n.opacity : 1, s));
                                for (let r = 0; r < Te; r++) {
                                    const i = `border${Se[r]}Radius`;
                                    let o = Ae(e, i),
                                        a = Ae(n, i);
                                    void 0 === o && void 0 === a || (o || (o = 0), a || (a = 0), 0 === o || 0 === a || Ve(o) === Ve(a) ? (t[i] = Math.max((0, Wt.j)(we(o), we(a), s), 0), (re.KN.test(a) || re.KN.test(o)) && (t[i] += "%")) : t[i] = a)
                                }(e.rotate || n.rotate) && (t.rotate = (0, Wt.j)(e.rotate || 0, n.rotate || 0, s))
                            }(i, s, this.latestValues, n, c, u)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n
                        }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
                    }
                    startAnimation(t) {
                        this.notifyListeners("animationStart"), this.currentAnimation && this.currentAnimation.stop(), this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(), this.pendingAnimation && ((0, Q.WG)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Q.Gt.update(() => {
                            de.hasAnimatedSinceResize = !0, this.currentAnimation = (0, Ye.z)(0, 1e3, { ...t,
                                onUpdate: e => {
                                    this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e)
                                },
                                onComplete: () => {
                                    t.onComplete && t.onComplete(), this.completeAnimation()
                                }
                            }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
                        })
                    }
                    completeAnimation() {
                        this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
                        const t = this.getStack();
                        t && t.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
                    }
                    finishAnimation() {
                        this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation()
                    }
                    applyTransformsToTarget() {
                        const t = this.getLead();
                        let {
                            targetWithTransforms: e,
                            target: n,
                            layout: s,
                            latestValues: i
                        } = t;
                        if (e && n && s) {
                            if (this !== t && this.layout && s && bn(this.options.animationType, this.layout.layoutBox, s.layoutBox)) {
                                n = this.target || (0, ne.ge)();
                                const e = $t(this.layout.layoutBox.x);
                                n.x.min = t.target.x.min, n.x.max = n.x.min + e;
                                const s = $t(this.layout.layoutBox.y);
                                n.y.min = t.target.y.min, n.y.max = n.y.min + s
                            }
                            je(e, n), (0, ke.Ww)(e, i), qt(this.projectionDeltaWithTransform, this.layoutCorrected, e, i)
                        }
                    }
                    registerSharedNode(t, e) {
                        this.sharedNodes.has(t) || this.sharedNodes.set(t, new NodeStack);
                        this.sharedNodes.get(t).add(e);
                        const n = e.options.initialPromotionConfig;
                        e.promote({
                            transition: n ? n.transition : void 0,
                            preserveFollowOpacity: n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(e) : void 0
                        })
                    }
                    isLead() {
                        const t = this.getStack();
                        return !t || t.lead === this
                    }
                    getLead() {
                        var t;
                        const {
                            layoutId: e
                        } = this.options;
                        return e && (null === (t = this.getStack()) || void 0 === t ? void 0 : t.lead) || this
                    }
                    getPrevLead() {
                        var t;
                        const {
                            layoutId: e
                        } = this.options;
                        return e ? null === (t = this.getStack()) || void 0 === t ? void 0 : t.prevLead : void 0
                    }
                    getStack() {
                        const {
                            layoutId: t
                        } = this.options;
                        if (t) return this.root.sharedNodes.get(t)
                    }
                    promote({
                        needsReset: t,
                        transition: e,
                        preserveFollowOpacity: n
                    } = {}) {
                        const s = this.getStack();
                        s && s.promote(this, n), t && (this.projectionDelta = void 0, this.needsReset = !0), e && this.setOptions({
                            transition: e
                        })
                    }
                    relegate() {
                        const t = this.getStack();
                        return !!t && t.relegate(this)
                    }
                    resetRotation() {
                        const {
                            visualElement: t
                        } = this.options;
                        if (!t) return;
                        let e = !1;
                        const {
                            latestValues: n
                        } = t;
                        if ((n.rotate || n.rotateX || n.rotateY || n.rotateZ) && (e = !0), !e) return;
                        const s = {};
                        for (let i = 0; i < Ke.length; i++) {
                            const e = "rotate" + Ke[i];
                            n[e] && (s[e] = n[e], t.setStaticValue(e, 0))
                        }
                        t.render();
                        for (const i in s) t.setStaticValue(i, s[i]);
                        t.scheduleRender()
                    }
                    getProjectionStyles(t) {
                        var e, n;
                        if (!this.instance || this.isSVG) return;
                        if (!this.isVisible) return Qe;
                        const s = {
                                visibility: ""
                            },
                            i = this.getTransformTemplate();
                        if (this.needsReset) return this.needsReset = !1, s.opacity = "", s.pointerEvents = z(null == t ? void 0 : t.pointerEvents) || "", s.transform = i ? i(this.latestValues, "") : "none", s;
                        const o = this.getLead();
                        if (!this.projectionDelta || !this.layout || !o.target) {
                            const e = {};
                            return this.options.layoutId && (e.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, e.pointerEvents = z(null == t ? void 0 : t.pointerEvents) || ""), this.hasProjected && !(0, Xe.HD)(this.latestValues) && (e.transform = i ? i({}, "") : "none", this.hasProjected = !1), e
                        }
                        const r = o.animationValues || o.latestValues;
                        this.applyTransformsToTarget(), s.transform = He(this.projectionDeltaWithTransform, this.treeScale, r), i && (s.transform = i(r, s.transform));
                        const {
                            x: a,
                            y: l
                        } = this.projectionDelta;
                        s.transformOrigin = `${100*a.origin}% ${100*l.origin}% 0`, o.animationValues ? s.opacity = o === this ? null !== (n = null !== (e = r.opacity) && void 0 !== e ? e : this.latestValues.opacity) && void 0 !== n ? n : 1 : this.preserveOpacity ? this.latestValues.opacity : r.opacityExit : s.opacity = o === this ? void 0 !== r.opacity ? r.opacity : "" : void 0 !== r.opacityExit ? r.opacityExit : 0;
                        for (const u in ve.H) {
                            if (void 0 === r[u]) continue;
                            const {
                                correct: t,
                                applyTo: e
                            } = ve.H[u], n = "none" === s.transform ? r[u] : t(r[u], o);
                            if (e) {
                                const t = e.length;
                                for (let i = 0; i < t; i++) s[e[i]] = n
                            } else s[u] = n
                        }
                        return this.options.layoutId && (s.pointerEvents = o === this ? z(null == t ? void 0 : t.pointerEvents) || "" : "none"), s
                    }
                    clearSnapshot() {
                        this.resumeFrom = this.snapshot = void 0
                    }
                    resetTree() {
                        this.root.nodes.forEach(t => {
                            var e;
                            return null === (e = t.currentAnimation) || void 0 === e ? void 0 : e.stop()
                        }), this.root.nodes.forEach(rn), this.root.sharedNodes.clear()
                    }
                }
            }

            function tn(t) {
                t.updateLayout()
            }

            function en(t) {
                var e;
                const n = (null === (e = t.resumeFrom) || void 0 === e ? void 0 : e.snapshot) || t.snapshot;
                if (t.isLead() && t.layout && n && t.hasListeners("didUpdate")) {
                    const {
                        layoutBox: e,
                        measuredBox: s
                    } = t.layout, {
                        animationType: i
                    } = t.options, o = n.source !== t.layout.source;
                    "size" === i ? se(t => {
                        const s = o ? n.measuredBox[t] : n.layoutBox[t],
                            i = $t(s);
                        s.min = e[t].min, s.max = s.min + i
                    }) : bn(i, n.layoutBox, e) && se(s => {
                        const i = o ? n.measuredBox[s] : n.layoutBox[s],
                            r = $t(e[s]);
                        i.max = i.min + r, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[s].max = t.relativeTarget[s].min + r)
                    });
                    const r = (0, ne.xU)();
                    qt(r, e, n.layoutBox);
                    const a = (0, ne.xU)();
                    o ? qt(a, t.applyTransform(s, !0), n.measuredBox) : qt(a, e, n.layoutBox);
                    const l = !Ge(r);
                    let u = !1;
                    if (!t.resumeFrom) {
                        const s = t.getClosestProjectingParent();
                        if (s && !s.resumeFrom) {
                            const {
                                snapshot: i,
                                layout: o
                            } = s;
                            if (i && o) {
                                const r = (0, ne.ge)();
                                Kt(r, n.layoutBox, i.layoutBox);
                                const a = (0, ne.ge)();
                                Kt(a, e, o.layoutBox), Ne(r, a) || (u = !0), s.options.layoutRoot && (t.relativeTarget = a, t.relativeTargetOrigin = r, t.relativeParent = s)
                            }
                        }
                    }
                    t.notifyListeners("didUpdate", {
                        layout: e,
                        snapshot: n,
                        delta: a,
                        layoutDelta: r,
                        hasLayoutChanged: l,
                        hasRelativeTargetChanged: u
                    })
                } else if (t.isLead()) {
                    const {
                        onExitComplete: e
                    } = t.options;
                    e && e()
                }
                t.options.transition = void 0
            }

            function nn(t) {
                _e.totalNodes++, t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = Boolean(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty))
            }

            function sn(t) {
                t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1
            }

            function on(t) {
                t.clearSnapshot()
            }

            function rn(t) {
                t.clearMeasurements()
            }

            function an(t) {
                t.isLayoutDirty = !1
            }

            function ln(t) {
                const {
                    visualElement: e
                } = t.options;
                e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform()
            }

            function un(t) {
                t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0
            }

            function cn(t) {
                t.resolveTargetDelta()
            }

            function hn(t) {
                t.calcProjection()
            }

            function dn(t) {
                t.resetRotation()
            }

            function pn(t) {
                t.removeLeadSnapshot()
            }

            function mn(t, e, n) {
                t.translate = (0, Wt.j)(e.translate, 0, n), t.scale = (0, Wt.j)(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint
            }

            function fn(t, e, n, s) {
                t.min = (0, Wt.j)(e.min, n.min, s), t.max = (0, Wt.j)(e.max, n.max, s)
            }

            function gn(t) {
                return t.animationValues && void 0 !== t.animationValues.opacityExit
            }
            const vn = {
                    duration: .45,
                    ease: [.4, 0, .1, 1]
                },
                yn = t => "undefined" != typeof navigator && navigator.userAgent.toLowerCase().includes(t),
                xn = yn("applewebkit/") && !yn("chrome/") ? Math.round : ht.l;

            function Pn(t) {
                t.min = xn(t.min), t.max = xn(t.max)
            }

            function bn(t, e, n) {
                return "position" === t || "preserve-aspect" === t && !Ht(We(e), We(n), .2)
            }
            const Sn = Je({
                    attachResizeListener: (t, e) => J(t, "resize", e),
                    measureScroll: () => ({
                        x: document.documentElement.scrollLeft || document.body.scrollLeft,
                        y: document.documentElement.scrollTop || document.body.scrollTop
                    }),
                    checkIsScrollRoot: () => !0
                }),
                Tn = {
                    current: void 0
                },
                wn = Je({
                    measureScroll: t => ({
                        x: t.scrollLeft,
                        y: t.scrollTop
                    }),
                    defaultParent: () => {
                        if (!Tn.current) {
                            const t = new Sn({});
                            t.mount(window), t.setOptions({
                                layoutScroll: !0
                            }), Tn.current = t
                        }
                        return Tn.current
                    },
                    resetTransform: (t, e) => {
                        t.style.transform = void 0 !== e ? e : "none"
                    },
                    checkIsScrollRoot: t => Boolean("fixed" === window.getComputedStyle(t).position)
                }),
                Vn = {
                    pan: {
                        Feature: class PanGesture extends Feature {
                            constructor() {
                                super(...arguments), this.removePointerDownListener = ht.l
                            }
                            onPointerDown(t) {
                                this.session = new PanSession(t, this.createPanHandlers(), {
                                    transformPagePoint: this.node.getTransformPagePoint(),
                                    contextWindow: le(this.node)
                                })
                            }
                            createPanHandlers() {
                                const {
                                    onPanSessionStart: t,
                                    onPanStart: e,
                                    onPan: n,
                                    onPanEnd: s
                                } = this.node.getProps();
                                return {
                                    onSessionStart: he(t),
                                    onStart: he(e),
                                    onMove: n,
                                    onEnd: (t, e) => {
                                        delete this.session, s && Q.Gt.update(() => s(t, e))
                                    }
                                }
                            }
                            mount() {
                                this.removePointerDownListener = nt(this.node.current, "pointerdown", t => this.onPointerDown(t))
                            }
                            update() {
                                this.session && this.session.updateHandlers(this.createPanHandlers())
                            }
                            unmount() {
                                this.removePointerDownListener(), this.session && this.session.end()
                            }
                        }
                    },
                    drag: {
                        Feature: class DragGesture extends Feature {
                            constructor(t) {
                                super(t), this.removeGroupControls = ht.l, this.removeListeners = ht.l, this.controls = new VisualElementDragControls(t)
                            }
                            mount() {
                                const {
                                    dragControls: t
                                } = this.node.getProps();
                                t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || ht.l
                            }
                            unmount() {
                                this.removeGroupControls(), this.removeListeners()
                            }
                        },
                        ProjectionNode: wn,
                        MeasureLayout: ye
                    }
                };
            var An = n(51660),
                En = n(41436);
            const Cn = (t, e) => w(t) ? new En.l(e, {
                    enableHardwareAcceleration: !1
                }) : new An.M(e, {
                    enableHardwareAcceleration: !0
                }),
                Mn = { ...jt,
                    ...xt,
                    ...Vn,
                    ...{
                        layout: {
                            ProjectionNode: wn,
                            MeasureLayout: ye
                        }
                    }
                },
                Dn = S((t, e) => function(t, {
                    forwardMotionProps: e = !1
                }, n, s) {
                    return { ...w(t) ? Z : _,
                        preloadedFeatures: n,
                        useRender: G(e),
                        createVisualElement: s,
                        Component: t
                    }
                }(t, e, Mn, Cn))
        },
        40940: (t, e, n) => {
            n.d(e, {
                d: () => r
            });
            var s = n(77331),
                i = n(13001),
                o = n(17068);

            function r(t, e, n, r) {
                (0, i.e)(t, e, void 0, r);
                for (const i in e.attrs) t.setAttribute(o.e.has(i) ? i : (0, s.I)(i), e.attrs[i])
            }
        },
        41115: (t, e, n) => {
            n.d(e, {
                S: () => s
            });
            const s = t => Boolean(t && t.getVelocity)
        },
        41380: (t, e, n) => {
            n.d(e, {
                Y: () => s,
                t: () => i
            });
            const s = 2e4;

            function i(t) {
                let e = 0;
                let n = t.next(e);
                for (; !n.done && e < s;) e += 50, n = t.next(e);
                return e >= s ? 1 / 0 : e
            }
        },
        41436: (t, e, n) => {
            n.d(e, {
                l: () => SVGVisualElement
            });
            var s = n(5822),
                i = n(94740),
                o = n(8483),
                r = n(77331),
                a = n(17068),
                l = n(97631),
                u = n(40940),
                c = n(49568),
                h = n(64611),
                d = n(5590);
            class SVGVisualElement extends i.b {
                constructor() {
                    super(...arguments), this.type = "svg", this.isSVGTag = !1
                }
                getBaseTargetFromProps(t, e) {
                    return t[e]
                }
                readValueFromInstance(t, e) {
                    if (l.f.has(e)) {
                        const t = (0, c.D)(e);
                        return t && t.default || 0
                    }
                    return e = a.e.has(e) ? e : (0, r.I)(e), t.getAttribute(e)
                }
                measureInstanceViewportBox() {
                    return (0, h.ge)()
                }
                scrapeMotionValuesFromProps(t, e) {
                    return (0, s.x)(t, e)
                }
                build(t, e, n, s) {
                    (0, o.B)(t, e, n, this.isSVGTag, s.transformTemplate)
                }
                renderInstance(t, e, n, s) {
                    (0, u.d)(t, e, n, s)
                }
                mount(t) {
                    this.isSVGTag = (0, d.n)(t.tagName), super.mount(t)
                }
            }
        },
        42946: (t, e, n) => {
            n.d(e, {
                V: () => a
            });
            var s = n(48411),
                i = n(54238),
                o = n(211),
                r = n(18711);
            const a = {
                test: (0, r.$)("hsl", "hue"),
                parse: (0, r.q)("hue", "saturation", "lightness"),
                transform: ({
                    hue: t,
                    saturation: e,
                    lightness: n,
                    alpha: r = 1
                }) => "hsla(" + Math.round(t) + ", " + i.KN.transform((0, o.aj)(e)) + ", " + i.KN.transform((0, o.aj)(n)) + ", " + (0, o.aj)(s.X4.transform(r)) + ")"
            }
        },
        44261: (t, e, n) => {
            function s(t, e) {
                -1 === t.indexOf(e) && t.push(e)
            }

            function i(t, e) {
                const n = t.indexOf(e);
                n > -1 && t.splice(n, 1)
            }
            n.d(e, {
                Ai: () => i,
                Kq: () => s
            })
        },
        47844: (t, e, n) => {
            function s(t) {
                return t instanceof SVGElement && "svg" !== t.tagName
            }
            n.d(e, {
                x: () => s
            })
        },
        48411: (t, e, n) => {
            n.d(e, {
                X4: () => o,
                ai: () => i,
                hs: () => r
            });
            var s = n(19239);
            const i = {
                    test: t => "number" == typeof t,
                    parse: parseFloat,
                    transform: t => t
                },
                o = { ...i,
                    transform: t => (0, s.q)(0, 1, t)
                },
                r = { ...i,
                    default: 1
                }
        },
        49568: (t, e, n) => {
            n.d(e, {
                D: () => r
            });
            var s = n(4984),
                i = n(79397);
            const o = { ...n(23794).W,
                    color: s.y,
                    backgroundColor: s.y,
                    outlineColor: s.y,
                    fill: s.y,
                    stroke: s.y,
                    borderColor: s.y,
                    borderTopColor: s.y,
                    borderRightColor: s.y,
                    borderBottomColor: s.y,
                    borderLeftColor: s.y,
                    filter: i.p,
                    WebkitFilter: i.p
                },
                r = t => o[t]
        },
        49683: (t, e, n) => {
            n.d(e, {
                $: () => d
            });
            var s = n(97631),
                i = n(54037),
                o = n(57714),
                r = n(6632),
                a = n(5536),
                l = n(61813),
                u = n(80051);

            function c({
                protectedKeys: t,
                needsAnimating: e
            }, n) {
                const s = t.hasOwnProperty(n) && !0 !== e[n];
                return e[n] = !1, s
            }

            function h(t, e) {
                const n = t.get();
                if (!Array.isArray(e)) return n !== e;
                for (let s = 0; s < e.length; s++)
                    if (e[s] !== n) return !0
            }

            function d(t, e, {
                delay: n = 0,
                transitionOverride: d,
                type: p
            } = {}) {
                let {
                    transition: m = t.getDefaultTransition(),
                    transitionEnd: f,
                    ...g
                } = t.makeTargetAnimatable(e);
                const v = t.getValue("willChange");
                d && (m = d);
                const y = [],
                    x = p && t.animationState && t.animationState.getState()[p];
                for (const a in g) {
                    const e = t.getValue(a),
                        d = g[a];
                    if (!e || void 0 === d || x && c(x, a)) continue;
                    const p = {
                        delay: n,
                        elapsed: 0,
                        ...(0, l.r)(m || {}, a)
                    };
                    if (window.HandoffAppearAnimations) {
                        const n = t.getProps()[i.n];
                        if (n) {
                            const t = window.HandoffAppearAnimations(n, a, e, u.Gt);
                            null !== t && (p.elapsed = t, p.isHandoff = !0)
                        }
                    }
                    let f = !p.isHandoff && !h(e, d);
                    if ("spring" === p.type && (e.getVelocity() || p.velocity) && (f = !1), e.animation && (f = !1), f) continue;
                    e.start((0, o.f)(a, e, d, t.shouldReduceMotion && s.f.has(a) ? {
                        type: !1
                    } : p));
                    const P = e.animation;
                    (0, r.k)(v) && (v.add(a), P.then(() => v.remove(a))), y.push(P)
                }
                return f && Promise.all(y).then(() => {
                    f && (0, a.Uo)(t, f)
                }), y
            }
        },
        51200: (t, e, n) => {
            function s(t) {
                return "string" == typeof t || Array.isArray(t)
            }
            n.d(e, {
                w: () => s
            })
        },
        51660: (t, e, n) => {
            n.d(e, {
                M: () => HTMLVisualElement
            });
            var s = n(71703),
                i = n(55813),
                o = n(97631),
                r = n(90063),
                a = n(13001),
                l = n(49568),
                u = n(83460),
                c = n(94740),
                h = n(41115);
            class HTMLVisualElement extends c.b {
                constructor() {
                    super(...arguments), this.type = "html"
                }
                readValueFromInstance(t, e) {
                    if (o.f.has(e)) {
                        const t = (0, l.D)(e);
                        return t && t.default || 0
                    } {
                        const s = (n = t, window.getComputedStyle(n)),
                            o = ((0, i.j4)(e) ? s.getPropertyValue(e) : s[e]) || 0;
                        return "string" == typeof o ? o.trim() : o
                    }
                    var n
                }
                measureInstanceViewportBox(t, {
                    transformPagePoint: e
                }) {
                    return (0, u.m)(t, e)
                }
                build(t, e, n, i) {
                    (0, s.O)(t, e, n, i.transformTemplate)
                }
                scrapeMotionValuesFromProps(t, e) {
                    return (0, r.x)(t, e)
                }
                handleChildMotionValue() {
                    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
                    const {
                        children: t
                    } = this.props;
                    (0, h.S)(t) && (this.childSubscription = t.on("change", t => {
                        this.current && (this.current.textContent = `${t}`)
                    }))
                }
                renderInstance(t, e, n, s) {
                    (0, a.e)(t, e, n, s)
                }
            }
        },
        53422: (t, e, n) => {
            n.d(e, {
                C: () => s
            });
            const s = new WeakMap
        },
        54037: (t, e, n) => {
            n.d(e, {
                n: () => s
            });
            const s = "data-" + (0, n(77331).I)("framerAppearId")
        },
        54238: (t, e, n) => {
            n.d(e, {
                KN: () => r,
                gQ: () => c,
                px: () => a,
                uj: () => o,
                vh: () => l,
                vw: () => u
            });
            var s = n(211);
            const i = t => ({
                    test: e => (0, s.Kg)(e) && e.endsWith(t) && 1 === e.split(" ").length,
                    parse: parseFloat,
                    transform: e => `${e}${t}`
                }),
                o = i("deg"),
                r = i("%"),
                a = i("px"),
                l = i("vh"),
                u = i("vw"),
                c = { ...r,
                    parse: t => r.parse(t) / 100,
                    transform: t => r.transform(100 * t)
                }
        },
        55638: (t, e, n) => {
            n.d(e, {
                X: () => i,
                f: () => s
            });
            const s = t => 1e3 * t,
                i = t => t / 1e3
        },
        55813: (t, e, n) => {
            n.d(e, {
                j4: () => i,
                pG: () => o,
                z2: () => r
            });
            const s = t => e => "string" == typeof e && e.startsWith(t),
                i = s("--"),
                o = s("var(--"),
                r = /var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\)/g
        },
        57714: (t, e, n) => {
            n.d(e, {
                f: () => J
            });
            var s = n(69791),
                i = n(55638);
            const o = !1,
                r = t => Array.isArray(t) && "number" == typeof t[0];

            function a(t) {
                return Boolean(!t || "string" == typeof t && u[t] || r(t) || Array.isArray(t) && t.every(a))
            }
            const l = ([t, e, n, s]) => `cubic-bezier(${t}, ${e}, ${n}, ${s})`,
                u = {
                    linear: "linear",
                    ease: "ease",
                    easeIn: "ease-in",
                    easeOut: "ease-out",
                    easeInOut: "ease-in-out",
                    circIn: l([0, .65, .55, 1]),
                    circOut: l([.55, 0, 1, .45]),
                    backIn: l([.31, .01, .66, -.59]),
                    backOut: l([.33, 1.53, .69, .99])
                };

            function c(t) {
                if (t) return r(t) ? l(t) : Array.isArray(t) ? t.map(c) : u[t]
            }
            var h = n(3146);
            const d = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t;

            function p(t, e, n, s) {
                if (t === e && n === s) return h.l;
                const i = e => function(t, e, n, s, i) {
                    let o, r, a = 0;
                    do {
                        r = e + (n - e) / 2, o = d(r, s, i) - t, o > 0 ? n = r : e = r
                    } while (Math.abs(o) > 1e-7 && ++a < 12);
                    return r
                }(e, 0, 1, t, n);
                return t => 0 === t || 1 === t ? t : d(i(t), e, s)
            }
            const m = p(.42, 0, 1, 1),
                f = p(0, 0, .58, 1),
                g = p(.42, 0, .58, 1);
            var v = n(58202),
                y = n(29171),
                x = n(6134),
                P = n(9947);
            const b = p(.33, 1.53, .69, .99),
                S = (0, P.G)(b),
                T = (0, x.V)(S),
                w = {
                    linear: h.l,
                    easeIn: m,
                    easeInOut: g,
                    easeOut: f,
                    circIn: y.po,
                    circInOut: y.tn,
                    circOut: y.yT,
                    backIn: S,
                    backInOut: T,
                    backOut: b,
                    anticipate: t => (t *= 2) < 1 ? .5 * S(t) : .5 * (2 - Math.pow(2, -10 * (t - 1)))
                },
                V = t => {
                    if (Array.isArray(t)) {
                        (0, s.V)(4 === t.length, "Cubic bezier arrays must contain four numerical values.");
                        const [e, n, i, o] = t;
                        return p(e, n, i, o)
                    }
                    return "string" == typeof t ? ((0, s.V)(void 0 !== w[t], `Invalid easing type '${t}'`), w[t]) : t
                };
            var A = n(91943),
                E = n(78952);

            function C({
                duration: t = 300,
                keyframes: e,
                times: n,
                ease: s = "easeInOut"
            }) {
                const i = (0, v.h)(s) ? s.map(V) : V(s),
                    o = {
                        done: !1,
                        value: e[0]
                    },
                    r = function(t, e) {
                        return t.map(t => t * e)
                    }(n && n.length === e.length ? n : (0, E.Z)(e), t),
                    a = (0, A.G)(r, e, {
                        ease: Array.isArray(i) ? i : (l = e, u = i, l.map(() => u || g).splice(0, l.length - 1))
                    });
                var l, u;
                return {
                    calculatedDuration: t,
                    next: e => (o.value = a(e), o.done = e >= t, o)
                }
            }
            var M = n(11125),
                D = n(12825);

            function j({
                keyframes: t,
                velocity: e = 0,
                power: n = .8,
                timeConstant: s = 325,
                bounceDamping: i = 10,
                bounceStiffness: o = 500,
                modifyTarget: r,
                min: a,
                max: l,
                restDelta: u = .5,
                restSpeed: c
            }) {
                const h = t[0],
                    d = {
                        done: !1,
                        value: h
                    },
                    p = t => void 0 === a ? l : void 0 === l || Math.abs(a - t) < Math.abs(l - t) ? a : l;
                let m = n * e;
                const f = h + m,
                    g = void 0 === r ? f : r(f);
                g !== f && (m = g - h);
                const v = t => -m * Math.exp(-t / s),
                    y = t => g + v(t),
                    x = t => {
                        const e = v(t),
                            n = y(t);
                        d.done = Math.abs(e) <= u, d.value = d.done ? g : n
                    };
                let P, b;
                const S = t => {
                    var e;
                    (e = d.value, void 0 !== a && e < a || void 0 !== l && e > l) && (P = t, b = (0, M.o)({
                        keyframes: [d.value, p(d.value)],
                        velocity: (0, D.Y)(y, t, d.value),
                        damping: i,
                        stiffness: o,
                        restDelta: u,
                        restSpeed: c
                    }))
                };
                return S(0), {
                    calculatedDuration: null,
                    next: t => {
                        let e = !1;
                        return b || void 0 !== P || (e = !0, x(t), S(t)), void 0 !== P && t > P ? b.next(t - P) : (!e && x(t), d)
                    }
                }
            }
            var k = n(80051);
            const B = t => {
                const e = ({
                    timestamp: e
                }) => t(e);
                return {
                    start: () => k.Gt.update(e, !0),
                    stop: () => (0, k.WG)(e),
                    now: () => k.uv.isProcessing ? k.uv.timestamp : performance.now()
                }
            };
            var L = n(19239),
                R = n(41380);
            const F = {
                decay: j,
                inertia: j,
                tween: C,
                keyframes: C,
                spring: M.o
            };

            function O({
                autoplay: t = !0,
                delay: e = 0,
                driver: n = B,
                keyframes: s,
                type: o = "keyframes",
                repeat: r = 0,
                repeatDelay: a = 0,
                repeatType: l = "loop",
                onPlay: u,
                onStop: c,
                onComplete: h,
                onUpdate: d,
                ...p
            }) {
                let m, f, g = 1,
                    v = !1;
                const y = () => {
                    f = new Promise(t => {
                        m = t
                    })
                };
                let x;
                y();
                const P = F[o] || C;
                let b;
                P !== C && "number" != typeof s[0] && (b = (0, A.G)([0, 100], s, {
                    clamp: !1
                }), s = [0, 100]);
                const S = P({ ...p,
                    keyframes: s
                });
                let T;
                "mirror" === l && (T = P({ ...p,
                    keyframes: [...s].reverse(),
                    velocity: -(p.velocity || 0)
                }));
                let w = "idle",
                    V = null,
                    E = null,
                    M = null;
                null === S.calculatedDuration && r && (S.calculatedDuration = (0, R.t)(S));
                const {
                    calculatedDuration: D
                } = S;
                let j = 1 / 0,
                    k = 1 / 0;
                null !== D && (j = D + a, k = j * (r + 1) - a);
                let O = 0;
                const U = t => {
                        if (null === E) return;
                        g > 0 && (E = Math.min(E, t)), g < 0 && (E = Math.min(t - k / g, E)), O = null !== V ? V : Math.round(t - E) * g;
                        const n = O - e * (g >= 0 ? 1 : -1),
                            i = g >= 0 ? n < 0 : n > k;
                        O = Math.max(n, 0), "finished" === w && null === V && (O = k);
                        let o = O,
                            u = S;
                        if (r) {
                            const t = Math.min(O, k) / j;
                            let e = Math.floor(t),
                                n = t % 1;
                            !n && t >= 1 && (n = 1), 1 === n && e--, e = Math.min(e, r + 1);
                            Boolean(e % 2) && ("reverse" === l ? (n = 1 - n, a && (n -= a / j)) : "mirror" === l && (u = T)), o = (0, L.q)(0, 1, n) * j
                        }
                        const c = i ? {
                            done: !1,
                            value: s[0]
                        } : u.next(o);
                        b && (c.value = b(c.value));
                        let {
                            done: h
                        } = c;
                        i || null === D || (h = g >= 0 ? O >= k : O <= 0);
                        const p = null === V && ("finished" === w || "running" === w && h);
                        return d && d(c.value), p && N(), c
                    },
                    I = () => {
                        x && x.stop(), x = void 0
                    },
                    G = () => {
                        w = "idle", I(), m(), y(), E = M = null
                    },
                    N = () => {
                        w = "finished", h && h(), I(), m()
                    },
                    W = () => {
                        if (v) return;
                        x || (x = n(U));
                        const t = x.now();
                        u && u(), null !== V ? E = t - V : E && "finished" !== w || (E = t), "finished" === w && y(), M = E, V = null, w = "running", x.start()
                    };
                t && W();
                const $ = {
                    then: (t, e) => f.then(t, e),
                    get time() {
                        return (0, i.X)(O)
                    },
                    set time(t) {
                        t = (0, i.f)(t), O = t, null === V && x && 0 !== g ? E = x.now() - t / g : V = t
                    },
                    get duration() {
                        const t = null === S.calculatedDuration ? (0, R.t)(S) : S.calculatedDuration;
                        return (0, i.X)(t)
                    },
                    get speed() {
                        return g
                    },
                    set speed(t) {
                        t !== g && x && (g = t, $.time = (0, i.X)(O))
                    },
                    get state() {
                        return w
                    },
                    play: W,
                    pause: () => {
                        w = "paused", V = O
                    },
                    stop: () => {
                        v = !0, "idle" !== w && (w = "idle", c && c(), G())
                    },
                    cancel: () => {
                        null !== M && U(M), G()
                    },
                    complete: () => {
                        w = "finished"
                    },
                    sample: t => (E = 0, U(t))
                };
                return $
            }
            const U = (0, n(33628).p)(() => Object.hasOwnProperty.call(Element.prototype, "animate")),
                I = new Set(["opacity", "clipPath", "filter", "transform", "backgroundColor"]);

            function G(t, e, {
                onUpdate: n,
                onComplete: s,
                ...o
            }) {
                if (!(U() && I.has(e) && !o.repeatDelay && "mirror" !== o.repeatType && 0 !== o.damping && "inertia" !== o.type)) return !1;
                let r, l, u = !1,
                    d = !1;
                const p = () => {
                    l = new Promise(t => {
                        r = t
                    })
                };
                p();
                let {
                    keyframes: m,
                    duration: f = 300,
                    ease: g,
                    times: v
                } = o;
                if (((t, e) => "spring" === e.type || "backgroundColor" === t || !a(e.ease))(e, o)) {
                    const t = O({ ...o,
                        repeat: 0,
                        delay: 0
                    });
                    let e = {
                        done: !1,
                        value: m[0]
                    };
                    const n = [];
                    let s = 0;
                    for (; !e.done && s < 2e4;) e = t.sample(s), n.push(e.value), s += 10;
                    v = void 0, m = n, f = s - 10, g = "linear"
                }
                const y = function(t, e, n, {
                        delay: s = 0,
                        duration: i,
                        repeat: o = 0,
                        repeatType: r = "loop",
                        ease: a,
                        times: l
                    } = {}) {
                        const u = {
                            [e]: n
                        };
                        l && (u.offset = l);
                        const h = c(a);
                        return Array.isArray(h) && (u.easing = h), t.animate(u, {
                            delay: s,
                            duration: i,
                            easing: Array.isArray(h) ? "linear" : h,
                            fill: "both",
                            iterations: o + 1,
                            direction: "reverse" === r ? "alternate" : "normal"
                        })
                    }(t.owner.current, e, m, { ...o,
                        duration: f,
                        ease: g,
                        times: v
                    }),
                    x = () => {
                        d = !1, y.cancel()
                    },
                    P = () => {
                        d = !0, k.Gt.update(x), r(), p()
                    };
                y.onfinish = () => {
                    d || (t.set(function(t, {
                        repeat: e,
                        repeatType: n = "loop"
                    }) {
                        return t[e && "loop" !== n && e % 2 == 1 ? 0 : t.length - 1]
                    }(m, o)), s && s(), P())
                };
                return {
                    then: (t, e) => l.then(t, e),
                    attachTimeline: t => (y.timeline = t, y.onfinish = null, h.l),
                    get time() {
                        return (0, i.X)(y.currentTime || 0)
                    },
                    set time(t) {
                        y.currentTime = (0, i.f)(t)
                    },
                    get speed() {
                        return y.playbackRate
                    },
                    set speed(t) {
                        y.playbackRate = t
                    },
                    get duration() {
                        return (0, i.X)(f)
                    },
                    play: () => {
                        u || (y.play(), (0, k.WG)(x))
                    },
                    pause: () => y.pause(),
                    stop: () => {
                        if (u = !0, "idle" === y.playState) return;
                        const {
                            currentTime: e
                        } = y;
                        if (e) {
                            const n = O({ ...o,
                                autoplay: !1
                            });
                            t.setWithVelocity(n.sample(e - 10).value, n.sample(e).value, 10)
                        }
                        P()
                    },
                    complete: () => {
                        d || y.finish()
                    },
                    cancel: P
                }
            }
            var N = n(97631);
            const W = {
                    type: "spring",
                    stiffness: 500,
                    damping: 25,
                    restSpeed: 10
                },
                $ = {
                    type: "keyframes",
                    duration: .8
                },
                H = {
                    type: "keyframes",
                    ease: [.25, .1, .35, 1],
                    duration: .3
                },
                X = (t, {
                    keyframes: e
                }) => e.length > 2 ? $ : N.f.has(t) ? t.startsWith("scale") ? {
                    type: "spring",
                    stiffness: 550,
                    damping: 0 === e[1] ? 2 * Math.sqrt(550) : 30,
                    restSpeed: 10
                } : W : H;
            var q = n(67865);
            const z = (t, e) => "zIndex" !== t && (!("number" != typeof e && !Array.isArray(e)) || !("string" != typeof e || !q.f.test(e) && "0" !== e || e.startsWith("url(")));
            var Y = n(28165),
                K = n(10545);

            function Q(t) {
                return "number" == typeof t ? 0 === t : null !== t ? "none" === t || "0" === t || (0, K.$)(t) : void 0
            }
            var Z = n(61813);
            const _ = !1,
                J = (t, e, n, r = {}) => a => {
                    const l = (0, Z.r)(r, t) || {},
                        u = l.delay || r.delay || 0;
                    let {
                        elapsed: c = 0
                    } = r;
                    c -= (0, i.f)(u);
                    const d = function(t, e, n, s) {
                            const i = z(e, n);
                            let o;
                            o = Array.isArray(n) ? [...n] : [null, n];
                            const r = void 0 !== s.from ? s.from : t.get();
                            let a;
                            const l = [];
                            for (let u = 0; u < o.length; u++) null === o[u] && (o[u] = 0 === u ? r : o[u - 1]), Q(o[u]) && l.push(u), "string" == typeof o[u] && "none" !== o[u] && "0" !== o[u] && (a = o[u]);
                            if (i && l.length && a)
                                for (let u = 0; u < l.length; u++) o[l[u]] = (0, Y.J)(e, a);
                            return o
                        }(e, t, n, l),
                        p = d[0],
                        m = d[d.length - 1],
                        f = z(t, p),
                        g = z(t, m);
                    (0, s.$)(f === g, `You are trying to animate ${t} from "${p}" to "${m}". ${p} is not an animatable value - to enable this animation set ${p} to a value animatable to ${m} via the \`style\` property.`);
                    let v = {
                        keyframes: d,
                        velocity: e.getVelocity(),
                        ease: "easeOut",
                        ...l,
                        delay: -c,
                        onUpdate: t => {
                            e.set(t), l.onUpdate && l.onUpdate(t)
                        },
                        onComplete: () => {
                            a(), l.onComplete && l.onComplete()
                        }
                    };
                    if ((0, Z.D)(l) || (v = { ...v,
                            ...X(t, v)
                        }), v.duration && (v.duration = (0, i.f)(v.duration)), v.repeatDelay && (v.repeatDelay = (0, i.f)(v.repeatDelay)), !f || !g || o || !1 === l.type || _) return function({
                        keyframes: t,
                        delay: e,
                        onUpdate: n,
                        onComplete: s
                    }) {
                        const i = () => (n && n(t[t.length - 1]), s && s(), {
                            time: 0,
                            speed: 1,
                            duration: 0,
                            play: h.l,
                            pause: h.l,
                            stop: h.l,
                            then: t => (t(), Promise.resolve()),
                            cancel: h.l,
                            complete: h.l
                        });
                        return e ? O({
                            keyframes: [0, 1],
                            duration: 0,
                            delay: e,
                            onComplete: i
                        }) : i()
                    }(o ? { ...v,
                        delay: 0
                    } : v);
                    if (!r.isHandoff && e.owner && e.owner.current instanceof HTMLElement && !e.owner.getProps().onUpdate) {
                        const n = G(e, t, v);
                        if (n) return n
                    }
                    return O(v)
                }
        },
        58202: (t, e, n) => {
            n.d(e, {
                h: () => s
            });
            const s = t => Array.isArray(t) && "number" != typeof t[0]
        },
        58678: (t, e, n) => {
            n.d(e, {
                B: () => l
            });
            var s = n(19239),
                i = n(48411),
                o = n(211),
                r = n(18711);
            const a = { ...i.ai,
                    transform: t => Math.round((t => (0, s.q)(0, 255, t))(t))
                },
                l = {
                    test: (0, r.$)("rgb", "red"),
                    parse: (0, r.q)("red", "green", "blue"),
                    transform: ({
                        red: t,
                        green: e,
                        blue: n,
                        alpha: s = 1
                    }) => "rgba(" + a.transform(t) + ", " + a.transform(e) + ", " + a.transform(n) + ", " + (0, o.aj)(i.X4.transform(s)) + ")"
                }
        },
        61071: (t, e, n) => {
            n.d(e, {
                i: () => s
            });
            const s = t => /^\-?\d*\.?\d+$/.test(t)
        },
        61149: (t, e, n) => {
            function s({
                top: t,
                left: e,
                right: n,
                bottom: s
            }) {
                return {
                    x: {
                        min: e,
                        max: n
                    },
                    y: {
                        min: t,
                        max: s
                    }
                }
            }

            function i({
                x: t,
                y: e
            }) {
                return {
                    top: e.min,
                    right: t.max,
                    bottom: e.max,
                    left: t.min
                }
            }

            function o(t, e) {
                if (!e) return t;
                const n = e({
                        x: t.left,
                        y: t.top
                    }),
                    s = e({
                        x: t.right,
                        y: t.bottom
                    });
                return {
                    top: n.y,
                    left: n.x,
                    bottom: s.y,
                    right: s.x
                }
            }
            n.d(e, {
                FY: () => s,
                bS: () => o,
                pA: () => i
            })
        },
        61813: (t, e, n) => {
            function s({
                when: t,
                delay: e,
                delayChildren: n,
                staggerChildren: s,
                staggerDirection: i,
                repeat: o,
                repeatType: r,
                repeatDelay: a,
                from: l,
                elapsed: u,
                ...c
            }) {
                return !!Object.keys(c).length
            }

            function i(t, e) {
                return t[e] || t.default || t
            }
            n.d(e, {
                D: () => s,
                r: () => i
            })
        },
        64611: (t, e, n) => {
            n.d(e, {
                ge: () => i,
                xU: () => s
            });
            const s = () => ({
                    x: {
                        translate: 0,
                        scale: 1,
                        origin: 0,
                        originPoint: 0
                    },
                    y: {
                        translate: 0,
                        scale: 1,
                        origin: 0,
                        originPoint: 0
                    }
                }),
                i = () => ({
                    x: {
                        min: 0,
                        max: 0
                    },
                    y: {
                        min: 0,
                        max: 0
                    }
                })
        },
        65006: (t, e, n) => {
            function s(t) {
                return t && "object" == typeof t && Object.prototype.hasOwnProperty.call(t, "current")
            }
            n.d(e, {
                X: () => s
            })
        },
        67865: (t, e, n) => {
            n.d(e, {
                V: () => d,
                f: () => g
            });
            var s = n(55813),
                i = n(3146),
                o = n(4984),
                r = n(48411),
                a = n(211);
            const l = {
                    regex: s.z2,
                    countKey: "Vars",
                    token: "${v}",
                    parse: i.l
                },
                u = {
                    regex: a.ne,
                    countKey: "Colors",
                    token: "${c}",
                    parse: o.y.parse
                },
                c = {
                    regex: a.SY,
                    countKey: "Numbers",
                    token: "${n}",
                    parse: r.ai.parse
                };

            function h(t, {
                regex: e,
                countKey: n,
                token: s,
                parse: i
            }) {
                const o = t.tokenised.match(e);
                o && (t["num" + n] = o.length, t.tokenised = t.tokenised.replace(e, s), t.values.push(...o.map(i)))
            }

            function d(t) {
                const e = t.toString(),
                    n = {
                        value: e,
                        tokenised: e,
                        values: [],
                        numVars: 0,
                        numColors: 0,
                        numNumbers: 0
                    };
                return n.value.includes("var(--") && h(n, l), h(n, u), h(n, c), n
            }

            function p(t) {
                return d(t).values
            }

            function m(t) {
                const {
                    values: e,
                    numColors: n,
                    numVars: s,
                    tokenised: i
                } = d(t), r = e.length;
                return t => {
                    let e = i;
                    for (let i = 0; i < r; i++) e = i < s ? e.replace(l.token, t[i]) : i < s + n ? e.replace(u.token, o.y.transform(t[i])) : e.replace(c.token, (0, a.aj)(t[i]));
                    return e
                }
            }
            const f = t => "number" == typeof t ? 0 : t;
            const g = {
                test: function(t) {
                    var e, n;
                    return isNaN(t) && (0, a.Kg)(t) && ((null === (e = t.match(a.SY)) || void 0 === e ? void 0 : e.length) || 0) + ((null === (n = t.match(a.ne)) || void 0 === n ? void 0 : n.length) || 0) > 0
                },
                parse: p,
                createTransformer: m,
                getAnimatableNone: function(t) {
                    const e = p(t);
                    return m(t)(e.map(f))
                }
            }
        },
        69791: (t, e, n) => {
            n.d(e, {
                $: () => i,
                V: () => o
            });
            var s = n(3146);
            let i = s.l,
                o = s.l
        },
        70082: (t, e, n) => {
            n.d(e, {
                w: () => s
            });
            const s = t => e => e.test(t)
        },
        71703: (t, e, n) => {
            n.d(e, {
                O: () => u
            });
            var s = n(97631);
            const i = {
                    x: "translateX",
                    y: "translateY",
                    z: "translateZ",
                    transformPerspective: "perspective"
                },
                o = s.U.length;
            var r = n(55813);
            const a = (t, e) => e && "number" == typeof t ? e.transform(t) : t;
            var l = n(23794);

            function u(t, e, n, u) {
                const {
                    style: c,
                    vars: h,
                    transform: d,
                    transformOrigin: p
                } = t;
                let m = !1,
                    f = !1,
                    g = !0;
                for (const i in e) {
                    const t = e[i];
                    if ((0, r.j4)(i)) {
                        h[i] = t;
                        continue
                    }
                    const n = l.W[i],
                        o = a(t, n);
                    if (s.f.has(i)) {
                        if (m = !0, d[i] = o, !g) continue;
                        t !== (n.default || 0) && (g = !1)
                    } else i.startsWith("origin") ? (f = !0, p[i] = o) : c[i] = o
                }
                if (e.transform || (m || u ? c.transform = function(t, {
                        enableHardwareAcceleration: e = !0,
                        allowTransformNone: n = !0
                    }, r, a) {
                        let l = "";
                        for (let u = 0; u < o; u++) {
                            const e = s.U[u];
                            void 0 !== t[e] && (l += `${i[e]||e}(${t[e]}) `)
                        }
                        return e && !t.z && (l += "translateZ(0)"), l = l.trim(), a ? l = a(t, r ? "" : l) : n && r && (l = "none"), l
                    }(t.transform, n, g, u) : c.transform && (c.transform = "none")), f) {
                    const {
                        originX: t = "50%",
                        originY: e = "50%",
                        originZ: n = 0
                    } = p;
                    c.transformOrigin = `${t} ${e} ${n}`
                }
            }
        },
        72252: (t, e, n) => {
            n.d(e, {
                L: () => s
            });
            const s = (0, n(14041).createContext)({})
        },
        73608: (t, e, n) => {
            n.d(e, {
                T: () => r,
                n: () => a
            });
            var s = n(48411),
                i = n(54238),
                o = n(70082);
            const r = [s.ai, i.px, i.KN, i.uj, i.vw, i.vh, {
                    test: t => "auto" === t,
                    parse: t => t
                }],
                a = t => r.find((0, o.w)(t))
        },
        73955: (t, e, n) => {
            n.d(e, {
                v: () => SubscriptionManager
            });
            var s = n(44261);
            class SubscriptionManager {
                constructor() {
                    this.subscriptions = []
                }
                add(t) {
                    return (0, s.Kq)(this.subscriptions, t), () => (0, s.Ai)(this.subscriptions, t)
                }
                notify(t, e, n) {
                    const s = this.subscriptions.length;
                    if (s)
                        if (1 === s) this.subscriptions[0](t, e, n);
                        else
                            for (let i = 0; i < s; i++) {
                                const s = this.subscriptions[i];
                                s && s(t, e, n)
                            }
                }
                getSize() {
                    return this.subscriptions.length
                }
                clear() {
                    this.subscriptions.length = 0
                }
            }
        },
        77331: (t, e, n) => {
            n.d(e, {
                I: () => s
            });
            const s = t => t.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
        },
        78952: (t, e, n) => {
            n.d(e, {
                Z: () => i
            });
            var s = n(30842);

            function i(t) {
                const e = [0];
                return (0, s.f)(e, t.length - 1), e
            }
        },
        79397: (t, e, n) => {
            n.d(e, {
                p: () => l
            });
            var s = n(67865),
                i = n(211);
            const o = new Set(["brightness", "contrast", "saturate", "opacity"]);

            function r(t) {
                const [e, n] = t.slice(0, -1).split("(");
                if ("drop-shadow" === e) return t;
                const [s] = n.match(i.SY) || [];
                if (!s) return t;
                const r = n.replace(s, "");
                let a = o.has(e) ? 1 : 0;
                return s !== n && (a *= 100), e + "(" + a + r + ")"
            }
            const a = /([a-z-]*)\(.*?\)/g,
                l = { ...s.f,
                    getAnimatableNone: t => {
                        const e = t.match(a);
                        return e ? e.map(r).join(" ") : t
                    }
                }
        },
        79556: (t, e, n) => {
            n.d(e, {
                $: () => i,
                H: () => s
            });
            const s = {};

            function i(t) {
                Object.assign(s, t)
            }
        },
        80051: (t, e, n) => {
            n.d(e, {
                WG: () => r,
                Gt: () => o,
                uv: () => a,
                Ci: () => l
            });
            var s = n(3146);
            class Queue {
                constructor() {
                    this.order = [], this.scheduled = new Set
                }
                add(t) {
                    if (!this.scheduled.has(t)) return this.scheduled.add(t), this.order.push(t), !0
                }
                remove(t) {
                    const e = this.order.indexOf(t); - 1 !== e && (this.order.splice(e, 1), this.scheduled.delete(t))
                }
                clear() {
                    this.order.length = 0, this.scheduled.clear()
                }
            }
            const i = ["prepare", "read", "update", "preRender", "render", "postRender"];
            const {
                schedule: o,
                cancel: r,
                state: a,
                steps: l
            } = function(t, e) {
                let n = !1,
                    s = !0;
                const o = {
                        delta: 0,
                        timestamp: 0,
                        isProcessing: !1
                    },
                    r = i.reduce((t, e) => (t[e] = function(t) {
                        let e = new Queue,
                            n = new Queue,
                            s = 0,
                            i = !1,
                            o = !1;
                        const r = new WeakSet,
                            a = {
                                schedule: (t, o = !1, a = !1) => {
                                    const l = a && i,
                                        u = l ? e : n;
                                    return o && r.add(t), u.add(t) && l && i && (s = e.order.length), t
                                },
                                cancel: t => {
                                    n.remove(t), r.delete(t)
                                },
                                process: l => {
                                    if (i) o = !0;
                                    else {
                                        if (i = !0, [e, n] = [n, e], n.clear(), s = e.order.length, s)
                                            for (let n = 0; n < s; n++) {
                                                const s = e.order[n];
                                                s(l), r.has(s) && (a.schedule(s), t())
                                            }
                                        i = !1, o && (o = !1, a.process(l))
                                    }
                                }
                            };
                        return a
                    }(() => n = !0), t), {}),
                    a = t => r[t].process(o),
                    l = () => {
                        const r = performance.now();
                        n = !1, o.delta = s ? 1e3 / 60 : Math.max(Math.min(r - o.timestamp, 40), 1), o.timestamp = r, o.isProcessing = !0, i.forEach(a), o.isProcessing = !1, n && e && (s = !1, t(l))
                    };
                return {
                    schedule: i.reduce((e, i) => {
                        const a = r[i];
                        return e[i] = (e, i = !1, r = !1) => (n || (n = !0, s = !0, o.isProcessing || t(l)), a.schedule(e, i, r)), e
                    }, {}),
                    cancel: t => i.forEach(e => r[e].cancel(t)),
                    state: o,
                    steps: r
                }
            }("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : s.l, !0)
        },
        80471: (t, e, n) => {
            n.d(e, {
                E: () => i
            });
            var s = n(14041);
            const i = n(22741).B ? s.useLayoutEffect : s.useEffect
        },
        83460: (t, e, n) => {
            n.d(e, {
                L: () => r,
                m: () => o
            });
            var s = n(61149),
                i = n(21626);

            function o(t, e) {
                return (0, s.FY)((0, s.bS)(t.getBoundingClientRect(), e))
            }

            function r(t, e, n) {
                const s = o(t, n),
                    {
                        scroll: r
                    } = e;
                return r && ((0, i.Ql)(s.x, r.offset.x), (0, i.Ql)(s.y, r.offset.y)), s
            }
        },
        85783: (t, e, n) => {
            n.d(e, {
                _: () => a
            });
            var s = n(32066),
                i = n(49683);

            function o(t, e, n = {}) {
                const a = (0, s.K)(t, e, n.custom);
                let {
                    transition: l = t.getDefaultTransition() || {}
                } = a || {};
                n.transitionOverride && (l = n.transitionOverride);
                const u = a ? () => Promise.all((0, i.$)(t, a, n)) : () => Promise.resolve(),
                    c = t.variantChildren && t.variantChildren.size ? (s = 0) => {
                        const {
                            delayChildren: i = 0,
                            staggerChildren: a,
                            staggerDirection: u
                        } = l;
                        return function(t, e, n = 0, s = 0, i = 1, a) {
                            const l = [],
                                u = (t.variantChildren.size - 1) * s,
                                c = 1 === i ? (t = 0) => t * s : (t = 0) => u - t * s;
                            return Array.from(t.variantChildren).sort(r).forEach((t, s) => {
                                t.notify("AnimationStart", e), l.push(o(t, e, { ...a,
                                    delay: n + c(s)
                                }).then(() => t.notify("AnimationComplete", e)))
                            }), Promise.all(l)
                        }(t, e, i + s, a, u, n)
                    } : () => Promise.resolve(),
                    {
                        when: h
                    } = l;
                if (h) {
                    const [t, e] = "beforeChildren" === h ? [u, c] : [c, u];
                    return t().then(() => e())
                }
                return Promise.all([u(), c(n.delay)])
            }

            function r(t, e) {
                return t.sortNodePosition(e)
            }

            function a(t, e, n = {}) {
                let r;
                if (t.notify("AnimationStart", e), Array.isArray(e)) {
                    const s = e.map(e => o(t, e, n));
                    r = Promise.all(s)
                } else if ("string" == typeof e) r = o(t, e, n);
                else {
                    const o = "function" == typeof e ? (0, s.K)(t, e, n.custom) : e;
                    r = Promise.all((0, i.$)(t, o, n))
                }
                return r.then(() => t.notify("AnimationComplete", e))
            }
        },
        90063: (t, e, n) => {
            n.d(e, {
                x: () => o
            });
            var s = n(35950),
                i = n(41115);

            function o(t, e) {
                const {
                    style: n
                } = t, o = {};
                for (const r in n)((0, i.S)(n[r]) || e.style && (0, i.S)(e.style[r]) || (0, s.z)(r, t)) && (o[r] = n[r]);
                return o
            }
        },
        91943: (t, e, n) => {
            n.d(e, {
                G: () => A
            });
            var s = n(69791),
                i = n(4984),
                o = n(19239),
                r = n(24384);

            function a(t, e, n) {
                return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + 6 * (e - t) * n : n < .5 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t
            }
            var l = n(19131),
                u = n(58678),
                c = n(42946);
            const h = (t, e, n) => {
                    const s = t * t;
                    return Math.sqrt(Math.max(0, n * (e * e - s) + s))
                },
                d = [l.u, u.B, c.V];

            function p(t) {
                const e = (n = t, d.find(t => t.test(n)));
                var n;
                (0, s.V)(Boolean(e), `'${t}' is not an animatable color. Use the equivalent color code instead.`);
                let i = e.parse(t);
                return e === c.V && (i = function({
                    hue: t,
                    saturation: e,
                    lightness: n,
                    alpha: s
                }) {
                    t /= 360, n /= 100;
                    let i = 0,
                        o = 0,
                        r = 0;
                    if (e /= 100) {
                        const s = n < .5 ? n * (1 + e) : n + e - n * e,
                            l = 2 * n - s;
                        i = a(l, s, t + 1 / 3), o = a(l, s, t), r = a(l, s, t - 1 / 3)
                    } else i = o = r = n;
                    return {
                        red: Math.round(255 * i),
                        green: Math.round(255 * o),
                        blue: Math.round(255 * r),
                        alpha: s
                    }
                }(i)), i
            }
            const m = (t, e) => {
                const n = p(t),
                    s = p(e),
                    i = { ...n
                    };
                return t => (i.red = h(n.red, s.red, t), i.green = h(n.green, s.green, t), i.blue = h(n.blue, s.blue, t), i.alpha = (0, r.j)(n.alpha, s.alpha, t), u.B.transform(i))
            };
            var f = n(32302),
                g = n(67865);
            const v = (t, e) => n => `${n>0?e:t}`;

            function y(t, e) {
                return "number" == typeof t ? n => (0, r.j)(t, e, n) : i.y.test(t) ? m(t, e) : t.startsWith("var(") ? v(t, e) : b(t, e)
            }
            const x = (t, e) => {
                    const n = [...t],
                        s = n.length,
                        i = t.map((t, n) => y(t, e[n]));
                    return t => {
                        for (let e = 0; e < s; e++) n[e] = i[e](t);
                        return n
                    }
                },
                P = (t, e) => {
                    const n = { ...t,
                            ...e
                        },
                        s = {};
                    for (const i in n) void 0 !== t[i] && void 0 !== e[i] && (s[i] = y(t[i], e[i]));
                    return t => {
                        for (const e in s) n[e] = s[e](t);
                        return n
                    }
                },
                b = (t, e) => {
                    const n = g.f.createTransformer(e),
                        i = (0, g.V)(t),
                        o = (0, g.V)(e);
                    return i.numVars === o.numVars && i.numColors === o.numColors && i.numNumbers >= o.numNumbers ? (0, f.F)(x(i.values, o.values), n) : ((0, s.$)(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`), v(t, e))
                };
            var S = n(7699),
                T = n(3146);
            const w = (t, e) => n => (0, r.j)(t, e, n);

            function V(t, e, n) {
                const s = [],
                    o = n || ("number" == typeof(r = t[0]) ? w : "string" == typeof r ? i.y.test(r) ? m : b : Array.isArray(r) ? x : "object" == typeof r ? P : w);
                var r;
                const a = t.length - 1;
                for (let i = 0; i < a; i++) {
                    let n = o(t[i], t[i + 1]);
                    if (e) {
                        const t = Array.isArray(e) ? e[i] || T.l : e;
                        n = (0, f.F)(t, n)
                    }
                    s.push(n)
                }
                return s
            }

            function A(t, e, {
                clamp: n = !0,
                ease: i,
                mixer: r
            } = {}) {
                const a = t.length;
                if ((0, s.V)(a === e.length, "Both input and output ranges must be the same length"), 1 === a) return () => e[0];
                t[0] > t[a - 1] && (t = [...t].reverse(), e = [...e].reverse());
                const l = V(e, i, r),
                    u = l.length,
                    c = e => {
                        let n = 0;
                        if (u > 1)
                            for (; n < t.length - 2 && !(e < t[n + 1]); n++);
                        const s = (0, S.q)(t[n], t[n + 1], e);
                        return l[n](s)
                    };
                return n ? e => c((0, o.q)(t[0], t[a - 1], e)) : c
            }
        },
        94740: (t, e, n) => {
            n.d(e, {
                b: () => DOMVisualElement
            });
            var s = n(5536),
                i = n(69791),
                o = n(61071),
                r = n(55813);
            const a = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;

            function l(t, e, n = 1) {
                (0, i.V)(n <= 4, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`);
                const [s, u] = function(t) {
                    const e = a.exec(t);
                    if (!e) return [, ];
                    const [, n, s] = e;
                    return [n, s]
                }(t);
                if (!s) return;
                const c = window.getComputedStyle(e).getPropertyValue(s);
                if (c) {
                    const t = c.trim();
                    return (0, o.i)(t) ? parseFloat(t) : t
                }
                return (0, r.pG)(u) ? l(u, e, n + 1) : u
            }
            var u = n(7639),
                c = n(97631),
                h = n(73608),
                d = n(22741),
                p = n(48411),
                m = n(54238);
            const f = new Set(["width", "height", "top", "left", "right", "bottom", "x", "y", "translateX", "translateY"]),
                g = t => f.has(t),
                v = t => t === p.ai || t === m.px,
                y = (t, e) => parseFloat(t.split(", ")[e]),
                x = (t, e) => (n, {
                    transform: s
                }) => {
                    if ("none" === s || !s) return 0;
                    const i = s.match(/^matrix3d\((.+)\)$/);
                    if (i) return y(i[1], e); {
                        const e = s.match(/^matrix\((.+)\)$/);
                        return e ? y(e[1], t) : 0
                    }
                },
                P = new Set(["x", "y", "z"]),
                b = c.U.filter(t => !P.has(t));
            const S = {
                width: ({
                    x: t
                }, {
                    paddingLeft: e = "0",
                    paddingRight: n = "0"
                }) => t.max - t.min - parseFloat(e) - parseFloat(n),
                height: ({
                    y: t
                }, {
                    paddingTop: e = "0",
                    paddingBottom: n = "0"
                }) => t.max - t.min - parseFloat(e) - parseFloat(n),
                top: (t, {
                    top: e
                }) => parseFloat(e),
                left: (t, {
                    left: e
                }) => parseFloat(e),
                bottom: ({
                    y: t
                }, {
                    top: e
                }) => parseFloat(e) + (t.max - t.min),
                right: ({
                    x: t
                }, {
                    left: e
                }) => parseFloat(e) + (t.max - t.min),
                x: x(4, 13),
                y: x(5, 14)
            };
            S.translateX = S.x, S.translateY = S.y;
            const T = (t, e, n = {}, s = {}) => {
                e = { ...e
                }, s = { ...s
                };
                const o = Object.keys(e).filter(g);
                let r = [],
                    a = !1;
                const l = [];
                if (o.forEach(o => {
                        const c = t.getValue(o);
                        if (!t.hasValue(o)) return;
                        let d = n[o],
                            p = (0, h.n)(d);
                        const f = e[o];
                        let g;
                        if ((0, u.p)(f)) {
                            const t = f.length,
                                e = null === f[0] ? 1 : 0;
                            d = f[e], p = (0, h.n)(d);
                            for (let n = e; n < t && null !== f[n]; n++) g ? (0, i.V)((0, h.n)(f[n]) === g, "All keyframes must be of the same type") : (g = (0, h.n)(f[n]), (0, i.V)(g === p || v(p) && v(g), "Keyframes must be of the same dimension as the current value"))
                        } else g = (0, h.n)(f);
                        if (p !== g)
                            if (v(p) && v(g)) {
                                const t = c.get();
                                "string" == typeof t && c.set(parseFloat(t)), "string" == typeof f ? e[o] = parseFloat(f) : Array.isArray(f) && g === m.px && (e[o] = f.map(parseFloat))
                            } else(null == p ? void 0 : p.transform) && (null == g ? void 0 : g.transform) && (0 === d || 0 === f) ? 0 === d ? c.set(g.transform(d)) : e[o] = p.transform(f) : (a || (r = function(t) {
                                const e = [];
                                return b.forEach(n => {
                                    const s = t.getValue(n);
                                    void 0 !== s && (e.push([n, s.get()]), s.set(n.startsWith("scale") ? 1 : 0))
                                }), e.length && t.render(), e
                            }(t), a = !0), l.push(o), s[o] = void 0 !== s[o] ? s[o] : e[o], c.jump(f))
                    }), l.length) {
                    const n = l.indexOf("height") >= 0 ? window.pageYOffset : null,
                        i = ((t, e, n) => {
                            const s = e.measureViewportBox(),
                                i = e.current,
                                o = getComputedStyle(i),
                                {
                                    display: r
                                } = o,
                                a = {};
                            "none" === r && e.setStaticValue("display", t.display || "block"), n.forEach(t => {
                                a[t] = S[t](s, o)
                            }), e.render();
                            const l = e.measureViewportBox();
                            return n.forEach(n => {
                                const s = e.getValue(n);
                                s && s.jump(a[n]), t[n] = S[n](l, o)
                            }), t
                        })(e, t, l);
                    return r.length && r.forEach(([e, n]) => {
                        t.getValue(e).set(n)
                    }), t.render(), d.B && null !== n && window.scrollTo({
                        top: n
                    }), {
                        target: i,
                        transitionEnd: s
                    }
                }
                return {
                    target: e,
                    transitionEnd: s
                }
            };

            function w(t, e, n, s) {
                return (t => Object.keys(t).some(g))(e) ? T(t, e, n, s) : {
                    target: e,
                    transitionEnd: s
                }
            }
            const V = (t, e, n, s) => {
                const i = function(t, { ...e
                }, n) {
                    const s = t.current;
                    if (!(s instanceof Element)) return {
                        target: e,
                        transitionEnd: n
                    };
                    n && (n = { ...n
                    }), t.values.forEach(t => {
                        const e = t.get();
                        if (!(0, r.pG)(e)) return;
                        const n = l(e, s);
                        n && t.set(n)
                    });
                    for (const i in e) {
                        const t = e[i];
                        if (!(0, r.pG)(t)) continue;
                        const o = l(t, s);
                        o && (e[i] = o, n || (n = {}), void 0 === n[i] && (n[i] = t))
                    }
                    return {
                        target: e,
                        transitionEnd: n
                    }
                }(t, e, s);
                return w(t, e = i.target, n, s = i.transitionEnd)
            };
            var A = n(64611),
                E = n(65006);
            const C = {
                    current: null
                },
                M = {
                    current: !1
                };
            var D = n(73955),
                j = n(17170),
                k = n(6632),
                B = n(41115),
                L = n(13596),
                R = n(51200);
            var F = n(96158),
                O = n(35291),
                U = n(1185),
                I = n(53422),
                G = n(80051);
            const N = Object.keys(O.B),
                W = N.length,
                $ = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"],
                H = U._.length;
            class VisualElement {
                constructor({
                    parent: t,
                    props: e,
                    presenceContext: n,
                    reducedMotionConfig: s,
                    visualState: i
                }, o = {}) {
                    this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
                        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
                    }, this.scheduleRender = () => G.Gt.render(this.render, !1, !0);
                    const {
                        latestValues: r,
                        renderState: a
                    } = i;
                    this.latestValues = r, this.baseTarget = { ...r
                    }, this.initialValues = e.initial ? { ...r
                    } : {}, this.renderState = a, this.parent = t, this.props = e, this.presenceContext = n, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = s, this.options = o, this.isControllingVariants = (0, L.e)(e), this.isVariantNode = (0, L.O)(e), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = Boolean(t && t.current);
                    const {
                        willChange: l,
                        ...u
                    } = this.scrapeMotionValuesFromProps(e, {});
                    for (const c in u) {
                        const t = u[c];
                        void 0 !== r[c] && (0, B.S)(t) && (t.set(r[c], !1), (0, k.k)(l) && l.add(c))
                    }
                }
                scrapeMotionValuesFromProps(t, e) {
                    return {}
                }
                mount(t) {
                    this.current = t, I.C.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t, e) => this.bindToMotionValue(e, t)), M.current || function() {
                        if (M.current = !0, d.B)
                            if (window.matchMedia) {
                                const t = window.matchMedia("(prefers-reduced-motion)"),
                                    e = () => C.current = t.matches;
                                t.addListener(e), e()
                            } else C.current = !1
                    }(), this.shouldReduceMotion = "never" !== this.reducedMotionConfig && ("always" === this.reducedMotionConfig || C.current), this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext)
                }
                unmount() {
                    I.C.delete(this.current), this.projection && this.projection.unmount(), (0, G.WG)(this.notifyUpdate), (0, G.WG)(this.render), this.valueSubscriptions.forEach(t => t()), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this);
                    for (const t in this.events) this.events[t].clear();
                    for (const t in this.features) this.features[t].unmount();
                    this.current = null
                }
                bindToMotionValue(t, e) {
                    const n = c.f.has(t),
                        s = e.on("change", e => {
                            this.latestValues[t] = e, this.props.onUpdate && G.Gt.update(this.notifyUpdate, !1, !0), n && this.projection && (this.projection.isTransformDirty = !0)
                        }),
                        i = e.on("renderRequest", this.scheduleRender);
                    this.valueSubscriptions.set(t, () => {
                        s(), i()
                    })
                }
                sortNodePosition(t) {
                    return this.current && this.sortInstanceNodePosition && this.type === t.type ? this.sortInstanceNodePosition(this.current, t.current) : 0
                }
                loadFeatures({
                    children: t,
                    ...e
                }, n, s, i) {
                    let o, r;
                    for (let a = 0; a < W; a++) {
                        const t = N[a],
                            {
                                isEnabled: n,
                                Feature: s,
                                ProjectionNode: i,
                                MeasureLayout: l
                            } = O.B[t];
                        i && (o = i), n(e) && (!this.features[t] && s && (this.features[t] = new s(this)), l && (r = l))
                    }
                    if (("html" === this.type || "svg" === this.type) && !this.projection && o) {
                        this.projection = new o(this.latestValues, this.parent && this.parent.projection);
                        const {
                            layoutId: t,
                            layout: n,
                            drag: s,
                            dragConstraints: r,
                            layoutScroll: a,
                            layoutRoot: l
                        } = e;
                        this.projection.setOptions({
                            layoutId: t,
                            layout: n,
                            alwaysMeasureLayout: Boolean(s) || r && (0, E.X)(r),
                            visualElement: this,
                            scheduleRender: () => this.scheduleRender(),
                            animationType: "string" == typeof n ? n : "both",
                            initialPromotionConfig: i,
                            layoutScroll: a,
                            layoutRoot: l
                        })
                    }
                    return r
                }
                updateFeatures() {
                    for (const t in this.features) {
                        const e = this.features[t];
                        e.isMounted ? e.update() : (e.mount(), e.isMounted = !0)
                    }
                }
                triggerBuild() {
                    this.build(this.renderState, this.latestValues, this.options, this.props)
                }
                measureViewportBox() {
                    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : (0, A.ge)()
                }
                getStaticValue(t) {
                    return this.latestValues[t]
                }
                setStaticValue(t, e) {
                    this.latestValues[t] = e
                }
                makeTargetAnimatable(t, e = !0) {
                    return this.makeTargetAnimatableFromInstance(t, this.props, e)
                }
                update(t, e) {
                    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = e;
                    for (let n = 0; n < $.length; n++) {
                        const e = $[n];
                        this.propEventSubscriptions[e] && (this.propEventSubscriptions[e](), delete this.propEventSubscriptions[e]);
                        const s = t["on" + e];
                        s && (this.propEventSubscriptions[e] = this.on(e, s))
                    }
                    this.prevMotionValues = function(t, e, n) {
                        const {
                            willChange: s
                        } = e;
                        for (const i in e) {
                            const o = e[i],
                                r = n[i];
                            if ((0, B.S)(o)) t.addValue(i, o), (0, k.k)(s) && s.add(i);
                            else if ((0, B.S)(r)) t.addValue(i, (0, j.OQ)(o, {
                                owner: t
                            })), (0, k.k)(s) && s.remove(i);
                            else if (r !== o)
                                if (t.hasValue(i)) {
                                    const e = t.getValue(i);
                                    !e.hasAnimated && e.set(o)
                                } else {
                                    const e = t.getStaticValue(i);
                                    t.addValue(i, (0, j.OQ)(void 0 !== e ? e : o, {
                                        owner: t
                                    }))
                                }
                        }
                        for (const i in n) void 0 === e[i] && t.removeValue(i);
                        return e
                    }(this, this.scrapeMotionValuesFromProps(t, this.prevProps), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
                }
                getProps() {
                    return this.props
                }
                getVariant(t) {
                    return this.props.variants ? this.props.variants[t] : void 0
                }
                getDefaultTransition() {
                    return this.props.transition
                }
                getTransformPagePoint() {
                    return this.props.transformPagePoint
                }
                getClosestVariantNode() {
                    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
                }
                getVariantContext(t = !1) {
                    if (t) return this.parent ? this.parent.getVariantContext() : void 0;
                    if (!this.isControllingVariants) {
                        const t = this.parent && this.parent.getVariantContext() || {};
                        return void 0 !== this.props.initial && (t.initial = this.props.initial), t
                    }
                    const e = {};
                    for (let n = 0; n < H; n++) {
                        const t = U._[n],
                            s = this.props[t];
                        ((0, R.w)(s) || !1 === s) && (e[t] = s)
                    }
                    return e
                }
                addVariantChild(t) {
                    const e = this.getClosestVariantNode();
                    if (e) return e.variantChildren && e.variantChildren.add(t), () => e.variantChildren.delete(t)
                }
                addValue(t, e) {
                    e !== this.values.get(t) && (this.removeValue(t), this.bindToMotionValue(t, e)), this.values.set(t, e), this.latestValues[t] = e.get()
                }
                removeValue(t) {
                    this.values.delete(t);
                    const e = this.valueSubscriptions.get(t);
                    e && (e(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
                }
                hasValue(t) {
                    return this.values.has(t)
                }
                getValue(t, e) {
                    if (this.props.values && this.props.values[t]) return this.props.values[t];
                    let n = this.values.get(t);
                    return void 0 === n && void 0 !== e && (n = (0, j.OQ)(e, {
                        owner: this
                    }), this.addValue(t, n)), n
                }
                readValue(t) {
                    var e;
                    return void 0 === this.latestValues[t] && this.current ? null !== (e = this.getBaseTargetFromProps(this.props, t)) && void 0 !== e ? e : this.readValueFromInstance(this.current, t, this.options) : this.latestValues[t]
                }
                setBaseTarget(t, e) {
                    this.baseTarget[t] = e
                }
                getBaseTarget(t) {
                    var e;
                    const {
                        initial: n
                    } = this.props, s = "string" == typeof n || "object" == typeof n ? null === (e = (0, F.a)(this.props, n)) || void 0 === e ? void 0 : e[t] : void 0;
                    if (n && void 0 !== s) return s;
                    const i = this.getBaseTargetFromProps(this.props, t);
                    return void 0 === i || (0, B.S)(i) ? void 0 !== this.initialValues[t] && void 0 === s ? void 0 : this.baseTarget[t] : i
                }
                on(t, e) {
                    return this.events[t] || (this.events[t] = new D.v), this.events[t].add(e)
                }
                notify(t, ...e) {
                    this.events[t] && this.events[t].notify(...e)
                }
            }
            class DOMVisualElement extends VisualElement {
                sortInstanceNodePosition(t, e) {
                    return 2 & t.compareDocumentPosition(e) ? 1 : -1
                }
                getBaseTargetFromProps(t, e) {
                    return t.style ? t.style[e] : void 0
                }
                removeValueFromRenderState(t, {
                    vars: e,
                    style: n
                }) {
                    delete e[t], delete n[t]
                }
                makeTargetAnimatableFromInstance({
                    transition: t,
                    transitionEnd: e,
                    ...n
                }, {
                    transformValues: i
                }, o) {
                    let r = (0, s.$z)(n, t || {}, this);
                    if (i && (e && (e = i(e)), n && (n = i(n)), r && (r = i(r))), o) {
                        (0, s.TM)(this, n, r);
                        const t = V(this, n, r, e);
                        e = t.transitionEnd, n = t.target
                    }
                    return {
                        transition: t,
                        transitionEnd: e,
                        ...n
                    }
                }
            }
        },
        95989: (t, e, n) => {
            n.d(e, {
                Q: () => s
            });
            const s = (0, n(14041).createContext)({
                transformPagePoint: t => t,
                isStatic: !1,
                reducedMotion: "never"
            })
        },
        96158: (t, e, n) => {
            function s(t, e, n, s = {}, i = {}) {
                return "function" == typeof e && (e = e(void 0 !== n ? n : t.custom, s, i)), "string" == typeof e && (e = t.variants && t.variants[e]), "function" == typeof e && (e = e(void 0 !== n ? n : t.custom, s, i)), e
            }
            n.d(e, {
                a: () => s
            })
        },
        96420: (t, e, n) => {
            n.d(e, {
                z: () => r
            });
            var s = n(57714),
                i = n(17170),
                o = n(41115);

            function r(t, e, n) {
                const r = (0, o.S)(t) ? t : (0, i.OQ)(t);
                return r.start((0, s.f)("", r, e, n)), r.animation
            }
        },
        96898: (t, e, n) => {
            function s(t, e) {
                return e ? t * (1e3 / e) : 0
            }
            n.d(e, {
                f: () => s
            })
        },
        97631: (t, e, n) => {
            n.d(e, {
                U: () => s,
                f: () => i
            });
            const s = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
                i = new Set(s)
        }
    }
]);