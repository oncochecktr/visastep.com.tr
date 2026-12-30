import type { Metadata } from "next";
import { DilekceMerkeziHub } from "@/app/components/dilekce/DilekceMerkeziHub";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { BreadcrumbJsonLd } from "@/app/components/seo/BreadcrumbJsonLd";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";
import tr from "@/locales/dilekce/tr.json";

const { title: pageTitle, description: pageDescription } = tr.meta;

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/dilekce-merkezi", base);

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: url.toString() },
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

export default function DilekceMerkeziPage() {
  return (
    <SiteLayout>
      <BreadcrumbJsonLd items={[{ name: "Dilekçe merkezi", path: "/dilekce-merkezi" }]} />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <DilekceMerkeziHub />
      </main>
    </SiteLayout>
  );
}
