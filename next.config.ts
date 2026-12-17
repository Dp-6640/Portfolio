import type { NextConfig } from "next";

// A static export: every page is plain HTML in out/. tools/strip-runtime.mjs then removes
// Next's client runtime, because the pages have no React interactivity: the design kit in
// public/assets (plain HTML/CSS/JS) runs the nav, motion and forms on the static DOM.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
