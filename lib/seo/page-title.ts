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

/** Ana sayfa gibi tam başlık — şablon uygulanmaz */
export function pageTitleAbsolute(full: string): Metadata["title"] {
  return { absolute: full.trim() };
}
