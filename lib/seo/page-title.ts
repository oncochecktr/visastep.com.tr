import type { Metadata } from "next";
import { siteBrand } from "@/lib/seo";

/**
 * Root layout `title.template` = `%s | VisaStep`
 * Sayfa başlığında marka suffix kullanmayın; şablon ekler.
 */
export function pageTitle(label: string): string {
  return label
    .replace(/\s*\|\s*VisaStep\s*$/i, "")
    .replace(new RegExp(`\\s*[—–-]\\s*${siteBrand}\\s*$`, "i"), "")
    .trim();
}

const TITLE_TEMPLATE_SUFFIX = ` | ${siteBrand}`;

/**
 * Layout şablonu (`%s | VisaStep`) sonrası toplam ≤ maxTotal karakter.
 * Uzun blog başlıkları için SERP uyumu.
 */
export function pageTitleForTemplate(label: string, maxTotal = 60): string {
  const clean = pageTitle(label);
  const maxLabel = maxTotal - TITLE_TEMPLATE_SUFFIX.length;
  if (maxLabel < 12 || clean.length <= maxLabel) return clean;

  let cut = clean.slice(0, maxLabel - 1).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > Math.floor(maxLabel * 0.55)) {
    cut = cut.slice(0, lastSpace);
  }
  return `${cut}…`;
}

/** Ana sayfa gibi tam başlık — şablon uygulanmaz */
export function pageTitleAbsolute(full: string): Metadata["title"] {
  return { absolute: full.trim() };
}
