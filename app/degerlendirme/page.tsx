import type { Metadata } from "next";
import { DegerlendirmePageClient } from "@/app/components/assessment/DegerlendirmePageClient";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = "Profil analizi — VisaStep";
const description =
  "Başvuru profilinizi cihazınızda analiz edin. Olasılık modeline dayalı hazırlık özeti — resmi vize kararı değildir.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/degerlendirme", base).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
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

export default function DegerlendirmePage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
        <DegerlendirmePageClient />
      </div>
    </SiteLayout>
  );
}
