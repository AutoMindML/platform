import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `next dev` otherwise writes its own sections into AGENTS.md, which holds only rules that a person confirmed.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  turbopack: {
    // options
  },
};

export default nextConfig;
