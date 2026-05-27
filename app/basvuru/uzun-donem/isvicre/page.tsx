import type { Metadata } from "next";
import { SwitzerlandLongTermHub } from "@/app/components/application/SwitzerlandLongTermHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "İsviçre aile birleşimi — yol haritası";
const description =
  "İsviçre evli eş birleşimi: SEM, kanton dili A1, VFS/büyükelçilik — adım adım yol haritası ve form hazırlığı.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/isvicre", base).toString();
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

export default function SwitzerlandLongTermHubPage() {
  return <SwitzerlandLongTermHub />;
}
