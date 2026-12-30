import type { Metadata } from "next";
import { ToolsPageClient } from "@/app/components/tools/ToolsPageClient";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { BreadcrumbJsonLd } from "@/app/components/seo/BreadcrumbJsonLd";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = pageTitle("Araçlar");
const description =
  "Ücretsiz vize başvuru araçları — profil analizi, dilekçe, harçlar ve belge checklist. Sonuçlar cihazınızda üretilir.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/araclar", base).toString();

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

export default function AraclarPage() {
  return (
    <SiteLayout>
      <BreadcrumbJsonLd items={[{ name: "Araçlar", path: "/araclar" }]} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <ToolsPageClient />
      </div>
    </SiteLayout>
  );
}
