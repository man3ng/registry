import type { NextConfig } from "next";

/**
 * Two deploy targets, zero cost either way:
 * - Default (no env): Vercel Hobby — free personal tier, zero config.
 * - EXPORT_MODE=1: static export for GitHub Pages (free) — builds ./out
 *   with the /registry basePath and unoptimized images (no runtime).
 *   cacheComponents/partialPrefetching are Next-server features and are
 *   disabled in export mode (they require the server runtime).
 */
const isExport = process.env.EXPORT_MODE === "1";

const nextConfig: NextConfig = {
  ...(isExport
    ? {
        output: "export" as const,
        images: { unoptimized: true },
        basePath: "/registry",
        assetPrefix: "/registry",
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
