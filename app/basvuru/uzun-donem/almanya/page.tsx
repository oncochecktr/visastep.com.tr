import type { Metadata } from "next";
import { GermanyLongTermHub } from "@/app/components/application/GermanyLongTermHub";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Almanya aile birleşimi — yol haritası";
const description =
  "Almanya evli eş birleşimi: adım adım yol haritası, işaretlenebilir kutucuklar ve şu an ne yapmalısınız rehberi.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/uzun-donem/almanya", base).toString();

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

export default function GermanyLongTermHubPage() {
  return <GermanyLongTermHub />;
}
