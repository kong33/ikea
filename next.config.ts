import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Retina(2x) 대응 — 490px 페이지 × 2 = 980px 소스
    deviceSizes: [490, 980, 1200],
    imageSizes: [490, 980],
    minimumCacheTTL: 60,
  },
};

export default nextConfig;
