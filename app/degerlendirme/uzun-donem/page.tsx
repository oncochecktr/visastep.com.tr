import type { Metadata } from "next";
import { UzunDonemHubPage } from "@/app/components/assessment/UzunDonemHubPage";
import { FamilyRoadmapNav } from "@/app/components/home/FamilyRoadmapNav";
import { WorkPermitRoadmapNav } from "@/app/components/home/WorkPermitRoadmapNav";
import { getSiteUrl } from "@/lib/site";
import { pageTitle } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";

const title = pageTitle("Uzun dönem uygunluk testleri");
const description =
  "Almanya, Hollanda, Belçika, Fransa, Avusturya ve İsviçre için çalışma izni ve aile birleşimi uygunluk testleri.";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/degerlendirme/uzun-donem", base).toString();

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

export default function UzunDonemDegerlendirmePage() {
  return (
    <>
      <UzunDonemHubPage />
      <FamilyRoadmapNav />
      <WorkPermitRoadmapNav />
    </>
  );
}
