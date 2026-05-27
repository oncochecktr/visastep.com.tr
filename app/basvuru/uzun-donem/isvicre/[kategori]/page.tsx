import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SwitzerlandLongTermCategoryClient } from "@/app/components/application/SwitzerlandLongTermCategoryClient";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";
import {
  SWITZERLAND_LONG_TERM_CATEGORIES,
  getSwitzerlandLongTermCategory,
} from "@/lib/visa-data/long-term-forms/switzerland/categories";

type Props = { params: Promise<{ kategori: string }> };

export function generateStaticParams() {
  return SWITZERLAND_LONG_TERM_CATEGORIES.map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const category = getSwitzerlandLongTermCategory(kategori);
  if (!category) return { title: pageTitle("İsviçre form") };

  const title = pageTitle(`${category.label_tr} — İsviçre form`);
  const description = category.description_tr;
  const base = getSiteUrl();
  const url = new URL(`/basvuru/uzun-donem/isvicre/${kategori}`, base).toString();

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

export default async function SwitzerlandLongTermCategoryPage({ params }: Props) {
  const { kategori } = await params;
  if (!getSwitzerlandLongTermCategory(kategori)) notFound();
  return <SwitzerlandLongTermCategoryClient kategori={kategori} />;
}
