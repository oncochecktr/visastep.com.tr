import type { Metadata } from "next";
import { SchengenOfficialFormsClient } from "@/app/components/tools/SchengenOfficialFormsClient";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { BreadcrumbJsonLd } from "@/app/components/seo/BreadcrumbJsonLd";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = pageTitle("Schengen resmi başvuru formları");
const description =
  "Türkiye'den Schengen kısa dönem vize başvurusu: ülkeye göre online form, PDF ve başvuru merkezi linkleri — resmi kaynaklarla.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/araclar/schengen-formlar", base).toString();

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

export default function SchengenFormlarPage() {
  return (
    <SiteLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Araçlar", path: "/araclar" },
          { name: "Schengen resmi formlar", path: "/araclar/schengen-formlar" },
        ]}
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SchengenOfficialFormsClient />
      </div>
    </SiteLayout>
  );
}
