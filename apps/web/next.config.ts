import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  transpilePackages: ["@gateflow/contracts", "@gateflow/domain"],
};

export default nextConfig;
