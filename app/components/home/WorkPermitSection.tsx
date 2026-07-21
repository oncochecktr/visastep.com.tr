"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { getFeeCountryCatalog } from "@/lib/fees/countries";
import type { HomeCopy } from "@/lib/locales/home";
import type { Locale } from "@/lib/locales/home";
import { buildWorkPermitCountryView } from "@/lib/work-permit/country-view";
import type { WorkPermitMetricId } from "@/lib/work-permit/country-view";
import { buildWorkPermitCountryList } from "@/lib/work-permit/registry";
import {
  HOME_WP_COUNTRY_PARAM,
  persistHomeWpCountry,
  readHomeWpCountry,
  resolveInitialWpCountryId,
  scrollToHomeSection,
  shouldScrollToHomeSection,
  subscribeHomeSectionNav,
  syncHomeUrlParam,
} from "@/lib/home-section-nav";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import {
  homeBtnPrimaryClass,
  homeBtnOutlineClass,
  homeHeadingClass,
  homeSectionClass,
  homeSectionInnerClass,
  homeSubheadingClass,
  workPermitSelectClass,
} from "./home-styles";

type Copy = HomeCopy["workPermit"];

const METRIC_LABEL_KEYS: Record<WorkPermitMetricId, keyof Copy["labels"]> = {
  permitType: "permitType",
  processingTime: "processingTime",
  employer: "employer",
  qualifications: "qualifications",
  language: "language",
  channel: "channel",
};

function DetailRow({
  label,
  value,
  soon,
  soonLabel,
}: {
  label: string;
  value: string;
  soon?: boolean;
  soonLabel: string;
}) {
  return (
    <div className="rounded-xl border border-violet-100 bg-violet-50/45 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-violet-900/50">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {label}
        </p>
        {soon ? (
          <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
            {soonLabel}
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">{value}</p>
    </div>
  );
}

function WorkPermitSectionInner({ copy }: { copy: Copy }) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const searchParams = useSearchParams();
  const catalog = useMemo(() => getFeeCountryCatalog(locale), [locale]);
  const countryList = useMemo(() => buildWorkPermitCountryList(catalog), [catalog]);
  const validIds = useMemo(() => countryList.map((c) => c.id), [countryList]);

  const urlCountry = searchParams.get(HOME_WP_COUNTRY_PARAM);
  const storedCountry = useSyncExternalStore(subscribeHomeSectionNav, readHomeWpCountry, () => null);

  const defaultId = countryList[0]?.id ?? "germany";
  const [activeId, setActiveId] = useState(() =>
    resolveInitialWpCountryId(urlCountry, storedCountry, validIds, defaultId),
  );

  useEffect(() => {
    const next = resolveInitialWpCountryId(urlCountry, storedCountry, validIds, defaultId);
    setActiveId(next);
  }, [urlCountry, storedCountry, validIds, defaultId]);

  const selectCountry = useCallback(
    (id: string) => {
      if (!validIds.includes(id)) return;
      setActiveId(id);
      persistHomeWpCountry(id);
      syncHomeUrlParam(HOME_WP_COUNTRY_PARAM, id, "calisma-izni");
    },
    [validIds],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!shouldScrollToHomeSection("calisma-izni")) return;
    const t = window.setTimeout(() => scrollToHomeSection("calisma-izni"), 80);
    return () => window.clearTimeout(t);
  }, []);

  const active = useMemo(
    () => buildWorkPermitCountryView(activeId, copy, catalog),
    [activeId, copy, catalog],
  );

  return (
    <section
      id="calisma-izni"
      className={`${homeSectionClass} home-soft-motion scroll-mt-24 border-t border-violet-200/60 bg-[linear-gradient(180deg,#f8f7ff_0%,#ffffff_54%,#f5f3ff_100%)] dark:border-slate-800 dark:bg-[linear-gradient(180deg,#020617_0%,#100b1f_100%)]`}
      aria-labelledby="work-permit-title"
    >
      <div className={homeSectionInnerClass}>
        <div className="grid grid-cols-1 gap-8 lg:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] xl:items-start">
          <div className="space-y-5 sm:space-y-6">
            <header>
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-800 dark:text-violet-400">
                {copy.eyebrow}
              </p>
              <h2 id="work-permit-title" className={`${homeHeadingClass} mt-2`}>
                {copy.title}
              </h2>
              <p className={homeSubheadingClass}>{copy.subtitle}</p>
            </header>

            <div className="rounded-2xl border border-violet-200/65 bg-white/82 p-4 shadow-sm shadow-violet-950/[0.04] dark:border-violet-900/30 dark:bg-slate-950/30 dark:shadow-none sm:p-5">
              <div className="flex max-w-xl flex-col gap-3">
                <label
                  htmlFor="work-permit-country"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
                >
                  {copy.countrySelectLabel}
                </label>
                <select
                  id="work-permit-country"
                  value={activeId}
                  onChange={(e) => selectCountry(e.target.value)}
                  className={workPermitSelectClass}
                >
                  {countryList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                {active ? (
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <p className="text-sm font-semibold text-navy-900 dark:text-slate-50">{active.label}</p>
                    {active.hasPreviewData ? (
                      <>
                        {active.statusBadge ? (
                          <span className="inline-flex rounded-full bg-violet-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-900 dark:bg-violet-950/50 dark:text-violet-200">
                            {active.statusBadge}
                          </span>
                        ) : null}
                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {copy.previewBadge}
                        </span>
                      </>
                    ) : (
                      <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
                        {copy.stubBadge}
                      </span>
                    )}
                  </div>
                ) : null}
              </div>
            </div>

            {active ? (
              <div className="rounded-2xl border border-violet-200/65 bg-white/82 p-4 shadow-sm shadow-violet-950/[0.04] dark:border-violet-900/30 dark:bg-slate-950/30 dark:shadow-none sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {copy.countryDetailsTitle}
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {active.metrics.map((metric) => (
                    <DetailRow
                      key={metric.id}
                      label={copy.labels[METRIC_LABEL_KEYS[metric.id]]}
                      value={metric.value}
                      soon={metric.soon}
                      soonLabel={copy.soonBadge}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {active ? (
              <div className="rounded-2xl border border-violet-200/65 bg-white/82 p-4 shadow-sm shadow-violet-950/[0.04] dark:border-violet-900/30 dark:bg-slate-950/10 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {copy.miniChecklistTitle}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {active.miniChecklist.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
                        aria-hidden
                      >
                        ✓
                      </span>
                      <span className="leading-snug">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="flex w-full min-w-0 flex-col gap-5 sm:gap-6">
            {active ? (
              <div className="rounded-2xl border border-violet-200/65 bg-white/82 p-4 shadow-sm shadow-violet-950/[0.04] dark:border-violet-900/30 dark:bg-slate-950/10 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {copy.flowTitle}
                </p>
                <ol className="mt-4 space-y-0">
                  {active.flowSteps.map((step, i) => (
                    <li key={`${activeId}-${i}`} className="flex items-start gap-3">
                      <span
                        className={[
                          "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-semibold",
                          i === 0
                            ? "border-violet-500/60 bg-violet-50 text-violet-900 dark:bg-violet-950/40 dark:text-violet-200"
                            : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900/30 dark:text-slate-200",
                        ].join(" ")}
                        aria-hidden
                      >
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1 pb-4">
                        <p className="text-sm font-medium leading-snug text-slate-900 dark:text-slate-50">
                          {step}
                        </p>
                        {i < active.flowSteps.length - 1 ? (
                          <div
                            className="ml-3.5 mt-2 h-3 border-l border-dashed border-slate-200 dark:border-slate-700"
                            aria-hidden
                          />
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            {active ? (
              <div className="w-full rounded-2xl border border-violet-200/90 bg-violet-50/70 p-4 shadow-sm shadow-violet-950/[0.04] dark:border-violet-900/40 dark:bg-violet-950/20 sm:p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-navy-900 dark:text-slate-50">{copy.suitabilityTitle}</p>
                  <span className="inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
                    {copy.soonBadge}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {active.suitabilityBody}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {copy.testSoonNote}
                </p>
                {active.suitabilityDisclaimer ? (
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {active.suitabilityDisclaimer}
                  </p>
                ) : null}
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <Link
                    href={active.testHref}
                    onClick={() => persistHomeWpCountry(activeId)}
                    className={`${homeBtnPrimaryClass} w-full justify-center sm:min-w-[12rem] sm:flex-1 sm:w-auto`}
                  >
                    {active.suitabilityButton}
                  </Link>
                  <Link
                    href={active.secondaryHref ?? copy.hubHref}
                    onClick={() => persistHomeWpCountry(activeId)}
                    className={`${homeBtnOutlineClass} w-full justify-center sm:min-w-[12rem] sm:flex-1 sm:w-auto`}
                  >
                    {active.secondaryButton ?? copy.hubButton}
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkPermitSectionFallback({ copy }: { copy: Copy }) {
  return (
    <section
      id="calisma-izni"
      className={`${homeSectionClass} home-soft-motion scroll-mt-24 border-t border-violet-200/60 bg-[linear-gradient(180deg,#f8f7ff_0%,#ffffff_54%,#f5f3ff_100%)] dark:border-slate-800 dark:bg-[linear-gradient(180deg,#020617_0%,#100b1f_100%)]`}
      aria-labelledby="work-permit-title"
    >
      <div className={homeSectionInnerClass}>
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-800 dark:text-violet-400">
          {copy.eyebrow}
        </p>
        <h2 id="work-permit-title" className={`${homeHeadingClass} mt-2`}>
          {copy.title}
        </h2>
      </div>
    </section>
  );
}

export function WorkPermitSection({ copy }: { copy: Copy }) {
  return (
    <Suspense fallback={<WorkPermitSectionFallback copy={copy} />}>
      <WorkPermitSectionInner copy={copy} />
    </Suspense>
  );
}
