import type { Metadata } from "next";
import { EstoniaWorkPermitHub } from "@/app/components/application/EstoniaWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Estonya çalışma izni — yol haritası";
const description =
  "Estonya çalışma izni: sponsorlu çalışma ve EU Blue Card için adım adım yol haritası (PPA resmi kaynak odaklı).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/estonya/calisma-izni", base).toString();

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

export default function EstoniaWorkPermitRoadmapPage() {
  return <EstoniaWorkPermitHub />;
}

