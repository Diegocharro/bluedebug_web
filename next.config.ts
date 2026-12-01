import type { NextConfig } from "next";

// STATIC_EXPORT=1 (set by the GitHub Pages workflow) emits a plain static site
// into `out/`. Without it the app still builds for `next start`, which keeps the
// Railway service working until DNS moves to Pages.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = staticExport
  ? {
      output: "export",
      // Emit /portfolio/x/index.html: the export also writes a /portfolio/x/
      // folder of prefetch files, and GitHub Pages resolves folders first.
      trailingSlash: true,
      // GitHub Pages has no image optimizer: serve the originals.
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
