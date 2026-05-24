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
import { formCheckboxFieldClassName, formPanelClassName, formPanelSpaciousClassName } from "./form-control-styles";
import { formButtonPrimaryClassName } from "./form-button-styles";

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

      <div className={`sm:col-span-2 ${formPanelClassName}`}>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={readConfirm}
            onChange={(e) => setReadConfirm(e.target.checked)}
            className={formCheckboxFieldClassName}
          />
          <span>{t.security.readConfirm}</span>
        </label>
        <button
          type="button"
          disabled={!readConfirm}
          onClick={applyAllNo}
          className={formButtonPrimaryClassName}
        >
          {t.security.markAllNo}
        </button>
        <p className="text-xs text-slate-500 dark:text-slate-400">{t.security.markAllNoHint}</p>
      </div>

      {US_SECURITY_PARTS.map(({ part, keys }) => (
        <section key={part} className={`sm:col-span-2 ${formPanelSpaciousClassName}`}>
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
