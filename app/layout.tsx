import type { Metadata } from "next";
import "./fonts.css";
import "./design.css";
import "./interactions.css";

export const metadata: Metadata = {
  title: "Horizon Cargo — Road, sea and air freight from Mangalore",
  description:
    "Freight forwarding from Mangalore: road, ocean, air and cold chain across six hubs. One planner per account and a price within one working day.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US" dir="ltr">
      <head>
        <link
          rel="preload"
          href="/fonts/o-0IIpQmx24alC5A4PNb5z5Ba_2c7A.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

import "./motion.css";
