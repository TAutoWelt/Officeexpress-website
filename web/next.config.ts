import type { NextConfig } from "next";

// Static preview build (GitHub Pages): STATIC_EXPORT=1 BASE_PATH=/some/path npm run build, output in out/.
const isExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isExport && { output: "export", trailingSlash: true }),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  devIndicators: false,
  images: { unoptimized: isExport, formats: ["image/avif", "image/webp"], qualities: [75, 88] },
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
