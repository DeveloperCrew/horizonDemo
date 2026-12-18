"use client";
// Adapted from the original Horizon Cargo IndustryPanels widget for React.
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState, useRef, useId } from "react";
const browserWindow = typeof window === "undefined" ? undefined : window,
  browserNavigator = typeof navigator === "undefined" ? undefined : navigator;
function Sticker(e) {
  let { kind: t, color: n } = e,
    r = {
      fill: `none`,
      stroke: n,
      strokeWidth: 2.4,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
    };
  return jsxs(`svg`, {
    width: `40`,
    height: `40`,
    viewBox: `0 0 40 40`,
    "aria-hidden": `true`,
    children: [
      t === `up` &&
        jsx(`path`, {
          ...r,
          d: `M13 31V11M8 16l5-5 5 5M27 31V11M22 16l5-5 5 5M7 35h26`,
        }),
      t === `stack` &&
        jsxs(`g`, {
          ...r,
          children: [
            jsx(`rect`, {
              x: `11`,
              y: `25`,
              width: `18`,
              height: `9`,
            }),
            jsx(`rect`, {
              x: `11`,
              y: `15`,
              width: `18`,
              height: `9`,
            }),
            jsx(`rect`, {
              x: `11`,
              y: `5`,
              width: `18`,
              height: `9`,
            }),
          ],
        }),
      t === `cold` &&
        jsx(`path`, {
          ...r,
          d: `M15 24V9a3 3 0 0 1 6 0v15a6 6 0 1 1-6 0zM18 14v12M30 7v12M25.7 9.5l8.6 5M25.7 14.5l8.6-5`,
        }),
      t === `dry` &&
        jsx(`path`, {
          ...r,
          d: `M6 21a14 14 0 0 1 28 0zM20 21v9a3 3 0 0 1-6 0M11 5l-1.5 3M20 3v3M29 5l1.5 3`,
        }),
    ],
  });
}
function IndustryPanels(e) {
  let {
      sectors: t,
      startOpen: n = 0,
      trigger: r = `hover`,
      ctaLabel: i = `Plan your lane`,
      ctaLink: a = `/quote`,
      panelHeight: o = 640,
      gap: s = 12,
      radius: l = 6,
      ink: u = `#121410`,
      paper: d = `#F3F2EE`,
      accent: f = `#FF5B1A`,
      muted: p = `#A5A99F`,
      titleFont: m,
      monoFont: h,
      style: S,
    } = e,
    C = t,
    w = false,
    T = `ip` + useId().replace(/[^a-zA-Z0-9]/g, ``),
    ee = useRef(null),
    E = Math.max(0, Math.min(n, C.length - 1)),
    [D, O] = useState(E),
    [k, A] = useState(1200),
    [j, M] = useState(!1),
    [N, P] = useState(!1),
    F = h?.fontFamily ?? `"Martian Mono", ui-monospace, monospace`,
    I = m?.fontFamily ?? `"Mona Sans", sans-serif`;
  (useEffect(() => {
    w && O(E);
  }, [w, E]),
    useEffect(() => {
      let e = ee.current;
      if (!e) return;
      let t = new ResizeObserver(() =>
        A((t) => (t === e.clientWidth ? t : e.clientWidth)),
      );
      return (t.observe(e), A(e.clientWidth), () => t.disconnect());
    }, []),
    useEffect(() => {
      if (browserWindow === void 0 || !browserWindow.matchMedia) return;
      let e = browserWindow.matchMedia(`(prefers-reduced-motion: reduce)`),
        t = browserWindow.matchMedia(`(hover: hover) and (pointer: fine)`),
        n = () => {
          (M(e.matches), P(t.matches));
        };
      return (
        n(),
        e.addEventListener(`change`, n),
        t.addEventListener(`change`, n),
        () => {
          (e.removeEventListener(`change`, n),
            t.removeEventListener(`change`, n));
        }
      );
    }, []));
  let L = C.length,
    R = k < 720,
    z = 3.4,
    B = R ? k : ((k - s * (L - 1)) * z) / (z + L - 1),
    V = R ? 20 : 32,
    H = B < 640,
    te = R ? 620 : o,
    U = j ? `0s` : `0.8s`,
    W = (e) => `color-mix(in srgb, ` + u + ` ` + e + `%, transparent)`,
    G = {
      fontFamily: F,
      letterSpacing: `0.04em`,
      textTransform: `uppercase`,
    },
    K =
      `.` +
      T +
      ` button:focus-visible{outline:2px solid ` +
      f +
      `;outline-offset:-4px}.` +
      T +
      ` a:focus-visible{outline:2px solid ` +
      d +
      `;outline-offset:3px}`;
  return jsxs(`div`, {
    ref: ee,
    className: T,
    role: `list`,
    style: {
      ...S,
      position: `relative`,
      width: `100%`,
      display: `flex`,
      flexDirection: R ? `column` : `row`,
      gap: s,
      height: R ? `auto` : o,
    },
    children: [
      jsx(`style`, {
        children: K,
      }),
      C.map((e, t) => {
        let n = t === D,
          o = T + `s` + t,
          s = String(t + 1).padStart(2, `0`),
          c = n && !j ? `0.28s` : `0s`;
        return jsxs(
          `div`,
          {
            role: `listitem`,
            onMouseEnter: r === `hover` && N ? () => O(t) : void 0,
            style: {
              position: `relative`,
              overflow: `hidden`,
              borderRadius: l,
              background: u,
              minWidth: 0,
              flex: R ? `none` : n ? `3.4 1 0px` : `1 1 0px`,
              height: R ? (n ? te : 92) : `100%`,
              transition:
                `flex ` +
                U +
                ` cubic-bezier(0.22, 1, 0.36, 1), height ` +
                U +
                ` cubic-bezier(0.22, 1, 0.36, 1)`,
            },
            children: [
              e.image?.src
                ? jsx(`img`, {
                    src: e.image.src,
                    srcSet: e.image.srcSet,
                    alt: e.image.alt || ``,
                    loading: `lazy`,
                    style: {
                      position: `absolute`,
                      inset: 0,
                      width: `100%`,
                      height: `100%`,
                      objectFit: `cover`,
                      transform: n ? `scale(1)` : `scale(1.14)`,
                      filter: n
                        ? `grayscale(0) brightness(1)`
                        : `grayscale(1) brightness(0.75)`,
                      transition: `transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), filter 0.9s ease`,
                    },
                  })
                : null,
              jsx(`div`, {
                "aria-hidden": `true`,
                style: {
                  position: `absolute`,
                  inset: 0,
                  background: W(55),
                  opacity: +!n,
                  transition: `opacity 0.6s ease`,
                },
              }),
              jsx(`div`, {
                "aria-hidden": `true`,
                style: {
                  position: `absolute`,
                  inset: 0,
                  background:
                    `linear-gradient(180deg, ` +
                    W(20) +
                    ` 0%, ` +
                    W(28) +
                    ` 30%, ` +
                    W(86) +
                    ` 58%, ` +
                    W(96) +
                    ` 100%)`,
                  opacity: +!!n,
                  transition: `opacity 0.6s ease`,
                },
              }),
              jsxs(`div`, {
                "aria-hidden": `true`,
                style: {
                  position: `absolute`,
                  inset: R ? `0 20px` : `24px 0 24px 22px`,
                  display: `flex`,
                  flexDirection: R ? `row` : `column`,
                  alignItems: R ? `center` : `flex-start`,
                  justifyContent: R ? `flex-start` : `space-between`,
                  gap: 16,
                  opacity: +!n,
                  transition: `opacity 0.4s ease`,
                  pointerEvents: `none`,
                },
                children: [
                  jsx(`span`, {
                    style: {
                      ...G,
                      fontSize: 11,
                      color: p,
                    },
                    children: s,
                  }),
                  jsx(`span`, {
                    style: {
                      fontFamily: I,
                      fontVariationSettings: `'wdth' 125, 'wght' 600`,
                      fontWeight: 600,
                      fontSize: R ? 20 : 22,
                      lineHeight: 1,
                      textTransform: `uppercase`,
                      whiteSpace: `nowrap`,
                      color: d,
                      writingMode: R ? void 0 : `vertical-rl`,
                      transform: R ? void 0 : `rotate(180deg)`,
                    },
                    children: e.name,
                  }),
                  R
                    ? jsx(`span`, {
                        style: {
                          ...G,
                          fontSize: 18,
                          color: d,
                          marginLeft: `auto`,
                        },
                        children: `+`,
                      })
                    : null,
                ],
              }),
              jsx(`button`, {
                type: `button`,
                "aria-expanded": n,
                "aria-controls": o,
                onClick: () => O(t),
                onFocus: () => O(t),
                style: {
                  position: `absolute`,
                  inset: 0,
                  width: `100%`,
                  height: `100%`,
                  padding: 0,
                  margin: 0,
                  border: `none`,
                  background: `transparent`,
                  cursor: n ? `default` : `pointer`,
                  pointerEvents: n ? `none` : `auto`,
                  color: `transparent`,
                  fontSize: 1,
                },
                children: e.name,
              }),
              jsxs(`div`, {
                "aria-hidden": `true`,
                style: {
                  position: `absolute`,
                  top: V - 8,
                  left: V - 8,
                  width: 92,
                  padding: `12px 8px 9px`,
                  boxSizing: `border-box`,
                  background: d,
                  borderRadius: 3,
                  display: `flex`,
                  flexDirection: `column`,
                  alignItems: `center`,
                  gap: 6,
                  boxShadow: `0 14px 30px rgba(0, 0, 0, 0.35)`,
                  opacity: +!!n,
                  transform: n
                    ? `rotate(-4deg) scale(1)`
                    : `rotate(-14deg) scale(1.35)`,
                  transition:
                    `opacity 0.3s ease ` +
                    c +
                    `, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ` +
                    c,
                },
                children: [
                  jsx(Sticker, {
                    kind: e.sticker,
                    color: u,
                  }),
                  jsx(`span`, {
                    style: {
                      ...G,
                      fontSize: 8.5,
                      fontWeight: 600,
                      textAlign: `center`,
                      color: u,
                      lineHeight: 1.3,
                    },
                    children: e.stickerLabel,
                  }),
                ],
              }),
              jsxs(`div`, {
                id: o,
                "aria-hidden": !n,
                style: {
                  position: `absolute`,
                  left: V,
                  bottom: V,
                  width: Math.max(220, B - V * 2),
                  display: `flex`,
                  flexDirection: `column`,
                  gap: H ? 16 : 22,
                  opacity: +!!n,
                  transform: n ? `translateY(0)` : `translateY(18px)`,
                  transition:
                    `opacity 0.5s ease ` +
                    c +
                    `, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) ` +
                    c,
                  pointerEvents: n ? `auto` : `none`,
                },
                children: [
                  jsxs(`div`, {
                    style: {
                      display: `flex`,
                      justifyContent: `space-between`,
                      alignItems: `flex-end`,
                      gap: 16,
                      flexWrap: `wrap`,
                    },
                    children: [
                      jsxs(`div`, {
                        style: {
                          display: `flex`,
                          flexDirection: `column`,
                          gap: 10,
                        },
                        children: [
                          jsx(`span`, {
                            style: {
                              ...G,
                              fontSize: 11,
                              color: p,
                            },
                            children: s + ` / ` + String(L).padStart(2, `0`),
                          }),
                          jsx(`h3`, {
                            style: {
                              margin: 0,
                              fontFamily: I,
                              fontVariationSettings: `'wdth' 125, 'wght' 600`,
                              fontWeight: 600,
                              fontSize: H ? 28 : 40,
                              lineHeight: 1,
                              letterSpacing: `-0.015em`,
                              textTransform: `uppercase`,
                              color: d,
                              hyphens: `none`,
                            },
                            children: e.name.replace(/-/g, `‑`),
                          }),
                        ],
                      }),
                      jsxs(`div`, {
                        style: {
                          display: `flex`,
                          flexDirection: `column`,
                          alignItems: H ? `flex-start` : `flex-end`,
                          gap: 6,
                        },
                        children: [
                          jsx(`span`, {
                            style: {
                              fontFamily: F,
                              fontSize: H ? 32 : 44,
                              lineHeight: 1,
                              letterSpacing: `-0.02em`,
                              color: f,
                            },
                            children: e.mark,
                          }),
                          jsx(`span`, {
                            style: {
                              ...G,
                              fontSize: 10,
                              color: p,
                            },
                            children: e.markLabel,
                          }),
                        ],
                      }),
                    ],
                  }),
                  jsx(`div`, {
                    style: {
                      display: `grid`,
                      gridTemplateColumns: H ? `1fr` : `repeat(3, 1fr)`,
                      gap: H ? 12 : 20,
                      paddingTop: 18,
                      borderTop:
                        `1px solid ` +
                        W(0).replace(
                          `transparent`,
                          `rgba(243, 242, 238, 0.28)`,
                        ),
                    },
                    children: [
                      [e.plan1, e.text1],
                      [e.plan2, e.text2],
                      [e.plan3, e.text3],
                    ].map(([e, t], n) =>
                      jsxs(
                        `div`,
                        {
                          style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 6,
                          },
                          children: [
                            jsx(`span`, {
                              style: {
                                ...G,
                                fontSize: 10.5,
                                color: d,
                              },
                              children: e,
                            }),
                            jsx(`span`, {
                              style: {
                                fontFamily: I,
                                fontSize: 15,
                                lineHeight: 1.4,
                                color: p,
                              },
                              children: t,
                            }),
                          ],
                        },
                        n,
                      ),
                    ),
                  }),
                  jsxs(`a`, {
                    href: a,
                    tabIndex: n ? 0 : -1,
                    style: {
                      ...G,
                      alignSelf: `flex-start`,
                      fontSize: 11,
                      fontWeight: 600,
                      height: 44,
                      padding: `0 18px`,
                      display: `flex`,
                      alignItems: `center`,
                      gap: 8,
                      borderRadius: 999,
                      background: f,
                      color: u,
                      textDecoration: `none`,
                    },
                    children: [
                      i,
                      ` `,
                      jsx(`span`, {
                        "aria-hidden": `true`,
                        children: `→`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          },
          t,
        );
      }),
    ],
  });
}
export default IndustryPanels;
