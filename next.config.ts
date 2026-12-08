import type { NextConfig } from "next";

// Static export: the site builds to plain files in out/, so it can be hosted
// anywhere (GitHub Pages, Vercel, Netlify) once a host is chosen.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
