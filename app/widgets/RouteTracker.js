"use client";
// Adapted from the original Horizon Cargo RouteTracker widget for React.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState, useRef, useId } from "react";
const browserWindow = typeof window === "undefined" ? undefined : window,
  browserNavigator = typeof navigator === "undefined" ? undefined : navigator;
const wideRoute = [
  [0.05, 0.22],
  [0.3, 0.22],
  [0.38, 0.5],
  [0.52, 0.5],
  [0.58, 0.86],
  [0.94, 0.86],
];
const tallRoute = [
  [0.16, 0.04],
  [0.16, 0.17],
  [0.16, 0.3],
  [0.44, 0.43],
  [0.44, 0.57],
  [0.44, 0.68],
  [0.7, 0.8],
  [0.7, 0.96],
];
function measureRoute(e) {
  let t = [],
    n = 0;
  for (let r = 1; r < e.length; r++) {
    let i = Math.hypot(e[r][0] - e[r - 1][0], e[r][1] - e[r - 1][1]);
    (t.push(i), (n += i));
  }
  return {
    seg: t,
    total: n,
  };
}
function pointOnRoute(e, t, n, r) {
  let i = Math.max(0, Math.min(1, r)) * n;
  for (let n = 0; n < t.length; n++) {
    if (i <= t[n] || n === t.length - 1) {
      let r = t[n] === 0 ? 0 : Math.min(1, i / t[n]);
      return [
        e[n][0] + (e[n + 1][0] - e[n][0]) * r,
        e[n][1] + (e[n + 1][1] - e[n][1]) * r,
      ];
    }
    i -= t[n];
  }
  return e[e.length - 1];
}
function RouteTracker(e) {
  let {
      shipment: t = `HC-2611-0417`,
      route: n = `Mangalore → Pune · Road · 22 pallets`,
      eta: r = `THU 11:00`,
      delivered: i = `10:48, early`,
      totalKm: a = 780,
      stops: s,
      link: l = `/track`,
      openLabel: u = `Open shipment page`,
      copyLabel: d = `Copy link`,
      background: f = `transparent`,
      grid: p = `rgba(243, 242, 238, 0.14)`,
      track: m = `rgba(243, 242, 238, 0.28)`,
      lit: h = `#FF5B1A`,
      text: y = `#F3F2EE`,
      muted: S = `#A5A99F`,
      card: C = `rgba(243, 242, 238, 0.08)`,
      font: w,
      preview: T = 0.72,
      style: ee,
    } = e,
    E = s,
    D = false,
    O = useRef(null),
    k = useRef(null),
    [A, j] = useState({
      w: 1200,
      h: 640,
      c: 0,
    }),
    [M, N] = useState(D ? T : 0),
    [P, F] = useState(!1),
    I = w?.fontFamily ?? `"Martian Mono", ui-monospace, monospace`;
  (useEffect(() => {
    let e = O.current;
    if (!e) return;
    let t = () => {
        let t = {
          w: e.clientWidth,
          h: e.clientHeight,
          c: k.current ? k.current.offsetHeight : 0,
        };
        j((e) => (e.w === t.w && e.h === t.h && e.c === t.c ? e : t));
      },
      n = new ResizeObserver(t);
    return (
      n.observe(e),
      k.current && n.observe(k.current),
      t(),
      () => n.disconnect()
    );
  }, []),
    useEffect(() => {
      if (D) {
        N(T);
        return;
      }
      if (browserWindow === void 0) return;
      let e = O.current;
      if (!e) return;
      if (
        browserWindow.matchMedia &&
        browserWindow.matchMedia(`(prefers-reduced-motion: reduce)`).matches
      ) {
        N(1);
        return;
      }
      let t = 0,
        n = 0,
        r = !1,
        i = () => {
          let t = e.getBoundingClientRect(),
            n = browserWindow.innerHeight;
          return Math.max(
            0,
            Math.min(1, (n * 0.45 - t.top) / (t.height * 0.7)),
          );
        },
        a = () => {
          let e = i();
          ((n += (e - n) * 0.1),
            Math.abs(e - n) < 5e-4 && (n = e),
            N(n),
            (t = r && n !== e ? requestAnimationFrame(a) : 0));
        },
        o = () => {
          r && !t && (t = requestAnimationFrame(a));
        },
        s = new IntersectionObserver((e) => {
          ((r = e.some((e) => e.isIntersecting)), o());
        });
      return (
        s.observe(e),
        browserWindow.addEventListener(`scroll`, o, {
          passive: !0,
        }),
        browserWindow.addEventListener(`resize`, o),
        () => {
          (s.disconnect(),
            browserWindow.removeEventListener(`scroll`, o),
            browserWindow.removeEventListener(`resize`, o),
            t && cancelAnimationFrame(t));
        }
      );
    }, [D, T]),
    useEffect(() => {
      if (!P) return;
      let e = browserWindow.setTimeout(() => F(!1), 1800);
      return () => browserWindow.clearTimeout(e);
    }, [P]));
  let L = () => {
      if (browserWindow === void 0) return;
      let e = l.startsWith(`http`) ? l : browserWindow.location.origin + l;
      browserNavigator.clipboard &&
        browserNavigator.clipboard
          .writeText(e)
          .then(() => F(!0))
          .catch(() => F(!1));
    },
    R = A.w < 760,
    z = R ? A.c + 16 : 0,
    B = A.w,
    V = Math.max(240, A.h - z),
    H = R ? 0 : 64,
    te = (R ? tallRoute : wideRoute).map(([e, t]) => [e * B, t * (V - H)]),
    { seg: U, total: W } = measureRoute(te),
    G = E.length,
    K = E.map((e, t) => (G === 1 ? 0 : t / (G - 1))),
    q = K.reduce((e, t, n) => (M >= t - 1e-4 ? n : e), 0),
    ne = E.reduce((e, t, n) => (t.major && n <= q ? n : e), 0),
    J = E[ne],
    re = E.find((e, t) => t > q),
    ie = M >= 0.999,
    ae = ie ? `Delivered` : q === 0 && M < 0.02 ? `Booked` : `In transit`,
    oe = pointOnRoute(te, U, W, M),
    se = pointOnRoute(te, U, W, Math.min(1, M + 0.004)),
    ce = pointOnRoute(te, U, W, Math.max(0, M - 0.004)),
    le = (Math.atan2(se[1] - ce[1], se[0] - ce[0]) * 180) / Math.PI,
    ue = Math.round(M * a),
    de = Math.max(2, Math.floor(W / 11)),
    Y = Array.from(
      {
        length: de + 1,
      },
      (e, t) => {
        let n = t / de;
        return {
          p: pointOnRoute(te, U, W, n),
          on: n <= M,
        };
      },
    ),
    fe = {
      fontFamily: I,
      letterSpacing: `0.04em`,
      textTransform: `uppercase`,
    },
    pe = R ? te[0] : [B - 220, 170];
  return jsxs(`div`, {
    ref: O,
    role: `group`,
    "aria-label": `Shipment ${t}, ${ae}`,
    style: {
      ...ee,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      background: f,
      overflow: `hidden`,
      display: `flex`,
      flexDirection: R ? `column` : `row`,
    },
    children: [
      jsxs(`div`, {
        ref: k,
        style: {
          position: R ? `relative` : `absolute`,
          top: R ? void 0 : 24,
          right: R ? void 0 : 24,
          width: R ? `100%` : 392,
          boxSizing: `border-box`,
          padding: 20,
          marginBottom: R ? 16 : 0,
          borderRadius: 12,
          background: `radial-gradient(90% 70% at 100% 0%, color-mix(in srgb, ${h} 22%, transparent), transparent 70%), linear-gradient(160deg, rgba(243, 242, 238, 0.16), ${C})`,
          backdropFilter: `blur(18px) saturate(140%)`,
          WebkitBackdropFilter: `blur(18px) saturate(140%)`,
          border: `1px solid rgba(243, 242, 238, 0.22)`,
          boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 30px 60px rgba(0, 0, 0, 0.45)`,
          color: y,
          zIndex: 2,
          display: `flex`,
          flexDirection: `column`,
          gap: 16,
        },
        children: [
          jsxs(`div`, {
            style: {
              display: `flex`,
              justifyContent: `space-between`,
              alignItems: `center`,
            },
            children: [
              jsxs(`span`, {
                style: {
                  ...fe,
                  fontSize: 11,
                  display: `flex`,
                  alignItems: `center`,
                  gap: 8,
                  color: h,
                },
                children: [
                  jsx(`span`, {
                    style: {
                      width: 8,
                      height: 8,
                      borderRadius: 8,
                      background: h,
                      boxShadow: `0 0 0 4px color-mix(in srgb, ${h} 22%, transparent)`,
                    },
                  }),
                  ie ? `Complete` : `Live`,
                ],
              }),
              jsx(`span`, {
                style: {
                  ...fe,
                  fontSize: 11,
                  padding: `5px 10px`,
                  borderRadius: 999,
                  background: ie ? h : `rgba(243, 242, 238, 0.12)`,
                  color: ie ? `#121410` : y,
                  border: ie ? `none` : `1px solid rgba(243, 242, 238, 0.24)`,
                },
                children: ae,
              }),
            ],
          }),
          jsxs(`div`, {
            style: {
              display: `flex`,
              flexDirection: `column`,
              gap: 4,
            },
            children: [
              jsx(`span`, {
                style: {
                  fontFamily: I,
                  fontSize: 22,
                  fontWeight: 500,
                  letterSpacing: `-0.01em`,
                },
                children: t,
              }),
              jsx(`span`, {
                style: {
                  ...fe,
                  fontSize: 11,
                  color: S,
                },
                children: n,
              }),
            ],
          }),
          jsxs(`div`, {
            style: {
              display: `flex`,
              flexDirection: `column`,
              gap: 8,
            },
            children: [
              jsx(`div`, {
                style: {
                  position: `relative`,
                  height: 4,
                  borderRadius: 4,
                  background: `rgba(243, 242, 238, 0.14)`,
                  overflow: `hidden`,
                },
                children: jsx(`div`, {
                  style: {
                    position: `absolute`,
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${M * 100}%`,
                    background: h,
                    borderRadius: 4,
                  },
                }),
              }),
              jsxs(`div`, {
                style: {
                  ...fe,
                  fontSize: 10,
                  display: `flex`,
                  justifyContent: `space-between`,
                  color: S,
                },
                children: [
                  jsxs(`span`, {
                    style: {
                      color: y,
                    },
                    children: [ue.toLocaleString(`en-GB`), ` km`],
                  }),
                  jsxs(`span`, {
                    children: [Math.round(M * 100), `%`],
                  }),
                  jsxs(`span`, {
                    children: [a.toLocaleString(`en-GB`), ` km`],
                  }),
                ],
              }),
            ],
          }),
          jsx(`div`, {
            style: {
              display: `grid`,
              gridTemplateColumns: R && B > 600 ? `repeat(4, 1fr)` : `1fr 1fr`,
              gap: 1,
              background: `rgba(243, 242, 238, 0.14)`,
              borderRadius: 8,
              overflow: `hidden`,
            },
            children: [
              [`Last event`, `${J.event || J.name}`, J.time],
              [
                `Next stop`,
                re ? re.name : `Arrived`,
                re && re.time ? re.time : re ? `On route` : J.name,
              ],
              [
                ie ? `Delivered` : `ETA`,
                ie ? i : r,
                ie ? `Proof of delivery ready` : `On the day we said`,
              ],
              [
                `Remaining`,
                `${(a - ue).toLocaleString(`en-GB`)} km`,
                `${Math.max(0, G - 1 - q)} stops`,
              ],
            ].map(([e, t, n]) =>
              jsxs(
                `div`,
                {
                  style: {
                    background: `rgba(18, 20, 16, 0.55)`,
                    padding: `10px 12px`,
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 4,
                  },
                  children: [
                    jsx(`span`, {
                      style: {
                        ...fe,
                        fontSize: 9.5,
                        color: S,
                      },
                      children: e,
                    }),
                    jsx(`span`, {
                      style: {
                        fontFamily: I,
                        fontSize: 12.5,
                        lineHeight: 1.3,
                      },
                      children: t,
                    }),
                    jsx(`span`, {
                      style: {
                        ...fe,
                        fontSize: 9.5,
                        color: S,
                      },
                      children: n,
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
          jsxs(`div`, {
            style: {
              display: `flex`,
              gap: 8,
            },
            children: [
              jsxs(`a`, {
                href: l,
                style: {
                  ...fe,
                  flex: 1,
                  fontSize: 11,
                  height: 44,
                  display: `flex`,
                  alignItems: `center`,
                  justifyContent: `center`,
                  gap: 8,
                  borderRadius: 999,
                  background: h,
                  color: `#121410`,
                  textDecoration: `none`,
                  fontWeight: 600,
                },
                children: [
                  u,
                  ` `,
                  jsx(`span`, {
                    "aria-hidden": `true`,
                    children: `→`,
                  }),
                ],
              }),
              jsx(`button`, {
                type: `button`,
                onClick: L,
                style: {
                  ...fe,
                  fontSize: 11,
                  height: 44,
                  padding: `0 16px`,
                  borderRadius: 999,
                  background: `transparent`,
                  color: y,
                  border: `1px solid rgba(243, 242, 238, 0.3)`,
                  cursor: `pointer`,
                },
                children: P ? `Link copied` : d,
              }),
            ],
          }),
        ],
      }),
      jsxs(`svg`, {
        width: B,
        height: V,
        viewBox: `0 0 ${B} ${V}`,
        style: {
          display: `block`,
          flex: `none`,
        },
        "aria-hidden": `true`,
        children: [
          jsxs(`defs`, {
            children: [
              jsx(`pattern`, {
                id: `rt-grid`,
                width: `22`,
                height: `22`,
                patternUnits: `userSpaceOnUse`,
                children: jsx(`circle`, {
                  cx: `1`,
                  cy: `1`,
                  r: `1`,
                  fill: p,
                }),
              }),
              jsxs(`radialGradient`, {
                id: `rt-glow`,
                children: [
                  jsx(`stop`, {
                    offset: `0%`,
                    stopColor: h,
                    stopOpacity: `0.35`,
                  }),
                  jsx(`stop`, {
                    offset: `100%`,
                    stopColor: h,
                    stopOpacity: `0`,
                  }),
                ],
              }),
            ],
          }),
          jsx(`rect`, {
            width: B,
            height: V,
            fill: `url(#rt-grid)`,
          }),
          !R &&
            jsx(`circle`, {
              cx: pe[0],
              cy: pe[1],
              r: 220,
              fill: `url(#rt-glow)`,
            }),
          jsx(`circle`, {
            cx: oe[0],
            cy: oe[1],
            r: R ? 70 : 110,
            fill: `url(#rt-glow)`,
            opacity: 0.6,
          }),
          Y.map((e, t) =>
            jsx(
              `circle`,
              {
                cx: e.p[0],
                cy: e.p[1],
                r: e.on ? 2.6 : 1.5,
                fill: e.on ? h : m,
              },
              t,
            ),
          ),
          E.map((e, t) => {
            let n = pointOnRoute(te, U, W, K[t]),
              r = M >= K[t] - 1e-4,
              i = r && t === ne && !ie ? !0 : ie && t === G - 1,
              a = R ? !0 : t < G - 1,
              o = a ? `start` : `end`,
              s = [
                pointOnRoute(te, U, W, K[t] - 0.03),
                pointOnRoute(te, U, W, K[t] + 0.03),
              ],
              c = s.some((e) => e[1] > n[1] + 4),
              l = s.some((e) => e[1] < n[1] - 4),
              u = !R && (c ? !0 : !l && t % 2 == 0),
              d = r ? (e.major ? 14 : 12.5) : 11,
              f = e.name.length * d * 0.7 + 18,
              p = R ? 30 : 14,
              v = a ? n[0] + p : n[0] - p,
              b = R
                ? n[1] + 5
                : u
                  ? n[1] - (e.major && e.time ? 40 : 24)
                  : n[1] + 32,
              x = a ? v - 9 : v - f + 9;
            return jsxs(
              `g`,
              {
                children: [
                  e.major
                    ? jsx(`rect`, {
                        x: n[0] - 7,
                        y: n[1] - 7,
                        width: 14,
                        height: 14,
                        fill: r ? h : `#121410`,
                        stroke: r ? h : y,
                        strokeWidth: 1,
                      })
                    : jsx(`rect`, {
                        x: n[0] - 3,
                        y: n[1] - 3,
                        width: 6,
                        height: 6,
                        fill: r ? h : m,
                      }),
                  r &&
                    jsx(`rect`, {
                      x,
                      y: b - d - 3,
                      width: f,
                      height: d + 11,
                      rx: 4,
                      fill: i ? h : `rgba(18, 20, 16, 0.85)`,
                      stroke: i ? h : `rgba(243, 242, 238, 0.28)`,
                      strokeWidth: 1,
                    }),
                  jsx(`text`, {
                    x: v,
                    y: b,
                    textAnchor: o,
                    style: {
                      ...fe,
                      fontSize: d,
                      fontWeight: r ? 600 : 400,
                      fill: i ? `#121410` : r ? y : S,
                    },
                    children: e.name,
                  }),
                  e.major &&
                    e.time &&
                    jsx(`text`, {
                      x: v,
                      y: b + 20,
                      textAnchor: o,
                      style: {
                        ...fe,
                        fontSize: 10,
                        fill: r ? h : S,
                      },
                      children: e.time,
                    }),
                ],
              },
              t,
            );
          }),
          jsxs(`g`, {
            transform: `translate(${oe[0]}, ${oe[1]})`,
            children: [
              jsx(`circle`, {
                r: R ? 24 : 30,
                fill: h,
                opacity: 0.14,
                children:
                  !D &&
                  jsx(`animate`, {
                    attributeName: `r`,
                    values: R ? `18;30;18` : `22;36;22`,
                    dur: `1.8s`,
                    repeatCount: `indefinite`,
                  }),
              }),
              jsxs(`g`, {
                transform: `rotate(${le}) scale(${R ? 1.35 : 1.75})`,
                children: [
                  jsx(`rect`, {
                    x: -23,
                    y: -6,
                    width: 34,
                    height: 14,
                    rx: 2,
                    fill: `#000`,
                    opacity: 0.35,
                    transform: `translate(1.5, 1.5)`,
                  }),
                  jsx(`rect`, {
                    x: -23,
                    y: -7,
                    width: 30,
                    height: 14,
                    rx: 2,
                    fill: h,
                    stroke: `#121410`,
                    strokeWidth: 1,
                  }),
                  [-17, -11, -5, 1].map((e) =>
                    jsx(
                      `line`,
                      {
                        x1: e,
                        x2: e,
                        y1: -5,
                        y2: 5,
                        stroke: `#121410`,
                        strokeOpacity: 0.35,
                        strokeWidth: 1,
                      },
                      e,
                    ),
                  ),
                  jsx(`rect`, {
                    x: 7,
                    y: -2,
                    width: 3,
                    height: 4,
                    fill: `#121410`,
                  }),
                  jsx(`rect`, {
                    x: 10,
                    y: -6.5,
                    width: 11,
                    height: 13,
                    rx: 3,
                    fill: y,
                    stroke: `#121410`,
                    strokeWidth: 1,
                  }),
                  jsx(`rect`, {
                    x: 17,
                    y: -5,
                    width: 2.5,
                    height: 10,
                    rx: 1,
                    fill: `#121410`,
                    opacity: 0.75,
                  }),
                  jsx(`rect`, {
                    x: 11.5,
                    y: -7.5,
                    width: 3,
                    height: 1.5,
                    rx: 0.75,
                    fill: `#121410`,
                  }),
                  jsx(`rect`, {
                    x: 11.5,
                    y: 6,
                    width: 3,
                    height: 1.5,
                    rx: 0.75,
                    fill: `#121410`,
                  }),
                ],
              }),
            ],
          }),
          !R &&
            jsxs(`g`, {
              transform: `translate(0, ${V - H + 18})`,
              children: [
                Array.from(
                  {
                    length: Math.floor(B / 12) + 1,
                  },
                  (e, t) => {
                    let n = t * 12,
                      r = t % 10 == 0;
                    return jsx(
                      `line`,
                      {
                        x1: n,
                        x2: n,
                        y1: 0,
                        y2: r ? 14 : 7,
                        stroke: n / B <= M ? h : m,
                        strokeWidth: 1,
                      },
                      t,
                    );
                  },
                ),
                [0, 0.25, 0.5, 0.75, 1].map((e) =>
                  jsxs(
                    `text`,
                    {
                      x: Math.min(B - 4, Math.max(4, e * B)),
                      y: 34,
                      textAnchor:
                        e === 0 ? `start` : e === 1 ? `end` : `middle`,
                      style: {
                        ...fe,
                        fontSize: 10,
                        fill: S,
                      },
                      children: [
                        Math.round(e * a).toLocaleString(`en-GB`),
                        ` km`,
                      ],
                    },
                    e,
                  ),
                ),
              ],
            }),
        ],
      }),
    ],
  });
}
export default RouteTracker;
