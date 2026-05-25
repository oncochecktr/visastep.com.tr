"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import {
  formButtonPrimaryClassName,
  formButtonSecondaryClassName,
} from "./form-button-styles";
import { SubmissionSummaryFrame } from "./SubmissionSummaryFrame";
import { buildSummaryLabelsFromCopy } from "@/lib/application-form/summary-labels";
import {
  downloadSubmissionJson,
  downloadSummaryHtml,
  openSummaryPrintView,
  openWhatsAppForSubmission,
  shareSubmission,
} from "@/lib/application-form/summary-actions";
import type { StoredSubmission } from "@/lib/application-form/submissions";
import type { ApplicationFormCopy } from "@/lib/locales/application";

type Props = {
  submission: StoredSubmission;
  t: ApplicationFormCopy;
  onEdit: () => void;
  onDuplicate?: () => void;
  onDismiss?: () => void;
};

export function SubmissionCompletePanel({ submission, t, onEdit, onDuplicate, onDismiss }: Props) {
  const s = t.submissions;
  const [showPreview, setShowPreview] = useState(true);
  const [status, setStatus] = useState<string | null>(null);

  const summaryLabels = buildSummaryLabelsFromCopy(t);
  const waLabels = {
    header: t.whatsapp.header,
    name: t.whatsapp.name,
    passport: t.whatsapp.passport,
    destination: t.whatsapp.destination,
    dates: t.whatsapp.dates,
    summaryNote: t.whatsapp.summaryNote,
  };

  const savedLabel = new Date(submission.createdAt).toLocaleString("tr-TR");

  const handleShare = useCallback(async () => {
    setStatus(null);
    const result = await shareSubmission(submission, summaryLabels, waLabels);
    if (result === "shared") setStatus(s.shareDone);
    else if (result === "whatsapp-fallback") setStatus(s.shareFallback);
  }, [submission, summaryLabels, waLabels, s]);

  return (
    <div className="mt-8 rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-5 sm:p-8 dark:border-emerald-900/50 dark:bg-emerald-950/20">
      <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">{s.completeTitle}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{s.completeBody}</p>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        {s.savedAt}: {savedLabel} · {submission.title}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={() => setShowPreview((v) => !v)} className={formButtonSecondaryClassName}>
          {showPreview ? s.hidePreview : s.preview}
        </button>
        <button type="button" onClick={handleShare} className={formButtonPrimaryClassName}>
          {s.share}
        </button>
        <button
          type="button"
          onClick={() => openWhatsAppForSubmission(submission, waLabels)}
          className={formButtonPrimaryClassName}
        >
          {s.whatsapp}
        </button>
        <button
          type="button"
          onClick={() => openSummaryPrintView(submission, summaryLabels)}
          className={formButtonSecondaryClassName}
        >
          {s.printPdf}
        </button>
        <button
          type="button"
          onClick={() => downloadSummaryHtml(submission, summaryLabels)}
          className={formButtonSecondaryClassName}
        >
          {s.downloadHtml}
        </button>
        <button type="button" onClick={onEdit} className={formButtonSecondaryClassName}>
          {s.edit}
        </button>
        {onDuplicate ? (
          <button type="button" onClick={onDuplicate} className={formButtonSecondaryClassName}>
            {s.duplicateForNew}
          </button>
        ) : null}
        <Link href="/basvuru/formlarim" className={formButtonSecondaryClassName}>
          {s.depotLink}
        </Link>
      </div>

      {status ? (
        <p className="mt-3 text-sm text-emerald-800 dark:text-emerald-300" role="status">
          {status}
        </p>
      ) : null}

      {showPreview ? (
        <SubmissionSummaryFrame submission={submission} t={t} className="mt-6 min-h-[420px] sm:min-h-[520px]" />
      ) : null}

      {onDuplicate ? (
        <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.duplicateHint}</p>
      ) : null}
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{s.storageNote}</p>

      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          className="mt-4 text-sm font-medium text-slate-600 underline underline-offset-2 dark:text-slate-400"
        >
          Forma dönmeye devam et
        </button>
      ) : null}
    </div>
  );
}
