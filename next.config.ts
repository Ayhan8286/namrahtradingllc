import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  distDir: "NAMRAH_HOSTINGER_UPLOAD",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
