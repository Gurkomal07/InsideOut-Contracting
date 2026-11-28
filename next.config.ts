import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/sitemap.xml", destination: "/sitemap-index.xml" },
        { source: "/sitemap-pages.xml", destination: "/sitemap/pages.xml" },
        { source: "/sitemap-services.xml", destination: "/sitemap/services.xml" },
        { source: "/sitemap-areas.xml", destination: "/sitemap/areas.xml" },
        { source: "/sitemap-guides.xml", destination: "/sitemap/guides.xml" },
      ],
    }
  },
};

export default nextConfig;
