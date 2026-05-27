import type { Metadata } from "next";
import { Suspense } from "react";
import { BasvuruLegacyRedirect } from "@/app/components/application/BasvuruLegacyRedirect";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

import { pageTitle } from "@/lib/seo/page-title";

const title = pageTitle("Başvuru formu");
const description = "ABD veya Schengen başvuru formunu seçin.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/basvuru", base).toString();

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

export default function BasvuruPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16 text-center text-slate-500">…</div>
      }
    >
      <BasvuruLegacyRedirect />
    </Suspense>
  );
}
