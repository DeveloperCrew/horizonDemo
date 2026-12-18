import { widgets } from "../widgets/content";
import RouteTracker from "../widgets/RouteTracker";

const styles = [
  { transform: "none" },
  { "--framer-text-color": "var(--token-nvKwwdgVb)" },
  { "--framer-text-color": "var(--token-goq0ZbVKM)" },
  { "--framer-text-color": "var(--token-BbHXrkbx7)" },
  { "--framer-text-alignment": "left", "--framer-text-color": "var(--token-BbHXrkbx7)" },
  { "--framer-text-alignment": "left", "--framer-text-color": "var(--token-i86iG7RM3)" },
  { "--framer-text-color": "var(--token-i86iG7RM3)" },
  { width: "100%", position: "relative", display: "flex", flexDirection: "column", gap: "10px" },
  {
    position: "absolute",
    width: "1px",
    height: "1px",
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    whiteSpace: "nowrap",
  },
  {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    height: "56px",
    padding: "0 6px 0 18px",
    boxSizing: "border-box",
    borderRadius: "999px",
    background: "rgba(243, 242, 238, 0.06)",
    border: "1px solid rgba(243, 242, 238, 0.24)",
    boxShadow: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  },
  { flex: "none" },
  {
    fontFamily: '"Fragment Mono", "Fragment Mono Placeholder", monospace',
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    flex: "1",
    minWidth: "0",
    height: "100%",
    padding: "0",
    background: "transparent",
    border: "none",
    outline: "none",
    color: "var(--token-BbHXrkbx7)",
    fontSize: "13px",
  },
  {
    fontFamily: '"Fragment Mono", "Fragment Mono Placeholder", monospace',
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    flex: "none",
    height: "44px",
    padding: "0 18px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    borderRadius: "999px",
    border: "none",
    background: "var(--token-nvKwwdgVb)",
    color: "var(--token-R5lYEm_1M)",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
  },
  { display: "flex", alignItems: "center", gap: "10px", minHeight: "44px", paddingLeft: "18px" },
  {
    fontFamily: '"Fragment Mono", "Fragment Mono Placeholder", monospace',
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    fontSize: "12px",
    color: "var(--token-goq0ZbVKM)",
  },
  {
    fontFamily: '"Fragment Mono", "Fragment Mono Placeholder", monospace',
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    fontSize: "12px",
    height: "44px",
    padding: "0",
    border: "none",
    background: "transparent",
    color: "var(--token-BbHXrkbx7)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
  {
    height: "30px",
    padding: "0 12px",
    display: "flex",
    alignItems: "center",
    borderRadius: "999px",
    border: "1px dashed rgba(243, 242, 238, 0.24)",
  },
] as React.CSSProperties[];
export default function Tracking() {
  return (
    <section className="framer-1vekoza" data-framer-name="Section/Tracking" id="freight-run">
      <div className="framer-gbj56v" data-framer-name="Container">
        <div className="framer-13np8mf" data-border="true" data-framer-name="Head">
          <div className="framer-1gf8m3i" data-framer-name="Heading">
            <div
              className="framer-h8o5vl"
              data-framer-name="Label"
              data-framer-component-type="RichTextContainer"
              style={styles[0]}
            >
              <p
                className="framer-text framer-styles-preset-1rfgr9n"
                data-styles-preset="jYnCNTOGW"
                dir="auto"
              ></p>
              <p className="framer-text framer-styles-preset-1rfgr9n" data-styles-preset="jYnCNTOGW" dir="auto">
                <span style={styles[1]} className="framer-text">
                  {"09  "}
                </span>
                <span style={styles[2]} className="framer-text">
                  {"Tracking"}
                </span>
              </p>
            </div>
            <div
              className="framer-117p70r"
              data-framer-name="Title"
              data-framer-component-type="RichTextContainer"
              style={styles[0]}
            >
              <h2
                className="framer-text framer-styles-preset-1b51ddj"
                data-styles-preset="xdIWsXx6I"
                dir="auto"
                style={styles[3]}
              >
                <span style={styles[3]} className="framer-text">
                  {"Every load gets its own page."}
                </span>
              </h2>
            </div>
          </div>
          <div className="framer-53glwc" data-framer-name="Aside">
            <div className="ssr-variant hidden-18ydk01 hidden-15sh8he">
              <div
                className="framer-109a73i"
                data-framer-name="Sub"
                data-framer-component-type="RichTextContainer"
                style={styles[0]}
              >
                <p
                  className="framer-text framer-styles-preset-5b3q04"
                  data-styles-preset="h3Qad015b"
                  dir="auto"
                  style={styles[4]}
                >
                  <span style={styles[3]} className="framer-text">
                    {"Live status, ETA and proof of delivery, shared with anyone you send the link to."}
                  </span>
                </p>
              </div>
            </div>
            <div className="ssr-variant hidden-182hhxu hidden-72rtr7">
              <div
                className="framer-109a73i"
                data-framer-name="Sub"
                data-framer-component-type="RichTextContainer"
                style={styles[0]}
              >
                <p
                  className="framer-text framer-styles-preset-5b3q04"
                  data-styles-preset="h3Qad015b"
                  dir="auto"
                  style={styles[5]}
                >
                  <span style={styles[6]} className="framer-text">
                    {"Live status, ETA and proof of delivery, shared with anyone you send the link to."}
                  </span>
                </p>
              </div>
            </div>
            <div className="framer-17oip0k-container" data-framer-name="Track Field">
              <form role="search" noValidate style={styles[7]}>
                <label htmlFor=":Rdqchlalp:" style={styles[8]}>
                  {"Tracking number"}
                </label>
                <div style={styles[9]}>
                  <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" style={styles[10]}>
                    <rect x="0" y="0" width="2" height="14" fill="var(--token-goq0ZbVKM)"></rect>
                    <rect x="3" y="0" width="1" height="14" fill="var(--token-goq0ZbVKM)"></rect>
                    <rect x="5" y="0" width="1" height="14" fill="var(--token-goq0ZbVKM)"></rect>
                    <rect x="8" y="0" width="2" height="14" fill="var(--token-goq0ZbVKM)"></rect>
                    <rect x="11" y="0" width="1" height="14" fill="var(--token-goq0ZbVKM)"></rect>
                    <rect x="13" y="0" width="1" height="14" fill="var(--token-goq0ZbVKM)"></rect>
                    <rect x="16" y="0" width="2" height="14" fill="var(--token-goq0ZbVKM)"></rect>
                    <rect x="18" y="0" width="1" height="14" fill="var(--token-goq0ZbVKM)"></rect>
                  </svg>
                  <input
                    id=":Rdqchlalp:"
                    className="tfRdqchlalp"
                    placeholder="Tracking number"
                    autoComplete="off"
                    spellCheck="false"
                    aria-invalid="false"
                    style={styles[11]}
                  />
                  <button type="submit" style={styles[12]}>
                    {"Track"} <span aria-hidden="true">{"→"}</span>
                  </button>
                </div>
                <div style={styles[13]}>
                  <span style={styles[14]}>{"Try"}</span>
                  <button type="button" style={styles[15]}>
                    <span style={styles[16]}>{"HC-2611-0417"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="framer-t56ih9-container" data-framer-name="Route Tracker">
          <RouteTracker {...widgets.stops} />
        </div>
      </div>
    </section>
  );
}
