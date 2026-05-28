import type { Metadata } from "next";
import { CroatiaWorkPermitHub } from "@/app/components/application/CroatiaWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Hırvatistan çalışma izni — yol haritası";
const description =
  "Hırvatistan çalışma izni: sponsorlu çalışma ve EU Blue Card için adım adım yol haritası (MUP).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/hirvatistan/calisma-izni", base).toString();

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

export default function CroatiaWorkPermitRoadmapPage() {
  return <CroatiaWorkPermitHub />;
}

