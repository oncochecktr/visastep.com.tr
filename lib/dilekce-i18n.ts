import type { Locale } from "@/lib/locales/home";
import type { LocalizedText } from "@/dilekceler";

export function pickLocalized(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
