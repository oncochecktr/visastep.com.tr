import homeEnBase from "@/locales/en.json";
import homeRuBase from "@/locales/ru.json";
import homeTrBase from "@/locales/tr.json";
import type { Locale } from "@/lib/locales/home";

/** JSON kökünden — TypeScript ve runtime için tek kaynak tipi */
export type WhatsAppLeadCopy = NonNullable<(typeof homeTrBase)["whatsappLead"]>;

const FALLBACK: WhatsAppLeadCopy = homeTrBase.whatsappLead as WhatsAppLeadCopy;

const BY_LOCALE: Record<Locale, WhatsAppLeadCopy | undefined> = {
  tr: homeTrBase.whatsappLead as WhatsAppLeadCopy | undefined,
  en: homeEnBase.whatsappLead as WhatsAppLeadCopy | undefined,
  ru: homeRuBase.whatsappLead as WhatsAppLeadCopy | undefined,
};

export function getWhatsappLeadCopy(locale: Locale): WhatsAppLeadCopy {
  return BY_LOCALE[locale] ?? BY_LOCALE.tr ?? FALLBACK;
}
