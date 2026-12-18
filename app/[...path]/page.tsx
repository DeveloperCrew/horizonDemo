import { FooterCredit } from "../sections/Footer";
import { createElement, type ReactNode } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import routes from "../../content/routes.json";
import Interactions from "../Interactions";

type Props = { params: Promise<{ path: string[] }> };
type ElementData = string | [string, Record<string, unknown>, ...ElementData[]];
type Layout = {
  shell: string;
  extras: string;
  keys: [string, string];
  content: ElementData;
  icons: ElementData;
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(routes).map((url) => ({ path: url.slice(1).split("/") }));
}

async function getPage({ params }: Props) {
  const url = "/" + (await params).path.join("/");
  if (!Object.hasOwn(routes, url)) notFound();
  return routes[url as keyof typeof routes];
}
export async function generateMetadata(props: Props) {
  const { title, description } = await getPage(props);
  return { title, description };
}

function read(name: string) {
  return readFileSync(join(process.cwd(), "content", name), "utf8");
}

// Render the locally stored layout, rich text and SVG elements at build time.
function element(data: ElementData, key = 0): ReactNode {
  if (typeof data === "string") return data;
  const [tag, attributes, ...children] = data;
  if (tag === "FooterCredit") return <FooterCredit key={key} />;
  return createElement(tag, { ...attributes, key }, ...children.map(element));
}

export default async function Page(props: Props) {
  const page = await getPage(props);
  const layout: Layout = JSON.parse(read(page.file + ".json"));
  const [header, footer] = layout.keys.map(
    (key) => JSON.parse(read(key + ".json")) as ElementData,
  );
  return (
    <>
      <style>{read(page.css + ".css") + "\n" + layout.extras}</style>
      <div id="main">
        <div
          data-layout-template="true"
          className={layout.shell}
          style={{ minHeight: "100vh", width: "auto" }}
        >
          {element(header)}
          {element(layout.content)}
          <div id="overlay" />
          <div className="framer-1p27izu" />
          {element(footer)}
        </div>
      </div>
      {element(layout.icons)}
      <Interactions />
    </>
  );
}
