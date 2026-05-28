import type { Metadata } from "next";
import { NetherlandsWorkPermitHub } from "@/app/components/application/NetherlandsWorkPermitHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Hollanda çalışma izni — yol haritası";
const description =
  "Hollanda çalışma izni: sponsor işveren, IND süreçleri, MVV ve oturum adımları için adım adım yol haritası.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/hollanda/calisma-izni", base).toString();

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

export default function NetherlandsWorkPermitRoadmapPage() {
  return <NetherlandsWorkPermitHub />;
}

