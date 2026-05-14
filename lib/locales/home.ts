import homeEn from "@/locales/en.json";
import homeRu from "@/locales/ru.json";
import homeTr from "@/locales/tr.json";

export type Locale = "tr" | "ru" | "en";

export const locales: Locale[] = ["tr", "ru", "en"];

export type HomeCopy = typeof homeTr;

export const homeCopy: Record<Locale, HomeCopy> = {
  tr: homeTr,
  ru: homeRu,
  en: homeEn,
};
