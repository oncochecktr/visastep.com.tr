import type { Metadata } from "next";
import { LithuaniaWorkPermitHub } from "@/app/components/application/LithuaniaWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Litvanya çalışma izni — yol haritası";
const description =
  "Litvanya çalışma izni: sponsorlu çalışma ve EU Blue Card için adım adım yol haritası (Migration Department resmi kaynak odaklı).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/litvanya/calisma-izni", base).toString();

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

export default function LithuaniaWorkPermitRoadmapPage() {
  return <LithuaniaWorkPermitHub />;
}

