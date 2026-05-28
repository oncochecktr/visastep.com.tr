import type { Metadata } from "next";
import { SwedenWorkPermitHub } from "@/app/components/application/SwedenWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "İsveç çalışma izni — yol haritası";
const description =
  "İsveç çalışma izni: sponsorlu work permit için adım adım yol haritası (Swedish Migration Agency).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/isvec/calisma-izni", base).toString();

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

export default function SwedenWorkPermitRoadmapPage() {
  return <SwedenWorkPermitHub />;
}

