"use client";

import Link from "next/link";
import { HomeSectionBackLink } from "@/app/components/navigation/HomeSectionBackLink";
import { SiteChrome } from "@/app/components/site/SiteChrome";
import { CountryRoadmapTimeline } from "@/app/components/application/roadmap/CountryRoadmapTimeline";
import {
  NETHERLANDS_LONG_TERM_CATEGORIES,
  netherlandsLongTermCategoryPath,
} from "@/lib/visa-data/long-term-forms/netherlands/categories";
import { NETHERLANDS_SPOUSE_ROADMAP } from "@/lib/visa-data/family-reunification/roadmaps/netherlands";
import { NL_FORM_9511_SOURCES } from "@/lib/visa-data/long-term-forms/netherlands/official-sources";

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
        <span className="mt-3 inline-block text-[10px] font-semibold uppercase text-slate-500">Yakında</span>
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
        Form 9511 →
      </span>
    </Link>
  );
}

export function NetherlandsLongTermHub() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14 lg:max-w-3xl">
        <nav className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          <HomeSectionBackLink />
          <span className="mx-2">/</span>
          <span className="text-slate-700 dark:text-slate-300">Hollanda — yol haritası</span>
        </nav>

        <CountryRoadmapTimeline roadmap={NETHERLANDS_SPOUSE_ROADMAP} />

        <hr className="my-10 border-slate-200 dark:border-slate-800" />

        <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">Form hazırlığı</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Form 9511 ve diğer kategoriler — adım adım doldurma yardımcısı.
        </p>
        <ul className="mt-4 grid list-none gap-3">
          {NETHERLANDS_LONG_TERM_CATEGORIES.map((cat) => (
            <li key={cat.slug}>
              <CategoryCard
                title={cat.label_tr}
                description={cat.description_tr}
                href={netherlandsLongTermCategoryPath(cat.slug)}
                available={cat.form_available}
                badge={cat.slug === "partner" ? "Form 9511" : undefined}
              />
            </li>
          ))}
        </ul>

        <div className="mt-8 text-xs text-slate-500">
          <p className="font-semibold text-slate-600 dark:text-slate-400">Resmi kaynaklar (Form 9511)</p>
          <ul className="mt-2 flex flex-col gap-1">
            {NL_FORM_9511_SOURCES.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 underline dark:text-sky-400"
                >
                  {source.label_tr}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </SiteChrome>
  );
}
