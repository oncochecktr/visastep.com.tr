import type { Metadata } from "next";
import { NorwayWorkPermitHub } from "@/app/components/application/NorwayWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Norveç çalışma izni — yol haritası";
const description =
  "Norveç çalışma izni: Skilled Worker ve sponsorlu iş rotaları için adım adım yol haritası (UDI odaklı).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/norvec/calisma-izni", base).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: siteBrand,
      title,
      description,
      images: [siteOgImage],
    },
  };
}

export default function NorwayWorkPermitRoadmapPage() {
  return <NorwayWorkPermitHub />;
}

