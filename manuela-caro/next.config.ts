import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Este proyecto vive en una subcarpeta del repositorio.
  turbopack: { root: __dirname },
};

export default nextConfig;
