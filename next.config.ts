import { existsSync, readFileSync } from "node:fs";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  // Only public artwork URLs and immutable local paths are exposed here.
  env: {
    COVER_INDEX: existsSync(".cover-index.json") ? readFileSync(".cover-index.json", "utf8") : "{}",
  },
  async headers() {
    return [{
      source: "/cover-cache/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }];
  },
  images: {
    // Covers are resized during the build. Other assets already have stable URLs.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/wuttashi1/**" },
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "**.scdn.co" },
      { protocol: "https", hostname: "**.spotifycdn.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },
};

export default nextConfig;
