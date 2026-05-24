"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { CommonMistakes } from "@/app/components/home/CommonMistakes";
import { DocumentChecklist } from "@/app/components/home/DocumentChecklist";
import { ProcessFlow } from "@/app/components/home/ProcessFlow";
import { Ds160BlogLinks } from "@/app/components/landing/Ds160BlogLinks";
import type { BlogPost } from "@/lib/blog";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { homeCopy, type Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import { whatsappHref } from "@/lib/whatsapp";

export function Ds160LandingPage({ guidePosts = [] }: { guidePosts?: BlogPost[] }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => homeCopy[locale], [locale]);
  const waHref = whatsappHref(t.landingDs160.message);

  return (
    <SiteLayout>
      <section className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <div className="mx-auto max-w-2xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-wide text-sky-600 dark:text-sky-400">DS-160</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-50">
            {t.landingDs160.title}
          </h1>
          <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">{t.landingDs160.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/basvuru/abd"
              className="touch-manipulation inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-navy-900 px-6 py-4 text-base font-semibold text-white shadow-md transition hover:bg-navy-800 dark:bg-sky-600 sm:w-auto"
            >
              {t.landingDs160.startForm}
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-manipulation inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#25D366] px-6 py-4 text-base font-semibold text-white shadow-md transition hover:bg-[#20bd5a] sm:w-auto"
            >
              {t.landingDs160.cta}
            </a>
          </div>
          <p className="mt-4">
            <Link
              href="/"
              className="text-sm font-medium text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-navy-900 dark:text-slate-400 dark:hover:text-slate-200"
            >
              ← {t.landingDs160.backHome}
            </Link>
          </p>
        </div>
      </section>

      <ProcessFlow copy={t.processFlow} />
      <DocumentChecklist copy={t.checklist} />
      <CommonMistakes copy={t.commonMistakes} />
      <Ds160BlogLinks posts={guidePosts} />

      <section className="border-t border-slate-200 bg-navy-900 py-12 text-center text-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-lg px-4 sm:px-6">
          <p className="text-lg font-semibold">{t.landingDs160.lead}</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-manipulation mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#25D366] px-6 py-4 text-base font-semibold text-white transition hover:bg-[#20bd5a] sm:w-auto"
          >
            {t.landingDs160.cta}
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
