import type { Metadata } from "next";
import { FranceLongTermHub } from "@/app/components/application/FranceLongTermHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Fransa aile birleşimi — yol haritası";
const description =
  "Fransa evli eş birleşimi: adım adım yol haritası, işaretlenebilir kutucuklar, Cerfa 11436 ve France-Visas süreci.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/fransa", base).toString();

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

export default function FranceLongTermHubPage() {
  return <FranceLongTermHub />;
}
