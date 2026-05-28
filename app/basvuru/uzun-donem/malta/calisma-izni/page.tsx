import type { Metadata } from "next";
import { MaltaWorkPermitHub } from "@/app/components/application/MaltaWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Malta çalışma izni — yol haritası";
const description =
  "Malta çalışma izni: Single Permit (sponsorlu çalışma) ve EU Blue Card için adım adım yol haritası (Identità).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/malta/calisma-izni", base).toString();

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

export default function MaltaWorkPermitRoadmapPage() {
  return <MaltaWorkPermitHub />;
}

