import appEn from "@/locales/application/en.json";
import appRu from "@/locales/application/ru.json";
import appTr from "@/locales/application/tr.json";
import type { Locale } from "@/lib/locales/home";

export type ApplicationFormCopy = typeof appTr;

export const applicationCopy: Record<Locale, ApplicationFormCopy> = {
  tr: appTr,
  en: appEn,
  ru: appRu,
};
