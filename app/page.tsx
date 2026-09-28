import type { Metadata } from "next";
import { HomeDisplayFont } from "./components/home/HomeDisplayFont";
import { HomePage } from "./components/home/HomePage";
import { WorkPermitRoadmapNav } from "./components/home/WorkPermitRoadmapNav";
import { SiteLayout } from "./components/site/SiteLayout";
import { getPublishedPosts } from "@/lib/blog";
import { getSiteUrl } from "@/lib/site";
import { pageTitleAbsolute } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";
import { getFees } from "@/visa-intelligence";

const homeTitle = "ABD vize başvurusu: DS-160 ve randevu hazırlığı";
const homeDescription =
  "Türkiye’den ABD vize başvurusu için DS-160, İstanbul ve Ankara randevusu, belge kontrolü. Kararı konsolosluk verir; VisaStep hazırlık yapar.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();

  return {
    title: pageTitleAbsolute(homeTitle),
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
        <HomePage latestPosts={latestPosts} feeRecords={fees.records} />
        <WorkPermitRoadmapNav />
      </SiteLayout>
    </HomeDisplayFont>
  );
}
