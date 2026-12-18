import { widgets } from "../widgets/content";
import IndustryPanels from "../widgets/IndustryPanels";

const styles = [
  { transform: "none" },
  { "--framer-text-color": "var(--token-R5lYEm_1M)" },
  { "--framer-text-color": "var(--token-i86iG7RM3)" },
] as React.CSSProperties[];
export default function Industries() {
  return (
    <div className="framer-191bb2" data-framer-name="Section/Industries">
      <div className="framer-12p2s83" data-framer-name="Container">
        <div className="framer-eqy9lh" data-border="true" data-framer-name="Head">
          <div className="framer-1nxtv69" data-framer-name="Heading">
            <div
              className="framer-12o0a6u"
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
                  {"12  "}
                </span>
                <span style={styles[2]} className="framer-text">
                  {"Industries"}
                </span>
              </p>
            </div>
            <div
              className="framer-fnjj9v"
              data-framer-name="Title"
              data-framer-component-type="RichTextContainer"
              style={styles[0]}
            >
              <h2
                className="framer-text framer-styles-preset-1b51ddj"
                data-styles-preset="xdIWsXx6I"
                dir="auto"
                style={styles[1]}
              >
                <span style={styles[1]} className="framer-text">
                  {"Plans built around how your sector ships."}
                </span>
              </h2>
            </div>
          </div>
          <div className="framer-orpilr" data-framer-name="Aside">
            <div
              className="framer-1fpm7gk"
              data-framer-name="Body"
              data-framer-component-type="RichTextContainer"
              style={styles[0]}
            >
              <p
                className="framer-text framer-styles-preset-5b3q04"
                data-styles-preset="h3Qad015b"
                dir="auto"
                style={styles[2]}
              >
                <span style={styles[2]} className="framer-text">
                  {
                    "Four sectors, four ways of planning. Open yours to see the lanes, the temperatures and the paperwork we take off your desk."
                  }
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="framer-1d5v6n9-container" data-framer-name="Industry Panels">
          <div className="ssr-variant hidden-18ydk01">
            <IndustryPanels {...widgets.sectors} panelHeight={640} />
          </div>
          <div className="ssr-variant hidden-182hhxu hidden-15sh8he hidden-72rtr7">
            <IndustryPanels {...widgets.sectors} panelHeight={600} />
          </div>
        </div>
      </div>
    </div>
  );
}
