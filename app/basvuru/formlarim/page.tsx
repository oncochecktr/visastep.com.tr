import type { Metadata } from "next";
import { SubmissionsDepot } from "@/app/components/application/SubmissionsDepot";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

import { pageTitle } from "@/lib/seo/page-title";

const title = pageTitle("Kayıtlı formlarım");
const description = "Tamamladığınız başvuru özetleri bu cihazda saklanır; görüntüleyin, paylaşın veya düzenleyin.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/formlarim", base).toString();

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

export default function FormlarimPage() {
  return <SubmissionsDepot />;
}
