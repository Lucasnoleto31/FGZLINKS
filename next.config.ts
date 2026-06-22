import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Fixa a raiz no projeto (há um package-lock.json solto no home do usuário).
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    // AVIF é muito lento de gerar no dev e trava o otimizador; WebP basta.
    formats: ["image/webp"],
  },
};

export default nextConfig;
