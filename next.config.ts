import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* The site is deployed to GitHub Pages, so it is built as a static export. */
  output: "export",
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
