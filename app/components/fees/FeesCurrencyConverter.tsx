"use client";

import { useMemo, useState } from "react";
import type { ExchangeRates } from "@/visa-intelligence/exchange/tcmb";
import { formatAmount, formatTry, fromTry, toTry } from "@/visa-intelligence/exchange/tcmb";
import type { FeesPageCopy } from "@/lib/locales/fees";

type FxCurrency = "TRY" | "USD" | "EUR" | "GBP";
const FX_CURRENCIES: FxCurrency[] = ["TRY", "USD", "EUR", "GBP"];
const FOREIGN: Array<"USD" | "EUR" | "GBP"> = ["USD", "EUR", "GBP"];

type ConverterCopy = FeesPageCopy["converter"];

function parseUserAmount(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s/g, "");
  if (!cleaned) return null;
  const normalized = cleaned.includes(",") && !cleaned.includes(".")
    ? cleaned.replace(",", ".")
    : cleaned.replace(/,/g, "");
  const value = Number.parseFloat(normalized);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

function rateSourceLabel(copy: ConverterCopy, rates: ExchangeRates): string {
  return rates.source === "tcmb" ? copy.rateTcmb : copy.rateFallback;
}

export function FeesCurrencyConverter({
  initialRates,
  copy,
}: {
  initialRates: ExchangeRates;
  copy: ConverterCopy;
}) {
  const [amount, setAmount] = useState("100");
  const [currency, setCurrency] = useState<FxCurrency>("USD");
  const rates = initialRates;

  const parsed = useMemo(() => parseUserAmount(amount), [amount]);

  const tryResult = useMemo(() => {
    if (parsed == null || currency === "TRY") return null;
    return toTry(parsed, currency, rates);
  }, [parsed, currency, rates]);

  const foreignResults = useMemo(() => {
    if (parsed == null || currency !== "TRY") return null;
    return FOREIGN.map((code) => ({
      code,
      value: fromTry(parsed, code, rates),
    }));
  }, [parsed, currency, rates]);

  const rateLines = useMemo(
    () =>
      FOREIGN.map((code) => {
        const rate = rates.rates[code];
        if (!rate) return null;
        return copy.rateLine.replace("{currency}", code).replace("{rate}", formatTry(rate));
      }).filter(Boolean),
    [copy.rateLine, rates],
  );

  const rateUpdated = new Date(rates.fetchedAt).toLocaleString("tr-TR");

  return (
    <section
      className="rounded-xl border border-sky-200/80 bg-gradient-to-br from-sky-50/90 via-white to-white px-4 py-3.5 shadow-sm dark:border-sky-900/40 dark:from-sky-950/25 dark:via-slate-950 dark:to-slate-950 sm:px-5"
      aria-labelledby="fees-converter-title"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="fees-converter-title" className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {copy.title}
        </h2>
        <p className="text-[0.65rem] text-slate-500 dark:text-slate-400">
          {rateSourceLabel(copy, rates)} · {copy.rateUpdated} {rateUpdated}
        </p>
      </div>

      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
        {currency === "TRY" ? copy.tryHint : copy.foreignHint}
      </p>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 gap-2">
          <label className="sr-only" htmlFor="fees-converter-amount">
            {copy.amountLabel}
          </label>
          <input
            id="fees-converter-amount"
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium tabular-nums text-navy-900 shadow-sm outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          />
          <label className="sr-only" htmlFor="fees-converter-currency">
            {copy.currencyLabel}
          </label>
          <select
            id="fees-converter-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as FxCurrency)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-semibold text-navy-900 shadow-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          >
            {FX_CURRENCIES.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-2 text-sm sm:justify-end" aria-live="polite">
          <span className="hidden shrink-0 text-slate-400 sm:inline" aria-hidden>
            →
          </span>
          {parsed == null ? (
            <span className="text-slate-500 dark:text-slate-400">{copy.invalidAmount}</span>
          ) : currency === "TRY" && foreignResults ? (
            <span className="font-medium text-navy-900 dark:text-slate-100">
              {foreignResults.map(({ code, value }, i) => (
                <span key={code}>
                  {i > 0 ? <span className="mx-1.5 text-slate-300 dark:text-slate-600">·</span> : null}
                  <span className="tabular-nums">{value != null ? formatAmount(value, code) : "—"}</span>
                </span>
              ))}
            </span>
          ) : tryResult != null ? (
            <span className="text-base font-semibold tabular-nums text-navy-900 dark:text-slate-50">
              {copy.equals} {formatTry(tryResult)}
            </span>
          ) : (
            <span className="text-slate-500">—</span>
          )}
        </div>
      </div>

      {rateLines.length > 0 ? (
        <p className="mt-2.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[0.65rem] tabular-nums text-slate-500 dark:text-slate-500">
          {rateLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      ) : null}
    </section>
  );
}
