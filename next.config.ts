import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  allowedDevOrigins: ["**.*"], // dev/preview only: lets the GoDaddy preview (next dev) run on any host
  experimental: {
    // Job applications can attach a CV of up to 3 MB (see src/lib/jobs.ts); leave room for form overhead.
    serverActions: { bodySizeLimit: "4mb" },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The Learn & Earn Program page was removed — send old links to the WILP programmes.
    return [{ source: "/learn-and-earn", destination: "/wilp-program", permanent: true }];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Tailwind is compiled through PostCSS (postcss.config.mjs). The Turbopack loader was removed
  // because GoDaddy Node.js Hosting blocks the helper process Turbopack spawns for it.
};

export default nextConfig;
