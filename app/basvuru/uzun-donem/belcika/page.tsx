import type { Metadata } from "next";
import { BelgiumLongTermHub } from "@/app/components/application/BelgiumLongTermHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Belçika aile birleşimi — yol haritası";
const description =
  "Belçika evli eş birleşimi: Visa D, Visa On Web, VFS — adım adım yol haritası ve form hazırlığı.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/belcika", base).toString();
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

export default function BelgiumLongTermHubPage() {
  return <BelgiumLongTermHub />;
}
