import type { Metadata } from "next";
import { SpainLongTermHub } from "@/app/components/application/SpainLongTermHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "İspanya çalışma izni — yol haritası";
const description =
  "İspanya çalışma izni: HQ, EU Blue Card, sponsorlu çalışma, sezonluk, digital nomad ve arraigo rotaları için adım adım yol haritası.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/ispanya/calisma-izni", base).toString();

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

export default function SpainWorkPermitRoadmapPage() {
  return <SpainLongTermHub />;
}

