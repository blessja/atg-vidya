import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ['techlearn-dev.s3.amazonaws.com', 'techlearn-dev.s3.ap-south-1.amazonaws.com'],
  },
};

export default nextConfig;
