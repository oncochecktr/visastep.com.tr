import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AileBirlesimiAssessmentPage } from "@/app/components/assessment/AileBirlesimiAssessmentPage";
import { getUzunDonemCountry, UZUN_DONEM_COUNTRIES } from "@/lib/assessment/navigation";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

type Props = { params: Promise<{ ulke: string }> };

export function generateStaticParams() {
  return UZUN_DONEM_COUNTRIES.map((c) => ({ ulke: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ulke } = await params;
  const country = getUzunDonemCountry(ulke);
  if (!country) return { title: "Aile birleşimi — VisaStep" };

  const title = `${country.name} — aile birleşimi uygunluk — VisaStep`;
  const description = `${country.name} aile birleşimi başvurusu için evrak ve kanal özeti.`;
  const base = getSiteUrl();
  const url = new URL(`/degerlendirme/uzun-donem/${ulke}/aile-birlesimi`, base).toString();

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

export default async function AileBirlesimiRoute({ params }: Props) {
  const { ulke } = await params;
  const country = getUzunDonemCountry(ulke);
  if (!country) notFound();

  return <AileBirlesimiAssessmentPage country={country} />;
}
