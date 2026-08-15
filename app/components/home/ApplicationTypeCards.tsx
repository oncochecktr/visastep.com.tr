"use client";

import Link from "next/link";
import { useState } from "react";
import type { HomeCopy } from "@/lib/locales/home";
import {
  applicationPurposeSelectClass,
  applicationPurposeSelectReadyClass,
  applicationTypeCardClass,
  applicationTypeCardIdleClass,
  applicationTypeCardReadyClass,
  homeBtnPrimaryClass,
  homeHeadingClass,
  homeSectionClass,
  homeSectionInnerClass,
  homeSubheadingClass,
} from "./home-styles";

type Props = {
  copy: HomeCopy["applicationTypes"];
};

type PurposeOption = { value: string; label: string; description?: string };

type ApplicationCardProps = {
  badge: string;
  title: string;
  desc: string;
  regionMark: React.ReactNode;
  purposeId: string;
  purpose: string;
  onPurposeChange: (value: string) => void;
  purposes: PurposeOption[];
  purposeLabel: string;
  purposePlaceholder: string;
  purposeHint: string;
  ready: boolean;
  ctaHref: string;
  ctaLabel: string;
  selectFirstLabel: string;
  purposeNote?: string;
};

function buildHref(base: string, paramName: string, value: string): string {
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}${paramName}=${encodeURIComponent(value)}`;
}

function ApplicationCard({
  badge,
  title,
  desc,
  regionMark,
  purposeId,
  purpose,
  onPurposeChange,
  purposes,
  purposeLabel,
  purposePlaceholder,
  purposeHint,
  ready,
  ctaHref,
  ctaLabel,
  selectFirstLabel,
  purposeNote,
}: ApplicationCardProps) {
  return (
    <li
      className={`group flex flex-col ${applicationTypeCardClass} ${
        ready ? applicationTypeCardReadyClass : applicationTypeCardIdleClass
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">{badge}</p>
          <h3 className="mt-1 text-xl font-semibold text-navy-900 dark:text-slate-50">{title}</h3>
        </div>
        {regionMark}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{desc}</p>

      <label htmlFor={purposeId} className="mt-6 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {purposeLabel}
      </label>
      {!ready ? (
        <p className="mt-1 text-xs text-sky-700/90 dark:text-sky-400/90">{purposeHint}</p>
      ) : null}

      <div className={ready ? undefined : "application-select-hint rounded-xl"}>
        <select
          id={purposeId}
          name={purposeId}
          value={purpose}
          onChange={(e) => onPurposeChange(e.target.value)}
          className={`${applicationPurposeSelectClass} ${ready ? applicationPurposeSelectReadyClass : "text-slate-500"}`}
          aria-describedby={ready ? undefined : `${purposeId}-hint`}
        >
          <option value="" disabled>
            {purposePlaceholder}
          </option>
          {purposes.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {purposeNote ? (
        <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{purposeNote}</p>
      ) : null}

      {ready ? (
        <Link href={ctaHref} className={`${homeBtnPrimaryClass} mt-6 w-full transition-transform hover:scale-[1.01] active:scale-[0.99]`}>
          {ctaLabel} →
        </Link>
      ) : (
        <span
          id={`${purposeId}-hint`}
          className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-500 dark:border-slate-600 dark:bg-slate-900/50 dark:text-slate-500"
        >
          {selectFirstLabel}
        </span>
      )}
    </li>
  );
}

export function ApplicationTypeCards({ copy }: Props) {
  const [usPurpose, setUsPurpose] = useState("");
  const [schengenPurpose, setSchengenPurpose] = useState("");

  const usReady = usPurpose.length > 0;
  const schengenReady = schengenPurpose.length > 0;
  const selectedSchengenPurpose = copy.schengen.purposes.find((p) => p.value === schengenPurpose);
  const purposeHint = "purposeHint" in copy && copy.purposeHint ? copy.purposeHint : "Listeden seçin";

  return (
    <section
      id="basvurular"
      className={`${homeSectionClass} bg-[linear-gradient(180deg,#f7fbff_0%,#ffffff_56%,#f8fafc_100%)] dark:bg-[linear-gradient(180deg,#020617_0%,#07111f_54%,#020617_100%)]`}
    >
      <div className={homeSectionInnerClass}>
        <h2 className={homeHeadingClass}>{copy.title}</h2>
        <p className={homeSubheadingClass}>{copy.subtitle}</p>
        {"assessmentLink" in copy && copy.assessmentLink ? (
          <p className="mt-2">
            <Link
              href="/degerlendirme"
              className="text-sm font-medium text-sky-700 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
            >
              {copy.assessmentLink}
            </Link>
          </p>
        ) : null}

        <ul data-tour="tour-application-cards" className="mt-8 grid list-none gap-6 lg:grid-cols-2">
          <ApplicationCard
            badge={copy.us.badge}
            title={copy.us.title}
            desc={copy.us.desc}
            regionMark={
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-lg font-bold text-white transition-transform duration-200 group-hover:scale-105 dark:bg-sky-600"
                aria-hidden
              >
                US
              </span>
            }
            purposeId="us-purpose"
            purpose={usPurpose}
            onPurposeChange={setUsPurpose}
            purposes={copy.us.purposes}
            purposeLabel={copy.purposeLabel}
            purposePlaceholder={copy.purposePlaceholder}
            purposeHint={purposeHint}
            ready={usReady}
            ctaHref={buildHref(copy.us.baseHref, copy.purposeParam, usPurpose)}
            ctaLabel={copy.cta}
            selectFirstLabel={copy.selectFirst}
          />

          <ApplicationCard
            badge={copy.schengen.badge}
            title={copy.schengen.title}
            desc={copy.schengen.desc}
            regionMark={
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 border-navy-900 text-[10px] font-bold leading-tight text-navy-900 transition-transform duration-200 group-hover:scale-105 dark:border-sky-500 dark:text-sky-400"
                aria-hidden
              >
                EU
              </span>
            }
            purposeId="schengen-purpose"
            purpose={schengenPurpose}
            onPurposeChange={setSchengenPurpose}
            purposes={copy.schengen.purposes}
            purposeLabel={copy.purposeLabel}
            purposePlaceholder={copy.purposePlaceholder}
            purposeHint={purposeHint}
            ready={schengenReady}
            ctaHref={buildHref(copy.schengen.baseHref, copy.purposeParam, schengenPurpose)}
            ctaLabel={copy.cta}
            selectFirstLabel={copy.selectFirst}
            purposeNote={selectedSchengenPurpose?.description}
          />
        </ul>
      </div>
    </section>
  );
}
