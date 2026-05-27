"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DateMaskField } from "@/app/components/application/DateMaskField";
import { FormField } from "@/app/components/application/FormField";
import {
  formButtonPrimaryClassName,
  formButtonSecondaryClassName,
  formButtonSuccessClassName,
} from "@/app/components/application/form-button-styles";
import {
  FORM_CARD_SCHENGEN_CLASS,
  formStepNavButtonClass,
} from "@/app/components/application/form-shell-styles";
import { FormGuidedProgress } from "@/app/components/application/FormGuidedProgress";
import { FormReassuranceBanner } from "@/app/components/application/FormReassuranceBanner";
import { FormSaveToast } from "@/app/components/application/FormSaveToast";
import { RadioYesNoField } from "@/app/components/application/RadioYesNoField";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { applicationCopy } from "@/lib/locales/application";
import { getLongTermFormPack } from "@/lib/visa-data/long-term-forms";
import {
  clearLongTermDraft,
  loadLongTermDraft,
  LONG_TERM_DRAFT_VERSION,
  saveLongTermDraft,
} from "@/lib/visa-data/long-term-forms/storage";
import type {
  LongTermFormField,
  LongTermFormPack,
  LongTermFormStep,
} from "@/lib/visa-data/long-term-forms/types";

type Values = Record<string, string>;

const FORM_SHELL_CLASS =
  "mx-auto w-full max-w-5xl overflow-x-hidden px-4 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16";
const FORM_GRID_CLASS = "grid min-w-0 gap-4 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-5";
const FORM_GRID_FULL_CLASS = "sm:col-span-2";
const FORM_CARD_PADDING = "p-5 sm:p-8 lg:p-10";

function fieldVisible(field: LongTermFormField, values: Values): boolean {
  if (!field.show_when) return true;
  const [key, expected] = field.show_when.split("=");
  return values[key] === expected;
}

function formatFieldNumber(sectionRef?: string): string | undefined {
  if (!sectionRef || sectionRef === "header") return undefined;
  return sectionRef;
}

function isFullWidthField(field: LongTermFormField): boolean {
  return (
    field.type === "info" ||
    field.type === "textarea" ||
    field.type === "radio" ||
    field.type === "checkbox"
  );
}

function isYesNoField(field: LongTermFormField): boolean {
  if (field.type !== "radio" || !field.options) return false;
  const values = field.options.map((o) => o.value);
  return values.includes("yes") && values.includes("no");
}

function validateStep(step: LongTermFormStep, values: Values): string[] {
  const missing: string[] = [];
  for (const field of step.fields) {
    if (!fieldVisible(field, values)) continue;
    if (field.embassy_filled || field.type === "info") continue;
    if (!field.required) continue;
    const val = values[field.id]?.trim();
    if (!val && field.type !== "checkbox") missing.push(field.id);
    if (field.type === "checkbox" && values[field.id] !== "yes") missing.push(field.id);
  }
  return missing;
}

function stepShortLabel(title: string): string {
  const first = title.split(/\s+/)[0] ?? title;
  return first.length > 12 ? `${first.slice(0, 11)}…` : first;
}

function FormOfficialSources({ pack }: { pack: LongTermFormPack }) {
  const links = [
    pack.source_pdf_url
      ? { label: `Resmi Form ${pack.form_id} (PDF — ind.nl)`, href: pack.source_pdf_url }
      : null,
    pack.source_process_url
      ? { label: "IND — MVV ve oturum başvuru rehberi", href: pack.source_process_url }
      : null,
    pack.authority.embassy_tr
      ? { label: "Randevu — Netherlands Worldwide (Türkiye)", href: pack.authority.embassy_tr }
      : null,
    { label: "IND — tüm formlar", href: pack.source_form_url },
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <div className="mt-6 rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-3 dark:border-slate-800 dark:bg-slate-900/30">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Resmi kaynaklar
      </p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-sky-700 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
            >
              {link.label} →
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[10px] text-slate-500 dark:text-slate-500">
        Sürüm {pack.form_version} — ind.nl üzerinden güncel PDF kontrol edin.
      </p>
    </div>
  );
}

function FieldRenderer({
  field,
  value,
  onChange,
  disabled,
  t,
}: {
  field: LongTermFormField;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  t: (typeof applicationCopy)["tr"];
}) {
  const fieldNumber = formatFieldNumber(field.section_ref);
  const wrapClass = isFullWidthField(field) ? FORM_GRID_FULL_CLASS : "";

  if (field.type === "info") {
    return (
      <div className={wrapClass}>
        <FormReassuranceBanner>{field.help_tr ?? field.label_tr}</FormReassuranceBanner>
      </div>
    );
  }

  if (isYesNoField(field)) {
    return (
      <RadioYesNoField
        id={field.id}
        label={field.label_tr}
        fieldNumber={fieldNumber}
        value={value}
        onChange={onChange}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required={field.required}
        hint={field.help_tr}
        span={2}
      />
    );
  }

  if (field.type === "radio" && field.options) {
    return (
      <fieldset className={`min-w-0 ${wrapClass}`}>
        <legend className="block break-words text-sm font-medium text-slate-700 dark:text-slate-300">
          {fieldNumber != null ? (
            <span className="field-number mr-1 tabular-nums text-slate-500 dark:text-slate-400">
              {fieldNumber}.
            </span>
          ) : null}
          {field.label_tr}
          {field.required ? <span className="text-red-500"> *</span> : null}
        </legend>
        {field.help_tr ? (
          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{field.help_tr}</p>
        ) : null}
        <div className="mt-2 flex flex-wrap gap-1 sm:gap-2">
          {field.options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              disabled={disabled}
              onClick={() => onChange(opt.value)}
              className={`touch-manipulation rounded-lg border px-3 py-2 text-sm transition ${
                value === opt.value
                  ? "border-navy-900 bg-navy-900 text-white dark:border-sky-500 dark:bg-sky-500"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              }`}
            >
              {opt.label_tr}
            </button>
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === "checkbox") {
    return (
      <label className={`flex cursor-pointer items-start gap-2 text-sm text-slate-700 dark:text-slate-300 ${wrapClass}`}>
        <input
          type="checkbox"
          checked={value === "yes"}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked ? "yes" : "")}
          className="mt-0.5"
        />
        <span>
          {field.label_tr}
          {field.required ? <span className="text-red-500"> *</span> : null}
        </span>
      </label>
    );
  }

  if (field.type === "date_dmy") {
    return (
      <div className={wrapClass}>
        <DateMaskField
          id={field.id}
          label={field.label_tr}
          fieldNumber={fieldNumber}
          value={value}
          onChange={onChange}
          required={field.required}
          hint={field.help_tr}
          disabled={disabled}
        />
      </div>
    );
  }

  return (
    <div className={wrapClass}>
      <FormField
        id={field.id}
        label={field.label_tr}
        fieldNumber={fieldNumber}
        value={value}
        onChange={onChange}
        type={field.type === "email" ? "email" : field.type === "phone" ? "tel" : "text"}
        required={field.required}
        hint={field.help_tr}
        disabled={disabled}
        placeholder={field.placeholder}
        as={field.type === "textarea" ? "textarea" : "input"}
      />
    </div>
  );
}

export function LongTermFormWizard({
  pack,
  storageKey,
  pageTitle,
  breadcrumb,
}: {
  pack: LongTermFormPack;
  storageKey: string;
  pageTitle: string;
  breadcrumb?: { hubHref: string; hubLabel: string };
}) {
  const steps = useMemo(
    () =>
      pack.steps.filter((s) =>
        s.fields.some((f) => f.type !== "info" || Boolean(f.help_tr)),
      ),
    [pack.steps],
  );

  const t = applicationCopy.tr;
  const formStepRef = useRef<HTMLDivElement>(null);
  const saveFlashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepIndexRef = useRef(0);
  const doneRef = useRef(false);

  const [hydrated, setHydrated] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [values, setValues] = useState<Values>({});
  const [done, setDone] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);

  const currentStep = steps[stepIndex];
  const isLast = stepIndex >= steps.length - 1;

  stepIndexRef.current = stepIndex;
  doneRef.current = done;

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    const draft = loadLongTermDraft(storageKey);
    if (draft) {
      setValues(draft.values);
      setStepIndex(Math.min(Math.max(0, draft.currentStep), Math.max(0, steps.length - 1)));
      setDone(draft.done);
    }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [storageKey, steps.length]);

  const flashSaved = useCallback(() => {
    setSavedFlash(true);
    if (saveFlashTimer.current) clearTimeout(saveFlashTimer.current);
    saveFlashTimer.current = setTimeout(() => setSavedFlash(false), 2200);
  }, []);

  const persistDraft = useCallback(
    (nextValues: Values, nextStep: number, nextDone: boolean) => {
      setValues(nextValues);
      setStepIndex(nextStep);
      setDone(nextDone);
      stepIndexRef.current = nextStep;
      doneRef.current = nextDone;
      saveLongTermDraft(storageKey, {
        version: LONG_TERM_DRAFT_VERSION,
        values: nextValues,
        currentStep: nextStep,
        done: nextDone,
      });
      flashSaved();
    },
    [flashSaved, storageKey],
  );

  const setField = useCallback(
    (id: string, val: string) => {
      setValues((prev) => {
        const nextValues = { ...prev, [id]: val };
        saveLongTermDraft(storageKey, {
          version: LONG_TERM_DRAFT_VERSION,
          values: nextValues,
          currentStep: stepIndexRef.current,
          done: doneRef.current,
        });
        flashSaved();
        return nextValues;
      });
    },
    [flashSaved, storageKey],
  );

  function scrollToForm() {
    requestAnimationFrame(() => {
      formStepRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function goStep(index: number) {
    setStepError(null);
    persistDraft(values, index, false);
    scrollToForm();
  }

  function goNext() {
    if (!currentStep) return;
    const missing = validateStep(currentStep, values);
    if (missing.length > 0) {
      setStepError(t.guided.errorRequired);
      return;
    }
    setStepError(null);
    if (isLast) {
      persistDraft(values, stepIndex, true);
      scrollToForm();
      return;
    }
    persistDraft(values, stepIndex + 1, false);
    scrollToForm();
  }

  function goBack() {
    setStepError(null);
    persistDraft(values, Math.max(0, stepIndex - 1), false);
    scrollToForm();
  }

  function reset() {
    if (!window.confirm(t.clearDraft)) return;
    setStepError(null);
    clearLongTermDraft(storageKey);
    setValues({});
    setStepIndex(0);
    setDone(false);
  }

  const pageSubtitle = t.guided.subtitle;

  if (!hydrated) {
    return (
      <SiteLayout>
        <div className={`${FORM_SHELL_CLASS} text-center text-slate-500`}>…</div>
      </SiteLayout>
    );
  }

  if (done) {
    return (
      <SiteLayout>
        <div className={FORM_SHELL_CLASS}>
          {breadcrumb ? (
            <nav className="mb-6 text-sm text-slate-500 dark:text-slate-400">
              <Link href={breadcrumb.hubHref} className="hover:text-sky-700 dark:hover:text-sky-400">
                {breadcrumb.hubLabel}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-slate-700 dark:text-slate-300">{pageTitle}</span>
            </nav>
          ) : null}

          <div className="flex flex-wrap items-start justify-between gap-4 lg:gap-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] lg:text-3xl dark:text-slate-50">
                {pageTitle}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Form {pack.form_id} ({pack.form_version}) — yazdırılabilir özet
              </p>
            </div>
            <Link
              href="/"
              className="text-sm font-medium text-slate-500 underline decoration-slate-300/80 underline-offset-2 dark:text-slate-400"
            >
              ← {t.backHome}
            </Link>
          </div>

          <div className={`mt-8 lg:mt-10 ${FORM_CARD_PADDING} ${FORM_CARD_SCHENGEN_CLASS} long-term-form-summary space-y-4`}>
            <FormReassuranceBanner>
              <p className="font-medium">Form özeti hazır</p>
              <p className="mt-2">
                Aşağıdaki bilgileri resmi Form {pack.form_id} ({pack.form_version}) üzerine aktarın.
                {pack.submission_deadline_weeks
                  ? ` Büyükelçilik tarihinden itibaren ${pack.submission_deadline_weeks} hafta içinde IND'ye gönderin.`
                  : null}
              </p>
            </FormReassuranceBanner>

            {pack.submission_notes_tr?.map((note) => (
              <p key={note} className="text-xs text-slate-500 dark:text-slate-400">
                • {note}
              </p>
            ))}

            {steps.map((step) => (
              <div key={step.id}>
                <h3 className="text-sm font-semibold text-navy-900 dark:text-slate-100">{step.title_tr}</h3>
                <dl className="mt-2 space-y-2">
                  {step.fields
                    .filter((f) => fieldVisible(f, values) && f.type !== "info")
                    .map((field) => {
                      const raw = values[field.id];
                      if (!raw) return null;
                      let display = raw;
                      if (field.type === "radio" && field.options) {
                        display = field.options.find((o) => o.value === raw)?.label_tr ?? raw;
                      }
                      if (field.type === "checkbox") display = raw === "yes" ? t.options.yes : raw;
                      return (
                        <div key={field.id} className="grid gap-0.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                          <dt className="text-xs text-slate-500 dark:text-slate-400">
                            {formatFieldNumber(field.section_ref)
                              ? `${formatFieldNumber(field.section_ref)} — `
                              : ""}
                            {field.label_tr}
                          </dt>
                          <dd className="text-sm font-medium text-slate-800 dark:text-slate-200">{display}</dd>
                        </div>
                      );
                    })}
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between lg:mt-10">
            <button
              type="button"
              onClick={reset}
              className="touch-manipulation text-sm font-medium text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-slate-800 dark:text-slate-400"
            >
              {t.clearDraft}
            </button>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className={formButtonSecondaryClassName}
                onClick={() => persistDraft(values, stepIndex, false)}
              >
                {t.nav.back}
              </button>
              <button type="button" className={formButtonPrimaryClassName} onClick={() => window.print()}>
                Yazdır / PDF kaydet
              </button>
            </div>
          </div>
        </div>
      </SiteLayout>
    );
  }

  if (!currentStep) {
    return null;
  }

  return (
    <SiteLayout>
      <div className={`${FORM_SHELL_CLASS} application-guided-form long-term-guided-form`}>
        {breadcrumb ? (
          <nav className="mb-6 text-sm text-slate-500 dark:text-slate-400">
            <Link href={breadcrumb.hubHref} className="hover:text-sky-700 dark:hover:text-sky-400">
              {breadcrumb.hubLabel}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-700 dark:text-slate-300">{pageTitle}</span>
          </nav>
        ) : null}

        <div className="flex flex-wrap items-start justify-between gap-4 lg:gap-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] lg:text-3xl dark:text-slate-50">
              {pageTitle}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{pageSubtitle}</p>
            <p className="mt-2 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
              Form {pack.form_id} ({pack.form_version})
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Link
              href="/basvuru/formlarim"
              className="text-sm font-medium text-sky-600 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
            >
              {t.submissions.depotLink}
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-slate-500 underline decoration-slate-300/80 underline-offset-2 dark:text-slate-400"
            >
              ← {t.backHome}
            </Link>
          </div>
        </div>

        <nav className="mt-8 lg:mt-10" aria-label={pageTitle}>
          <ol className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2.5 lg:gap-3">
            {steps.map((step, index) => {
              const active = index === stepIndex;
              const done = index < stepIndex;
              return (
                <li key={step.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => goStep(index)}
                    title={step.title_tr}
                    className={formStepNavButtonClass(active, done)}
                    aria-current={active ? "step" : undefined}
                  >
                    <span className="text-sm font-bold tabular-nums leading-none sm:text-base">{index + 1}</span>
                    <span className="mt-1 line-clamp-2 text-[10px] font-semibold leading-tight sm:text-xs lg:text-[0.8125rem] lg:leading-snug">
                      <span className="sm:hidden">{stepShortLabel(step.title_tr)}</span>
                      <span className="hidden sm:line-clamp-2">{step.title_tr}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div
          ref={formStepRef}
          className={`mt-8 min-w-0 scroll-mt-24 overflow-x-hidden lg:mt-10 ${FORM_CARD_PADDING} ${FORM_CARD_SCHENGEN_CLASS}`}
        >
          <FormGuidedProgress
            step={stepIndex}
            totalSteps={steps.length}
            stepLabel={currentStep.title_tr}
            stepIntro={currentStep.description_tr ?? null}
            t={t}
          />

          {stepIndex === 0 ? (
            <FormReassuranceBanner className="mb-5">{t.guided.formStart}</FormReassuranceBanner>
          ) : null}

          <div className={FORM_GRID_CLASS}>
            {currentStep.fields
              .filter((f) => fieldVisible(f, values))
              .map((field) => (
                <FieldRenderer
                  key={field.id}
                  field={field}
                  value={values[field.id] ?? ""}
                  onChange={(v) => setField(field.id, v)}
                  disabled={field.embassy_filled && field.id !== "v_number"}
                  t={t}
                />
              ))}
          </div>

          {isLast ? (
            <div className="mt-6">
              <FormReassuranceBanner>
                <p className="font-medium">{t.guided.submitTitle}</p>
                <p className="mt-2">
                  Özet hazırlandıktan sonra resmi Form {pack.form_id} üzerine aktarın ve IND sürecine göre gönderin.
                </p>
              </FormReassuranceBanner>
            </div>
          ) : null}

          {stepError ? (
            <p className="mt-4 text-sm text-red-600 dark:text-red-400" role="alert">
              {stepError}
            </p>
          ) : null}

          <FormOfficialSources pack={pack} />
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between lg:mt-10">
          <button
            type="button"
            onClick={reset}
            className="touch-manipulation text-sm font-medium text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-slate-800 dark:text-slate-400"
          >
            {t.clearDraft}
          </button>
          <div className="flex flex-col gap-3 sm:flex-row">
            {stepIndex > 0 ? (
              <button type="button" onClick={goBack} className={formButtonSecondaryClassName}>
                {t.nav.back}
              </button>
            ) : null}
            <button
              type="button"
              onClick={goNext}
              className={isLast ? formButtonSuccessClassName : formButtonPrimaryClassName}
            >
              {isLast ? "Özeti oluştur" : t.nav.next}
            </button>
          </div>
        </div>
      </div>

      <FormSaveToast visible={savedFlash} label={t.savedHint} />
    </SiteLayout>
  );
}

export function getLongTermPackForCategory(
  countryCode: string,
  routeType: string,
): LongTermFormPack | null {
  return getLongTermFormPack(countryCode, routeType);
}
