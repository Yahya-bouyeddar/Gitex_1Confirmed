import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      { source: "/experience", destination: "/", permanent: false },
      { source: "/experience/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
