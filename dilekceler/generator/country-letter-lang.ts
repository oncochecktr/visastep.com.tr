import type { ConsulateCountry } from "./consulates";
import type { LetterLang, OutputLang } from "./types";

/** Hedef ülke konsolosluğunun isteyebileceği yerel mektup dili */
export const COUNTRY_NATIVE_LETTER_LANG: Partial<Record<ConsulateCountry, LetterLang>> = {
  Almanya: "de",
  Avusturya: "de",
  İsviçre: "de",
  İspanya: "es",
  İtalya: "it",
  Fransa: "fr",
  Hollanda: "nl",
  Portekiz: "pt",
  Belçika: "fr",
};

const BASE_LANG_OPTIONS: OutputLang[] = ["tr", "en", "both"];

export function getNativeLetterLang(country: string): LetterLang | undefined {
  return COUNTRY_NATIVE_LETTER_LANG[country as ConsulateCountry];
}

export function getLetterLangOptions(country: string): OutputLang[] {
  const native = getNativeLetterLang(country);
  if (!native) return BASE_LANG_OPTIONS;
  return ["tr", "en", native, "both"];
}

/** Ülke değişince seçili dil geçersizse Türkçe'ye döner */
export function normalizeLetterLang(dil: OutputLang, country: string): OutputLang {
  const options = getLetterLangOptions(country);
  return options.includes(dil) ? dil : "tr";
}

export function isNativeLetterLang(lang: LetterLang): boolean {
  return lang !== "tr" && lang !== "en";
}
