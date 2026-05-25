"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { DisclaimerBanner } from "@/app/components/assessment/AssessmentDisclaimers";
import { RiskAnaliz } from "@/app/components/assessment/RiskAnaliz";
import { assessmentCopy } from "@/lib/locales/assessment";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

export function DegerlendirmePageClient() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => assessmentCopy[locale], [locale]);

  return (
    <>
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] dark:text-slate-50">
          {t.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.subtitle}</p>
      </header>

      <DisclaimerBanner />
      <RiskAnaliz />

      <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
        <Link
          href="/sorumluluk-reddi"
          className="font-medium text-sky-700 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
        >
          {t.disclaimerLink}
        </Link>
      </p>
    </>
  );
}
