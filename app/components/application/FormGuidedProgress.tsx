"use client";

import type { FormStepId } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";

type Props = {
  step: number;
  totalSteps: number;
  stepLabel: string;
  stepIntro: string | null;
  t: ApplicationFormCopy;
};

export function FormGuidedProgress({ step, totalSteps, stepLabel, stepIntro, t }: Props) {
  const percent = Math.round(((step + 1) / totalSteps) * 100);
  const progressLabel = t.guided.stepProgress
    .replace("{{current}}", String(step + 1))
    .replace("{{total}}", String(totalSteps));

  return (
    <>
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>{progressLabel}</span>
          <span className="tabular-nums">{percent}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-200/90 dark:bg-slate-700/80">
          <div
            className="h-full rounded-full bg-navy-900 transition-[width] duration-300 ease-out dark:bg-sky-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <header className="mb-6 border-b border-slate-100 pb-5 dark:border-slate-800">
        <h2 className="text-lg font-semibold tracking-tight text-navy-900 dark:text-slate-50">{stepLabel}</h2>
        {stepIntro ? (
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{stepIntro}</p>
        ) : null}
      </header>
    </>
  );
}

export function getGuidedStepIntro(
  stepId: FormStepId,
  t: ApplicationFormCopy,
): string | null {
  const intros = t.guided.stepIntros as Partial<Record<FormStepId, string>>;
  return intros[stepId] ?? null;
}
