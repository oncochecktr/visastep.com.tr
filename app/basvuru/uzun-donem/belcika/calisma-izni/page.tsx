import type { Metadata } from "next";
import { BelgiumWorkPermitHub } from "@/app/components/application/BelgiumWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Belçika çalışma izni — yol haritası";
const description =
  "Belçika çalışma izni: Single Permit (sponsorlu), EU Blue Card ve kısa dönem rotalar için adım adım yol haritası.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/belcika/calisma-izni", base).toString();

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

export default function BelgiumWorkPermitRoadmapPage() {
  return <BelgiumWorkPermitHub />;
}

