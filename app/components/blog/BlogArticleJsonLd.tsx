import { getPostLocale, type BlogPost } from "@/lib/blog";
import { getSiteUrl } from "@/lib/site";
import { siteBrand } from "@/lib/seo";
import type { Locale } from "@/lib/locales/home";

export function BlogArticleJsonLd({ post, locale }: { post: BlogPost; locale: Locale }) {
  const content = getPostLocale(post, locale);
  if (!content) return null;

  const origin = getSiteUrl().origin;
  const url = `${origin}/blog/${post.slug}`;

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: content.title,
    description: content.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      name: siteBrand,
    },
    publisher: {
      "@type": "Organization",
      name: siteBrand,
      url: origin,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: locale === "tr" ? "tr-TR" : locale === "ru" ? "ru-RU" : "en-US",
    url,
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteBrand, item: origin },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${origin}/blog` },
      { "@type": "ListItem", position: 3, name: content.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}
