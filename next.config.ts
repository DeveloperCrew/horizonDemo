import type { NextConfig } from "next";
const config: NextConfig = {
  async redirects() {
    return [
      {
        source: "/journal/inside-our-rotterdam-cross-dock",
        destination: "/journal/inside-our-mangalore-cross-dock",
        permanent: true,
      },
      {
        source: "/track/qw-2611-:id",
        destination: "/track/hc-2611-:id",
        permanent: true,
      },
    ];
  },
  devIndicators: false,
  turbopack: { root: process.cwd() },
};
export default config;
