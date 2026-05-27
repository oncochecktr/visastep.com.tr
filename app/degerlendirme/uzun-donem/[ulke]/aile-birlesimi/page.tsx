import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AileBirlesimiAssessmentPage } from "@/app/components/assessment/AileBirlesimiAssessmentPage";
import { getUzunDonemCountry, UZUN_DONEM_COUNTRIES } from "@/lib/assessment/navigation";
import { FAMILY_ASSESSMENT_SEO } from "@/lib/seo/family-assessment-seo";
import { pageTitle } from "@/lib/seo/page-title";
import { canonicalAlternates, pageOpenGraphUrl } from "@/lib/seo/canonical";
import { siteBrand, siteOgImage } from "@/lib/seo";

type Props = { params: Promise<{ ulke: string }> };

export function generateStaticParams() {
  return UZUN_DONEM_COUNTRIES.map((c) => ({ ulke: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ulke } = await params;
  const country = getUzunDonemCountry(ulke);
  if (!country) return { title: pageTitle("Aile birleşimi") };

  const seo = FAMILY_ASSESSMENT_SEO[country.slug];
  const pathname = `/degerlendirme/uzun-donem/${ulke}/aile-birlesimi`;
  const title = pageTitle(seo?.title ?? `${country.name} — aile birleşimi uygunluk`);
  const description =
    seo?.description ?? `${country.name} aile birleşimi başvurusu için evrak ve kanal özeti.`;

  return {
    title,
    description,
    alternates: canonicalAlternates(pathname),
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: pageOpenGraphUrl(pathname),
      siteName: siteBrand,
      title,
      description,
      images: [siteOgImage],
    },
  };
}

export default async function AileBirlesimiRoute({ params }: Props) {
  const { ulke } = await params;
  const country = getUzunDonemCountry(ulke);
  if (!country) notFound();

  return <AileBirlesimiAssessmentPage country={country} />;
}
