"use client";

import { useMemo } from "react";
import { buildSummaryHtml } from "@/lib/application-form/summary-html";
import { buildSummaryLabelsFromCopy } from "@/lib/application-form/summary-labels";
import type { StoredSubmission } from "@/lib/application-form/submissions";
import type { ApplicationFormCopy } from "@/lib/locales/application";

type Props = {
  submission: StoredSubmission;
  t: ApplicationFormCopy;
  className?: string;
};

export function SubmissionSummaryFrame({ submission, t, className = "" }: Props) {
  const srcDoc = useMemo(() => {
    const labels = buildSummaryLabelsFromCopy(t);
    return buildSummaryHtml(submission.payload, labels, submission.id);
  }, [submission, t]);

  return (
    <iframe
      title={submission.title}
      srcDoc={srcDoc}
      className={`w-full rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 ${className}`}
      sandbox="allow-same-origin"
    />
  );
}
