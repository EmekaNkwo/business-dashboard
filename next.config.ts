import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals.push('better-sqlite3');
    }
    return config;
  },
  // Add empty turbopack config to silence the warning
  // We use webpack for better-sqlite3 externals configuration
  turbopack: {},
};

export default nextConfig;
