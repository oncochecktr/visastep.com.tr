"use client";

import { useState } from "react";
import {
  US_SECURITY_PARTS,
  allSecurityAnswersNo,
  securityExplainKey,
  type SecurityBackgroundInfo,
  type SecurityQuestionKey,
} from "@/lib/application-form/security-background-questions";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { FormField } from "./FormField";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { RadioYesNoField } from "./RadioYesNoField";

type Props = {
  data: SecurityBackgroundInfo;
  onChange: <K extends keyof SecurityBackgroundInfo>(
    key: K,
    value: SecurityBackgroundInfo[K],
  ) => void;
  onReplace: (data: SecurityBackgroundInfo) => void;
  t: ApplicationFormCopy;
};

function partTitle(t: ApplicationFormCopy, part: number): string {
  const titles = t.security.partTitles;
  return titles[`part${part}` as keyof typeof titles] ?? `Part ${part}`;
}

function partNote(t: ApplicationFormCopy): string {
  return t.security.partNote;
}

function questionLabel(t: ApplicationFormCopy, key: SecurityQuestionKey): string {
  return t.security.questions[key];
}

export function UsSecurityBackgroundStep({ data, onChange, onReplace, t }: Props) {
  const [readConfirm, setReadConfirm] = useState(false);

  const applyAllNo = () => {
    onReplace(allSecurityAnswersNo(data));
    setReadConfirm(false);
  };

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <FormReassuranceBanner className="sm:col-span-2">{t.reassurance.security}</FormReassuranceBanner>

      <p className="sm:col-span-2 text-sm text-slate-600 dark:text-slate-400">{t.security.introNote}</p>

      <div className="sm:col-span-2 space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={readConfirm}
            onChange={(e) => setReadConfirm(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600"
          />
          <span>{t.security.readConfirm}</span>
        </label>
        <button
          type="button"
          disabled={!readConfirm}
          onClick={applyAllNo}
          className="touch-manipulation w-full rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40 dark:bg-sky-600 dark:disabled:opacity-30"
        >
          {t.security.markAllNo}
        </button>
        <p className="text-xs text-slate-500 dark:text-slate-400">{t.security.markAllNoHint}</p>
      </div>

      {US_SECURITY_PARTS.map(({ part, keys }) => (
        <section key={part} className="sm:col-span-2 space-y-4 rounded-md border border-slate-200 p-4 dark:border-slate-600">
          <div>
            <h3 className="text-sm font-semibold text-navy-900 dark:text-slate-100">{partTitle(t, part)}</h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{partNote(t)}</p>
          </div>

          {keys.map((key) => {
            const explainKey = securityExplainKey(key);
            return (
              <div key={key} className="space-y-3 border-t border-slate-100 pt-4 first:border-t-0 first:pt-0 dark:border-slate-700">
                <RadioYesNoField
                  id={key}
                  label={questionLabel(t, key)}
                  value={data[key]}
                  onChange={(v) => {
                    onChange(key, v);
                    if (v === "no") onChange(explainKey, "");
                  }}
                  yesLabel={t.options.yes}
                  noLabel={t.options.no}
                  required
                />
                {data[key] === "yes" ? (
                  <div className="border-l-2 border-amber-200 pl-4 dark:border-amber-800">
                    <FormField
                      id={explainKey}
                      label={t.security.explainLabel}
                      value={data[explainKey]}
                      onChange={(v) => onChange(explainKey, v)}
                      as="textarea"
                      required
                    />
                  </div>
                ) : null}
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
