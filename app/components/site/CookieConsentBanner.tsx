"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { hasCookieConsent, persistCookieConsent, subscribeCookieConsent } from "@/lib/cookie-consent";
import { homeCopy, type Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import { readHomeTourActive, subscribeHomeTourActive } from "@/lib/visastep-onboarding";

export function CookieConsentBanner() {
  const [mounted, setMounted] = useState(false);
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const consented = useSyncExternalStore(subscribeCookieConsent, hasCookieConsent, () => false);
  const tourActive = useSyncExternalStore(subscribeHomeTourActive, readHomeTourActive, () => false);

  useEffect(() => {
    setMounted(true);
    if (hasCookieConsent()) {
      document.documentElement.classList.remove("vs-cookie-pending");
    }
  }, []);

  const t = homeCopy[locale].cookieConsent;

  const acceptEssential = useCallback(() => {
    persistCookieConsent("essential");
  }, []);

  const acceptAll = useCallback(() => {
    persistCookieConsent("all");
  }, []);

  if (!mounted || consented || tourActive) return null;

  return (
    <div
      id="cookie-consent-banner"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
      className="fixed inset-x-0 bottom-0 z-[90] border-t border-slate-200/90 bg-white/95 p-4 shadow-[0_-8px_30px_rgba(15,23,42,0.12)] backdrop-blur-md transition-transform duration-300 ease-out dark:border-slate-700 dark:bg-slate-950/95 sm:p-5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 max-w-3xl">
          <p id="cookie-consent-title" className="text-sm font-semibold text-navy-900 dark:text-slate-50">
            {t.title}
          </p>
          <p id="cookie-consent-desc" className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {t.body}{" "}
            <Link href="/kvkk#cerezler" className="font-medium text-sky-700 underline underline-offset-2 dark:text-sky-400">
              {t.policyLink}
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
          <button
            type="button"
            onClick={acceptEssential}
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {t.acceptEssential}
          </button>
          <button
            type="button"
            onClick={acceptAll}
            className="rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            {t.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
}
