import type { NextConfig } from "next";

const cpanelBuild = process.env.FELIX_CPANEL_BUILD === "1";

const nextConfig: NextConfig = {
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
