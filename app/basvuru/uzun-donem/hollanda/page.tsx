import type { Metadata } from "next";
import { NetherlandsLongTermHub } from "@/app/components/application/NetherlandsLongTermHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Hollanda oturma izni formu — VisaStep";
const description =
  "Hollanda IND formları için kategori seçimi ve rehberli doldurma — partner, çocuk, AB yasası ve diğer aile rotaları.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/hollanda", base).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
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

export default function NetherlandsLongTermHubPage() {
  return <NetherlandsLongTermHub />;
}
