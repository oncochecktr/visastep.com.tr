import type { Metadata } from "next";
import { SlovakiaWorkPermitHub } from "@/app/components/application/SlovakiaWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Slovakya çalışma izni — yol haritası";
const description =
  "Slovakya çalışma izni: sponsorlu çalışma ve EU Blue Card için adım adım yol haritası (resmi kaynak odaklı).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/slovakya/calisma-izni", base).toString();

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

export default function SlovakiaWorkPermitRoadmapPage() {
  return <SlovakiaWorkPermitHub />;
}

