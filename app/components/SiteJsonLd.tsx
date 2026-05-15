import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteDescription } from "@/lib/seo";
import { getSocialSameAs } from "@/lib/social";

export function SiteJsonLd() {
  const origin = getSiteUrl().origin;
  const sameAs = getSocialSameAs();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteBrand,
    url: origin,
    description: siteDescription,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteBrand,
    url: origin,
    description: siteDescription,
    inLanguage: ["tr-TR", "en-US", "ru-RU"],
    publisher: { "@type": "Organization", name: siteBrand, url: origin },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  );
}
