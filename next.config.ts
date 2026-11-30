import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "images.unsplash.com" },
      { hostname: "picsum.photos" },
    ],
  },
  async redirects() {
    return [{ source: "/datenschutz", destination: "/impressum#datenschutz", permanent: false }];
  },
  async rewrites() {
    return {
      // Redaktionssystem: luckyfounders.club/admin → public/admin/index.html
      beforeFiles: [{ source: "/admin", destination: "/admin/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
