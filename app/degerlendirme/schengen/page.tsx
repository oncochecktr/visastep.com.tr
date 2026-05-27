import type { Metadata } from "next";
import { SchengenAssessmentPage } from "@/app/components/assessment/SchengenAssessmentPage";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = pageTitle("Schengen kısa dönem uygunluk testi");
const description =
  "Kısa süreli Schengen başvuruları için profil analizi — olasılık modeline dayalı hazırlık özeti, resmi vize kararı değildir.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/degerlendirme/schengen", base).toString();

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

export default function SchengenDegerlendirmePage() {
  return <SchengenAssessmentPage />;
}
