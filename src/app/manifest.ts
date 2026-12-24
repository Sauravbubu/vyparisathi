import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/config/brand";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
    short_name: BRAND_CONFIG.shortName,
    description: BRAND_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFF7ED",
    theme_color: "#F06906",
    lang: "en-IN",
    categories: ["business", "finance", "legal"],
    icons: [
      {
        src: "/images/logo-square.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
