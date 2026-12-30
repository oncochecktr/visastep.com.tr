import type { Metadata } from "next";
import { FullDisclaimer } from "@/app/components/assessment/AssessmentDisclaimers";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { BreadcrumbJsonLd } from "@/app/components/seo/BreadcrumbJsonLd";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

import { pageTitle } from "@/lib/seo/page-title";

const title = pageTitle("Sorumluluk reddi");
const description = "VisaStep profil analizi ve platform kullanımına ilişkin sorumluluk reddi beyanı.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/sorumluluk-reddi", base).toString();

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

export default function SorumlulukReddiPage() {
  return (
    <SiteLayout>
      <BreadcrumbJsonLd items={[{ name: "Sorumluluk reddi", path: "/sorumluluk-reddi" }]} />
      <FullDisclaimer />
    </SiteLayout>
  );
}
