import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

/**
 * Form sihirbazları ve kişisel taslak sayfaları meta robots ile noindex;
 * burada crawl bütçesini korumak için ek disallow.
 */
const CRAWL_DISALLOW = [
  "/dashboard",
  "/basvuru/abd",
  "/basvuru/schengen",
  "/basvuru/formlarim",
  "/basvuru/uzun-donem/*/partner",
  "/basvuru/uzun-donem/*/cocuk-",
  "/basvuru/uzun-donem/fransa/france-visas-es",
  "/dilekce-merkezi/kategori/",
  "/dilekce-merkezi/olustur/",
] as const;

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteUrl().origin;
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [...CRAWL_DISALLOW],
    },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
