import type { MetadataRoute } from "next";
import { BRAND, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME}: ${SITE_TAGLINE.toLowerCase()}`,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: BRAND.surface,
    theme_color: BRAND.surface,
    categories: ["finance", "government"],
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/tapat-app-icon-1024.png", sizes: "1024x1024", type: "image/png" },
    ],
  };
}
