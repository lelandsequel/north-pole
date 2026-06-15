import type { NextConfig } from "next";

// NORTH POLE — standalone. The product IS the homepage: "/" redirects to the
// product route, which keeps its co-located opengraph-image + per-page metadata
// valid. Nothing else lives here.
const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [{ source: "/", destination: "/north-pole", permanent: false }];
  },
};

export default nextConfig;
