import toolsEn from "@/locales/tools/en.json";
import toolsRu from "@/locales/tools/ru.json";
import toolsTr from "@/locales/tools/tr.json";
import type { Locale } from "@/lib/locales/home";

export type ToolsCopy = typeof toolsTr;

export const toolsCopy: Record<Locale, ToolsCopy> = {
  tr: toolsTr,
  en: toolsEn,
  ru: toolsRu,
};
