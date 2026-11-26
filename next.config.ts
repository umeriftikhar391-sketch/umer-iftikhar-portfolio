import { wordpressUrl } from "./lib/wordpress/config";
import type { NextConfig } from "next";

const media = wordpressUrl();

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: media ? [{ protocol: media.protocol.slice(0, -1) as "http" | "https", hostname: media.hostname, port: media.port, pathname: "/wp-content/uploads/**" }] : [],
  },
  poweredByHeader: false,
  // All existing URLs are preserved. Add any future 301s here.
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "www.umeriftikhar.online" }],
      destination: "https://umeriftikhar.online/:path*",
      statusCode: 301,
    }];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }];
  },
  experimental: {
    // Hostinger shared Node.js hosting caps memory and process counts. Run PostCSS/Tailwind as worker
    // threads in the main process and keep build parallelism low so the build isn't killed.
    turbopackPluginRuntimeStrategy: "workerThreads",
    cpus: 1,
    memoryBasedWorkersCount: true,
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
