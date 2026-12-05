import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/projects/janvey", destination: "/projects/b2b-ecommerce-store", permanent: true },
    ];
  },
};

export default nextConfig;
