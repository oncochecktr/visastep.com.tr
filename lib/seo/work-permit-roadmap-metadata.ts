import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";
import { pageTitle } from "@/lib/seo/page-title";

export function buildWorkPermitRoadmapMetadata(
  slug: string,
  title: string,
  description: string,
): Metadata {
  const base = getSiteUrl();
  const path = `/basvuru/uzun-donem/${slug}/calisma-izni`;
  const url = new URL(path, base).toString();
  const metaTitle = pageTitle(title);

  return {
    title: metaTitle,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: siteBrand,
      title: metaTitle,
      description,
      images: [siteOgImage],
    },
  };
}
