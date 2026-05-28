import type { Metadata } from "next";
import { GreeceWorkPermitHub } from "@/app/components/application/GreeceWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Yunanistan çalışma izni — yol haritası";
const description =
  "Yunanistan çalışma izni: sponsorlu çalışma ve EU Blue Card için adım adım yol haritası (resmi kaynak odaklı).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/yunanistan/calisma-izni", base).toString();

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

export default function GreeceWorkPermitRoadmapPage() {
  return <GreeceWorkPermitHub />;
}

