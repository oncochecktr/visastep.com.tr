import type { Metadata } from "next";
import { SloveniaWorkPermitHub } from "@/app/components/application/SloveniaWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Slovenya çalışma izni — yol haritası";
const description =
  "Slovenya çalışma izni: sponsorlu çalışma ve EU Blue Card için adım adım yol haritası (resmi kaynak odaklı).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/slovenya/calisma-izni", base).toString();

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

export default function SloveniaWorkPermitRoadmapPage() {
  return <SloveniaWorkPermitHub />;
}

