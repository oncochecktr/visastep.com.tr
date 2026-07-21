"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import type { FeeRecord } from "@/visa-intelligence/models/fee-record";
import { formatAmount, formatTry } from "@/visa-intelligence/exchange/tcmb";
import { getFeeCountryCatalog } from "@/lib/fees/countries";
import { buildFeeTickerQuotes } from "@/lib/fees/ticker-quotes";
import type { HomeCopy, Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

type TickerCopy = HomeCopy["heroTicker"];

type HeroTickerProps = {
  copy: TickerCopy;
  feeRecords: FeeRecord[];
};

function QuoteItem({
  quote,
  copy,
}: {
  quote: ReturnType<typeof buildFeeTickerQuotes>[number];
  copy: TickerCopy;
}) {
  return (
    <Link
      href={copy.viewAllHref}
      className="hero-ticker-quote inline-flex shrink-0 items-center gap-2.5 rounded-sm whitespace-nowrap transition-colors hover:text-sky-200"
    >
      <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300/95">
        {copy.badge}
      </span>
      <span className="shrink-0 font-semibold text-white">{quote.countryLabel}</span>
      <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-emerald-300">
        {formatAmount(quote.amount, quote.currency)}
      </span>
      {quote.amountTry != null && quote.amountTry > 0 ? (
        <span className="shrink-0 text-xs tabular-nums text-white/45">≈ {formatTry(quote.amountTry)}</span>
      ) : null}
    </Link>
  );
}

function TickerItems({
  quotes,
  copy,
  keyPrefix,
}: {
  quotes: ReturnType<typeof buildFeeTickerQuotes>;
  copy: TickerCopy;
  keyPrefix: string;
}) {
  return (
    <>
      {quotes.map((quote, index) => (
        <span
          key={`${keyPrefix}-${quote.countryId}-${index}`}
          className="hero-ticker-item inline-flex shrink-0 items-center gap-6 text-sm"
        >
          <QuoteItem quote={quote} copy={copy} />
          <span className="shrink-0 text-white/25" aria-hidden>
            |
          </span>
        </span>
      ))}
      <Link
        href={copy.viewAllHref}
        className="hero-ticker-item inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-sky-300 underline-offset-2 hover:text-sky-200 hover:underline"
      >
        {copy.viewAll}
      </Link>
    </>
  );
}

export function HeroTicker({ copy, feeRecords }: HeroTickerProps) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);

  const quotes = useMemo(() => {
    const catalog = getFeeCountryCatalog(locale);
    return buildFeeTickerQuotes(feeRecords, catalog.all);
  }, [feeRecords, locale]);

  const hasQuotes = quotes.length > 0;
  const durationSec = Math.max(40, quotes.length * 3.5);
  const quoteStream = hasQuotes ? [...quotes, ...quotes] : [];

  return (
    <section
      className="hero-ticker-section relative border-b border-sky-200/70 bg-gradient-to-r from-navy-900 via-navy-950 to-sky-950 py-2.5 dark:border-sky-900/50 dark:from-slate-950 dark:via-navy-950 dark:to-slate-950"
      aria-label={copy.ariaLabel}
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-navy-900 to-transparent sm:w-16 dark:from-slate-950"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-sky-950 to-transparent sm:w-16 dark:from-slate-950"
        aria-hidden
      />

      <div className="hero-ticker-viewport relative z-[1]">
        {hasQuotes ? (
          <>
            <div className="hero-ticker-track hero-ticker-track--scroll flex items-center">
              <TickerItems quotes={quotes} copy={copy} keyPrefix="scroll" />
            </div>
            <div
              className="hero-ticker-track hero-ticker-track--marquee flex items-center"
              style={{ animationDuration: `${durationSec}s` }}
            >
              <TickerItems quotes={quoteStream} copy={copy} keyPrefix="marquee" />
            </div>
          </>
        ) : (
          <div className="hero-ticker-track hero-ticker-track--scroll flex items-center px-4">
            {copy.fallbackItems.map((item, index) => (
              <span
                key={`fallback-${index}`}
                className="hero-ticker-item inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm text-white/80"
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
