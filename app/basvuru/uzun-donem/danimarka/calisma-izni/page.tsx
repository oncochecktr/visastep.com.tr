import type { Metadata } from "next";
import { DenmarkWorkPermitHub } from "@/app/components/application/DenmarkWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Danimarka çalışma izni — yol haritası";
const description =
  "Danimarka çalışma izni: sponsorlu çalışma ve Positive List benzeri rotalar için adım adım yol haritası (SIRI/New to Denmark).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/danimarka/calisma-izni", base).toString();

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

export default function DenmarkWorkPermitRoadmapPage() {
  return <DenmarkWorkPermitHub />;
}

