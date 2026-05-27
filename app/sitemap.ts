import type { MetadataRoute } from "next";
import { buildPublicSitemapEntries } from "@/lib/seo/sitemap-entries";

export default function sitemap(): MetadataRoute.Sitemap {
  return buildPublicSitemapEntries();
}
