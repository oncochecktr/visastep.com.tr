"use client";

import Link from "next/link";
import { HomeSectionBackLink } from "@/app/components/navigation/HomeSectionBackLink";
import { SiteChrome } from "@/app/components/site/SiteChrome";
import { CountryRoadmapTimeline } from "@/app/components/application/roadmap/CountryRoadmapTimeline";
import {
  SWITZERLAND_LONG_TERM_CATEGORIES,
  switzerlandLongTermCategoryPath,
} from "@/lib/visa-data/long-term-forms/switzerland/categories";
import { SWITZERLAND_SPOUSE_ROADMAP } from "@/lib/visa-data/family-reunification/roadmaps/switzerland";
import { CH_FAMILY_REUNIFICATION_SOURCES } from "@/lib/visa-data/family-reunification/switzerland/official-sources";

function CategoryCard({
  title,
  description,
  href,
  available,
  badge,
}: {
  title: string;
  description: string;
  href: string;
  available: boolean;
  badge?: string;
}) {
  if (!available) {
    return (
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 opacity-75 dark:border-slate-800/90 dark:bg-slate-950/10">
        <h3 className="text-base font-semibold text-navy-900 dark:text-slate-50">{title}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{description}</p>
      </div>
    );
  }
  return (
    <Link
      href={href}
      className="block rounded-2xl border border-slate-200/90 bg-white p-5 transition hover:border-sky-300 hover:shadow-sm dark:border-slate-800/90 dark:bg-slate-950/10 dark:hover:border-sky-800"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-navy-900 dark:text-slate-50">{title}</h3>
        <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
          {badge ?? "Form"}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{description}</p>
      <span className="mt-3 inline-block text-sm font-medium text-sky-700 dark:text-sky-400">
        Formu doldur →
      </span>
    </Link>
  );
}

export function SwitzerlandLongTermHub() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14 lg:max-w-3xl">
        <nav className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          <HomeSectionBackLink />
          <span className="mx-2">/</span>
          <span className="text-slate-700 dark:text-slate-300">İsviçre — yol haritası</span>
        </nav>

        <CountryRoadmapTimeline roadmap={SWITZERLAND_SPOUSE_ROADMAP} />

        <hr className="my-10 border-slate-200 dark:border-slate-800" />

        <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">Form hazırlığı</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Büyükelçilik başvuru alanlarını VisaStep&apos;te hazırlayın.
        </p>
        <ul className="mt-4 grid list-none gap-3">
          {SWITZERLAND_LONG_TERM_CATEGORIES.map((cat) => (
            <li key={cat.slug}>
              <CategoryCard
                title={cat.label_tr}
                description={cat.description_tr}
                href={switzerlandLongTermCategoryPath(cat.slug)}
                available={cat.form_available}
              />
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-2xl border border-slate-200/90 bg-slate-50/50 p-5 dark:border-slate-800/90 dark:bg-slate-900/30">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Resmi kaynaklar</p>
          <ul className="mt-3 space-y-2">
            {CH_FAMILY_REUNIFICATION_SOURCES.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-sky-700 underline dark:text-sky-400"
                >
                  {s.label_tr} →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </SiteChrome>
  );
}
