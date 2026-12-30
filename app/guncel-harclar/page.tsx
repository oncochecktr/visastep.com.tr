import type { Metadata } from "next";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { FeesPageClient } from "@/app/components/fees/FeesPageClient";
import { BreadcrumbJsonLd } from "@/app/components/seo/BreadcrumbJsonLd";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";
import { getFees, getExchangeRates } from "@/visa-intelligence";

export const revalidate = 3600;

const pageTitle = "Güncel vize harçları";
const pageDescription =
  "Resmi başvuru merkezlerinden güncel konsolosluk ve hizmet ücretleri. TCMB kuru ile TRY karşılığı.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/guncel-harclar", base);

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: url.toString(),
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: siteBrand,
      title: pageTitle,
      description: pageDescription,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [siteOgImage.url],
    },
  };
}

export default async function GuncelHarclarPage() {
  const [initial, exchangeRates] = await Promise.all([getFees(), getExchangeRates()]);

  return (
    <SiteLayout>
      <BreadcrumbJsonLd items={[{ name: "Güncel vize harçları", path: "/guncel-harclar" }]} />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <FeesPageClient initial={initial} exchangeRates={exchangeRates} />
      </main>
    </SiteLayout>
  );
}
