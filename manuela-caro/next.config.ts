import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // La web es 100 % estática: se exporta como HTML a la carpeta `out`.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Este proyecto vive en una subcarpeta del repositorio.
  turbopack: { root: __dirname },
};

export default nextConfig;
