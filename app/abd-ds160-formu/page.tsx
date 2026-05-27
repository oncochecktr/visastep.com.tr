import type { Metadata } from "next";
import { Ds160LandingPage } from "@/app/components/landing/Ds160LandingPage";
import { getPublishedPosts } from "@/lib/blog";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

import { pageTitle } from "@/lib/seo/page-title";

const title = pageTitle("ABD DS-160 formu");
const description =
  "DS-160 formunu birlikte dolduruyoruz. Belge listesi, sık hatalar ve WhatsApp ile hemen başlayın.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/abd-ds160-formu", base).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: siteBrand,
      title,
      description,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteOgImage.url],
    },
  };
}

export default function AbdDs160FormPage() {
  const guidePosts = getPublishedPosts().slice(0, 5);
  return <Ds160LandingPage guidePosts={guidePosts} />;
}
