import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["192.168.0.105"],
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/index.html" }], afterFiles: [], fallback: [] };
  },
  async headers() {
    return [
      // Baseline browser protections for every route, including the standalone homepage.
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
      // Keep the admin tools and API out of search engines.
      ...["/admin", "/admin/:path*", "/api/:path*"].map(source => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
      ...["/", "/index.html"].map(source => ({ source, headers: [{ key: "X-KenyalangKu-Company", value: "enabled" }] })),
    ];
  },
};

export default nextConfig;

// Gives `next dev` local copies of the Cloudflare bindings (D1, R2) from wrangler.jsonc.
initOpenNextCloudflareForDev();
