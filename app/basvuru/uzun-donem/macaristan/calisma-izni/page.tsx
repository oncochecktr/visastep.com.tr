import type { Metadata } from "next";
import { HungaryWorkPermitHub } from "@/app/components/application/HungaryWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Macaristan çalışma izni — yol haritası";
const description =
  "Macaristan çalışma izni: sponsorlu çalışma ve EU Blue Card için adım adım yol haritası (NDGAP/OIF).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/macaristan/calisma-izni", base).toString();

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

export default function HungaryWorkPermitRoadmapPage() {
  return <HungaryWorkPermitHub />;
}

