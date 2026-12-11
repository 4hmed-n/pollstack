import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/pollstack',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
