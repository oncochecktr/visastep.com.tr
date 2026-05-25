"use client";

import Link from "next/link";
import type { HomeCopy } from "@/lib/locales/home";

type DilekcePromoCopy = HomeCopy["dilekcePromo"];

export function DilekcePromoStrip({ copy }: { copy: DilekcePromoCopy }) {

  return (
    <section
      className="border-b border-emerald-200/60 bg-gradient-to-r from-emerald-50/95 via-white to-sky-50/80 dark:border-emerald-900/40 dark:from-emerald-950/35 dark:via-slate-950 dark:to-sky-950/25"
      aria-labelledby="dilekce-promo-title"
      data-tour="tour-dilekce-promo"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-7 lg:px-8">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            {copy.badge}
          </p>
          <h2 id="dilekce-promo-title" className="mt-1 text-lg font-semibold text-navy-900 dark:text-slate-50 sm:text-xl">
            {copy.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">{copy.body}</p>
        </div>
        <Link
          href="/dilekce-merkezi/olustur"
          className="inline-flex shrink-0 items-center justify-center rounded-md bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 sm:px-6"
        >
          {copy.cta}
        </Link>
      </div>
    </section>
  );
}
