import blogEn from "@/locales/blog/en.json";
import blogRu from "@/locales/blog/ru.json";
import blogTr from "@/locales/blog/tr.json";
import type { Locale } from "@/lib/locales/home";

export type BlogUiCopy = typeof blogTr;

export const blogCopy: Record<Locale, BlogUiCopy> = {
  tr: blogTr,
  en: blogEn,
  ru: blogRu,
};
