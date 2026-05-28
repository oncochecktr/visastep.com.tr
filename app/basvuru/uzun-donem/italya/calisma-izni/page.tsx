import type { Metadata } from "next";
import { ItalyWorkPermitHub } from "@/app/components/application/ItalyWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "İtalya çalışma izni — yol haritası";
const description =
  "İtalya çalışma izni: sponsorlu çalışma ve EU Blue Card rotaları için adım adım yol haritası.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/italya/calisma-izni", base).toString();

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

export default function ItalyWorkPermitRoadmapPage() {
  return <ItalyWorkPermitHub />;
}
