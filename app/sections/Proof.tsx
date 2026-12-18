import { Fragment } from "react";

const styles = [
  { flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" },
  { display: "flex", alignItems: "center", willChange: "transform, opacity, filter", opacity: "0.35" },
  { height: "100%" },
  {
    "--extracted-1asg273": "normal",
    "--extracted-1w3ko1f": "var(--token-i86iG7RM3)",
    "--extracted-2gg91v": "normal",
    "--extracted-r6o4lv": "var(--token-i86iG7RM3)",
    transform: "none",
  },
  {
    "--font-selector": "R0Y7Q2luemVsLTYwMA==",
    "--framer-font-family": '"Cinzel"',
    "--framer-font-size": "22px",
    "--framer-font-style": "normal",
    "--framer-font-variation-axes": "var(--extracted-2gg91v, normal)",
    "--framer-font-weight": "600",
    "--framer-letter-spacing": "0.18em",
    "--framer-line-height": "1.1em",
    "--framer-text-alignment": "center",
    "--framer-text-color": "var(--extracted-r6o4lv, var(--token-i86iG7RM3))",
  },
  {
    "--font-selector": "R0Y7Q2luemVsLTYwMA==",
    "--framer-font-family": '"Cinzel"',
    "--framer-font-size": "22px",
    "--framer-font-style": "normal",
    "--framer-font-variation-axes": "var(--extracted-1asg273, normal)",
    "--framer-font-weight": "600",
    "--framer-letter-spacing": "0.18em",
    "--framer-text-color": "var(--extracted-1w3ko1f, var(--token-i86iG7RM3))",
  },
  {
    "--font-selector": "RlM7U3luZS1ib2xk",
    "--framer-font-family": '"Syne"',
    "--framer-font-size": "26px",
    "--framer-font-style": "normal",
    "--framer-font-variation-axes": "var(--extracted-2gg91v, normal)",
    "--framer-font-weight": "700",
    "--framer-letter-spacing": "-0.01em",
    "--framer-line-height": "1.1em",
    "--framer-text-alignment": "center",
    "--framer-text-color": "var(--extracted-r6o4lv, var(--token-i86iG7RM3))",
  },
  {
    "--font-selector": "RlM7U3luZS1ib2xk",
    "--framer-font-family": '"Syne"',
    "--framer-font-size": "26px",
    "--framer-font-style": "normal",
    "--framer-font-variation-axes": "var(--extracted-1asg273, normal)",
    "--framer-font-weight": "700",
    "--framer-letter-spacing": "-0.01em",
    "--framer-text-color": "var(--extracted-1w3ko1f, var(--token-i86iG7RM3))",
  },
  {
    "--font-selector": "R0Y7Qm9kb25pIE1vZGEtNTAwaXRhbGlj",
    "--framer-font-family": '"Bodoni Moda"',
    "--framer-font-size": "24px",
    "--framer-font-style": "italic",
    "--framer-font-variation-axes": "var(--extracted-2gg91v, normal)",
    "--framer-font-weight": "500",
    "--framer-letter-spacing": "0em",
    "--framer-line-height": "1.1em",
    "--framer-text-alignment": "center",
    "--framer-text-color": "var(--extracted-r6o4lv, var(--token-i86iG7RM3))",
  },
  {
    "--font-selector": "R0Y7Qm9kb25pIE1vZGEtNTAwaXRhbGlj",
    "--framer-font-family": '"Bodoni Moda"',
    "--framer-font-size": "24px",
    "--framer-font-style": "italic",
    "--framer-font-variation-axes": "var(--extracted-1asg273, normal)",
    "--framer-font-weight": "500",
    "--framer-letter-spacing": "0em",
    "--framer-text-color": "var(--extracted-1w3ko1f, var(--token-i86iG7RM3))",
  },
  {
    "--font-selector": "R0Y7VW5ib3VuZGVkLTYwMA==",
    "--framer-font-family": '"Unbounded"',
    "--framer-font-size": "20px",
    "--framer-font-style": "normal",
    "--framer-font-variation-axes": "var(--extracted-2gg91v, normal)",
    "--framer-font-weight": "600",
    "--framer-letter-spacing": "0.08em",
    "--framer-line-height": "1.1em",
    "--framer-text-alignment": "center",
    "--framer-text-color": "var(--extracted-r6o4lv, var(--token-i86iG7RM3))",
  },
  {
    "--font-selector": "R0Y7VW5ib3VuZGVkLTYwMA==",
    "--framer-font-family": '"Unbounded"',
    "--framer-font-size": "20px",
    "--framer-font-style": "normal",
    "--framer-font-variation-axes": "var(--extracted-1asg273, normal)",
    "--framer-font-weight": "600",
    "--framer-letter-spacing": "0.08em",
    "--framer-text-color": "var(--extracted-1w3ko1f, var(--token-i86iG7RM3))",
  },
  {
    "--font-selector": "R0Y7SXRhbGlhbmEtcmVndWxhcg==",
    "--framer-font-family": '"Italiana"',
    "--framer-font-size": "28px",
    "--framer-font-style": "normal",
    "--framer-font-variation-axes": "var(--extracted-2gg91v, normal)",
    "--framer-font-weight": "400",
    "--framer-letter-spacing": "0.02em",
    "--framer-line-height": "1.1em",
    "--framer-text-alignment": "center",
    "--framer-text-color": "var(--extracted-r6o4lv, var(--token-i86iG7RM3))",
  },
  {
    "--font-selector": "R0Y7SXRhbGlhbmEtcmVndWxhcg==",
    "--framer-font-family": '"Italiana"',
    "--framer-font-size": "28px",
    "--framer-font-style": "normal",
    "--framer-font-variation-axes": "var(--extracted-1asg273, normal)",
    "--framer-font-weight": "400",
    "--framer-letter-spacing": "0.02em",
    "--framer-text-color": "var(--extracted-1w3ko1f, var(--token-i86iG7RM3))",
  },
  { transform: "none" },
  { "--framer-text-color": "var(--token-R5lYEm_1M)" },
  { "--framer-text-color": "var(--token-i86iG7RM3)" },
  { opacity: "1", transform: "none" },
  { "--framer-text-color": "var(--token-BbHXrkbx7)" },
  { "--framer-text-color": "var(--token-goq0ZbVKM)" },
  { position: "relative", display: "inline-flex", gap: "4px", width: "max-content" },
  {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "28.799999999999997px",
    height: "45.599999999999994px",
    background: "var(--token-Z0_zV_5cZ)",
    color: "var(--token-BbHXrkbx7)",
    borderRadius: "4px",
    fontFamily: '"Fragment Mono", "Fragment Mono Placeholder", monospace',
    fontWeight: "400",
    fontStyle: "normal",
    fontSize: "40px",
    lineHeight: "1",
    overflow: "hidden",
    fontVariantNumeric: "tabular-nums",
  },
  { position: "absolute", left: "0", right: "0", top: "50%", height: "1px", background: "rgba(0, 0, 0, 0.5)" },
  {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "23.04px",
    height: "36.48px",
    background: "var(--token-Z0_zV_5cZ)",
    color: "var(--token-BbHXrkbx7)",
    borderRadius: "4px",
    fontFamily: '"Fragment Mono", "Fragment Mono Placeholder", monospace',
    fontWeight: "400",
    fontStyle: "normal",
    fontSize: "32px",
    lineHeight: "1",
    overflow: "hidden",
    fontVariantNumeric: "tabular-nums",
  },
  {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "21.599999999999998px",
    height: "34.199999999999996px",
    background: "var(--token-Z0_zV_5cZ)",
    color: "var(--token-BbHXrkbx7)",
    borderRadius: "4px",
    fontFamily: '"Fragment Mono", "Fragment Mono Placeholder", monospace',
    fontWeight: "400",
    fontStyle: "normal",
    fontSize: "30px",
    lineHeight: "1",
    overflow: "hidden",
    fontVariantNumeric: "tabular-nums",
  },
  { "--framer-text-color": "var(--token-nvKwwdgVb)" },
  { width: "12px" },
  { width: "9.6px" },
  { width: "9px" },
  {
    height: "100%",
    width: "100%",
    position: "relative",
    overflow: "hidden",
    background: "rgba(0, 0, 0, 0)",
    borderRadius: "0",
  },
  {
    position: "absolute",
    inset: "0",
    maskImage: "linear-gradient(90deg, transparent, #000 140px, #000 calc(100% - 140px), transparent)",
    WebkitMaskImage: "linear-gradient(90deg, transparent, #000 140px, #000 calc(100% - 140px), transparent)",
  },
  { position: "absolute", inset: "0", overflow: "hidden", cursor: "grab", touchAction: "pan-y" },
  {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "32px",
    height: "100%",
    paddingRight: "32px",
  },
  {
    position: "absolute",
    inset: "0",
    maskImage: "linear-gradient(90deg, transparent, #000 80px, #000 calc(100% - 80px), transparent)",
    WebkitMaskImage: "linear-gradient(90deg, transparent, #000 80px, #000 calc(100% - 80px), transparent)",
  },
  {
    position: "absolute",
    inset: "0",
    maskImage: "linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 40px), transparent)",
    WebkitMaskImage: "linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 40px), transparent)",
  },
] as React.CSSProperties[];
export default function Proof() {
  return (
    <div className="framer-1971s6c" data-border="true" data-framer-name="Section/Proof">
      <div className="framer-1ngsbs8" data-framer-name="Container">
        <div className="framer-1k4qwhv" data-border="true" data-framer-name="Head">
          <div className="framer-7wmq10" data-framer-name="Heading">
            <div
              className="framer-lugqh9"
              data-framer-name="Label"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1rfgr9n"
                data-styles-preset="jYnCNTOGW"
                dir="auto"
              ></p>
              <p className="framer-text framer-styles-preset-1rfgr9n" data-styles-preset="jYnCNTOGW" dir="auto">
                <span style={styles[15]} className="framer-text">
                  {"10  "}
                </span>
                <span style={styles[16]} className="framer-text">
                  {"Proof"}
                </span>
              </p>
            </div>
            <div
              className="framer-hau0ld"
              data-framer-name="Title"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <h2
                className="framer-text framer-styles-preset-1b51ddj"
                data-styles-preset="xdIWsXx6I"
                dir="auto"
                style={styles[15]}
              >
                <span style={styles[15]} className="framer-text">
                  {"Numbers we answer for."}
                </span>
              </h2>
            </div>
          </div>
          <div className="framer-134ibsj" data-framer-name="Aside">
            <div
              className="framer-nmx6pq"
              data-framer-name="Body"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-5b3q04"
                data-styles-preset="h3Qad015b"
                dir="auto"
                style={styles[16]}
              >
                <span style={styles[16]} className="framer-text">
                  {
                    "Counted every quarter and pinned to the dispatch board in Mangalore, where the planners can see them."
                  }
                </span>
              </p>
            </div>
            <div
              className="framer-j6onem"
              data-framer-name="Note"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1wmeht3"
                data-styles-preset="un8o1XajL"
                dir="auto"
                style={styles[16]}
              >
                <span style={styles[16]} className="framer-text">
                  {"Sample figures for the demo company."}
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="framer-1qdlncr" data-framer-name="Dispatch Board">
          <div className="framer-4mveyv" data-border="true" data-framer-name="Board Head">
            <div className="framer-1rpijux" data-framer-name="Title">
              <div className="framer-m583pf" data-framer-name="Dot" style={styles[17]}></div>
              <div
                className="framer-8a3gpk"
                data-framer-name="Board"
                data-framer-component-type="RichTextContainer"
                style={styles[14]}
              >
                <p
                  className="framer-text framer-styles-preset-1rfgr9n"
                  data-styles-preset="jYnCNTOGW"
                  dir="auto"
                  style={styles[18]}
                >
                  <span style={styles[18]} className="framer-text">
                    {"Horizon Cargo board · Mangalore"}
                  </span>
                </p>
              </div>
            </div>
            <div className="framer-1nbdn5o" data-framer-name="Clock">
              <div
                className="framer-1kx5czp hidden-15sh8he"
                data-framer-name="Label"
                data-framer-component-type="RichTextContainer"
                style={styles[14]}
              >
                <p
                  className="framer-text framer-styles-preset-1wmeht3"
                  data-styles-preset="un8o1XajL"
                  dir="auto"
                  style={styles[19]}
                >
                  <span style={styles[19]} className="framer-text">
                    {"Local time"}
                  </span>
                </p>
              </div>
              <div
                className="framer-1nuz21p"
                data-framer-name="Time"
                data-framer-component-type="RichTextContainer"
                style={styles[14]}
              >
                <p
                  className="framer-text framer-styles-preset-1wmeht3"
                  data-styles-preset="un8o1XajL"
                  dir="auto"
                  style={styles[18]}
                >
                  <span style={styles[18]} className="framer-text">
                    {"14:32"}
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="framer-f5t31b hidden-18ydk01 hidden-15sh8he" data-framer-name="Columns">
            <div
              className="framer-1uecc1"
              data-framer-name="Code"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1rfgr9n"
                data-styles-preset="jYnCNTOGW"
                dir="auto"
                style={styles[19]}
              >
                <span style={styles[19]} className="framer-text">
                  {"Code"}
                </span>
              </p>
            </div>
            <div
              className="framer-18nzop3"
              data-framer-name="Description"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1rfgr9n"
                data-styles-preset="jYnCNTOGW"
                dir="auto"
                style={styles[19]}
              >
                <span style={styles[19]} className="framer-text">
                  {"Description"}
                </span>
              </p>
            </div>
            <div
              className="framer-1dhs33m"
              data-framer-name="Figure"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1rfgr9n"
                data-styles-preset="jYnCNTOGW"
                dir="auto"
                style={styles[19]}
              >
                <span style={styles[19]} className="framer-text">
                  {"Figure"}
                </span>
              </p>
            </div>
            <div
              className="framer-106zm6m"
              data-framer-name="Status"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1rfgr9n"
                data-styles-preset="jYnCNTOGW"
                dir="auto"
                style={styles[19]}
              >
                <span style={styles[19]} className="framer-text">
                  {"Status"}
                </span>
              </p>
            </div>
          </div>
          <div className="framer-1xxst3x" data-border="true" data-framer-name="Row HC-01">
            <div
              className="framer-11s9sc7"
              data-framer-name="Code"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1wmeht3"
                data-styles-preset="un8o1XajL"
                dir="auto"
                style={styles[19]}
              >
                <span style={styles[19]} className="framer-text">
                  {"HC-01"}
                </span>
              </p>
            </div>
            <div
              className="framer-bfeut4"
              data-framer-name="Description"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1uynzyy"
                data-styles-preset="B9Y8CozDp"
                dir="auto"
                style={styles[18]}
              >
                <span style={styles[18]} className="framer-text">
                  {"Countries on our lanes"}
                </span>
              </p>
            </div>
            <div className="framer-nfcvh2" data-framer-name="Figure">
              <div className="framer-jrt4a5-container" data-framer-name="Split Flap">
                <div className="ssr-variant hidden-18ydk01 hidden-15sh8he">
                  <div role="img" aria-label="42" style={styles[20]}>
                    <span aria-hidden="true" style={styles[21]}>
                      {"4"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"2"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
                <div className="ssr-variant hidden-182hhxu hidden-15sh8he hidden-72rtr7">
                  <div role="img" aria-label="42" style={styles[20]}>
                    <span aria-hidden="true" style={styles[23]}>
                      {"4"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"2"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
                <div className="ssr-variant hidden-182hhxu hidden-18ydk01 hidden-72rtr7">
                  <div role="img" aria-label="42" style={styles[20]}>
                    <span aria-hidden="true" style={styles[24]}>
                      {"4"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"2"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-19chu6l hidden-18ydk01" data-framer-name="Status">
              <div className="framer-gjslqw" data-framer-name="Dot"></div>
              <div
                className="framer-1dynv99"
                data-framer-name="Label"
                data-framer-component-type="RichTextContainer"
                style={styles[14]}
              >
                <p
                  className="framer-text framer-styles-preset-1rfgr9n"
                  data-styles-preset="jYnCNTOGW"
                  dir="auto"
                  style={styles[25]}
                >
                  <span style={styles[25]} className="framer-text">
                    {"Active"}
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="framer-1a9sdxj" data-border="true" data-framer-name="Row HC-02">
            <div
              className="framer-g5jhqr"
              data-framer-name="Code"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1wmeht3"
                data-styles-preset="un8o1XajL"
                dir="auto"
                style={styles[19]}
              >
                <span style={styles[19]} className="framer-text">
                  {"HC-02"}
                </span>
              </p>
            </div>
            <div
              className="framer-1uwy9fq"
              data-framer-name="Description"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1uynzyy"
                data-styles-preset="B9Y8CozDp"
                dir="auto"
                style={styles[18]}
              >
                <span style={styles[18]} className="framer-text">
                  {"On-time delivery, 2025"}
                </span>
              </p>
            </div>
            <div className="framer-11kjg25" data-framer-name="Figure">
              <div className="framer-1uvjtwm-container" data-framer-name="Split Flap">
                <div className="ssr-variant hidden-18ydk01 hidden-15sh8he">
                  <div role="img" aria-label="98.6%" style={styles[20]}>
                    <span aria-hidden="true" style={styles[21]}>
                      {"9"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"8"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"."}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"6"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"%"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
                <div className="ssr-variant hidden-182hhxu hidden-15sh8he hidden-72rtr7">
                  <div role="img" aria-label="98.6%" style={styles[20]}>
                    <span aria-hidden="true" style={styles[23]}>
                      {"9"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"8"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"."}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"6"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"%"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
                <div className="ssr-variant hidden-182hhxu hidden-18ydk01 hidden-72rtr7">
                  <div role="img" aria-label="98.6%" style={styles[20]}>
                    <span aria-hidden="true" style={styles[24]}>
                      {"9"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"8"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"."}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"6"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"%"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-k3g5v2 hidden-18ydk01" data-framer-name="Status">
              <div className="framer-a1wkby" data-framer-name="Dot"></div>
              <div
                className="framer-1ngfg9l"
                data-framer-name="Label"
                data-framer-component-type="RichTextContainer"
                style={styles[14]}
              >
                <p
                  className="framer-text framer-styles-preset-1rfgr9n"
                  data-styles-preset="jYnCNTOGW"
                  dir="auto"
                  style={styles[25]}
                >
                  <span style={styles[25]} className="framer-text">
                    {"On time"}
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="framer-i3i08x" data-border="true" data-framer-name="Row HC-03">
            <div
              className="framer-l78pqi"
              data-framer-name="Code"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1wmeht3"
                data-styles-preset="un8o1XajL"
                dir="auto"
                style={styles[19]}
              >
                <span style={styles[19]} className="framer-text">
                  {"HC-03"}
                </span>
              </p>
            </div>
            <div
              className="framer-1onwqjh"
              data-framer-name="Description"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1uynzyy"
                data-styles-preset="B9Y8CozDp"
                dir="auto"
                style={styles[18]}
              >
                <span style={styles[18]} className="framer-text">
                  {"Warehouse space"}
                </span>
              </p>
            </div>
            <div className="framer-5l6fqd" data-framer-name="Figure">
              <div className="framer-7tus6i-container" data-framer-name="Split Flap">
                <div className="ssr-variant hidden-18ydk01 hidden-15sh8he">
                  <div role="img" aria-label="120,000 m²" style={styles[20]}>
                    <span aria-hidden="true" style={styles[21]}>
                      {"1"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"2"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {","}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span style={styles[26]}></span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"m"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"²"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
                <div className="ssr-variant hidden-182hhxu hidden-15sh8he hidden-72rtr7">
                  <div role="img" aria-label="120,000 m²" style={styles[20]}>
                    <span aria-hidden="true" style={styles[23]}>
                      {"1"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"2"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {","}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span style={styles[27]}></span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"m"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"²"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
                <div className="ssr-variant hidden-182hhxu hidden-18ydk01 hidden-72rtr7">
                  <div role="img" aria-label="120,000 m²" style={styles[20]}>
                    <span aria-hidden="true" style={styles[24]}>
                      {"1"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"2"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {","}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"0"}
                      <span style={styles[22]}></span>
                    </span>
                    <span style={styles[28]}></span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"m"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"²"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-18wc0ol hidden-18ydk01" data-framer-name="Status">
              <div className="framer-589vqd" data-framer-name="Dot"></div>
              <div
                className="framer-1u8v3mz"
                data-framer-name="Label"
                data-framer-component-type="RichTextContainer"
                style={styles[14]}
              >
                <p
                  className="framer-text framer-styles-preset-1rfgr9n"
                  data-styles-preset="jYnCNTOGW"
                  dir="auto"
                  style={styles[25]}
                >
                  <span style={styles[25]} className="framer-text">
                    {"Open"}
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="framer-1706ruy" data-border="true" data-framer-name="Row HC-04">
            <div
              className="framer-1gri5bk"
              data-framer-name="Code"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1wmeht3"
                data-styles-preset="un8o1XajL"
                dir="auto"
                style={styles[19]}
              >
                <span style={styles[19]} className="framer-text">
                  {"HC-04"}
                </span>
              </p>
            </div>
            <div
              className="framer-aw0na1"
              data-framer-name="Description"
              data-framer-component-type="RichTextContainer"
              style={styles[14]}
            >
              <p
                className="framer-text framer-styles-preset-1uynzyy"
                data-styles-preset="B9Y8CozDp"
                dir="auto"
                style={styles[18]}
              >
                <span style={styles[18]} className="framer-text">
                  {"Dispatch, staffed by people"}
                </span>
              </p>
            </div>
            <div className="framer-1k0o4ne" data-framer-name="Figure">
              <div className="framer-1xq5y5v-container" data-framer-name="Split Flap">
                <div className="ssr-variant hidden-18ydk01 hidden-15sh8he">
                  <div role="img" aria-label="24/7" style={styles[20]}>
                    <span aria-hidden="true" style={styles[21]}>
                      {"2"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"4"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"/"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[21]}>
                      {"7"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
                <div className="ssr-variant hidden-182hhxu hidden-15sh8he hidden-72rtr7">
                  <div role="img" aria-label="24/7" style={styles[20]}>
                    <span aria-hidden="true" style={styles[23]}>
                      {"2"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"4"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"/"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[23]}>
                      {"7"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
                <div className="ssr-variant hidden-182hhxu hidden-18ydk01 hidden-72rtr7">
                  <div role="img" aria-label="24/7" style={styles[20]}>
                    <span aria-hidden="true" style={styles[24]}>
                      {"2"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"4"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"/"}
                      <span style={styles[22]}></span>
                    </span>
                    <span aria-hidden="true" style={styles[24]}>
                      {"7"}
                      <span style={styles[22]}></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-q5kfz0 hidden-18ydk01" data-framer-name="Status">
              <div className="framer-vjfgi6" data-framer-name="Dot"></div>
              <div
                className="framer-eyw54q"
                data-framer-name="Label"
                data-framer-component-type="RichTextContainer"
                style={styles[14]}
              >
                <p
                  className="framer-text framer-styles-preset-1rfgr9n"
                  data-styles-preset="jYnCNTOGW"
                  dir="auto"
                  style={styles[25]}
                >
                  <span style={styles[25]} className="framer-text">
                    {"Staffed"}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="framer-shxk9d" data-framer-name="Shippers">
          <div
            className="framer-464sg5"
            data-framer-name="Label"
            data-framer-component-type="RichTextContainer"
            style={styles[14]}
          >
            <p
              className="framer-text framer-styles-preset-1rfgr9n"
              data-styles-preset="jYnCNTOGW"
              dir="auto"
              style={styles[16]}
            >
              <span style={styles[16]} className="framer-text">
                {"Some of the 600 shippers on the board"}
              </span>
            </p>
          </div>
          <div className="framer-rl9txd-container" data-framer-name="Logo Stage">
            <div className="ssr-variant hidden-18ydk01 hidden-15sh8he">
              <div className="logo-stage-0ejroe" style={styles[29]}>
                <div style={styles[30]}>
                  <div style={styles[31]}>
                    <div style={styles[32]} data-ticker="">
                      {Array.from({ length: 3 }, (_, copy) => (
                        <Fragment key={copy}>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-28yx73-container" data-framer-name="Marquee / VERANDEL">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-1ggk94u"
                                  data-framer-name="Verandel"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[4]}>
                                      <span className="framer-text" style={styles[5]}>
                                        {"VERANDEL"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-15l3hhs-container" data-framer-name="Marquee / Kestrin">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-9wfghr"
                                  data-framer-name="Kestrin"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[6]}>
                                      <span className="framer-text" style={styles[7]}>
                                        {"Kestrin"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div
                                className="framer-noldeq-container"
                                data-framer-name="Marquee / Moorgate & Fell"
                              >
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-s7ljse"
                                  data-framer-name="Moorgate"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[8]}>
                                      <span className="framer-text" style={styles[9]}>
                                        {"Moorgate & Fell"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-11fpb6g-container" data-framer-name="Marquee / OSTREN">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-ulp9hq"
                                  data-framer-name="Ostren"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[10]}>
                                      <span className="framer-text" style={styles[11]}>
                                        {"OSTREN"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-124yvbu-container" data-framer-name="Marquee / lumen & tide">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-147v9i1"
                                  data-framer-name="Lumen"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[12]}>
                                      <span className="framer-text" style={styles[13]}>
                                        {"lumen & tide"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-182hhxu hidden-15sh8he hidden-72rtr7">
              <div className="logo-stage-id9gpz" style={styles[29]}>
                <div style={styles[33]}>
                  <div style={styles[31]}>
                    <div style={styles[32]} data-ticker="">
                      {Array.from({ length: 3 }, (_, copy) => (
                        <Fragment key={copy}>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-28yx73-container" data-framer-name="Marquee / VERANDEL">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-1ggk94u"
                                  data-framer-name="Verandel"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[4]}>
                                      <span className="framer-text" style={styles[5]}>
                                        {"VERANDEL"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-15l3hhs-container" data-framer-name="Marquee / Kestrin">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-9wfghr"
                                  data-framer-name="Kestrin"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[6]}>
                                      <span className="framer-text" style={styles[7]}>
                                        {"Kestrin"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div
                                className="framer-noldeq-container"
                                data-framer-name="Marquee / Moorgate & Fell"
                              >
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-s7ljse"
                                  data-framer-name="Moorgate"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[8]}>
                                      <span className="framer-text" style={styles[9]}>
                                        {"Moorgate & Fell"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-11fpb6g-container" data-framer-name="Marquee / OSTREN">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-ulp9hq"
                                  data-framer-name="Ostren"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[10]}>
                                      <span className="framer-text" style={styles[11]}>
                                        {"OSTREN"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-124yvbu-container" data-framer-name="Marquee / lumen & tide">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-147v9i1"
                                  data-framer-name="Lumen"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[12]}>
                                      <span className="framer-text" style={styles[13]}>
                                        {"lumen & tide"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-182hhxu hidden-18ydk01 hidden-72rtr7">
              <div className="logo-stage-erz0zu" style={styles[29]}>
                <div style={styles[34]}>
                  <div style={styles[31]}>
                    <div style={styles[32]} data-ticker="">
                      {Array.from({ length: 3 }, (_, copy) => (
                        <Fragment key={copy}>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-28yx73-container" data-framer-name="Marquee / VERANDEL">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-1ggk94u"
                                  data-framer-name="Verandel"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[4]}>
                                      <span className="framer-text" style={styles[5]}>
                                        {"VERANDEL"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-15l3hhs-container" data-framer-name="Marquee / Kestrin">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-9wfghr"
                                  data-framer-name="Kestrin"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[6]}>
                                      <span className="framer-text" style={styles[7]}>
                                        {"Kestrin"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div
                                className="framer-noldeq-container"
                                data-framer-name="Marquee / Moorgate & Fell"
                              >
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-s7ljse"
                                  data-framer-name="Moorgate"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[8]}>
                                      <span className="framer-text" style={styles[9]}>
                                        {"Moorgate & Fell"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-11fpb6g-container" data-framer-name="Marquee / OSTREN">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-ulp9hq"
                                  data-framer-name="Ostren"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[10]}>
                                      <span className="framer-text" style={styles[11]}>
                                        {"OSTREN"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div style={styles[0]}>
                            <div className="ls-item" style={styles[1]}>
                              <div className="framer-124yvbu-container" data-framer-name="Marquee / lumen & tide">
                                <div
                                  className="framer-oSzua framer-1ggk94u framer-v-147v9i1"
                                  data-framer-name="Lumen"
                                  style={styles[2]}
                                >
                                  <div
                                    className="framer-1pjza0c"
                                    data-framer-name="Wordmark"
                                    data-framer-component-type="RichTextContainer"
                                    style={styles[3]}
                                  >
                                    <p dir="auto" className="framer-text" style={styles[12]}>
                                      <span className="framer-text" style={styles[13]}>
                                        {"lumen & tide"}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
