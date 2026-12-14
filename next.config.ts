import type { NextConfig } from "next";

// Served from a GitHub Pages project site:
// https://salahudin-nuredin.github.io/Salahudin-Nuredin/
const basePath = "/Salahudin-Nuredin";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: {
    // GitHub Pages is static only, so the Next.js image optimizer is not available.
    unoptimized: true,
  },
};

export default nextConfig;
