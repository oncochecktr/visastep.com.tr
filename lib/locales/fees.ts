import tr from "@/locales/fees/tr.json";
import en from "@/locales/fees/en.json";
import ru from "@/locales/fees/ru.json";
import type { Locale } from "@/lib/locales/home";

export type FeesPageCopy = typeof tr;

export const feesCopy: Record<Locale, FeesPageCopy> = { tr, en, ru };
