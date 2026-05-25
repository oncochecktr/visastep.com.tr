"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { assessmentCopy } from "@/lib/locales/assessment";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

function useAssessmentCopy() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  return useMemo(() => assessmentCopy[locale], [locale]);
}

export function DisclaimerBanner() {
  const t = useAssessmentCopy();

  return (
    <div className="mb-6 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 dark:border-amber-900/50 dark:bg-amber-950/30">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
        {t.disclaimer.bannerTitle}
      </p>
      <p className="text-xs leading-relaxed text-amber-900/90 dark:text-amber-100/90">{t.disclaimer.bannerBody}</p>
    </div>
  );
}

export function ResultDisclaimer() {
  const t = useAssessmentCopy();

  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-900/50">
      <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
        <span className="font-semibold text-slate-600 dark:text-slate-300">{t.disclaimer.resultPrefix} </span>
        {t.disclaimer.resultBody}
      </p>
    </div>
  );
}

export function FullDisclaimer() {
  const t = useAssessmentCopy();
  const updated = new Date().toLocaleDateString("tr-TR", { year: "numeric", month: "long", day: "numeric" });

  return (
    <section className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-xl font-semibold text-navy-900 dark:text-slate-50">{t.disclaimer.fullTitle}</h1>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{updated}</p>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.disclaimer.fullIntro}</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {t.disclaimer.sections.map((section) => (
          <div key={section.heading}>
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {section.heading}
            </h2>
            <p>{section.body}</p>
          </div>
        ))}

        <div>
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t.disclaimer.officialSourcesTitle}
          </h2>
          <p className="mb-2">Başvuru sürecinizde aşağıdaki resmi kaynaklara başvurmanızı öneririz:</p>
          <ul className="list-none space-y-1 text-xs text-slate-500 dark:text-slate-400">
            {t.disclaimer.officialSources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-sky-700 hover:underline dark:text-sky-400"
                >
                  → {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-900/40">
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {t.disclaimer.fullFooter}{" "}
            <Link href="/kvkk" className="font-medium text-sky-700 underline underline-offset-2 dark:text-sky-400">
              {t.disclaimer.kvkkLink}
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
