import type { Metadata } from "next";
import { Suspense } from "react";
import { StepFormWizard } from "@/app/components/application/StepFormWizard";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

import { pageTitle } from "@/lib/seo/page-title";

const title = pageTitle("ABD (DS-160) başvuru formu");
const description =
  "ABD vize başvurusu için adım adım form. Anadil adı, pasaport ve DS-160 alanları.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru/abd", base).toString();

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

export default function AbdBasvuruPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16 text-center text-slate-500">…</div>
      }
    >
      <StepFormWizard formFlow="us" />
    </Suspense>
  );
}
