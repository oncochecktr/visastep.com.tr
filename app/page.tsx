import type { Metadata } from "next";
import { HeroSection } from "./components/home/HeroSection";
import { HomeDisplayFont } from "./components/home/HomeDisplayFont";
import { HomePage } from "./components/home/HomePage";
import { SiteLayout } from "./components/site/SiteLayout";
import { getPublishedPosts } from "@/lib/blog";
import { homeCopy } from "@/lib/locales/home";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";
import { getFees } from "@/visa-intelligence";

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

export default async function Home() {
  const [latestPosts, fees] = await Promise.all([
    Promise.resolve(getPublishedPosts().slice(0, 4)),
    getFees(),
  ]);

  return (
    <HomeDisplayFont>
      <SiteLayout>
        <HeroSection copy={homeCopy.tr.hero} />
        <HomePage latestPosts={latestPosts} feeRecords={fees.records} />
      </SiteLayout>
    </HomeDisplayFont>
  );
}
