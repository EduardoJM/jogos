import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SSG: `next build` gera o site inteiro como HTML estático em `out/`
  output: "export",
  // O export estático não tem servidor para otimizar imagens
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
