import type { Metadata } from "next";
import { HomePage } from "./components/home/HomePage";
import { getPublishedPosts } from "@/lib/blog";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const homeTitle = "VisaStep — online vize başvuru ve randevu süreci desteği";
const homeDescription =
  "Online vize operasyon platformu: ABD, Schengen, öğrenci ve daha fazlası. Rehberli form, belge listesi, WhatsApp ve adım adım süreç.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();

  return {
    title: homeTitle,
    description: homeDescription,
    alternates: {
      canonical: new URL("/", base).toString(),
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: base,
      siteName: siteBrand,
      title: homeTitle,
      description: homeDescription,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: homeTitle,
      description: homeDescription,
      images: [siteOgImage.url],
    },
  };
}

export default function Home() {
  const latestPosts = getPublishedPosts().slice(0, 4);
  return <HomePage latestPosts={latestPosts} />;
}
