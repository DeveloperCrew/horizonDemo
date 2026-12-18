const services = [
  {
    url: "/services/road-freight",
    imageHeight: "1500",
    photo: "/images/tzXRKJ1wezGCVItnsRw8qKPG0E.jpg",
    alt: "Road Freight: freight handled by Horizon Cargo",
    number: "01",
    name: "Road Freight",
    mode: "Road",
    duration: "1 to 5 days in India",
  },
  {
    url: "/services/ocean-freight",
    imageHeight: "1500",
    photo: "/images/SQyTXtpRjb9TkZUbwCdNx6Cl1k.jpg",
    alt: "Ocean Freight: freight handled by Horizon Cargo",
    number: "02",
    name: "Ocean Freight",
    mode: "Ocean",
    duration: "18 to 35 days port to port",
  },
  {
    url: "/services/air-freight",
    imageHeight: "1125",
    photo: "/images/FYH9Y7SHgK4zURsihoMPk6mLI.jpg",
    alt: "Air Freight: freight handled by Horizon Cargo",
    number: "03",
    name: "Air Freight",
    mode: "Air",
    duration: "1 to 3 days",
  },
  {
    url: "/services/cold-chain",
    imageHeight: "1381",
    photo: "/images/ThqMXGlGZr7CYZKgIet1JUK0c8.jpg",
    alt: "Cold Chain: freight handled by Horizon Cargo",
    number: "04",
    name: "Cold Chain",
    mode: "Road",
    duration: "2 to 5 days",
  },
  {
    url: "/services/warehousing",
    imageHeight: "1333",
    photo: "/images/347ugr7T7PXOpSCy2QkKN0eqZQw.jpg",
    alt: "Warehousing: freight handled by Horizon Cargo",
    number: "05",
    name: "Warehousing",
    mode: "Warehousing",
    duration: "Same-day put-away",
  },
  {
    url: "/services/customs-brokerage",
    imageHeight: "1125",
    photo: "/images/tkmGPoRMmF60YmxNfiaJPeouY1k.jpg",
    alt: "Customs Brokerage: freight handled by Horizon Cargo",
    number: "06",
    name: "Customs Brokerage",
    mode: "Customs",
    duration: "Same-day filing",
  },
  {
    url: "/services/cross-dock",
    imageHeight: "1333",
    photo: "/images/g2wkLAdEUN04s74uK2ZwYq6jVMQ.jpg",
    alt: "Cross-dock: freight handled by Horizon Cargo",
    number: "07",
    name: "Cross-dock",
    mode: "Warehousing",
    duration: "Under 24 hours",
  },
  {
    url: "/services/last-mile",
    imageHeight: "1125",
    photo: "/images/RyAj6E4KrXTqX6Ccz5fOPaUiuBg.jpg",
    alt: "Last Mile: freight handled by Horizon Cargo",
    number: "08",
    name: "Last Mile",
    mode: "Road",
    duration: "Next working day",
  },
];
const styles = [
  {
    "--border-bottom-width": "1px",
    "--border-color": "var(--token-OL1GIJdD0)",
    "--border-left-width": "0px",
    "--border-right-width": "0px",
    "--border-style": "solid",
    "--border-top-width": "0px",
    backgroundColor: "rgba(0, 0, 0, 0)",
    width: "100%",
  },
  {
    "--border-bottom-width": "6px",
    "--border-color": "var(--token-BbHXrkbx7)",
    "--border-left-width": "6px",
    "--border-right-width": "6px",
    "--border-style": "solid",
    "--border-top-width": "6px",
    borderBottomLeftRadius: "3px",
    borderBottomRightRadius: "3px",
    borderTopLeftRadius: "3px",
    borderTopRightRadius: "3px",
    boxShadow: "0px 18px 40px 0px rgba(0, 0, 0, 0.35)",
    opacity: "0",
    transform: "scale(0.7) rotate(-3deg)",
  },
  {
    position: "absolute",
    borderRadius: "inherit",
    cornerShape: "inherit",
    top: "0",
    right: "0",
    bottom: "0",
    left: "0",
  },
  {
    display: "block",
    width: "100%",
    height: "100%",
    borderRadius: "inherit",
    cornerShape: "inherit",
    objectPosition: "center",
    objectFit: "cover",
  },
  {
    "--extracted-1w3ko1f": "var(--token-goq0ZbVKM)",
    "--extracted-r6o4lv": "var(--token-goq0ZbVKM)",
    transform: "none",
  },
  { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-goq0ZbVKM))" },
  { "--framer-text-color": "var(--extracted-1w3ko1f, var(--token-goq0ZbVKM))" },
  {
    "--extracted-1k2zljd": "var(--token-BbHXrkbx7)",
    "--extracted-a0htzi": "var(--token-BbHXrkbx7)",
    transform: "none",
  },
  { "--framer-text-color": "var(--extracted-a0htzi, var(--token-BbHXrkbx7))" },
  { "--framer-text-color": "var(--extracted-1k2zljd, var(--token-BbHXrkbx7))" },
  {
    "--extracted-1w3ko1f": "var(--token-BbHXrkbx7)",
    "--extracted-r6o4lv": "var(--token-BbHXrkbx7)",
    transform: "none",
  },
  { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-BbHXrkbx7))" },
  { "--framer-text-color": "var(--extracted-1w3ko1f, var(--token-BbHXrkbx7))" },
  {
    "--border-bottom-width": "1px",
    "--border-color": "var(--token-OL1GIJdD0)",
    "--border-left-width": "1px",
    "--border-right-width": "1px",
    "--border-style": "solid",
    "--border-top-width": "1px",
    backgroundColor: "rgba(0, 0, 0, 0)",
    borderBottomLeftRadius: "50%",
    borderBottomRightRadius: "50%",
    borderTopLeftRadius: "50%",
    borderTopRightRadius: "50%",
  },
  {
    "--1m6trwb": "0",
    "--21h8s6": "var(--token-BbHXrkbx7)",
    "--pgex8v": "1.75",
    transform: "none",
  },
  { transform: "none" },
  { "--framer-text-color": "var(--token-nvKwwdgVb)" },
  { "--framer-text-color": "var(--token-goq0ZbVKM)" },
  { "--framer-text-color": "var(--token-BbHXrkbx7)" },
  {
    "--border-bottom-width": "1px",
    "--border-color": "var(--token-BbHXrkbx7)",
    "--border-left-width": "1px",
    "--border-right-width": "1px",
    "--border-style": "solid",
    "--border-top-width": "1px",
    borderBottomLeftRadius: "999px",
    borderBottomRightRadius: "999px",
    borderTopLeftRadius: "999px",
    borderTopRightRadius: "999px",
    transform: "none",
  },
  {
    "--1m6trwb": "0",
    "--21h8s6": "var(--token-BbHXrkbx7)",
    "--pgex8v": "1.75",
  },
] as React.CSSProperties[];
export default function Services() {
  return (
    <section
      className="framer-ykmlzz"
      data-framer-name="Section/Services"
      id="services"
    >
      <div className="framer-knckq9" data-framer-name="Container">
        <div
          className="framer-zk4hsm"
          data-border="true"
          data-framer-name="Copy"
        >
          <div className="framer-15m8sqp" data-framer-name="Heading">
            <div
              className="framer-blclmn"
              data-framer-name="Label"
              data-framer-component-type="RichTextContainer"
              style={styles[15]}
            >
              <p
                className="framer-text framer-styles-preset-1rfgr9n"
                data-styles-preset="jYnCNTOGW"
                dir="auto"
              ></p>
              <p
                className="framer-text framer-styles-preset-1rfgr9n"
                data-styles-preset="jYnCNTOGW"
                dir="auto"
              >
                <span style={styles[16]} className="framer-text">
                  {"08  "}
                </span>
                <span style={styles[17]} className="framer-text">
                  {"Services"}
                </span>
              </p>
            </div>
            <div
              className="framer-1w33jut"
              data-framer-name="Title"
              data-framer-component-type="RichTextContainer"
              style={styles[15]}
            >
              <h2
                className="framer-text framer-styles-preset-1b51ddj"
                data-styles-preset="xdIWsXx6I"
                dir="auto"
                style={styles[18]}
              >
                <span style={styles[18]} className="framer-text">
                  {"Eight ways to move it."}
                </span>
              </h2>
            </div>
          </div>
          <div className="framer-njq7qm" data-framer-name="Aside">
            <div
              className="framer-1er3mr"
              data-framer-name="Body"
              data-framer-component-type="RichTextContainer"
              style={styles[15]}
            >
              <p
                className="framer-text framer-styles-preset-5b3q04"
                data-styles-preset="h3Qad015b"
                dir="auto"
                style={styles[18]}
              >
                <span style={styles[18]} className="framer-text">
                  {
                    "Each service has its own page with transit times, paperwork and the name of the planner who runs it."
                  }
                </span>
              </p>
            </div>
            <div className="ssr-variant">
              <div
                className="framer-1cemym8-container"
                data-framer-name="Btn All services"
              >
                <a
                  className="framer-g22Hy framer-ln4h1 framer-d0n8ru framer-v-3tkmyk framer-127gcxg"
                  data-framer-name="On dark"
                  href="/services"
                  tabIndex={0}
                >
                  <div
                    className="framer-179uivf"
                    data-border="true"
                    data-framer-name="Surface"
                    style={styles[19]}
                  >
                    <div
                      className="framer-qkimvm"
                      data-framer-name="Label"
                      data-framer-component-type="RichTextContainer"
                      style={styles[10]}
                    >
                      <p
                        className="framer-text framer-styles-preset-cuthoa"
                        data-styles-preset="ox76h4FUo"
                        dir="auto"
                        style={styles[11]}
                      >
                        <span className="framer-text" style={styles[12]}>
                          {"All services"}
                        </span>
                      </p>
                    </div>
                    <svg
                      data-framer-name="Arrow"
                      className="framer-XkIxc framer-k16ip3"
                      role="presentation"
                      viewBox="0 0 24 24"
                      style={styles[20]}
                    >
                      <use href="#388653749"></use>
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="framer-mv9vo3 hidden-18ydk01 hidden-15sh8he"
          data-border="true"
          data-framer-name="Columns"
        >
          <div
            className="framer-1xpjwf7"
            data-framer-name="No."
            data-framer-component-type="RichTextContainer"
            style={styles[15]}
          >
            <p
              className="framer-text framer-styles-preset-1rfgr9n"
              data-styles-preset="jYnCNTOGW"
              dir="auto"
              style={styles[17]}
            >
              <span style={styles[17]} className="framer-text">
                {"No."}
              </span>
            </p>
          </div>
          <div
            className="framer-113fvir"
            data-framer-name="Service"
            data-framer-component-type="RichTextContainer"
            style={styles[15]}
          >
            <p
              className="framer-text framer-styles-preset-1rfgr9n"
              data-styles-preset="jYnCNTOGW"
              dir="auto"
              style={styles[17]}
            >
              <span style={styles[17]} className="framer-text">
                {"Service"}
              </span>
            </p>
          </div>
          <div
            className="framer-1kxwzyr"
            data-framer-name="Mode"
            data-framer-component-type="RichTextContainer"
            style={styles[15]}
          >
            <p
              className="framer-text framer-styles-preset-1rfgr9n"
              data-styles-preset="jYnCNTOGW"
              dir="auto"
              style={styles[17]}
            >
              <span style={styles[17]} className="framer-text">
                {"Mode"}
              </span>
            </p>
          </div>
          <div
            className="framer-4qcbzp"
            data-framer-name="Door to door"
            data-framer-component-type="RichTextContainer"
            style={styles[15]}
          >
            <p
              className="framer-text framer-styles-preset-1rfgr9n"
              data-styles-preset="jYnCNTOGW"
              dir="auto"
              style={styles[17]}
            >
              <span style={styles[17]} className="framer-text">
                {"Door to door"}
              </span>
            </p>
          </div>
          <div
            className="framer-1l7yeut"
            data-framer-name="Spacer"
            data-framer-component-type="RichTextContainer"
            style={styles[15]}
          >
            <p
              className="framer-text framer-styles-preset-1rfgr9n"
              data-styles-preset="jYnCNTOGW"
              dir="auto"
              style={styles[17]}
            >
              <span style={styles[17]} className="framer-text">
                {" "}
              </span>
            </p>
          </div>
        </div>
        <div
          className="framer-1rgfg5d"
          data-framer-name="Grid"
          id="services-grid"
        >
          {services.map((item, index) => (
            <div
              key={index}
              className="framer-1222grp"
              data-framer-name="Service"
              data-reveal="scroll"
            >
              <div className="ssr-variant hidden-18ydk01 hidden-15sh8he">
                <div
                  className="framer-111smxz-container"
                  data-framer-name="Service Row"
                >
                  <a
                    className="framer-boOra framer-YtXxx framer-8N8yo framer-3nAey framer-SwWyj framer-6g3rvh framer-v-6g3rvh framer-cu37bp"
                    data-border="true"
                    data-framer-name="Default"
                    href={item.url}
                    style={styles[0]}
                  >
                    <div
                      className="framer-ry1m3a"
                      data-border="true"
                      data-framer-name="Label Photo"
                      style={styles[1]}
                    >
                      <div
                        style={styles[2]}
                        data-framer-background-image-wrapper="true"
                      >
                        <img
                          decoding="async"
                          loading="lazy"
                          width="2000"
                          height={item.imageHeight}
                          src={item.photo}
                          alt={item.alt}
                          style={styles[3]}
                        />
                      </div>
                    </div>
                    <div
                      className="framer-8xs547"
                      data-framer-name="Number"
                      data-framer-component-type="RichTextContainer"
                      style={styles[4]}
                    >
                      <p
                        className="framer-text framer-styles-preset-1wmeht3"
                        data-styles-preset="un8o1XajL"
                        dir="auto"
                        style={styles[5]}
                      >
                        <span className="framer-text" style={styles[6]}>
                          {item.number}
                        </span>
                      </p>
                    </div>
                    <div
                      className="framer-a78vu4"
                      data-framer-name="Title"
                      data-framer-component-type="RichTextContainer"
                      style={styles[7]}
                    >
                      <h3
                        className="framer-text framer-styles-preset-129q5gl"
                        data-styles-preset="pXQCrD4HN"
                        dir="auto"
                        style={styles[8]}
                      >
                        <span className="framer-text" style={styles[9]}>
                          {item.name}
                        </span>
                      </h3>
                    </div>
                    <div
                      className="framer-42c8f7"
                      data-framer-name="Mode"
                      data-framer-component-type="RichTextContainer"
                      style={styles[4]}
                    >
                      <p
                        className="framer-text framer-styles-preset-1rfgr9n"
                        data-styles-preset="jYnCNTOGW"
                        dir="auto"
                        style={styles[5]}
                      >
                        <span className="framer-text" style={styles[6]}>
                          {item.mode}
                        </span>
                      </p>
                    </div>
                    <div
                      className="framer-1co2wtw"
                      data-framer-name="Transit"
                      data-framer-component-type="RichTextContainer"
                      style={styles[10]}
                    >
                      <p
                        className="framer-text framer-styles-preset-1wmeht3"
                        data-styles-preset="un8o1XajL"
                        dir="auto"
                        style={styles[11]}
                      >
                        <span className="framer-text" style={styles[12]}>
                          {item.duration}
                        </span>
                      </p>
                    </div>
                    <div
                      className="framer-1nb93hg"
                      data-border="true"
                      data-framer-name="Arrow"
                      style={styles[13]}
                    >
                      <svg
                        data-framer-name="Icon"
                        className="framer-mbPBj framer-hgs5jx"
                        role="presentation"
                        viewBox="0 0 24 24"
                        style={styles[14]}
                      >
                        <use href="#3642559178"></use>
                      </svg>
                    </div>
                  </a>
                </div>
              </div>
              <div className="ssr-variant hidden-182hhxu hidden-72rtr7">
                <div
                  className="framer-111smxz-container"
                  data-framer-name="Service Row"
                >
                  <a
                    className="framer-boOra framer-YtXxx framer-8N8yo framer-3nAey framer-SwWyj framer-6g3rvh framer-v-15289jw framer-cu37bp"
                    data-border="true"
                    data-framer-name="Compact"
                    href={item.url}
                    style={styles[0]}
                  >
                    <div
                      className="framer-8xs547"
                      data-framer-name="Number"
                      data-framer-component-type="RichTextContainer"
                      style={styles[4]}
                    >
                      <p
                        className="framer-text framer-styles-preset-1wmeht3"
                        data-styles-preset="un8o1XajL"
                        dir="auto"
                        style={styles[5]}
                      >
                        <span className="framer-text" style={styles[6]}>
                          {item.number}
                        </span>
                      </p>
                    </div>
                    <div
                      className="framer-a78vu4"
                      data-framer-name="Title"
                      data-framer-component-type="RichTextContainer"
                      style={styles[7]}
                    >
                      <h3
                        className="framer-text framer-styles-preset-129q5gl"
                        data-styles-preset="pXQCrD4HN"
                        dir="auto"
                        style={styles[8]}
                      >
                        <span className="framer-text" style={styles[9]}>
                          {item.name}
                        </span>
                      </h3>
                    </div>
                    <div
                      className="framer-1co2wtw"
                      data-framer-name="Transit"
                      data-framer-component-type="RichTextContainer"
                      style={styles[10]}
                    >
                      <p
                        className="framer-text framer-styles-preset-1wmeht3"
                        data-styles-preset="un8o1XajL"
                        dir="auto"
                        style={styles[11]}
                      >
                        <span className="framer-text" style={styles[12]}>
                          {item.duration}
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
