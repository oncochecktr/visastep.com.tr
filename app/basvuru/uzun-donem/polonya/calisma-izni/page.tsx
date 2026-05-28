import type { Metadata } from "next";
import { PolandWorkPermitHub } from "@/app/components/application/PolandWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Polonya çalışma izni — yol haritası";
const description =
  "Polonya çalışma izni: sponsorlu çalışma ve EU Blue Card rotaları için adım adım yol haritası.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/polonya/calisma-izni", base).toString();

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

export default function PolandWorkPermitRoadmapPage() {
  return <PolandWorkPermitHub />;
}

