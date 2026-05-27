import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NetherlandsLongTermCategoryClient } from "@/app/components/application/NetherlandsLongTermCategoryClient";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";
import {
  getNetherlandsLongTermCategory,
  NETHERLANDS_LONG_TERM_CATEGORIES,
} from "@/lib/visa-data/long-term-forms/netherlands/categories";

type Props = { params: Promise<{ kategori: string }> };

export function generateStaticParams() {
  return NETHERLANDS_LONG_TERM_CATEGORIES.map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const category = getNetherlandsLongTermCategory(kategori);
  if (!category) return { title: pageTitle("Hollanda form") };

  const title = pageTitle(`${category.label_tr} — Hollanda form`);
  const description = category.description_tr;
  const base = getSiteUrl();
  const url = new URL(`/basvuru/uzun-donem/hollanda/${kategori}`, base).toString();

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

export default async function NetherlandsLongTermCategoryPage({ params }: Props) {
  const { kategori } = await params;
  if (!getNetherlandsLongTermCategory(kategori)) {
    notFound();
  }
  return <NetherlandsLongTermCategoryClient kategori={kategori} />;
}
