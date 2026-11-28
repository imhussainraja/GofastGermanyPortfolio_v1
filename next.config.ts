import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages are pre-rendered; the consultation POST route runs on Vercel.
  trailingSlash: true,
  // Serve the already optimized local images directly.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
