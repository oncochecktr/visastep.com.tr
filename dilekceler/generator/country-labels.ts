import { CONSULATE_COUNTRIES, type ConsulateCountry } from "./consulates";
import type { LetterLang, OutputLang } from "./types";

export const COUNTRY_LABELS: Record<ConsulateCountry, { tr: string; en: string }> = {
  ABD: { tr: "Amerika Birleşik Devletleri (ABD)", en: "United States (US)" },
  Almanya: { tr: "Almanya", en: "Germany" },
  Fransa: { tr: "Fransa", en: "France" },
  İtalya: { tr: "İtalya", en: "Italy" },
  Hollanda: { tr: "Hollanda", en: "Netherlands" },
  Belçika: { tr: "Belçika", en: "Belgium" },
  İspanya: { tr: "İspanya", en: "Spain" },
  Portekiz: { tr: "Portekiz", en: "Portugal" },
  Yunanistan: { tr: "Yunanistan", en: "Greece" },
  Avusturya: { tr: "Avusturya", en: "Austria" },
  İsviçre: { tr: "İsviçre", en: "Switzerland" },
  Polonya: { tr: "Polonya", en: "Poland" },
  İngiltere: { tr: "İngiltere (UK)", en: "United Kingdom (UK)" },
  Norveç: { tr: "Norveç", en: "Norway" },
  Danimarka: { tr: "Danimarka", en: "Denmark" },
  Finlandiya: { tr: "Finlandiya", en: "Finland" },
  İsveç: { tr: "İsveç", en: "Sweden" },
  Çekya: { tr: "Çekya", en: "Czech Republic" },
  Macaristan: { tr: "Macaristan", en: "Hungary" },
  Japonya: { tr: "Japonya", en: "Japan" },
  Kanada: { tr: "Kanada", en: "Canada" },
  Avustralya: { tr: "Avustralya", en: "Australia" },
};

/** Mektup dili seçimine göre form arayüzü dili (yerel dil / both → Türkçe form). */
export function letterFormLang(dil: OutputLang): "tr" | "en" {
  return dil === "en" ? "en" : "tr";
}

export function getCountryLabel(country: string, dil: OutputLang): string {
  const key = country as ConsulateCountry;
  const labels = COUNTRY_LABELS[key];
  if (!labels) return country;
  const lang = letterFormLang(dil);
  if (dil === "both") {
    return `${labels.tr} · ${labels.en}`;
  }
  return labels[lang];
}

export function listCountriesForSelect(dil: OutputLang): { value: ConsulateCountry; label: string }[] {
  return CONSULATE_COUNTRIES.map((value) => ({
    value,
    label: getCountryLabel(value, dil),
  }));
}

const YAKINLIK_TR = ["Kardeş", "Ebeveyn", "Çocuk", "Eş", "Arkadaş", "Diğer akraba"] as const;
const YAKINLIK_EN = ["Sibling", "Parent", "Child", "Spouse", "Friend", "Other relative"] as const;

/** Mektup dili değişince yakınlık seçimini aynı indekste karşı dile çevirir. */
export function remapYakinlik(value: string, toDil: OutputLang): string {
  const idxTr = YAKINLIK_TR.indexOf(value as (typeof YAKINLIK_TR)[number]);
  const idxEn = YAKINLIK_EN.indexOf(value as (typeof YAKINLIK_EN)[number]);
  const idx = idxTr >= 0 ? idxTr : idxEn;
  if (idx < 0) return value;
  return letterFormLang(toDil) === "en" ? YAKINLIK_EN[idx] : YAKINLIK_TR[idx];
}
