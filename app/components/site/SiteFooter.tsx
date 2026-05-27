"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { SiteFooterControls } from "@/app/components/site/SiteFooterControls";
import { SiteLogo } from "@/app/components/SiteLogo";
import { homeCopy, type Locale } from "@/lib/locales/home";
import {
  LOCALE_CHANGE_EVENT,
  readLocale,
  subscribeLocale,
} from "@/lib/visastep-prefs";

export function SiteFooter() {
  const hydrated = useRef(false);

  const locale = useSyncExternalStore<Locale>(
    subscribeLocale,
    () => (hydrated.current ? readLocale() : "tr"),
    () => "tr",
  );

  useEffect(() => {
    hydrated.current = true;
    queueMicrotask(() => {
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    });
  }, []);

  const t = useMemo(() => homeCopy[locale], [locale]);

  return (
    <footer className="site-footer-shell border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-h-[5.5rem] flex-col gap-3 sm:max-w-md">
            <SiteLogo size="footer" />
            <p className="text-sm font-medium text-navy-900 dark:text-slate-100">{t.brandSubtitle}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">{t.footer.privacyNote}</p>
          </div>

          <div className="flex min-h-[11rem] flex-col gap-8 sm:flex-row sm:gap-12 lg:min-h-[9rem] lg:gap-16">
            {"siteTitle" in t.footer && t.footer.siteLinks?.length ? (
              <nav aria-label={t.footer.siteTitle} className="min-w-[9.5rem]">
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

            <nav aria-label={t.footer.guidesTitle} className="min-w-[9.5rem]">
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

          <div className="flex min-h-[5.5rem] flex-col gap-3 text-sm lg:items-end">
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

        <SiteFooterControls />
      </div>
    </footer>
  );
}
