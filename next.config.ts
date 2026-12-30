import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build the site into plain files (the "out" folder) that any web host can serve.
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
