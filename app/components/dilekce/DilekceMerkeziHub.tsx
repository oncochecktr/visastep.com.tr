"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { dilekceCategories } from "@/dilekceler";
import type { Amac } from "@/dilekceler/generator";
import { pickLocalized } from "@/lib/dilekce-i18n";
import { dilekceCopy, type DilekcePageCopy } from "@/lib/locales/dilekce";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

const CATEGORY_AMAC: Record<string, Amac> = {
  turistik: "turistik",
  ticari: "ticari",
  "aile-ziyareti": "aile",
  kulturel: "kulturel",
  ogrenci: "ogrenci",
};

export function DilekceMerkeziHub() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => dilekceCopy[locale], [locale]);

  return (
    <div className="space-y-10">
      <header className="max-w-3xl" data-tour="tour-dilekce-hub">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
          {t.hub.badge}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-navy-900 dark:text-slate-50 sm:text-4xl">
          {t.hub.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{t.hub.subtitle}</p>
        <p className="mt-3 rounded-lg border border-sky-200/80 bg-sky-50/80 px-4 py-3 text-sm text-sky-950 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-100">
          {t.hub.freeNote}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/dilekce-merkezi/olustur"
            className="inline-flex rounded-md bg-navy-900 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            {t.hub.ctaCreate}
          </Link>
          <Link
            href="/dilekce-merkezi/olustur?belge=sirket"
            className="inline-flex rounded-md border border-navy-900/20 bg-white px-6 py-3 text-base font-semibold text-navy-900 shadow-sm hover:border-sky-400 hover:bg-sky-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-600 dark:hover:bg-slate-800"
          >
            {t.hub.ctaSirketIzin}
          </Link>
        </div>
      </header>

      <section aria-labelledby="dilekce-categories">
        <h2 id="dilekce-categories" className="text-xl font-semibold text-navy-900 dark:text-slate-50">
          {t.hub.categoriesTitle}
        </h2>
        <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dilekceCategories.map((cat) => {
            const amac = CATEGORY_AMAC[cat.id];
            return (
              <li key={cat.id}>
                <Link
                  href={amac ? `/dilekce-merkezi/olustur?amac=${amac}` : "/dilekce-merkezi/olustur"}
                  className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-700"
                >
                  <span className="text-2xl" aria-hidden>
                    {cat.icon}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-navy-900 dark:text-slate-50">
                    {pickLocalized(cat.title, locale)}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pickLocalized(cat.description, locale)}
                  </p>
                  <p className="mt-4 text-xs font-medium text-sky-700 dark:text-sky-400">{t.hub.openCategory}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <HowItWorks copy={t} />
    </div>
  );
}

function HowItWorks({ copy }: { copy: DilekcePageCopy }) {
  return (
    <section
      className="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-6 dark:border-slate-700 dark:bg-slate-900/40 sm:p-8"
      aria-labelledby="dilekce-how"
    >
      <h2 id="dilekce-how" className="text-lg font-semibold text-navy-900 dark:text-slate-50">
        {copy.hub.howTitle}
      </h2>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {copy.hub.howSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
