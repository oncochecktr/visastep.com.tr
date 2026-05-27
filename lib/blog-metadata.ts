import type { Metadata } from "next";
import { getPostLocale, type BlogPost } from "@/lib/blog";
import { getSiteUrl } from "@/lib/site";
import { pageTitle, pageTitleForTemplate } from "@/lib/seo/page-title";
import { siteBrand, siteOgImage } from "@/lib/seo";
import type { Locale } from "@/lib/locales/home";

const ogLocaleMap: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
  ru: "ru_RU",
};

export function buildBlogIndexMetadata(meta: { title: string; description: string }): Metadata {
  const base = getSiteUrl();
  const url = new URL("/blog", base);

  return {
    title: pageTitle(meta.title),
    description: meta.description,
    robots: { index: true, follow: true },
    alternates: { canonical: url.toString() },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: siteBrand,
      title: meta.title,
      description: meta.description,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [siteOgImage.url],
    },
  };
}

export function buildBlogPostMetadata(post: BlogPost, primaryLocale: Locale = "tr"): Metadata {
  const content = getPostLocale(post, primaryLocale);
  if (!content) {
    return { title: "Blog" };
  }

  const base = getSiteUrl();
  const url = new URL(`/blog/${post.slug}`, base);

  return {
    title: pageTitleForTemplate(content.title),
    description: content.description,
    keywords: content.keywords,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url.toString(),
    },
    openGraph: {
      type: "article",
      locale: ogLocaleMap[primaryLocale],
      url,
      siteName: siteBrand,
      title: content.title,
      description: content.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [siteOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: content.title,
      description: content.description,
      images: [siteOgImage.url],
    },
  };
}
