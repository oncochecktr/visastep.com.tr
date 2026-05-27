"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { HomeCopy } from "@/lib/locales/home";
import {
  homeBtnPrimaryClass,
  homeHeadingClass,
  homeSectionClass,
  homeSectionInnerClass,
  homeSubheadingClass,
} from "./home-styles";

type Copy = HomeCopy["familyReunification"];

function CountryCard({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "text-left rounded-2xl border px-4 py-3 transition sm:p-5",
        active
          ? "border-sky-400 bg-sky-50/60 shadow-sm dark:border-sky-500/60 dark:bg-sky-950/20"
          : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/20 dark:hover:border-slate-700",
      ].join(" ")}
      aria-pressed={active}
    >
      <p className="text-sm font-semibold leading-snug text-navy-900 dark:text-slate-50">{label}</p>
    </button>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">{value}</p>
    </div>
  );
}

export function FamilyReunificationSection({ copy }: { copy: Copy }) {
  const [activeCode, setActiveCode] = useState(copy.countries[0]?.code ?? "de");

  const active = useMemo(
    () => copy.countries.find((c) => c.code === activeCode) ?? copy.countries[0],
    [activeCode, copy.countries],
  );

  return (
    <section
      className={`${homeSectionClass} bg-white dark:bg-slate-950`}
      aria-labelledby="family-reunification-title"
    >
      <div className={homeSectionInnerClass}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:items-start">
          <div className="space-y-6">
            <header>
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-800 dark:text-sky-400">
                {copy.eyebrow}
              </p>
              <h2 id="family-reunification-title" className={`${homeHeadingClass} mt-2`}>
                {copy.title}
              </h2>
              <p className={`${homeSubheadingClass}`}>{copy.subtitle}</p>
            </header>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {copy.countries.map((c) => (
                <CountryCard
                  key={c.code}
                  label={c.label}
                  active={c.code === activeCode}
                  onClick={() => setActiveCode(c.code)}
                />
              ))}
            </div>

            {active ? (
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-4 dark:border-slate-800/90 dark:bg-slate-900/30">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {copy.countryDetailsTitle}
                </p>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <DetailRow label={copy.labels.avgWaiting} value={active.avgWaiting} />
                  <DetailRow label={copy.labels.language} value={active.languageRequirement} />
                  <DetailRow label={copy.labels.sponsor} value={active.sponsorRequirement} />
                  <DetailRow label={copy.labels.documents} value={active.documentRequirement} />
                  <DetailRow label={copy.labels.appointment} value={active.appointmentSystem} />
                </div>
              </div>
            ) : null}

            <div className="rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800/90 dark:bg-slate-950/10">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {copy.miniChecklistTitle}
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {copy.miniChecklist.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <span className="mt-0.5 shrink-0 text-emerald-600" aria-hidden>
                      ✓
                    </span>
                    <span className="leading-snug">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800/90 dark:bg-slate-950/10">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {copy.flowTitle}
              </p>

              <ol className="mt-3 space-y-4">
                {copy.flowSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span
                      className={[
                        "mt-0.5 grid h-6 w-6 place-items-center rounded-full border text-xs font-semibold",
                        i === 0
                          ? "border-sky-500/60 bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-200"
                          : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900/30 dark:text-slate-200",
                      ].join(" ")}
                      aria-hidden
                    >
                      {i + 1}
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-50">{step}</p>
                      {i < copy.flowSteps.length - 1 ? (
                        <div
                          className="mt-2 text-sm leading-none text-slate-300 dark:text-slate-700"
                          aria-hidden
                        >
                          ↓
                        </div>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-emerald-200/90 bg-emerald-50/50 p-4 dark:border-emerald-900/40">
              <p className="text-sm font-semibold text-navy-900 dark:text-slate-50">{copy.suitabilityTitle}</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{copy.suitabilityBody}</p>
              {"suitabilityDisclaimer" in copy && copy.suitabilityDisclaimer ? (
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {copy.suitabilityDisclaimer}
                </p>
              ) : null}
              <Link
                href="/degerlendirme/uzun-donem/almanya/aile-birlesimi"
                className={`${homeBtnPrimaryClass} mt-3 w-full justify-center`}
              >
                {copy.suitabilityButton}
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800/90 dark:bg-slate-950/10">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {copy.formTitle}
              </p>
              <form
                className="mt-3 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs text-slate-500">
                    {copy.formFields.spouseCountry}
                    <input
                      type="text"
                      disabled
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                  <label className="block text-xs text-slate-500">
                    {copy.formFields.citizenshipType}
                    <input
                      type="text"
                      disabled
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                  <label className="block text-xs text-slate-500">
                    {copy.formFields.marriageStatus}
                    <input
                      type="text"
                      disabled
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                  <label className="block text-xs text-slate-500">
                    {copy.formFields.hasChildren}
                    <input
                      type="text"
                      disabled
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                </div>

                <label className="block text-xs text-slate-500">
                  {copy.formFields.languageCertificate}
                  <input
                    type="text"
                    disabled
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>

                <button
                  type="submit"
                  disabled
                  className={`${homeBtnPrimaryClass} w-full justify-center opacity-60 cursor-not-allowed`}
                >
                  {copy.formButton}
                </button>

                <p className="text-xs leading-relaxed text-slate-400">{copy.formNote}</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

