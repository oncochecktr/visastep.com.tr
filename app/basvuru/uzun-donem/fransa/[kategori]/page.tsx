import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FranceLongTermCategoryClient } from "@/app/components/application/FranceLongTermCategoryClient";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";
import {
  FRANCE_LONG_TERM_CATEGORIES,
  getFranceLongTermCategory,
} from "@/lib/visa-data/long-term-forms/france/categories";

type Props = { params: Promise<{ kategori: string }> };

export function generateStaticParams() {
  return FRANCE_LONG_TERM_CATEGORIES.map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const category = getFranceLongTermCategory(kategori);
  if (!category) return { title: pageTitle("Fransa form") };

  const title = pageTitle(`${category.label_tr} — Fransa form`);
  const description = category.description_tr;
  const base = getSiteUrl();
  const url = new URL(`/basvuru/uzun-donem/fransa/${kategori}`, base).toString();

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

export default async function FranceLongTermCategoryPage({ params }: Props) {
  const { kategori } = await params;
  if (!getFranceLongTermCategory(kategori)) {
    notFound();
  }
  return <FranceLongTermCategoryClient kategori={kategori} />;
}
