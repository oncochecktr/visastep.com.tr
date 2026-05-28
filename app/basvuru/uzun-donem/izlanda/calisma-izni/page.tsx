import type { Metadata } from "next";
import { IcelandWorkPermitHub } from "@/app/components/application/IcelandWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "İzlanda çalışma izni — yol haritası";
const description =
  "İzlanda çalışma izni: sponsorlu çalışma için adım adım yol haritası (resmi portal odaklı).";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/izlanda/calisma-izni", base).toString();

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

export default function IcelandWorkPermitRoadmapPage() {
  return <IcelandWorkPermitHub />;
}

