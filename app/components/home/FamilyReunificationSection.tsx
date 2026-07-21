"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import type { HomeCopy } from "@/lib/locales/home";
import {
  HOME_FAMILY_COUNTRY_PARAM,
  persistHomeFamilyCountry,
  readHomeFamilyCountry,
  resolveInitialWpCountryId,
  scrollToHomeSection,
  shouldScrollToHomeSection,
  subscribeHomeSectionNav,
  syncHomeUrlParam,
} from "@/lib/home-section-nav";
import {
  homeBtnPrimaryClass,
  homeBtnOutlineClass,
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
          ? "border-amber-400 bg-amber-50/75 shadow-sm shadow-amber-950/[0.04] dark:border-amber-500/60 dark:bg-amber-950/20"
          : "border-amber-200/70 bg-white/80 hover:-translate-y-0.5 hover:border-amber-300 hover:bg-amber-50/45 hover:shadow-sm dark:border-slate-800 dark:bg-slate-950/20 dark:hover:border-amber-800",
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

function FamilyReunificationSectionInner({ copy }: { copy: Copy }) {
  const searchParams = useSearchParams();
  const validCodes = useMemo(() => copy.countries.map((c) => c.code), [copy.countries]);
  const urlCountry = searchParams.get(HOME_FAMILY_COUNTRY_PARAM);
  const storedCountry = useSyncExternalStore(subscribeHomeSectionNav, readHomeFamilyCountry, () => null);
  const defaultCode = copy.countries[0]?.code ?? "de";

  const [activeCode, setActiveCode] = useState(() =>
    resolveInitialWpCountryId(urlCountry, storedCountry, validCodes, defaultCode),
  );

  useEffect(() => {
    const next = resolveInitialWpCountryId(urlCountry, storedCountry, validCodes, defaultCode);
    setActiveCode(next);
  }, [urlCountry, storedCountry, validCodes, defaultCode]);

  const selectCountry = useCallback(
    (code: string) => {
      if (!validCodes.includes(code)) return;
      setActiveCode(code);
      persistHomeFamilyCountry(code);
      syncHomeUrlParam(HOME_FAMILY_COUNTRY_PARAM, code, "aile-birlesimi");
    },
    [validCodes],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!shouldScrollToHomeSection("aile-birlesimi")) return;
    const t = window.setTimeout(() => scrollToHomeSection("aile-birlesimi"), 80);
    return () => window.clearTimeout(t);
  }, []);

  const active = useMemo(
    () => copy.countries.find((c) => c.code === activeCode) ?? copy.countries[0],
    [activeCode, copy.countries],
  );

  const flowSteps = active?.flowSteps ?? copy.flowSteps;

  return (
    <section
      id="aile-birlesimi"
      className={`${homeSectionClass} home-soft-motion scroll-mt-24 bg-[linear-gradient(180deg,#fffdf7_0%,#ffffff_54%,#fff8eb_100%)] dark:bg-[linear-gradient(180deg,#020617_0%,#120f08_100%)]`}
      aria-labelledby="family-reunification-title"
    >
      <div className={homeSectionInnerClass}>
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] xl:items-start">
          <div className="space-y-6">
            <header>
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-800 dark:text-sky-400">
                {copy.eyebrow}
              </p>
              <h2 id="family-reunification-title" className={`${homeHeadingClass} mt-2`}>
                {copy.title}
              </h2>
              <p className={`${homeSubheadingClass}`}>{copy.subtitle}</p>
              {"workPermitCrossLink" in copy && copy.workPermitCrossLink && "workPermitCrossLinkHref" in copy && copy.workPermitCrossLinkHref ? (
                <p className="mt-3">
                  <a
                    href={copy.workPermitCrossLinkHref}
                    className="text-sm font-semibold text-sky-700 underline-offset-2 hover:underline dark:text-sky-400"
                  >
                    {copy.workPermitCrossLink}
                  </a>
                </p>
              ) : null}
            </header>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {copy.countries.map((c) => (
                <CountryCard
                  key={c.code}
                  label={c.label}
                  active={c.code === activeCode}
                  onClick={() => selectCountry(c.code)}
                />
              ))}
            </div>

            {active ? (
              <div className="rounded-2xl border border-amber-200/70 bg-white/75 p-4 shadow-sm shadow-amber-950/[0.03] dark:border-amber-900/25 dark:bg-slate-900/30">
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

            <div className="rounded-2xl border border-amber-200/70 bg-white/80 p-4 shadow-sm shadow-amber-950/[0.03] dark:border-amber-900/25 dark:bg-slate-950/10">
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

          <div className="flex w-full min-w-0 flex-col gap-6">
            <div className="rounded-2xl border border-amber-200/70 bg-white/80 p-4 shadow-sm shadow-amber-950/[0.03] dark:border-amber-900/25 dark:bg-slate-950/10">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {copy.flowTitle}
              </p>

              <ol className="mt-3 space-y-4">
                {flowSteps.map((step, i) => (
                  <li key={`${activeCode}-${i}`} className="flex items-start gap-3">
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
                      {i < flowSteps.length - 1 ? (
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

            {active ? (
              <div className="w-full rounded-2xl border border-emerald-200/90 bg-emerald-50/65 p-4 shadow-sm shadow-emerald-950/[0.03] dark:border-emerald-900/40">
                <p className="text-sm font-semibold text-navy-900 dark:text-slate-50">{copy.suitabilityTitle}</p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{active.suitabilityBody}</p>
                {active.suitabilityDisclaimer ? (
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {active.suitabilityDisclaimer}
                  </p>
                ) : null}
                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                  <Link
                    href={active.suitabilityHref}
                    onClick={() => persistHomeFamilyCountry(activeCode)}
                    className={`${homeBtnPrimaryClass} w-full sm:min-w-[12rem] sm:flex-1 sm:w-auto justify-center`}
                  >
                    {active.suitabilityButton}
                  </Link>
                  {"suitabilitySecondaryHref" in active &&
                  active.suitabilitySecondaryHref &&
                  "suitabilitySecondaryButton" in active &&
                  active.suitabilitySecondaryButton ? (
                    <Link
                      href={active.suitabilitySecondaryHref}
                      onClick={() => persistHomeFamilyCountry(activeCode)}
                      className={`${homeBtnOutlineClass} w-full sm:min-w-[12rem] sm:flex-1 sm:w-auto justify-center`}
                    >
                      {active.suitabilitySecondaryButton}
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FamilyReunificationSection({ copy }: { copy: Copy }) {
  return (
    <Suspense fallback={null}>
      <FamilyReunificationSectionInner copy={copy} />
    </Suspense>
  );
}
