import { getSiteUrl } from "@/lib/site";
import { siteBrand } from "@/lib/seo";

export type BreadcrumbJsonLdItem = {
  name: string;
  path: string;
};

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbJsonLdItem[] }) {
  const origin = getSiteUrl().origin;
  const trail = [{ name: siteBrand, path: "/" }, ...items];

  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, origin).toString(),
    })),
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
