import type { NextConfig } from "next";

/**
 * Next.js Configuration
 * 
 * This file configures various Next.js features.
 * Here we configure external image domains for the next/image component.
 */
const nextConfig: NextConfig = {
  // Configure external image domains
  // Required when using next/image with external URLs
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig;
