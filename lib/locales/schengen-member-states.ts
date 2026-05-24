import {
  schengenChecklistEn,
  schengenCountryOrderEn,
} from "./schengen-checklist-en";
import {
  schengenChecklistRu,
  schengenCountryOrderRu,
} from "./schengen-checklist-ru";
import {
  schengenChecklistTr,
  schengenCountryOrderTr,
} from "./schengen-checklist-tr";
import type { Locale } from "./home";

const BY_LOCALE = {
  tr: { data: schengenChecklistTr, order: schengenCountryOrderTr },
  en: { data: schengenChecklistEn, order: schengenCountryOrderEn },
  ru: { data: schengenChecklistRu, order: schengenCountryOrderRu },
} as const;

export function getSchengenMemberStateLabel(key: string, locale: Locale): string {
  if (!key) return "";
  const { data } = BY_LOCALE[locale];
  return data.countries[key]?.label ?? key;
}

export function getSchengenMemberStateOptions(locale: Locale): { value: string; label: string }[] {
  const { data, order } = BY_LOCALE[locale];
  return order.map((key) => ({
    value: key,
    label: data.countries[key]?.label ?? key,
  }));
}
