import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SSG: `next build` gera o site inteiro como HTML estático em `out/`
  output: "export",
  // Gera /jogos/<slug>/index.html, que o GitHub Pages serve sem extensão
  trailingSlash: true,
  // O export estático não tem servidor para otimizar imagens
  images: { unoptimized: true },
  // Só no `npm run dev`: permite abrir pelo celular na mesma rede
  allowedDevOrigins: ["192.168.*.*"],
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
