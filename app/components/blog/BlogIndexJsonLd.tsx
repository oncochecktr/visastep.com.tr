import { getPostLocale, getPostPath, getPublishedPosts } from "@/lib/blog";
import { getSiteUrl } from "@/lib/site";
import { siteBrand } from "@/lib/seo";

export function BlogIndexJsonLd() {
  const origin = getSiteUrl().origin;
  const posts = getPublishedPosts();

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteBrand} Blog`,
    url: `${origin}/blog`,
    numberOfItems: posts.length,
    itemListElement: posts.map((post, index) => {
      const content = getPostLocale(post, "tr");
      return {
        "@type": "ListItem",
        position: index + 1,
        url: `${origin}${getPostPath(post.slug)}`,
        name: content?.title ?? post.slug,
      };
    }),
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
  );
}
