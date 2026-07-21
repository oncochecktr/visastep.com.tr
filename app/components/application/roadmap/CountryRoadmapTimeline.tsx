"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { RoadmapCountryBadge, RoadmapIcon } from "@/app/components/application/roadmap/RoadmapIcon";
import type { CountryRoadmap, RoadmapStep } from "@/lib/visa-data/family-reunification/roadmaps/types";
import {
  loadRoadmapProgress,
  saveRoadmapProgress,
} from "@/lib/visa-data/family-reunification/roadmaps/storage";

/** Tek ton — yumuşak slate, renkli rozet yok */
const SOFT = {
  badge: "bg-slate-100/90 text-slate-600 dark:bg-slate-800/80 dark:text-slate-400",
  ring: "ring-slate-300/60 dark:ring-slate-600/50",
  visual: "border-slate-200/70 bg-slate-50/70 dark:border-slate-700/50 dark:bg-slate-900/35",
} as const;

function StepLink({
  link,
}: {
  link: { href: string; label: string; external?: boolean };
}) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-medium text-slate-600 underline decoration-slate-400/50 underline-offset-2 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-300"
      >
        {link.label} →
      </a>
    );
  }
  return (
    <Link
      href={link.href}
      className="text-xs font-medium text-slate-600 underline decoration-slate-400/50 underline-offset-2 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-300"
    >
      {link.label} →
    </Link>
  );
}

function RoadmapStepCard({
  step,
  checked,
  isCurrent,
  onToggle,
}: {
  step: RoadmapStep;
  checked: boolean;
  isCurrent: boolean;
  onToggle: () => void;
}) {
  return (
    <li className="relative flex gap-0">
      <div className="flex w-10 shrink-0 flex-col items-center pt-1" aria-hidden>
        <span
          className={`grid h-8 w-8 place-items-center rounded-full text-xs font-semibold ${
            checked
              ? "bg-slate-400 text-white dark:bg-slate-500"
              : isCurrent
                ? `bg-white text-slate-700 ring-2 ${SOFT.ring} dark:bg-slate-900 dark:text-slate-300`
                : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-500"
          }`}
        >
          {checked ? "✓" : step.order}
        </span>
        <span className="mt-1 w-px flex-1 bg-slate-200/80 dark:bg-slate-700/80" />
      </div>

      <article
        className={`mb-4 min-w-0 flex-1 rounded-2xl border p-4 transition-shadow sm:p-5 ${
          isCurrent && !checked
            ? "border-slate-300/90 shadow-sm ring-1 ring-slate-300/40 dark:border-slate-600 dark:ring-slate-600/30"
            : "border-slate-200/90 bg-white dark:border-slate-800 dark:bg-slate-950/20"
        } ${checked ? "opacity-70" : ""}`}
      >
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${SOFT.badge}`}
          >
            {step.actorLabel}
          </span>
          <label className="flex shrink-0 cursor-pointer items-center gap-2">
            <span className="sr-only">Tamamlandı olarak işaretle</span>
            <input
              type="checkbox"
              checked={checked}
              onChange={onToggle}
              className="h-5 w-5 rounded border-slate-300 text-slate-500 focus:ring-slate-400 dark:border-slate-600 dark:bg-slate-900"
            />
          </label>
        </div>

        <div className={`mt-3 flex gap-3 rounded-xl border px-4 py-3 ${SOFT.visual}`}>
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/80 dark:bg-slate-950/50">
            <RoadmapIcon name={step.icon} />
          </span>
          <p className="min-w-0 flex-1 text-base font-semibold leading-snug text-navy-900 dark:text-slate-50">
            {step.headline}
          </p>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.detail}</p>

        {(step.visastepLink || step.officialLink) && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {step.visastepLink ? <StepLink link={step.visastepLink} /> : null}
            {step.officialLink ? <StepLink link={step.officialLink} /> : null}
          </div>
        )}
      </article>
    </li>
  );
}

export function CountryRoadmapTimeline({ roadmap }: { roadmap: CountryRoadmap }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setChecked(loadRoadmapProgress(roadmap.storageKey));
  }, [roadmap.storageKey]);

  const toggle = useCallback(
    (id: string) => {
      setChecked((prev) => {
        const next = { ...prev, [id]: !prev[id] };
        saveRoadmapProgress(roadmap.storageKey, next);
        return next;
      });
    },
    [roadmap.storageKey],
  );

  const doneCount = useMemo(
    () => roadmap.steps.filter((s) => checked[s.id]).length,
    [roadmap.steps, checked],
  );

  const currentStep = useMemo(
    () => roadmap.steps.find((s) => !checked[s.id]) ?? null,
    [roadmap.steps, checked],
  );

  const progressPct = Math.round((doneCount / roadmap.steps.length) * 100);

  return (
    <section aria-labelledby={`roadmap-${roadmap.countryCode}-title`}>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex gap-3">
          <RoadmapCountryBadge code={roadmap.countryCode} />
          <div>
            <h1
              id={`roadmap-${roadmap.countryCode}-title`}
              className="text-xl font-semibold text-navy-900 dark:text-slate-50"
            >
              {roadmap.title}
            </h1>
            <p className="mt-1 max-w-xl text-sm text-slate-600 dark:text-slate-400">{roadmap.subtitle}</p>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-xs font-medium text-slate-500">
            {doneCount} / {roadmap.steps.length} adım
          </p>
          <div className="mt-1 h-2 w-36 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-slate-400/90 transition-all duration-300 dark:bg-slate-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {currentStep ? (
        <div className="mb-6 flex gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 px-4 py-3 dark:border-slate-700/80 dark:bg-slate-900/40">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-slate-950/60">
            <RoadmapIcon name={currentStep.icon} />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Şu an bunu yapmalısınız
            </p>
            <p className="mt-1 text-sm font-semibold text-navy-900 dark:text-slate-100">
              Adım {currentStep.order}: {currentStep.headline}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-500">{currentStep.actorLabel}</p>
          </div>
        </div>
      ) : (
        <div className="mb-6 rounded-2xl border border-slate-200/90 bg-slate-50/80 px-4 py-3 dark:border-slate-700 dark:bg-slate-900/40">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Tüm adımları işaretlediniz — resmi makamlardan güncel durumu takip edin.
          </p>
        </div>
      )}

      <ol className="list-none">
        {roadmap.steps.map((step) => (
          <RoadmapStepCard
            key={step.id}
            step={step}
            checked={!!checked[step.id]}
            isCurrent={currentStep?.id === step.id}
            onToggle={() => toggle(step.id)}
          />
        ))}
      </ol>

      <p className="mt-2 text-xs text-slate-500">
        İlerlemeniz bu cihazda saklanır.{" "}
        <Link
          href={roadmap.assessmentHref}
          className="font-medium text-slate-600 underline hover:text-slate-800 dark:text-slate-400"
        >
          Uygunluk testi
        </Link>
        {" · "}
        VisaStep resmi makam değildir.
      </p>
    </section>
  );
}
