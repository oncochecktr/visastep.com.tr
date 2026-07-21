"use client";

import dynamic from "next/dynamic";
import { useLayoutEffect, useSyncExternalStore } from "react";
import { homeCopy, type Locale } from "@/lib/locales/home";
import {
  readLargeText,
  readLocale,
  readTheme,
  resolveDark,
  subscribeLargeText,
  subscribeLocale,
  subscribeTheme,
} from "@/lib/visastep-prefs";

const WhatsAppFloat = dynamic(
  () => import("@/app/components/WhatsAppFloat").then((m) => ({ default: m.WhatsAppFloat })),
  { ssr: false },
);

const CookieConsentBanner = dynamic(
  () => import("@/app/components/site/CookieConsentBanner").then((m) => ({ default: m.CookieConsentBanner })),
  { ssr: false },
);

const ScrollToTopButton = dynamic(
  () => import("@/app/components/site/ScrollToTopButton").then((m) => ({ default: m.ScrollToTopButton })),
  { ssr: false },
);

export function VisaStepChrome({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr") as Locale;
  const isDark = useSyncExternalStore(
    subscribeTheme,
    () => resolveDark(readTheme()),
    () => false,
  );
  const largeText = useSyncExternalStore(subscribeLargeText, readLargeText, () => false);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("access-large-text", largeText);
  }, [largeText]);

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = homeCopy[locale].a11y;

  return (
    <>
      <a
        href="#icerik"
        className="pointer-events-none fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white opacity-0 shadow-lg transition focus:pointer-events-auto focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900 dark:focus:ring-offset-slate-950"
      >
        {t.skipToContent}
      </a>
      {children}
      <ScrollToTopButton />
      <CookieConsentBanner />
      <WhatsAppFloat />
    </>
  );
}
