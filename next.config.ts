import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind v4 with lightningcss native bindings requires webpack for dev mode.
  // Turbopack bundles PostCSS plugins and can't handle .node native binaries.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "media.rawg.io",
      },
    ],
  },
};

export default nextConfig;
