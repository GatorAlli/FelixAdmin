import type { NextConfig } from "next";

const cpanelBuild = process.env.FELIX_CPANEL_BUILD === "1";

const nextConfig: NextConfig = {
  output: process.env.CPANEL_STANDALONE === "1" ? "standalone" : undefined,
  experimental: {
    cpus: cpanelBuild ? 1 : 2,
    agentUpgrade: "security",
    ...(cpanelBuild && {
      webpackBuildWorker: false,
      webpackMemoryOptimizations: true,
    }),
  },
};

export default nextConfig;
