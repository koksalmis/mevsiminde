import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Ürün fotoğrafları ?v=<özet> ile sürümlenir (scripts/gorsel-listesi.mjs).
    localPatterns: [{ pathname: "/images/**" }],
  },
};

export default withNextIntl(nextConfig);
