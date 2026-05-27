import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UzunDonemCountryPage } from "@/app/components/assessment/UzunDonemCountryPage";
import { getUzunDonemCountry, UZUN_DONEM_COUNTRIES } from "@/lib/assessment/navigation";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";

type Props = { params: Promise<{ ulke: string }> };

export function generateStaticParams() {
  return UZUN_DONEM_COUNTRIES.map((c) => ({ ulke: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ulke } = await params;
  const country = getUzunDonemCountry(ulke);
  if (!country) return { title: pageTitle("Uygunluk testi") };

  const title = pageTitle(`${country.name} — uzun dönem uygunluk`);
  const description = `${country.name} için çalışma izni ve aile birleşimi uygunluk testleri.`;
  const base = getSiteUrl();
  const url = new URL(`/degerlendirme/uzun-donem/${ulke}`, base).toString();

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

export default async function UzunDonemCountryRoute({ params }: Props) {
  const { ulke } = await params;
  const country = getUzunDonemCountry(ulke);
  if (!country) notFound();

  return <UzunDonemCountryPage country={country} />;
}
