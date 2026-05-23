"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { applicationCopy } from "@/lib/locales/application";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

export function BasvuruHub() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => applicationCopy[locale], [locale]);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h1 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{t.chooserTitle}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.chooserSubtitle}</p>

        <ul className="mt-8 grid list-none gap-4 sm:grid-cols-2">
          <li>
            <Link
              href="/basvuru/abd"
              className="flex min-h-[120px] flex-col rounded-xl border border-slate-200 bg-gradient-to-b from-sky-50 to-white p-6 shadow-sm transition hover:border-sky-300 hover:shadow-md dark:border-slate-700 dark:from-sky-950/40 dark:to-slate-950 dark:hover:border-sky-600"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
                {t.chooserAbdBadge}
              </span>
              <span className="mt-2 text-lg font-semibold text-navy-900 dark:text-slate-50">
                {t.chooserAbdTitle}
              </span>
              <span className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.chooserAbdDesc}</span>
            </Link>
          </li>
          <li>
            <Link
              href="/basvuru/schengen"
              className="flex min-h-[120px] flex-col rounded-xl border border-slate-200 bg-gradient-to-b from-emerald-50 to-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow-md dark:border-slate-700 dark:from-emerald-950/30 dark:to-slate-950 dark:hover:border-emerald-600"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                {t.chooserSchengenBadge}
              </span>
              <span className="mt-2 text-lg font-semibold text-navy-900 dark:text-slate-50">
                {t.chooserSchengenTitle}
              </span>
              <span className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.chooserSchengenDesc}</span>
            </Link>
          </li>
        </ul>

        <p className="mt-8 text-center">
          <Link
            href="/"
            className="text-sm font-medium text-sky-600 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
          >
            ← {t.backHome}
          </Link>
        </p>
      </div>
    </SiteLayout>
  );
}
