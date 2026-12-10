import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // The dev server is opened as 127.0.0.1 during preview. Without this,
  // Next blocks the dev runtime and client components never hydrate.
  allowedDevOrigins: ["127.0.0.1"],
  ...(staticExport
    ? {
        output: "export" as const,
        images: { unoptimized: true },
        // Static hosting cannot use the App Router cache/prefetch runtime.
        cacheComponents: false,
        partialPrefetching: false,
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
