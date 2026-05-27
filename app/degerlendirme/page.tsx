import type { Metadata } from "next";
import { DegerlendirmeHub } from "@/app/components/assessment/DegerlendirmeHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Uygunluk testleri — VisaStep";
const description =
  "Schengen kısa dönem ve uzun dönem (çalışma izni, aile birleşimi) uygunluk testleri — resmi kaynaklara dayalı hazırlık özeti.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/degerlendirme", base).toString();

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

export default function DegerlendirmePage() {
  return <DegerlendirmeHub />;
}
