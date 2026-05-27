"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { applicationCopy } from "@/lib/locales/application";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

const CHOOSER_CARD_BASE =
  "group flex h-full w-full min-h-[12.5rem] flex-col rounded-2xl border-2 bg-gradient-to-b p-6 shadow-sm transition duration-200 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-950";

const CHOOSER_CARD_ABD =
  `${CHOOSER_CARD_BASE} border-sky-400/75 from-sky-50 to-white shadow-sky-500/10 ring-sky-400/25 hover:border-sky-500 hover:shadow-md hover:shadow-sky-500/20 hover:ring-sky-400/40 dark:border-sky-500/60 dark:from-sky-950/40 dark:to-slate-950 dark:ring-sky-500/20 dark:hover:border-sky-400 dark:hover:ring-sky-400/35`;

const CHOOSER_CARD_SCHENGEN =
  `${CHOOSER_CARD_BASE} border-emerald-400/75 from-emerald-50 to-white shadow-emerald-500/10 ring-emerald-400/25 hover:border-emerald-500 hover:shadow-md hover:shadow-emerald-500/20 hover:ring-emerald-400/40 dark:border-emerald-500/60 dark:from-emerald-950/30 dark:to-slate-950 dark:ring-emerald-500/20 dark:hover:border-emerald-400 dark:hover:ring-emerald-400/35`;

export function BasvuruHub() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => applicationCopy[locale], [locale]);
  const g = t.chooserGuide;

  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] dark:text-slate-50">
            {t.chooserTitle}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.chooserSubtitle}</p>
        </header>

        <section className="mt-8" aria-labelledby="chooser-before-title">
          <FormReassuranceBanner>
            <h2 id="chooser-before-title" className="text-sm font-semibold text-navy-900 dark:text-slate-50">
              {g.beforeTitle}
            </h2>
            <ul className="mt-3 list-none space-y-2 text-sm leading-relaxed">
              {g.beforeBullets.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600/80 dark:bg-sky-400/80" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-sky-950/90 dark:text-sky-100/90">{g.whyManyQuestions}</p>
            <p className="mt-3 text-sm">
              <Link
                href="/basvuru/formlarim"
                className="font-semibold text-sky-800 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-300"
              >
                {t.submissions.depotLink}
              </Link>
            </p>
            <p className="mt-4 rounded-lg border border-sky-200/60 bg-white/60 px-3.5 py-3 text-sm leading-relaxed text-sky-950 dark:border-sky-800/50 dark:bg-slate-900/30 dark:text-sky-100/95">
              {g.reassurance}
            </p>
          </FormReassuranceBanner>
          <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">{g.duration}</p>
        </section>

        <section className="mt-10" aria-label={t.chooserTitle}>
          <ul className="grid list-none gap-4 sm:grid-cols-2 sm:items-stretch">
            <li className="flex">
              <Link href="/basvuru/abd" className={CHOOSER_CARD_ABD}>
                <span className="text-xs font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
                  {t.chooserAbdBadge}
                </span>
                <span className="mt-2 text-lg font-semibold text-navy-900 dark:text-slate-50">{t.chooserAbdTitle}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.chooserAbdDesc}</span>
                <span className="mt-4 border-t border-sky-200/80 pt-3 text-xs leading-relaxed text-slate-500 group-hover:text-slate-600 dark:border-sky-800/50 dark:text-slate-400 dark:group-hover:text-slate-300">
                  {g.abdNote}
                </span>
              </Link>
            </li>
            <li className="flex">
              <Link href="/basvuru/schengen" className={CHOOSER_CARD_SCHENGEN}>
                <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  {t.chooserSchengenBadge}
                </span>
                <span className="mt-2 text-lg font-semibold text-navy-900 dark:text-slate-50">
                  {t.chooserSchengenTitle}
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t.chooserSchengenDesc}
                </span>
                <span className="mt-4 border-t border-emerald-200/80 pt-3 text-xs leading-relaxed text-slate-500 group-hover:text-slate-600 dark:border-emerald-800/50 dark:text-slate-400 dark:group-hover:text-slate-300">
                  {g.schengenNote}
                </span>
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-center text-sm text-slate-600 dark:text-slate-400">
            {g.selectHint}{" "}
            <Link
              href="/degerlendirme"
              className="font-medium text-sky-700 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
            >
              {g.longTermLink}
            </Link>
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <div
            className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3.5 text-sm leading-relaxed text-slate-700 shadow-sm shadow-slate-900/[0.03] dark:border-slate-600/60 dark:bg-slate-800/40 dark:text-slate-300"
            role="note"
          >
            {g.platformNote}
          </div>
          <p className="text-center text-xs text-slate-500 dark:text-slate-500">{g.officialNote}</p>
        </section>

        <p className="mt-10 text-center">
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
