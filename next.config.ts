import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Spiel- und Mod-Bilder kommen aus tikiz-mods-site. Sie laufen über die Bildauslieferung von
  // Vercel, damit der Browser der Besucher sich nicht mit GitHub verbindet.
  images: {
    remotePatterns: [new URL("https://raw.githubusercontent.com/tikiz-dev/tikiz-mods-site/main/images/**")],
  },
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
