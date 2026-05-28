import type { Metadata } from "next";
import { LatviaWorkPermitHub } from "@/app/components/application/LatviaWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Letonya çalışma izni — yol haritası";
const description =
  "Letonya çalışma izni: sponsorlu çalışma ve EU Blue Card için adım adım yol haritası (OCMA resmi kaynak odaklı).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/letonya/calisma-izni", base).toString();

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

export default function LatviaWorkPermitRoadmapPage() {
  return <LatviaWorkPermitHub />;
}

