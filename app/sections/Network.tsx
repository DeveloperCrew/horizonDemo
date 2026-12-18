import { widgets } from "../widgets/content";
import HubGlobe from "../widgets/HubGlobe";

const styles = [
  { transform: "none" },
  { "--framer-text-color": "var(--token-nvKwwdgVb)" },
  { "--framer-text-color": "var(--token-goq0ZbVKM)" },
  { "--framer-text-color": "var(--token-BbHXrkbx7)" },
] as React.CSSProperties[];
export default function Network() {
  return (
    <section className="framer-16k844" data-framer-name="Section/Network" id="network">
      <div className="framer-axbvz8" data-framer-name="Container">
        <div className="framer-17y1x2v" data-border="true" data-framer-name="Head">
          <div className="framer-3bhqah" data-framer-name="Title">
            <div
              className="framer-qdrk6h"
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
                  {"11  "}
                </span>
                <span style={styles[2]} className="framer-text">
                  {"Network"}
                </span>
              </p>
            </div>
            <div
              className="framer-1jjaq9k"
              data-framer-name="Heading"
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
                  {"Six hubs. One timetable."}
                </span>
              </h2>
            </div>
          </div>
          <div className="framer-zr5el7" data-framer-name="Intro">
            <div
              className="framer-ldh1j9"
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
                    "Mangalore connects our routes to Dubai and Mombasa in the west, Singapore and Shanghai in the east, and Perth in Western Australia."
                  }
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="framer-ykf5hy-container" data-framer-name="Hub Globe">
          <HubGlobe {...widgets.hubs} />
        </div>
      </div>
    </section>
  );
}
