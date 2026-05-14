import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteDescription } from "@/lib/seo";
import { getSocialSameAs } from "@/lib/social";

export function SiteJsonLd() {
  const origin = getSiteUrl().origin;
  const sameAs = getSocialSameAs();
  const payload = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteBrand,
    url: origin,
    description: siteDescription,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
