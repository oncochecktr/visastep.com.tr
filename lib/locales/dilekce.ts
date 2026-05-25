import tr from "@/locales/dilekce/tr.json";
import en from "@/locales/dilekce/en.json";
import ru from "@/locales/dilekce/ru.json";
import type { Locale } from "@/lib/locales/home";

export type DilekcePageCopy = typeof tr;

export const dilekceCopy: Record<Locale, DilekcePageCopy> = { tr, en, ru };
