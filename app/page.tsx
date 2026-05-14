import type { Metadata } from "next";
import { HomePage } from "./components/home/HomePage";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteDescription, siteOgImage, siteTitle } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const base = getSiteUrl();

  return {
    title: siteTitle,
    description: siteDescription,
    alternates: {
      canonical: new URL("/", base).toString(),
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: base,
      siteName: siteBrand,
      title: siteTitle,
      description: siteDescription,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: siteDescription,
      images: [siteOgImage.url],
    },
  };
}

export default function Home() {
  return <HomePage />;
}
