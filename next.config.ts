import type { NextConfig } from "next";

// Enable standalone output to allow copying only the minimal server files into the runtime image.
const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "standalone",
};

export default nextConfig;
