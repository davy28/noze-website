import type { NextConfig } from "next";

// Static export: the site builds to plain files in out/, so it can be hosted
// anywhere (GitHub Pages, Vercel, Netlify) once a host is chosen.
// NEXT_PUBLIC_BASE_PATH is set only by the GitHub Pages workflow (/noze-website).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
