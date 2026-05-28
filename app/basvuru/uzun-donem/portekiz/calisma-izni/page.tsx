import type { Metadata } from "next";
import { PortugalWorkPermitHub } from "@/app/components/application/PortugalWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Portekiz çalışma izni — yol haritası";
const description =
  "Portekiz çalışma izni: sponsorlu çalışma ve EU Blue Card rotaları için adım adım yol haritası.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/portekiz/calisma-izni", base).toString();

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

export default function PortugalWorkPermitRoadmapPage() {
  return <PortugalWorkPermitHub />;
}

