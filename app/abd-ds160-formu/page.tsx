import type { Metadata } from "next";
import { Ds160LandingPage } from "@/app/components/landing/Ds160LandingPage";
import { FaqJsonLd } from "@/app/components/seo/FaqJsonLd";
import { BreadcrumbJsonLd } from "@/app/components/seo/BreadcrumbJsonLd";
import { getPostsMatching } from "@/lib/blog";
import { homeCopy } from "@/lib/locales/home";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteOgImage } from "@/lib/seo";

import { pageTitle } from "@/lib/seo/page-title";

const title = pageTitle("ABD DS-160 formu ve vize randevu desteği");
const description =
  "DS-160 formu doldurma, ABD vize randevu hazırlığı, CEAC confirmation page ve mülakat öncesi kontrol desteği.";
const keywords = [
  "ds-160 nasıl doldurulur",
  "ds 160 formu doldurma",
  "abd vize randevu",
  "amerika vizesi ds-160",
  "ds 160 onay sayfası",
  "ceac ds-160",
  "ustraveldocs randevu",
  "usvisa-info randevu",
  "abd vize randevu nasıl alınır",
  "ds-160 confirmation page",
  "ds160 retrieve application",
  "ds-160 formu güncelleme",
  "b1 b2 ds-160",
  "turist vizesi ds160",
  "abd vize başvurusu adımları",
];

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();
  const url = new URL("/abd-ds160-formu", base).toString();

  return {
    title,
    description,
    keywords,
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
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteOgImage.url],
    },
  };
}

export default function AbdDs160FormPage() {
  const guidePosts = getPostsMatching(
    ["ds-160", "ds160", "abd-vize", "amerika-vize", "b1-b2"],
    8,
  );
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "ABD DS-160", path: "/abd-ds160-formu" }]} />
      <FaqJsonLd
        items={homeCopy.tr.landingDs160.page.faq.map((item) => ({
          question: item.question,
          answer: item.answer,
        }))}
      />
      <Ds160LandingPage guidePosts={guidePosts} />
    </>
  );
}
