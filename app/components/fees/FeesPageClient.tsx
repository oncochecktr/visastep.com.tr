"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import type { FeeRecord, FeesResult } from "@/visa-intelligence/models/fee-record";
import type { ExchangeRates } from "@/visa-intelligence/exchange/tcmb";
import { formatAmount, formatTry } from "@/visa-intelligence/exchange/tcmb";
import { FeesCountryMobileSelect } from "@/app/components/fees/FeesCountryMobileSelect";
import { FeesCountrySidebar } from "@/app/components/fees/FeesCountrySidebar";
import { FeesCurrencyConverter } from "@/app/components/fees/FeesCurrencyConverter";
import { findFeeCountry, getFeeCountryCatalog } from "@/lib/fees/countries";
import { feesCopy } from "@/lib/locales/fees";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import { homeBtnOutlineClass, homeBtnPrimaryClass } from "@/app/components/home/home-styles";

type FeesPageClientProps = {
  initial: FeesResult;
  exchangeRates: ExchangeRates;
};

function statusBadgeClass(status: FeeRecord["fetch_status"]): string {
  switch (status) {
    case "success":
      return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300";
    case "stale":
      return "bg-amber-100 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200";
    case "failed":
      return "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-300";
    default:
      return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
  }
}

export function FeesPageClient({ initial, exchangeRates }: FeesPageClientProps) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const copy = feesCopy[locale];
  const catalog = useMemo(() => getFeeCountryCatalog(locale), [locale]);

  const [selectedCountryId, setSelectedCountryId] = useState(catalog.us.id);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const country = new URLSearchParams(window.location.search).get("country");
    if (country && findFeeCountry(catalog, country)) {
      setSelectedCountryId(country);
    }
  }, [catalog]);
  const [data, setData] = useState<FeesResult>(initial);
  const [refreshing, setRefreshing] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);
  const countryLabels = useMemo(
    () => ({
      title: copy.countriesTitle,
      regionUs: copy.regionUs,
      regionSchengen: copy.regionSchengen,
    }),
    [copy.countriesTitle, copy.regionSchengen, copy.regionUs],
  );

  const handleCountrySelect = useCallback((id: string) => {
    setSelectedCountryId(id);

    if (typeof window === "undefined" || !window.matchMedia("(max-width: 1023px)").matches) {
      return;
    }

    window.requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const selectedCountry = findFeeCountry(catalog, selectedCountryId) ?? catalog.us;

  const countryRecords = useMemo(
    () => data.records.filter((row) => row.country.toLowerCase() === selectedCountryId.toLowerCase()),
    [data.records, selectedCountryId],
  );

  const applyResult = useCallback((result: FeesResult) => {
    setData(result);
  }, []);

  const fetchFees = useCallback(async (refresh = false, showSpinner = true) => {
    if (showSpinner) setRefreshing(true);
    try {
      const url = refresh ? "/api/fees?refresh=1" : "/api/fees";
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return;
      const json = (await res.json()) as FeesResult;
      applyResult(json);
    } finally {
      if (showSpinner) setRefreshing(false);
    }
  }, [applyResult]);

  useEffect(() => {
    const stale = initial.meta.cache_status === "stale";
    const timer = window.setTimeout(() => {
      void fetchFees(stale, false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [fetchFees, initial.meta.cache_status]);

  const cacheLabel = useMemo(() => {
    switch (data.meta.cache_status) {
      case "fresh":
        return copy.cacheFresh;
      case "stale":
        return copy.cacheStale;
      case "empty":
        return copy.cacheEmpty;
    }
  }, [copy, data.meta.cache_status]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-sky-600 dark:text-sky-400">
            Visa Intelligence
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-50">
            {copy.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.subtitle}</p>
          <div className="mt-4 max-w-xl">
            <FeesCurrencyConverter initialRates={exchangeRates} copy={copy.converter} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => void fetchFees(true, true)}
          disabled={refreshing}
          className={`${homeBtnOutlineClass} shrink-0 disabled:opacity-60`}
        >
          {refreshing ? copy.refreshing : copy.refresh}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span>
          {copy.lastUpdated}:{" "}
          <time dateTime={data.meta.fetched_at}>{new Date(data.meta.fetched_at).toLocaleString("tr-TR")}</time>
        </span>
        <span aria-hidden>·</span>
        <span>{cacheLabel}</span>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-400 lg:hidden">{copy.selectCountryHintMobile}</p>
      <p className="hidden text-sm text-slate-600 dark:text-slate-400 lg:block">{copy.selectCountryHint}</p>

      <FeesCountryMobileSelect
        us={catalog.us}
        schengen={catalog.schengen}
        selectedId={selectedCountryId}
        onSelect={handleCountrySelect}
        label={copy.countriesTitle}
        regionUs={copy.regionUs}
        regionSchengen={copy.regionSchengen}
      />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        <FeesCountrySidebar
          us={catalog.us}
          schengen={catalog.schengen}
          selectedId={selectedCountryId}
          onSelect={handleCountrySelect}
          labels={countryLabels}
        />

        <div ref={detailRef} id="fees-country-detail" className="min-w-0 scroll-mt-28 space-y-4">
          <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 px-4 py-3 dark:border-slate-700 dark:bg-slate-900/40">
            <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-100">{selectedCountry.label}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {copy.applicationCenter}: {selectedCountry.center}
            </p>
            {selectedCountry.centerUrl ? (
              <a
                href={selectedCountry.centerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${homeBtnOutlineClass} mt-3 inline-flex`}
              >
                {copy.officialLink}
              </a>
            ) : null}
          </div>

          {countryRecords.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-8 text-center dark:border-slate-700 dark:bg-slate-900/40">
              <p className="text-sm text-slate-600 dark:text-slate-400">{copy.noFeesForCountry}</p>
              {data.records.length === 0 ? (
                <Link href="/basvuru" className={`${homeBtnPrimaryClass} mt-6 inline-flex`}>
                  Başvuru merkezleri
                </Link>
              ) : null}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900/50">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3">{copy.table.visaType}</th>
                    <th className="px-4 py-3">{copy.table.amount}</th>
                    <th className="px-4 py-3">{copy.table.amountTry}</th>
                    <th className="px-4 py-3">{copy.table.source}</th>
                    <th className="px-4 py-3">{copy.table.status}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {countryRecords.map((row: FeeRecord, index: number) => (
                    <tr
                      key={`${row.source_url}-${row.visa_type}-${index}`}
                      className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30"
                    >
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.visa_type}</td>
                      <td className="px-4 py-3 tabular-nums text-slate-800 dark:text-slate-200">
                        {formatAmount(row.amount, row.currency)}
                      </td>
                      <td className="px-4 py-3 tabular-nums text-slate-600 dark:text-slate-400">
                        {row.amount_try != null ? formatTry(row.amount_try) : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <a
                          href={row.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-sky-700 underline-offset-2 hover:underline dark:text-sky-400"
                        >
                          {row.source_name}
                        </a>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadgeClass(row.fetch_status)}`}
                        >
                          {copy.status[row.fetch_status]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-500">{copy.disclaimer}</p>
    </div>
  );
}
