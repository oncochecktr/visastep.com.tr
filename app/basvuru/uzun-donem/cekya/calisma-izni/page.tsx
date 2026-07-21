import type { Metadata } from "next";
import { CzechiaLongTermHub } from "@/app/components/application/CzechiaLongTermHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Çekya çalışma izni (Employee Card) — resmi kaynak rehberi";
const description =
  "Çekya Employee Card: Çek Dışişleri ve ipc.gov.cz resmi kaynaklarına dayalı özet, randevu, evrak, uzatma ve yol haritası.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/cekya/calisma-izni", base).toString();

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

export default function CzechiaWorkPermitRoadmapPage() {
  return <CzechiaLongTermHub />;
}

