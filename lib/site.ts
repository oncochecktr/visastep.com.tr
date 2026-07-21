import { sitePublicUrl } from "@/lib/seo";

/**
 * Canonical site URL for metadata, sitemap, JSON-LD.
 * Production: NEXT_PUBLIC_SITE_URL=https://www.visastep.com.tr (Vercel env).
 * VERCEL_URL apex döndürse bile www kullanılır (Cloudflare canonical ile uyumlu).
 */
export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (raw) {
    try {
      const normalized = raw.endsWith("/") ? raw.slice(0, -1) : raw;
      return new URL(normalized);
    } catch {
      // fall through
    }
  }

  const vercel = process.env.VERCEL_URL?.toLowerCase();
  if (vercel) {
    const bare = vercel.replace(/^www\./, "");
    if (bare === "visastep.com.tr") {
      return new URL(sitePublicUrl);
    }
    return new URL(`https://${vercel}`);
  }

  const port = process.env.PORT?.trim() || "4000";
  return new URL(`http://localhost:${port}`);
}
