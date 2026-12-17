import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  // Static export for GitHub Pages
  output: 'export',

  // Image optimization (unoptimized for static export)
  images: {
    unoptimized: true,
  },

  // Enable compression
  compress: true,
};

export default nextConfig;
