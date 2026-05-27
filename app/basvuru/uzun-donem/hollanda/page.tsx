import type { Metadata } from "next";
import { NetherlandsLongTermHub } from "@/app/components/application/NetherlandsLongTermHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Hollanda aile birleşimi — yol haritası";
const description =
  "Hollanda evli eş birleşimi: MVV, Form 9511 ve IND süreci — adım adım işaretlenebilir yol haritası.";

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
