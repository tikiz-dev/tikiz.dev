import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Agentur-Seiten ruhen seit 12/2026: alte Links führen auf die Mod-Startseite.
  async redirects() {
    return ["/pakete", "/anfrage", "/anfrage/danke", "/work", "/work/:slug"].map((source) => ({
      source,
      destination: "/",
      permanent: false,
    }));
  },
};

export default nextConfig;
