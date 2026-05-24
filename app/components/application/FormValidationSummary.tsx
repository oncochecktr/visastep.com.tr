"use client";

import { useMemo } from "react";
import { buildFormValidationMeta } from "@/lib/application-form/export-validation";
import type { FormFlow } from "@/lib/application-form/flow";
import type { ApplicationFormData, FormStepId } from "@/lib/application-form/types";
import type { UsConsistencyWarningCode } from "@/lib/application-form/validate-us-consistency";
import type { ApplicationFormCopy } from "@/lib/locales/application";

type Props = {
  data: ApplicationFormData;
  formFlow: FormFlow;
  t: ApplicationFormCopy;
  stepLabel: (id: FormStepId) => string;
};

export function FormValidationSummary({ data, formFlow, t, stepLabel }: Props) {
  const meta = useMemo(() => buildFormValidationMeta(data, formFlow), [data, formFlow]);
  const polished = formFlow === "us" || formFlow === "schengen";
  const schengenCopy = formFlow === "schengen";
  const v = t.validationSummary;
  const g = t.guided;
  const consistency = t.consistency;

  const warningMessages = meta.warnings.map((code: UsConsistencyWarningCode) => {
    return consistency[code] ?? code;
  });

  return (
    <div
      className={`p-4 ${polished ? "rounded-xl border border-slate-200/80 bg-slate-50/60 shadow-sm shadow-slate-900/[0.03] dark:border-slate-600/60 dark:bg-slate-800/40" : "rounded-md border border-slate-200 bg-slate-50/90 dark:border-slate-600 dark:bg-slate-800/50"}`}
      role="status"
      aria-live="polite"
    >
      <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
        {schengenCopy ? g.validationTitle : v.title}
      </p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        {v.completion
          .replace("{{percent}}", String(meta.completionPercent))
          .replace("{{done}}", String(meta.stepsComplete))
          .replace("{{total}}", String(meta.stepsTotal))}
      </p>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className="h-full rounded-full bg-navy-900 transition-all dark:bg-sky-500"
          style={{ width: `${meta.completionPercent}%` }}
        />
      </div>

      {meta.readyToSubmit ? (
        <p className="mt-3 text-sm font-medium text-emerald-700 dark:text-emerald-400">
          {schengenCopy ? g.validationReady : v.ready}
        </p>
      ) : (
        <div className="mt-3">
          <p className={`${polished ? "text-sm font-medium text-slate-600 dark:text-slate-400" : "text-xs font-semibold uppercase tracking-wide text-slate-500"}`}>
            {v.missing}
          </p>
          <ul className="mt-1 max-h-40 list-inside list-disc overflow-y-auto text-sm text-slate-700 dark:text-slate-300">
            {Object.entries(meta.missingByStep).map(([stepId, fields]) =>
              fields?.map((field) => (
                <li key={`${stepId}.${field}`}>
                  {stepLabel(stepId as FormStepId)} — {field}
                </li>
              )),
            )}
          </ul>
        </div>
      )}

      {warningMessages.length > 0 ? (
        <div className="mt-3 rounded border border-amber-200 bg-amber-50/80 p-3 dark:border-amber-900 dark:bg-amber-950/40">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-200">
            {v.warnings}
          </p>
          <ul className="mt-1 list-inside list-disc text-sm text-amber-900 dark:text-amber-100">
            {warningMessages.map((msg) => (
              <li key={msg}>{msg}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
