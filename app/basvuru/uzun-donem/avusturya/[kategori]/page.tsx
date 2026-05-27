import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AustriaLongTermCategoryClient } from "@/app/components/application/AustriaLongTermCategoryClient";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";
import {
  AUSTRIA_LONG_TERM_CATEGORIES,
  getAustriaLongTermCategory,
} from "@/lib/visa-data/long-term-forms/austria/categories";

type Props = { params: Promise<{ kategori: string }> };

export function generateStaticParams() {
  return AUSTRIA_LONG_TERM_CATEGORIES.map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const category = getAustriaLongTermCategory(kategori);
  if (!category) return { title: pageTitle("Avusturya form") };

  const title = pageTitle(`${category.label_tr} — Avusturya form`);
  const description = category.description_tr;
  const base = getSiteUrl();
  const url = new URL(`/basvuru/uzun-donem/avusturya/${kategori}`, base).toString();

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

export default async function AustriaLongTermCategoryPage({ params }: Props) {
  const { kategori } = await params;
  if (!getAustriaLongTermCategory(kategori)) notFound();
  return <AustriaLongTermCategoryClient kategori={kategori} />;
}
