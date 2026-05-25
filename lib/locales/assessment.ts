import assessmentEn from "@/locales/assessment/en.json";
import assessmentRu from "@/locales/assessment/ru.json";
import assessmentTr from "@/locales/assessment/tr.json";
import type { Locale } from "@/lib/locales/home";

export type AssessmentCopy = typeof assessmentTr;

export const assessmentCopy: Record<Locale, AssessmentCopy> = {
  tr: assessmentTr,
  en: assessmentEn,
  ru: assessmentRu,
};
