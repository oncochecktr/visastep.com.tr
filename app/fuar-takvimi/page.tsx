import type { Metadata } from "next";
import { FuarTakvimiClient } from "@/app/components/fuar-takvimi/FuarTakvimiClient";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { BreadcrumbJsonLd } from "@/app/components/seo/BreadcrumbJsonLd";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = pageTitle("Fuar takvimi — Almanya, Fransa, Hollanda");
const description =
  "Almanya, Fransa ve Hollanda ticaret fuarları — şehir, sektör ve tarihe göre keşfedin. Veriler cihazınızda saklanır.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/fuar-takvimi", base).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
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

export default function FuarTakvimiPage() {
  return (
    <SiteLayout>
      <BreadcrumbJsonLd items={[{ name: "Fuar takvimi", path: "/fuar-takvimi" }]} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <FuarTakvimiClient />
      </div>
    </SiteLayout>
  );
}
