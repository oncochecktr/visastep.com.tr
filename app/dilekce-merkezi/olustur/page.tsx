import type { Metadata } from "next";
import { DilekceGeneratorClient } from "@/app/components/dilekce/DilekceGeneratorClient";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { parseAmacParam, parseBelgeParam, parseOutputLangParam } from "@/dilekceler/generator";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";
import tr from "@/locales/dilekce/tr.json";

const { title: pageTitle, description: pageDescription } = tr.metaGenerator;

type Props = {
  searchParams: Promise<{ amac?: string; belge?: string; dil?: string }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/dilekce-merkezi/olustur", base);

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: url.toString() },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: siteBrand,
      title: pageTitle,
      description: pageDescription,
      images: [siteOgImage],
    },
  };
}

export default async function DilekceOlusturPage({ searchParams }: Props) {
  const sp = await searchParams;
  const initialAmac = parseAmacParam(sp.amac);
  const initialBelge = parseBelgeParam(sp.belge);
  const initialDil = parseOutputLangParam(sp.dil);

  return (
    <SiteLayout mainClassName="overflow-x-hidden p-0">
      <DilekceGeneratorClient initialAmac={initialAmac} initialBelge={initialBelge} initialDil={initialDil} />
    </SiteLayout>
  );
}
