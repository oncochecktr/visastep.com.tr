"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { WhatsAppLeadCopy } from "@/lib/locales/whatsapp-lead";
import { whatsappHref } from "@/lib/whatsapp";

export type { WhatsAppLeadCopy };

type VisaTypeKey = keyof WhatsAppLeadCopy["visaTypes"];
type StageKey = keyof WhatsAppLeadCopy["stages"];

type WhatsAppLeadDialogProps = {
  copy: WhatsAppLeadCopy;
  baseMessage: string;
  open: boolean;
  onClose: () => void;
};

function setModalOpen(on: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("vs-modal-open", on);
}

export function WhatsAppLeadDialog({ copy, baseMessage, open, onClose }: WhatsAppLeadDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const defaultVisaType = "us" as VisaTypeKey;
  const [visaType, setVisaType] = useState<VisaTypeKey | "">(defaultVisaType);
  const [route, setRoute] = useState("");
  const [stage, setStage] = useState<StageKey | "">("");

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      setModalOpen(true);
    } else if (!open && el.open) {
      el.close();
      setModalOpen(false);
    }
  }, [open]);

  const reset = useCallback(() => {
    setVisaType(defaultVisaType);
    setRoute("");
    setStage("");
  }, []);

  const handleClose = useCallback(() => {
    dialogRef.current?.close();
    setModalOpen(false);
    onClose();
  }, [onClose]);

  const builtMessage = useMemo(() => {
    const lines = [copy.messageIntro];
    if (visaType) lines.push(`${copy.visaTypeLabel}: ${copy.visaTypes[visaType]}`);
    if (route.trim()) lines.push(`${copy.routeLabel}: ${route.trim()}`);
    if (stage) lines.push(`${copy.stageLabel}: ${copy.stages[stage]}`);
    lines.push("", baseMessage.trim());
    return lines.join("\n");
  }, [baseMessage, copy, route, stage, visaType]);

  const waHref = whatsappHref(builtMessage);
  const skipHref = whatsappHref(baseMessage);

  const canSubmit = Boolean(visaType && route.trim() && stage);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        setModalOpen(false);
        onClose();
      }}
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      className="m-auto w-[calc(100%-1.5rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-navy-950/55 open:flex open:max-h-[min(92dvh,40rem)] open:flex-col dark:border-slate-700 dark:bg-slate-900"
    >
      <form
        method="dialog"
        className="flex min-h-0 flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault();
          if (!canSubmit) return;
          window.open(waHref, "_blank", "noopener,noreferrer");
          reset();
          handleClose();
        }}
      >
        <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <h2 id={titleId} className="text-base font-semibold text-navy-900 dark:text-slate-50">
            {copy.dialogTitle}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {copy.dialogSubtitle}
          </p>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <div>
            <label htmlFor={`${titleId}-visa`} className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {copy.visaTypeLabel}
            </label>
            <select
              id={`${titleId}-visa`}
              required
              value={visaType}
              onChange={(e) => setVisaType(e.target.value as VisaTypeKey)}
              className="mt-1.5 w-full min-h-[2.75rem] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="">{copy.visaTypePlaceholder}</option>
              {(Object.keys(copy.visaTypes) as VisaTypeKey[]).map((key) => (
                <option key={key} value={key}>
                  {copy.visaTypes[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${titleId}-route`} className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {copy.routeLabel}
            </label>
            <input
              id={`${titleId}-route`}
              type="text"
              required
              value={route}
              onChange={(e) => setRoute(e.target.value)}
              placeholder={copy.routePlaceholder}
              className="mt-1.5 w-full min-h-[2.75rem] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label htmlFor={`${titleId}-stage`} className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {copy.stageLabel}
            </label>
            <select
              id={`${titleId}-stage`}
              required
              value={stage}
              onChange={(e) => setStage(e.target.value as StageKey)}
              className="mt-1.5 w-full min-h-[2.75rem] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="">{copy.stagePlaceholder}</option>
              {(Object.keys(copy.stages) as StageKey[]).map((key) => (
                <option key={key} value={key}>
                  {copy.stages[key]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-4 dark:border-slate-800">
          <button
            type="submit"
            disabled={!canSubmit}
            className="touch-manipulation inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20bd5a] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copy.submit}
          </button>
          <a
            href={skipHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              reset();
              handleClose();
            }}
            className="text-center text-xs font-medium text-slate-500 underline decoration-slate-400/60 underline-offset-2 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            {copy.skip}
          </a>
          <button
            type="button"
            onClick={() => {
              reset();
              handleClose();
            }}
            className="touch-manipulation min-h-[44px] text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            {copy.close}
          </button>
        </div>
      </form>
    </dialog>
  );
}
