"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  filterSchengenOfficialForms,
  SCHENGEN_OFFICIAL_FORM_COUNTRIES,
  type SchengenFormChannel,
  type SchengenFormVerification,
  type SchengenOfficialFormCountry,
} from "@/lib/visa-data/schengen/official-forms";
import type { Locale } from "@/lib/locales/home";
import { schengenOfficialFormsPageCopy } from "@/lib/locales/schengen-official-forms-page";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import { homeHeadingClass, homeSubheadingClass, proHomeSelectClass } from "@/app/components/home/home-styles";

function LinkList({
  title,
  links,
  provesLabel,
  openLabel,
}: {
  title: string;
  links: SchengenOfficialFormCountry["online"];
  provesLabel: string;
  openLabel: string;
}) {
  if (links.length === 0) return null;
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{title}</p>
      <ul className="mt-2 space-y-3">
        {links.map((link) => (
          <li
            key={link.href}
            className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/40"
          >
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-sky-700 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-800 dark:text-sky-400"
            >
              {link.label_tr} ↗
            </a>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-slate-600 dark:text-slate-300">{provesLabel}: </span>
              {link.proves_tr}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CountryCard({
  country,
  copy,
}: {
  country: SchengenOfficialFormCountry;
  copy: (typeof schengenOfficialFormsPageCopy)["tr"];
}) {
  const channelClass =
    country.channel === "online_required"
      ? "bg-violet-100 text-violet-900 dark:bg-violet-950/50 dark:text-violet-200"
      : country.channel === "offline_ok"
        ? "bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200"
        : "bg-sky-100 text-sky-900 dark:bg-sky-950/50 dark:text-sky-200";

  const verificationClass =
    country.verification === "verified"
      ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
      : country.verification === "partial"
        ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
        : "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200";

  return (
    <article className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950/30 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">{country.label_tr}</h2>
        <div className="flex flex-wrap gap-1.5">
          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${channelClass}`}>
            {copy.channelLabels[country.channel]}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${verificationClass}`}
          >
            {copy.verificationLabels[country.verification]}
          </span>
        </div>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{country.summary_tr}</p>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <LinkList
          title={copy.sectionOnline}
          links={country.online}
          provesLabel={copy.provesLabel}
          openLabel={copy.openLink}
        />
        <LinkList
          title={copy.sectionOffline}
          links={country.offline}
          provesLabel={copy.provesLabel}
          openLabel={copy.openLink}
        />
      </div>

      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/30">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{copy.sectionCenter}</p>
        <a
          href={country.applicationCenter.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-block text-sm font-semibold text-sky-700 underline dark:text-sky-400"
        >
          {country.applicationCenter.label_tr} ↗
        </a>
        <p className="mt-1 text-xs text-slate-500">{country.applicationCenter.proves_tr}</p>
      </div>

      <details className="mt-4 group">
        <summary className="cursor-pointer text-sm font-semibold text-navy-900 dark:text-slate-100">
          {copy.sectionSources} ({country.sources.length})
        </summary>
        <ul className="mt-2 space-y-2 border-l-2 border-slate-200 pl-3 dark:border-slate-700">
          {country.sources.map((s) => (
            <li key={s.href} className="text-xs text-slate-600 dark:text-slate-400">
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-medium text-sky-700 dark:text-sky-400">
                {s.label_tr}
              </a>
              <span className="text-slate-400"> — </span>
              {s.proves_tr}
            </li>
          ))}
        </ul>
      </details>

      <p className="mt-3 text-[11px] text-slate-400">
        {copy.lastVerified}: {country.lastVerified}
        {country.notes_tr ? (
          <>
            <br />
            <span className="text-slate-500">{copy.notes}: {country.notes_tr}</span>
          </>
        ) : null}
      </p>
    </article>
  );
}

export function SchengenOfficialFormsClient() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const copy = useMemo(() => schengenOfficialFormsPageCopy[locale], [locale]);

  const [channel, setChannel] = useState<SchengenFormChannel | "all">("all");
  const [verification, setVerification] = useState<SchengenFormVerification | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => filterSchengenOfficialForms({ channel, verification, query }),
    [channel, verification, query],
  );

  return (
    <>
      <p className="mb-6">
        <Link href="/araclar" className="text-sm font-medium text-sky-700 hover:underline dark:text-sky-400">
          {copy.backTools}
        </Link>
      </p>

      <header className="max-w-3xl">
        <h1 className={homeHeadingClass}>{copy.title}</h1>
        <p className={homeSubheadingClass}>{copy.subtitle}</p>
      </header>

      <div className="mt-4 max-w-3xl rounded-xl border border-amber-200/80 bg-amber-50/60 px-4 py-3 text-sm text-amber-950 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-100">
        <p>{copy.notVisaStepForm}</p>
        <Link href={copy.visaStepWizardHref} className="mt-2 inline-block font-semibold text-sky-800 underline dark:text-sky-300">
          {copy.visaStepWizard}
        </Link>
      </div>

      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{copy.disclaimer}</p>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/30 sm:flex-row sm:flex-wrap sm:items-end">
        <div className="min-w-[10rem] flex-1">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">{copy.filterChannel}</label>
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value as SchengenFormChannel | "all")}
            className={`${proHomeSelectClass} mt-1`}
          >
            <option value="all">{copy.filterAll}</option>
            <option value="online_required">{copy.channelOnline}</option>
            <option value="offline_ok">{copy.channelOffline}</option>
            <option value="hybrid">{copy.channelHybrid}</option>
          </select>
        </div>
        <div className="min-w-[10rem] flex-1">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {copy.filterVerification}
          </label>
          <select
            value={verification}
            onChange={(e) => setVerification(e.target.value as SchengenFormVerification | "all")}
            className={`${proHomeSelectClass} mt-1`}
          >
            <option value="all">{copy.filterAll}</option>
            <option value="verified">{copy.verificationLabels.verified}</option>
            <option value="partial">{copy.verificationLabels.partial}</option>
            <option value="pending">{copy.verificationLabels.pending}</option>
          </select>
        </div>
        <div className="min-w-[12rem] flex-[2]">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {copy.searchPlaceholder}
          </label>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className="mt-1 w-full min-h-[2.75rem] rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-950"
          />
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        <span className="font-semibold text-navy-900 dark:text-slate-100">{filtered.length}</span> /{" "}
        {SCHENGEN_OFFICIAL_FORM_COUNTRIES.length} {copy.countLabel}
      </p>

      <ul className="mt-6 list-none space-y-5">
        {filtered.map((country) => (
          <li key={country.id}>
            <CountryCard country={country} copy={copy} />
          </li>
        ))}
      </ul>
    </>
  );
}
