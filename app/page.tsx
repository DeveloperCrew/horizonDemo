import Header from "./sections/Header";
import Opening from "./sections/Opening";
import Introduction from "./sections/Introduction";
import Services from "./sections/Services";
import Tracking from "./sections/Tracking";
import Proof from "./sections/Proof";
import Network from "./sections/Network";
import Industries from "./sections/Industries";
import Cases from "./sections/Cases";
import Journal from "./sections/Journal";
import FAQ from "./sections/FAQ";
import Footer from "./sections/Footer";
import Interactions from "./Interactions";
const styles = [
  { minHeight: "100vh", width: "auto" },
  { minHeight: "100vh", width: "auto", display: "contents" },
  {
    position: "absolute",
    overflow: "hidden",
    bottom: "0",
    left: "0",
    width: "0",
    height: "0",
    zIndex: "0",
    contain: "strict",
  },
] as React.CSSProperties[];
export default function Home() {
  return (
    <>
      <div id={"main"}>
        <div
          className={"framer-2Nk1o framer-1jmgaba"}
          data-layout-template={"true"}
          style={styles[0]}
        >
          <Header />
          <div
            className={
              "framer-EAbRn framer-SwWyj framer-nQ2ms framer-WIa9B framer-SBoR1 framer-YtXxx framer-s23BC framer-3nAey framer-cFBQD framer-72rtr7"
            }
            data-framer-root=""
            style={styles[1]}
          >
            <div className={"framer-dpxxg2"} data-framer-name={"Journey"}>
              <Opening />
              <Introduction />
              <Services />
              <Tracking />
            </div>
            <Proof />
            <Network />
            <Industries />
            <Cases />
            <Journal />
            <FAQ />
          </div>
          <div id={"overlay"}></div>
          <div className={"framer-4s2her"}></div>
          <Footer />
        </div>
        <div id={"template-overlay"}></div>
      </div>
      <div id={"svg-templates"} style={styles[2]} aria-hidden={"true"}>
        {"\n"}
        <svg
          id={"388653749"}
          display={"block"}
          role={"presentation"}
          viewBox={"0 0 24 24"}
          xmlns={"http://www.w3.org/2000/svg"}
        >
          <path
            d={"M 0 0 L 6.75 6.75 L 0 13.5 Z"}
            fillOpacity={"var(--1m6trwb, 0)"}
            fill={"var(--21h8s6, rgb(0, 0, 0))"}
            height={"13.5px"}
            id={"OlkiCjwZW"}
            transform={"translate(13.5 5.25)"}
            width={"6.75px"}
          ></path>
          <path
            d={"M 0 0 L 9.75 0"}
            fill={"transparent"}
            height={"1px"}
            id={"nWAnBTbCm"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(3.75 12)"}
            width={"9.75px"}
          ></path>
          <path
            d={"M 0 0 L 6.75 6.75 L 0 13.5 Z"}
            fill={"transparent"}
            height={"13.5px"}
            id={"cdRxwCHPX"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(13.5 5.25)"}
            width={"6.75px"}
          ></path>
        </svg>
        {"\n"}
        <svg
          id={"3559153988"}
          display={"block"}
          role={"presentation"}
          viewBox={"0 0 24 24"}
          xmlns={"http://www.w3.org/2000/svg"}
        >
          <path
            d={"M 0 12 L 0 0 L 16.5 0 L 16.5 12 Z"}
            fillOpacity={"var(--1m6trwb, 0)"}
            fill={"var(--21h8s6, rgb(0, 0, 0))"}
            height={"12px"}
            id={"gwB_ZdJt6"}
            transform={"translate(3.75 6)"}
            width={"16.5px"}
          ></path>
          <path
            d={"M 0 0 L 16.5 0"}
            fill={"transparent"}
            height={"1px"}
            id={"xGkn4qbwc"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(3.75 12)"}
            width={"16.5px"}
          ></path>
          <path
            d={"M 0 0 L 16.5 0"}
            fill={"transparent"}
            height={"1px"}
            id={"uQ9bOFKFt"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(3.75 6)"}
            width={"16.5px"}
          ></path>
          <path
            d={"M 0 0 L 16.5 0"}
            fill={"transparent"}
            height={"1px"}
            id={"hrURkUe9P"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(3.75 18)"}
            width={"16.5px"}
          ></path>
        </svg>
        {"\n"}
        <svg
          id={"4119102008"}
          display={"block"}
          role={"presentation"}
          viewBox={"0 0 24 24"}
          xmlns={"http://www.w3.org/2000/svg"}
        >
          <path
            d={
              "M 18 0 L 1.5 0 C 0.672 0 0 0.672 0 1.5 L 0 15 C 0 15.828 0.672 16.5 1.5 16.5 L 18 16.5 C 18.828 16.5 19.5 15.828 19.5 15 L 19.5 1.5 C 19.5 0.672 18.828 0 18 0 Z"
            }
            fillOpacity={"var(--1m6trwb, 0)"}
            fill={"var(--21h8s6, rgb(0, 0, 0))"}
            height={"16.5px"}
            id={"CcIDqS4bW"}
            transform={"translate(2.25 3.75)"}
            width={"19.5px"}
          ></path>
          <path
            d={"M 0 5.25 L 3.75 9 L 12.75 0"}
            fill={"transparent"}
            height={"9px"}
            id={"txP0X4MiU"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(6 7.5)"}
            width={"12.75px"}
          ></path>
        </svg>
        {"\n"}
        <svg
          id={"3642559178"}
          display={"block"}
          role={"presentation"}
          viewBox={"0 0 24 24"}
          xmlns={"http://www.w3.org/2000/svg"}
        >
          <path
            d={"M 0 0 L 9.75 0 L 9.75 9.75 Z"}
            fillOpacity={"var(--1m6trwb, 0)"}
            fill={"var(--21h8s6, rgb(0, 0, 0))"}
            height={"9.75px"}
            id={"wb64pxkUI"}
            transform={"translate(8.25 6)"}
            width={"9.75px"}
          ></path>
          <path
            d={"M 0 7.125 L 7.125 0"}
            fill={"transparent"}
            height={"7.125px"}
            id={"eXMMevGY5"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(6 10.875)"}
            width={"7.125px"}
          ></path>
          <path
            d={"M 0 0 L 9.75 0 L 9.75 9.75 Z"}
            fill={"transparent"}
            height={"9.75px"}
            id={"FrNxKmblG"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(8.25 6)"}
            width={"9.75px"}
          ></path>
        </svg>
        {"\n"}
        <svg
          id={"872839198"}
          display={"block"}
          role={"presentation"}
          viewBox={"0 0 24 24"}
          xmlns={"http://www.w3.org/2000/svg"}
        >
          <path
            d={"M 6.75 0 L 0 6.75 L 6.75 13.5 Z"}
            fillOpacity={"var(--1m6trwb, 0)"}
            fill={"var(--21h8s6, rgb(0, 0, 0))"}
            height={"13.5px"}
            id={"gA_yGMhHn"}
            transform={"translate(3.75 5.25)"}
            width={"6.75px"}
          ></path>
          <path
            d={"M 9.75 0 L 0 0"}
            fill={"transparent"}
            height={"1px"}
            id={"qaALHW2qe"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(10.5 12)"}
            width={"9.75px"}
          ></path>
          <path
            d={"M 6.75 0 L 0 6.75 L 6.75 13.5 Z"}
            fill={"transparent"}
            height={"13.5px"}
            id={"Ou2r8GMjg"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(3.75 5.25)"}
            width={"6.75px"}
          ></path>
        </svg>
        {"\n"}
        <svg
          id={"986463349"}
          display={"block"}
          role={"presentation"}
          viewBox={"0 0 24 24"}
          xmlns={"http://www.w3.org/2000/svg"}
        >
          <path
            d={
              "M 11.662 10.625 C 11.873 10.485 12.14 10.461 12.373 10.561 L 16.794 12.542 C 17.1 12.672 17.284 12.989 17.244 13.32 C 16.943 15.571 15.021 17.251 12.75 17.25 C 5.708 17.25 0 11.541 0 4.5 C -0.002 2.228 1.679 0.307 3.93 0.005 C 4.26 -0.034 4.577 0.149 4.708 0.455 L 6.689 4.88 C 6.788 5.111 6.765 5.376 6.627 5.586 L 4.624 7.968 C 4.479 8.187 4.46 8.465 4.573 8.701 C 5.348 10.288 6.989 11.909 8.581 12.677 C 8.818 12.789 9.097 12.768 9.315 12.621 Z"
            }
            fillOpacity={"var(--1m6trwb, 0)"}
            fill={"var(--21h8s6, rgb(0, 0, 0))"}
            height={"17.2496431275787px"}
            id={"OGSK26yEB"}
            transform={"translate(3.75 3)"}
            width={"17.249643127578704px"}
          ></path>
          <path
            d={
              "M 11.662 10.625 C 11.873 10.485 12.14 10.461 12.373 10.561 L 16.794 12.542 C 17.1 12.672 17.284 12.989 17.244 13.32 C 16.943 15.571 15.021 17.251 12.75 17.25 C 5.708 17.25 0 11.541 0 4.5 C -0.002 2.228 1.679 0.307 3.93 0.005 C 4.26 -0.034 4.577 0.149 4.708 0.455 L 6.689 4.88 C 6.788 5.111 6.765 5.376 6.627 5.586 L 4.624 7.968 C 4.479 8.187 4.46 8.465 4.573 8.701 C 5.348 10.288 6.989 11.909 8.581 12.677 C 8.818 12.789 9.097 12.768 9.315 12.621 Z"
            }
            fill={"transparent"}
            height={"17.2496431275787px"}
            id={"adDXvOUTL"}
            strokeDasharray={""}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            strokeWidth={"var(--pgex8v, 1.5)"}
            stroke={"var(--21h8s6, rgb(0, 0, 0))"}
            transform={"translate(3.75 3)"}
            width={"17.249643127578704px"}
          ></path>
        </svg>
        {"\n"}
      </div>
      <Interactions />
    </>
  );
}
