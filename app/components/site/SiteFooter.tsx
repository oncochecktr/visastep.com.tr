"use client";

import Link from "next/link";
import { useCallback, useMemo, useSyncExternalStore } from "react";
import { ThemeToggle } from "@/app/components/site/ThemeToggle";
import { SiteLogo } from "@/app/components/SiteLogo";
import { homeCopy, type Locale } from "@/lib/locales/home";
import {
  persistLargeText,
  persistTheme,
  readLargeText,
  readLocale,
  readTheme,
  subscribeLargeText,
  subscribeLocale,
  subscribeTheme,
  type ThemeMode,
} from "@/lib/visastep-prefs";

export function SiteFooter() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const themeMode = useSyncExternalStore(subscribeTheme, () => readTheme(), () => "system" as ThemeMode);
  const largeText = useSyncExternalStore(subscribeLargeText, readLargeText, () => false);

  const persistThemeCb = useCallback((next: ThemeMode) => {
    persistTheme(next);
  }, []);

  const toggleLargeText = useCallback(() => {
    persistLargeText(!largeText);
  }, [largeText]);

  const t = useMemo(() => homeCopy[locale], [locale]);

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-3 sm:max-w-md">
            <SiteLogo size="footer" />
            <p className="text-sm font-medium text-navy-900 dark:text-slate-100">{t.brandSubtitle}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">{t.footer.privacyNote}</p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-12 lg:gap-16">
            {"siteTitle" in t.footer && t.footer.siteLinks?.length ? (
              <nav aria-label={t.footer.siteTitle} className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t.footer.siteTitle}
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {t.footer.siteLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-medium text-navy-900 transition hover:text-sky-700 hover:underline dark:text-slate-200 dark:hover:text-sky-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <nav aria-label={t.footer.guidesTitle} className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t.footer.guidesTitle}
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {t.footer.guideLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-navy-900 transition hover:text-sky-700 hover:underline dark:text-slate-200 dark:hover:text-sky-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          </div>

          <div className="flex flex-col gap-3 text-sm lg:items-end">
            <div className="flex flex-col gap-1">
              <Link
                href="/kvkk"
                className="font-medium text-navy-900 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
              >
                {t.footer.kvkk}
              </Link>
              <Link
                href="/kvkk#cerezler"
                className="font-medium text-navy-900 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
              >
                {t.footer.cookies}
              </Link>
            </div>
            <p className="text-slate-500 dark:text-slate-500">
              © {new Date().getFullYear()} {t.footer.rights}
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-6 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-2 sm:items-end sm:gap-8">
          <div className="flex min-w-0 flex-col gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.a11y.themeLabel}</span>
            <ThemeToggle
              mode={themeMode}
              persist={persistThemeCb}
              labels={{
                group: t.a11y.themeLabel,
                light: t.a11y.themeLight,
                dark: t.a11y.themeDark,
                system: t.a11y.themeSystem,
              }}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-2 sm:items-end">
            <button
              type="button"
              aria-pressed={largeText}
              title={t.a11y.largeTextHint}
              onClick={toggleLargeText}
              className={`touch-manipulation w-fit rounded-md border px-3 py-2 text-xs font-semibold transition ${
                largeText
                  ? "border-navy-900 bg-navy-900 text-white dark:border-sky-500 dark:bg-sky-600"
                  : "border-slate-200 bg-slate-50 text-navy-900 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              }`}
            >
              {t.a11y.largeText}
            </button>
            <p className="max-w-sm text-xs leading-relaxed text-slate-500 sm:text-right dark:text-slate-500">
              {t.a11y.largeTextHint}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
