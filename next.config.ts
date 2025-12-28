import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.congress.gov',
        pathname: '/img/**',
      }
    ]
  }  /* config options here */
};

export default nextConfig;
