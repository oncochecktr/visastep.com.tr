import type { Metadata } from "next";
import { AustriaLongTermHub } from "@/app/components/application/AustriaLongTermHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Avusturya aile birleşimi — yol haritası";
const description =
  "Avusturya evli eş birleşimi: RWR+, A1 Almanca, VFS/konsolosluk — adım adım yol haritası ve form hazırlığı.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/avusturya", base).toString();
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

export default function AustriaLongTermHubPage() {
  return <AustriaLongTermHub />;
}
