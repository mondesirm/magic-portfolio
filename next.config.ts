import mdx from "@next/mdx";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();
const withMDX = mdx({ extension: /\.mdx?$/, options: {} });

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "**",
      },
    ],
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
  async redirects() {
    return [
      {
        source: "/:locale(en|fr)/work/raycast-cal",
        destination: "/:locale/blog/raycast-cal",
        permanent: false,
      },
      {
        source: "/:locale(en|fr)/projets/raycast-cal",
        destination: "/:locale/blog/raycast-cal",
        permanent: false,
      },
    ];
  },
};

export default withNextIntl(withMDX(nextConfig));
