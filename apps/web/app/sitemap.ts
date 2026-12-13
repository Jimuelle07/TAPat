import type { MetadataRoute } from "next";
import { SITE_URL, TEAM, TEAM_GALLERY, memberUrl } from "@/lib/site";

// The landing and the team pages are the public pages; everything else sits behind the officer login and is `noindex`.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/team`, changeFrequency: "monthly", priority: 0.8, images: [...TEAM.map((m) => m.photo), ...TEAM_GALLERY.map((picture) => picture.src)].map((path) => `${SITE_URL}${path}`) },
    ...TEAM.map((m) => ({ url: memberUrl(m), changeFrequency: "monthly" as const, priority: 0.7, images: [`${SITE_URL}${m.photo}`] })),
  ];
}
