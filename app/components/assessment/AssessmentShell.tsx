"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { DisclaimerBanner } from "@/app/components/assessment/AssessmentDisclaimers";
import { assessmentCopy } from "@/lib/locales/assessment";
import type { Locale } from "@/lib/locales/home";
import { DEGERLENDIRME_PATHS } from "@/lib/assessment/navigation";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

export type AssessmentCrumb = {
  label: string;
  href?: string;
};

type AssessmentShellProps = {
  crumbs: AssessmentCrumb[];
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  showDisclaimerBanner?: boolean;
  /** Yol haritası / üst sayfaya dönüş; taslak localStorage’da kalır */
  backHref?: string;
  backLabel?: string;
};

export function AssessmentShell({
  crumbs,
  title,
  subtitle,
  children,
  showDisclaimerBanner = true,
  backHref,
  backLabel = "← Yol haritasına dön",
}: AssessmentShellProps) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => assessmentCopy[locale], [locale]);

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500 dark:text-slate-400">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link
              href={DEGERLENDIRME_PATHS.hub}
              className="font-medium text-sky-700 hover:underline dark:text-sky-400"
            >
              Uygunluk testleri
            </Link>
          </li>
          {crumbs.map((crumb, i) => (
            <li key={`${crumb.label}-${i}`} className="flex items-center gap-1">
              <span aria-hidden>/</span>
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="font-medium text-sky-700 hover:underline dark:text-sky-400"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-slate-600 dark:text-slate-300">{crumb.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {backHref ? (
        <p className="mb-4">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1 text-sm font-medium text-sky-700 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
          >
            {backLabel}
          </Link>
          <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
            Cevapların kaydedilir; geri dönünce kaldığın adımdan devam edersin.
          </span>
        </p>
      ) : null}

      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] dark:text-slate-50">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {subtitle}
          </p>
        ) : null}
      </header>

      {showDisclaimerBanner ? <DisclaimerBanner /> : null}
      {children}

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
