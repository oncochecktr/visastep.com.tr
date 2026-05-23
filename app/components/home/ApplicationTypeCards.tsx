"use client";

import Link from "next/link";
import { useState } from "react";
import type { HomeCopy } from "@/lib/locales/home";

type Props = {
  copy: HomeCopy["applicationTypes"];
};

const selectClass =
  "mt-4 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-sky-500";

function buildHref(base: string, paramName: string, value: string): string {
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}${paramName}=${encodeURIComponent(value)}`;
}

export function ApplicationTypeCards({ copy }: Props) {
  const [usPurpose, setUsPurpose] = useState("");
  const [schengenPurpose, setSchengenPurpose] = useState("");

  const usReady = usPurpose.length > 0;
  const schengenReady = schengenPurpose.length > 0;
  const selectedSchengenPurpose = copy.schengen.purposes.find((p) => p.value === schengenPurpose);

  return (
    <section id="basvurular" className="scroll-mt-20 border-b border-slate-100 bg-white py-14 dark:border-slate-800 dark:bg-slate-950 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{copy.subtitle}</p>

        <ul className="mt-8 grid list-none gap-6 lg:grid-cols-2">
          <li className="flex flex-col rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-6 shadow-sm dark:border-slate-700 dark:from-slate-900/80 dark:to-slate-950 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
                  {copy.us.badge}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-navy-900 dark:text-slate-50">{copy.us.title}</h3>
              </div>
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-lg font-bold text-white dark:bg-sky-600"
                aria-hidden
              >
                US
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.us.desc}</p>

            <label htmlFor="us-purpose" className="mt-6 block text-sm font-medium text-slate-700 dark:text-slate-300">
              {copy.purposeLabel}
            </label>
            <select
              id="us-purpose"
              name="seyahat_amaci"
              value={usPurpose}
              onChange={(e) => setUsPurpose(e.target.value)}
              className={selectClass}
            >
              <option value="" disabled>
                {copy.purposePlaceholder}
              </option>
              {copy.us.purposes.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {usReady ? (
              <Link
                href={buildHref(copy.us.baseHref, copy.purposeParam, usPurpose)}
                className="touch-manipulation mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                {copy.cta}
              </Link>
            ) : (
              <span className="mt-6 inline-flex min-h-[48px] w-full cursor-not-allowed items-center justify-center rounded-md bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-500">
                {copy.selectFirst}
              </span>
            )}
          </li>

          <li className="flex flex-col rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-6 shadow-sm dark:border-slate-700 dark:from-slate-900/80 dark:to-slate-950 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
                  {copy.schengen.badge}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-navy-900 dark:text-slate-50">{copy.schengen.title}</h3>
              </div>
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 border-navy-900 text-[10px] font-bold leading-tight text-navy-900 dark:border-sky-500 dark:text-sky-400"
                aria-hidden
              >
                EU
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.schengen.desc}</p>

            <label
              htmlFor="schengen-purpose"
              className="mt-6 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              {copy.purposeLabel}
            </label>
            <select
              id="schengen-purpose"
              name="schengen_amac"
              value={schengenPurpose}
              onChange={(e) => setSchengenPurpose(e.target.value)}
              className={selectClass}
            >
              <option value="" disabled>
                {copy.purposePlaceholder}
              </option>
              {copy.schengen.purposes.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {selectedSchengenPurpose?.description ? (
              <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {selectedSchengenPurpose.description}
              </p>
            ) : null}

            {schengenReady ? (
              <Link
                href={buildHref(copy.schengen.baseHref, copy.purposeParam, schengenPurpose)}
                className="touch-manipulation mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                {copy.cta}
              </Link>
            ) : (
              <span className="mt-6 inline-flex min-h-[48px] w-full cursor-not-allowed items-center justify-center rounded-md bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-500">
                {copy.selectFirst}
              </span>
            )}
          </li>
        </ul>
      </div>
    </section>
  );
}
