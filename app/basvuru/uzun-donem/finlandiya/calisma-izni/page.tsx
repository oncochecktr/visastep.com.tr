import type { Metadata } from "next";
import { FinlandWorkPermitHub } from "@/app/components/application/FinlandWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Finlandiya çalışma izni — yol haritası";
const description =
  "Finlandiya çalışma izni: sponsorlu çalışma için adım adım yol haritası (Migri / Enter Finland).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/finlandiya/calisma-izni", base).toString();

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

export default function FinlandWorkPermitRoadmapPage() {
  return <FinlandWorkPermitHub />;
}

