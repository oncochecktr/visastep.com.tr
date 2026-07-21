"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { SiteChrome } from "@/app/components/site/SiteChrome";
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
import {
  deleteSubmission,
  DUPLICATE_APPLICANT_HINT_KEY,
  duplicateSubmissionForNewApplicant,
  formPathForFlow,
  getServerSubmissionsSnapshot,
  getSubmissionsSnapshot,
  restoreSubmissionToDraft,
  subscribeSubmissions,
  type StoredSubmission,
} from "@/lib/application-form/submissions";
import { draftStorageKey } from "@/lib/application-form/storage";
import { applicationCopy } from "@/lib/locales/application";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

export function SubmissionsDepot() {
  const router = useRouter();
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => applicationCopy[locale], [locale]);
  const s = t.submissions;

  const submissions = useSyncExternalStore(
    subscribeSubmissions,
    getSubmissionsSnapshot,
    getServerSubmissionsSnapshot,
  );

  const [activeId, setActiveId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const active = submissions.find((x) => x.id === activeId) ?? submissions[0] ?? null;

  const summaryLabels = useMemo(() => buildSummaryLabelsFromCopy(t), [t]);
  const waLabels = useMemo(
    () => ({
      header: t.whatsapp.header,
      name: t.whatsapp.name,
      passport: t.whatsapp.passport,
      destination: t.whatsapp.destination,
      dates: t.whatsapp.dates,
      summaryNote: t.whatsapp.summaryNote,
    }),
    [t],
  );

  const flowBadge = (flow: StoredSubmission["formFlow"]) => {
    if (flow === "us") return s.flowUs;
    if (flow === "schengen") return s.flowSchengen;
    return s.flowGeneral;
  };

  const handleShare = useCallback(async () => {
    if (!active) return;
    setStatus(null);
    const result = await shareSubmission(active, summaryLabels, waLabels);
    if (result === "shared") setStatus(s.shareDone);
    else if (result === "whatsapp-fallback") setStatus(s.shareFallback);
  }, [active, summaryLabels, waLabels, s]);

  const handleEdit = useCallback(() => {
    if (!active) return;
    const key = draftStorageKey(active.formFlow);
    restoreSubmissionToDraft(active, key);
    router.push(formPathForFlow(active.formFlow, active.visaPurpose));
  }, [active, router]);

  const handleDuplicate = useCallback(() => {
    if (!active) return;
    const key = draftStorageKey(active.formFlow);
    duplicateSubmissionForNewApplicant(active, key);
    try {
      sessionStorage.setItem(DUPLICATE_APPLICANT_HINT_KEY, "1");
    } catch {
      /* ignore */
    }
    router.push(formPathForFlow(active.formFlow, active.visaPurpose));
  }, [active, router]);

  const handleDelete = useCallback(() => {
    if (!active) return;
    if (!window.confirm(s.deleteConfirm)) return;
    deleteSubmission(active.id);
    setActiveId(null);
    setStatus(null);
  }, [active, s.deleteConfirm]);

  return (
    <SiteChrome>
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] dark:text-slate-50">
            {s.depotTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {s.depotSubtitle}
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{s.storageNote}</p>
          <Link
            href="/basvuru"
            className="mt-4 inline-block text-sm font-medium text-sky-600 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
          >
            ← {t.backHome}
          </Link>
        </header>

        {submissions.length === 0 ? (
          <p className="mt-10 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-sm text-slate-600 dark:border-slate-600 dark:bg-slate-900/40 dark:text-slate-400">
            {s.depotEmpty}
          </p>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-8">
            <aside>
              <ul className="space-y-2">
                {submissions.map((sub) => {
                  const selected = (active?.id ?? "") === sub.id;
                  return (
                    <li key={sub.id}>
                      <button
                        type="button"
                        onClick={() => setActiveId(sub.id)}
                        className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${
                          selected
                            ? "border-sky-400 bg-sky-50 shadow-sm dark:border-sky-600 dark:bg-sky-950/40"
                            : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600"
                        }`}
                      >
                        <span className="block font-semibold text-navy-900 dark:text-slate-100">{sub.title}</span>
                        <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                          {flowBadge(sub.formFlow)} · {new Date(sub.createdAt).toLocaleString("tr-TR")}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            {active ? (
              <div className="min-w-0">
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={handleShare} className={formButtonPrimaryClassName}>
                    {s.share}
                  </button>
                  <button
                    type="button"
                    onClick={() => openWhatsAppForSubmission(active, waLabels)}
                    className={formButtonPrimaryClassName}
                  >
                    {s.whatsapp}
                  </button>
                  <button
                    type="button"
                    onClick={() => openSummaryPrintView(active, summaryLabels)}
                    className={formButtonSecondaryClassName}
                  >
                    {s.printPdf}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadSummaryHtml(active, summaryLabels)}
                    className={formButtonSecondaryClassName}
                  >
                    {s.downloadHtml}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadSubmissionJson(active)}
                    className={formButtonSecondaryClassName}
                  >
                    {s.downloadJson}
                  </button>
                  <button type="button" onClick={handleEdit} className={formButtonSecondaryClassName}>
                    {s.edit}
                  </button>
                  <button type="button" onClick={handleDuplicate} className={formButtonSecondaryClassName}>
                    {s.duplicateForNew}
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="touch-manipulation inline-flex min-h-[48px] items-center justify-center rounded-xl border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-900/50 dark:bg-slate-900 dark:text-red-400 dark:hover:bg-red-950/30"
                  >
                    {s.delete}
                  </button>
                </div>

                {status ? (
                  <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-400" role="status">
                    {status}
                  </p>
                ) : null}

                <SubmissionSummaryFrame submission={active} t={t} className="mt-6 min-h-[480px] lg:min-h-[600px]" />
              </div>
            ) : null}
          </div>
        )}

        <div className="mt-10">
          <Link href="/basvuru" className={formButtonPrimaryClassName}>
            {s.newForm}
          </Link>
        </div>
      </div>
    </SiteChrome>
  );
}
