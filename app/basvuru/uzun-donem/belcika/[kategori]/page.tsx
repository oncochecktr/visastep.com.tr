import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BelgiumLongTermCategoryClient } from "@/app/components/application/BelgiumLongTermCategoryClient";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";
import {
  BELGIUM_LONG_TERM_CATEGORIES,
  getBelgiumLongTermCategory,
} from "@/lib/visa-data/long-term-forms/belgium/categories";

type Props = { params: Promise<{ kategori: string }> };

export function generateStaticParams() {
  return BELGIUM_LONG_TERM_CATEGORIES.map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const category = getBelgiumLongTermCategory(kategori);
  if (!category) return { title: pageTitle("Belçika form") };

  const title = pageTitle(`${category.label_tr} — Belçika form`);
  const description = category.description_tr;
  const base = getSiteUrl();
  const url = new URL(`/basvuru/uzun-donem/belcika/${kategori}`, base).toString();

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

export default async function BelgiumLongTermCategoryPage({ params }: Props) {
  const { kategori } = await params;
  if (!getBelgiumLongTermCategory(kategori)) notFound();
  return <BelgiumLongTermCategoryClient kategori={kategori} />;
}
