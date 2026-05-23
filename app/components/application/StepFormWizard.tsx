"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { emptyApplicationForm } from "@/lib/application-form/defaults";
import {
  buildApplicationExport,
  copyJsonToClipboard,
  downloadJsonFile,
  exportToJsonString,
} from "@/lib/application-form/export";
import type { FormFlow } from "@/lib/application-form/flow";
import { SOCIAL_MEDIA_PLATFORMS } from "@/lib/application-form/social-media-platforms";
import { clearDraft, draftStorageKey, loadDraft, saveDraft } from "@/lib/application-form/storage";
import { getFormStepIds } from "@/lib/application-form/step-ids";
import type { ApplicationFormData, FormStepId } from "@/lib/application-form/types";
import { validateAll, validateStepForFlow } from "@/lib/application-form/validate";
import { buildWhatsAppApplicationMessage } from "@/lib/application-form/whatsapp";
import { applicationCopy } from "@/lib/locales/application";
import type { Locale } from "@/lib/locales/home";
import {
  getSchengenPurposeLabel,
  normalizeSchengenPurpose,
} from "@/lib/locales/schengen-purposes";
import { whatsappHref } from "@/lib/whatsapp";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import type { SocialMediaAccount } from "@/lib/application-form/social-media-account";
import { DateMaskField } from "./DateMaskField";
import { FormField } from "./FormField";
import { RadioYesNoField } from "./RadioYesNoField";
import { SocialMediaAccountsEditor } from "./SocialMediaAccountsEditor";
import { UsSecurityBackgroundStep } from "./UsSecurityBackgroundStep";
import { UsContactStep } from "./UsContactStep";
import { UsFamilyStep } from "./UsFamilyStep";
import { UsWorkEducationStep } from "./UsWorkEducationStep";
import { UsPreviousUsTravelStep } from "./UsPreviousUsTravelStep";
import { UsTravelCompanionsStep } from "./UsTravelCompanionsStep";
import { UsTravelStep } from "./UsTravelStep";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { FormValidationSummary } from "./FormValidationSummary";

type StepFormWizardProps = {
  /** URL yolundan gelir: /basvuru/abd → us, /basvuru/schengen → schengen */
  formFlow: FormFlow;
};

export function StepFormWizard({ formFlow }: StepFormWizardProps) {
  const searchParams = useSearchParams();
  const visaPurpose = searchParams.get("amac");
  const storageKey = draftStorageKey(formFlow);
  const isUsFlow = formFlow === "us";
  const isSchengenFlow = formFlow === "schengen";
  const stepIds = useMemo(() => getFormStepIds(formFlow), [formFlow]);

  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const schengenPurposeKey = useMemo(
    () => (isSchengenFlow ? normalizeSchengenPurpose(visaPurpose) : null),
    [isSchengenFlow, visaPurpose],
  );
  const schengenPurposeLabel = useMemo(
    () =>
      schengenPurposeKey ? getSchengenPurposeLabel(schengenPurposeKey, locale) : (visaPurpose ?? ""),
    [schengenPurposeKey, locale, visaPurpose],
  );
  const t = useMemo(() => applicationCopy[locale], [locale]);
  const formTitle = useMemo(
    () => (formFlow === "us" ? t.titleAbd : formFlow === "schengen" ? t.titleSchengen : t.title),
    [formFlow, t],
  );
  const yesNo = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "yes", label: t.options.yes },
      { value: "no", label: t.options.no },
    ],
    [t],
  );

  const genderOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "female", label: t.options.genderFemale },
      { value: "male", label: t.options.genderMale },
    ],
    [t],
  );

  const maritalOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "single", label: t.options.maritalSingle },
      { value: "married", label: t.options.maritalMarried },
      { value: "divorced", label: t.options.maritalDivorced },
      { value: "widowed", label: t.options.maritalWidowed },
      { value: "separated", label: t.options.maritalSeparated },
      { value: "other", label: t.options.maritalOther },
    ],
    [t],
  );

  const passportTypeOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "R", label: t.options.passportTypeRegular },
      { value: "O", label: t.options.passportTypeOfficial },
      { value: "D", label: t.options.passportTypeDiplomatic },
      { value: "L", label: t.options.passportTypeLaissezPasser },
      { value: "T", label: t.options.passportTypeOther },
    ],
    [t],
  );

  const visaApplicationLocationOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "istanbul", label: t.fields.visaLocationIstanbul },
      { value: "ankara", label: t.fields.visaLocationAnkara },
    ],
    [t],
  );

  const socialMediaOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      ...SOCIAL_MEDIA_PLATFORMS.map((p) => ({ value: p.value, label: p.label })),
    ],
    [t],
  );

  const stepLabel = useCallback(
    (id: FormStepId) => {
      if (isUsFlow && id in t.stepsUs) {
        return t.stepsUs[id as keyof typeof t.stepsUs];
      }
      if (id === "address" && !isUsFlow) return t.steps.address;
      return t.steps[id as keyof typeof t.steps] ?? id;
    },
    [isUsFlow, t],
  );

  const stepShortLabel = useCallback(
    (id: FormStepId) => {
      if (isUsFlow && id in t.stepsUsShort) {
        return t.stepsUsShort[id as keyof typeof t.stepsUsShort];
      }
      if (id === "address" && !isUsFlow) return t.stepsShort.address;
      return t.stepsShort[id as keyof typeof t.stepsShort] ?? id;
    },
    [isUsFlow, t],
  );

  const [step, setStep] = useState(0);
  const [data, setData] = useState<ApplicationFormData>(emptyApplicationForm);
  const [hydrated, setHydrated] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const draft = loadDraft(storageKey);
    const maxStep = stepIds.length - 1;
    if (draft) {
      setData(draft.data);
      setStep(Math.min(draft.currentStep, maxStep));
    }
    setHydrated(true);
  }, [storageKey, stepIds]);

  useEffect(() => {
    if (!hydrated || !isSchengenFlow || !schengenPurposeLabel) return;
    setData((prev) => {
      if (prev.travel.purpose.trim()) return prev;
      return {
        ...prev,
        travel: { ...prev.travel, purpose: schengenPurposeLabel },
      };
    });
  }, [hydrated, isSchengenFlow, schengenPurposeLabel]);

  const persist = useCallback(
    (nextData: ApplicationFormData, nextStep: number) => {
      saveDraft(
        {
          version: 1,
          currentStep: nextStep,
          updatedAt: new Date().toISOString(),
          data: nextData,
        },
        storageKey,
      );
      setSavedFlash(true);
      const flashTimer = setTimeout(() => setSavedFlash(false), 2000);
      return () => clearTimeout(flashTimer);
    },
    [storageKey],
  );

  const updateField = useCallback(
    <S extends keyof ApplicationFormData, K extends keyof ApplicationFormData[S]>(
      section: S,
      key: K,
      value: ApplicationFormData[S][K],
    ) => {
      setData((prev) => {
        const next = {
          ...prev,
          [section]: { ...prev[section], [key]: value },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 400);
        return next;
      });
      setStepError(null);
    },
    [persist, step],
  );

  const updateSocialMediaAccounts = useCallback(
    (accounts: SocialMediaAccount[]) => {
      setData((prev) => {
        const next = {
          ...prev,
          address: { ...prev.address, socialMediaAccounts: accounts },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 400);
        return next;
      });
      setStepError(null);
    },
    [persist, step],
  );

  const currentStepId = stepIds[step] ?? stepIds[0];

  const goStep = (index: number) => {
    setStep(index);
    persist(data, index);
    setStepError(null);
  };

  const handleNext = () => {
    const miss = validateStepForFlow(currentStepId, data, formFlow);
    if (miss.length) {
      setStepError(t.errors.step);
      return;
    }
    if (step < stepIds.length - 1) goStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) goStep(step - 1);
  };

  const handleSubmit = async () => {
    const allErrors = validateAll(data, formFlow);
    if (Object.keys(allErrors).length > 0) {
      const first = stepIds.find((id) => allErrors[id]?.length);
      if (first) {
        const idx = stepIds.indexOf(first);
        goStep(idx);
      }
      setStepError(t.errors.required);
      return;
    }

    const payload = buildApplicationExport(data, locale, visaPurpose, formFlow);
    const json = exportToJsonString(payload, true);
    downloadJsonFile(json);
    const copied = await copyJsonToClipboard(json);
    const message = buildWhatsAppApplicationMessage(payload, {
      header: t.whatsapp.header,
      name: t.whatsapp.name,
      passport: t.whatsapp.passport,
      destination: t.whatsapp.destination,
      dates: t.whatsapp.dates,
      jsonAttached: t.whatsapp.jsonAttached,
      jsonClipboard: t.whatsapp.jsonClipboard,
    });

    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
    setSubmitStatus(copied ? `${t.submit.success} ${t.submit.copyOk}` : `${t.submit.success} ${t.submit.copyFail}`);
    persist(data, step);
  };

  const handleClear = () => {
    if (!window.confirm(t.clearDraft)) return;
    clearDraft(storageKey);
    setData(emptyApplicationForm());
    setStep(0);
    setSubmitStatus(null);
    setStepError(null);
  };

  if (!hydrated) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-2xl px-4 py-16 text-center text-slate-500">…</div>
      </SiteLayout>
    );
  }

  const isLast = step === stepIds.length - 1;

  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl overflow-x-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{formTitle}</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
            {isUsFlow && visaPurpose ? (
              <p className="mt-2 inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                {t.fields.usFlowBadge}: {visaPurpose}
              </p>
            ) : null}
            {isSchengenFlow && schengenPurposeLabel ? (
              <p className="mt-2 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                {t.fields.schengenFlowBadge}: {schengenPurposeLabel}
              </p>
            ) : null}
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-sky-600 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
          >
            ← {t.backHome}
          </Link>
        </div>

        {savedFlash ? (
          <p className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400" role="status">
            {t.savedHint}
          </p>
        ) : null}

        <nav className="mt-6" aria-label={t.title}>
          <ol
            className={`grid gap-1.5 sm:gap-2 ${
              isUsFlow ? "grid-cols-5 sm:grid-cols-5" : "grid-cols-3 sm:grid-cols-6"
            }`}
          >
            {stepIds.map((id, index) => {
              const active = index === step;
              const done = index < step;
              return (
                <li key={id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => goStep(index)}
                    title={stepLabel(id)}
                    className={`touch-manipulation flex min-h-[3.25rem] w-full min-w-0 flex-col items-center justify-center rounded-md px-1 py-2 text-center transition sm:min-h-[3.5rem] ${
                      active
                        ? "bg-navy-900 text-white dark:bg-sky-600"
                        : done
                          ? "bg-slate-200 text-navy-900 dark:bg-slate-700 dark:text-slate-100"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                    aria-current={active ? "step" : undefined}
                  >
                    <span className="text-sm font-bold tabular-nums leading-none sm:text-base">
                      {index + 1}
                    </span>
                    <span className="mt-1 line-clamp-2 text-[10px] font-semibold leading-tight sm:text-xs">
                      <span className="sm:hidden">{stepShortLabel(id)}</span>
                      <span className="hidden sm:line-clamp-2">{stepLabel(id)}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-6 min-w-0 overflow-x-hidden rounded-lg border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-700 dark:bg-slate-900">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {step + 1} / {stepIds.length} — {stepLabel(currentStepId)}
          </p>

          {isUsFlow && step === 0 ? (
            <FormReassuranceBanner className="mb-4">{t.reassurance.formStart}</FormReassuranceBanner>
          ) : null}

          {currentStepId === "personal" ? (
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              {isUsFlow ? (
                <div className="sm:col-span-2">
                  <FormField
                    id="visaApplicationLocation"
                    label={t.fields.visaApplicationLocation}
                    value={data.personal.visaApplicationLocation}
                    onChange={(v) => updateField("personal", "visaApplicationLocation", v)}
                    as="select"
                    options={visaApplicationLocationOptions}
                    required
                  />
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {t.fields.visaApplicationLocationHint}
                  </p>
                </div>
              ) : null}
              <FormField
                id="firstName"
                label={t.fields.firstName}
                value={data.personal.firstName}
                onChange={(v) => updateField("personal", "firstName", v)}
                required
              />
              <FormField
                id="lastName"
                label={t.fields.lastName}
                value={data.personal.lastName}
                onChange={(v) => updateField("personal", "lastName", v)}
                required
              />
              <div className="sm:col-span-2">
                <FormField
                  id="maidenName"
                  label={t.fields.maidenName}
                  value={data.personal.maidenName}
                  onChange={(v) => updateField("personal", "maidenName", v)}
                  hint={t.fields.maidenNameHint}
                />
              </div>
              {isUsFlow ? (
                <div className="sm:col-span-2">
                  <FormField
                    id="fullNameNativeAlphabet"
                    label={t.fields.fullNameNativeAlphabet}
                    value={data.personal.fullNameNativeAlphabet}
                    onChange={(v) => updateField("personal", "fullNameNativeAlphabet", v)}
                    hint={t.fields.fullNameNativeAlphabetHint}
                    required
                  />
                </div>
              ) : null}
              {isUsFlow ? (
                <>
                  <FormField
                    id="gender"
                    label={t.fields.gender}
                    value={data.personal.gender}
                    onChange={(v) => updateField("personal", "gender", v)}
                    as="select"
                    options={genderOptions}
                    required
                  />
                  <FormField
                    id="maritalStatus"
                    label={t.fields.maritalStatus}
                    value={data.personal.maritalStatus}
                    onChange={(v) => updateField("personal", "maritalStatus", v)}
                    as="select"
                    options={maritalOptions}
                    required
                  />
                  <DateMaskField
                    id="birthDate"
                    label={t.fields.birthDate}
                    value={data.personal.birthDate}
                    onChange={(v) => updateField("personal", "birthDate", v)}
                    hint={t.fields.dateFormatHint}
                    required
                  />
                  <FormField
                    id="birthPlace"
                    label={t.fields.birthPlace}
                    value={data.personal.birthPlace}
                    onChange={(v) => updateField("personal", "birthPlace", v)}
                    required
                  />
                  <div className="sm:col-span-2">
                    <FormField
                      id="birthCountry"
                      label={t.fields.birthCountry}
                      value={data.personal.birthCountry}
                      onChange={(v) => updateField("personal", "birthCountry", v)}
                      required
                    />
                  </div>

                  <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700" />

                  <div className="sm:col-span-2">
                    <FormField
                      id="nationality"
                      label={t.fields.nationality}
                      value={data.personal.nationality}
                      onChange={(v) => updateField("personal", "nationality", v)}
                      required
                    />
                  </div>

                  <RadioYesNoField
                    id="hasOtherNationality"
                    label={t.fields.hasOtherNationality}
                    value={data.personal.hasOtherNationality}
                    onChange={(v) => {
                      updateField("personal", "hasOtherNationality", v);
                      if (v === "no") {
                        updateField("personal", "otherNationalityHasPassport", "");
                        updateField("personal", "otherNationalityPassportNumber", "");
                      }
                    }}
                    yesLabel={t.options.yes}
                    noLabel={t.options.no}
                    required
                  />

                  {data.personal.hasOtherNationality === "yes" ? (
                    <div className="sm:col-span-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
                      <RadioYesNoField
                        id="otherNationalityHasPassport"
                        label={t.fields.otherNationalityHasPassport}
                        value={data.personal.otherNationalityHasPassport}
                        onChange={(v) => {
                          updateField("personal", "otherNationalityHasPassport", v);
                          if (v === "no") {
                            updateField("personal", "otherNationalityPassportNumber", "");
                          }
                        }}
                        yesLabel={t.options.yes}
                        noLabel={t.options.no}
                        required
                      />
                      {data.personal.otherNationalityHasPassport === "yes" ? (
                        <FormField
                          id="otherNationalityPassportNumber"
                          label={t.fields.otherNationalityPassportNumber}
                          value={data.personal.otherNationalityPassportNumber}
                          onChange={(v) => updateField("personal", "otherNationalityPassportNumber", v)}
                          required
                        />
                      ) : null}
                    </div>
                  ) : null}

                  <RadioYesNoField
                    id="permanentResidentElsewhere"
                    label={t.fields.permanentResidentElsewhere}
                    value={data.personal.permanentResidentElsewhere}
                    onChange={(v) => {
                      updateField("personal", "permanentResidentElsewhere", v);
                      if (v === "no") {
                        updateField("personal", "permanentResidentCountry", "");
                      }
                    }}
                    yesLabel={t.options.yes}
                    noLabel={t.options.no}
                    required
                  />

                  {data.personal.permanentResidentElsewhere === "yes" ? (
                    <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
                      <FormField
                        id="permanentResidentCountry"
                        label={t.fields.permanentResidentCountry}
                        value={data.personal.permanentResidentCountry}
                        onChange={(v) => updateField("personal", "permanentResidentCountry", v)}
                        required
                      />
                    </div>
                  ) : null}

                  <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700" />

                  <div className="sm:col-span-2">
                    <FormField
                      id="nationalIdNumber"
                      label={t.fields.nationalIdNumber}
                      value={data.personal.nationalIdNumber}
                      onChange={(v) =>
                        updateField("personal", "nationalIdNumber", v.replace(/\D/g, "").slice(0, 11))
                      }
                      hint={t.fields.nationalIdNumberHint}
                      inputMode="numeric"
                      maxLength={11}
                      required
                    />
                  </div>
                  <FormField
                    id="usSsn"
                    label={t.fields.usSsn}
                    value={data.personal.usSsn}
                    onChange={(v) => updateField("personal", "usSsn", v)}
                    hint={t.fields.usSsnHint}
                  />
                  <FormField
                    id="usTaxId"
                    label={t.fields.usTaxId}
                    value={data.personal.usTaxId}
                    onChange={(v) => updateField("personal", "usTaxId", v)}
                    hint={t.fields.usTaxIdHint}
                  />
                </>
              ) : (
                <>
                  <DateMaskField
                    id="birthDate"
                    label={t.fields.birthDate}
                    value={data.personal.birthDate}
                    onChange={(v) => updateField("personal", "birthDate", v)}
                    hint={t.fields.dateFormatHint}
                    required
                  />
                  <FormField
                    id="birthPlace"
                    label={t.fields.birthPlace}
                    value={data.personal.birthPlace}
                    onChange={(v) => updateField("personal", "birthPlace", v)}
                  />
                  <FormField
                    id="gender"
                    label={t.fields.gender}
                    value={data.personal.gender}
                    onChange={(v) => updateField("personal", "gender", v)}
                    as="select"
                    options={genderOptions}
                  />
                  <FormField
                    id="nationality"
                    label={t.fields.nationality}
                    value={data.personal.nationality}
                    onChange={(v) => updateField("personal", "nationality", v)}
                  />
                  <FormField
                    id="maritalStatus"
                    label={t.fields.maritalStatus}
                    value={data.personal.maritalStatus}
                    onChange={(v) => updateField("personal", "maritalStatus", v)}
                    as="select"
                    options={maritalOptions}
                  />
                  <FormField
                    id="phone"
                    label={t.fields.phone}
                    type="tel"
                    value={data.personal.phone}
                    onChange={(v) => updateField("personal", "phone", v)}
                    required
                  />
                  <FormField
                    id="email"
                    label={t.fields.email}
                    type="email"
                    value={data.personal.email}
                    onChange={(v) => updateField("personal", "email", v)}
                    required
                  />
                </>
              )}
            </div>
          ) : null}

          {currentStepId === "passport" ? (
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              {isUsFlow ? (
                <>
                  <div className="sm:col-span-2">
                    <FormField
                      id="passportType"
                      label={t.fields.passportType}
                      value={data.passport.passportType}
                      onChange={(v) => updateField("passport", "passportType", v)}
                      as="select"
                      options={passportTypeOptions}
                      required
                    />
                  </div>
                  <FormField
                    id="passportNumber"
                    label={t.fields.passportNumber}
                    value={data.passport.passportNumber}
                    onChange={(v) => updateField("passport", "passportNumber", v)}
                    required
                  />
                  <FormField
                    id="issuingAuthority"
                    label={t.fields.issuingAuthority}
                    value={data.passport.issuingAuthority}
                    onChange={(v) => updateField("passport", "issuingAuthority", v)}
                    hint={t.fields.issuingAuthorityHint}
                    required
                  />
                  <FormField
                    id="issueCity"
                    label={t.fields.issueCity}
                    value={data.passport.issueCity}
                    onChange={(v) => updateField("passport", "issueCity", v)}
                    hint={t.fields.issueCityHint}
                    required
                  />
                  <FormField
                    id="issueCountryRegion"
                    label={t.fields.issueCountryRegion}
                    value={data.passport.issueCountryRegion}
                    onChange={(v) => updateField("passport", "issueCountryRegion", v)}
                    hint={t.fields.issueCountryRegionHint}
                    required
                  />
                  <DateMaskField
                    id="issueDate"
                    label={t.fields.issueDate}
                    value={data.passport.issueDate}
                    onChange={(v) => updateField("passport", "issueDate", v)}
                    hint={t.fields.dateFormatHint}
                    required
                  />
                  <DateMaskField
                    id="expiryDate"
                    label={t.fields.expiryDate}
                    value={data.passport.expiryDate}
                    onChange={(v) => updateField("passport", "expiryDate", v)}
                    hint={t.fields.dateFormatHint}
                    required
                  />

                  <RadioYesNoField
                    id="hasLostOrStolenPassport"
                    label={t.fields.hasLostOrStolenPassport}
                    value={data.passport.hasLostOrStolenPassport}
                    onChange={(v) => {
                      updateField("passport", "hasLostOrStolenPassport", v);
                      if (v === "no") {
                        updateField("passport", "lostPassportNumber", "");
                        updateField("passport", "lostPassportIssuingCountry", "");
                        updateField("passport", "lostPassportExplanation", "");
                      }
                    }}
                    yesLabel={t.options.yes}
                    noLabel={t.options.no}
                    required
                  />

                  {data.passport.hasLostOrStolenPassport === "yes" ? (
                    <div className="sm:col-span-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
                      <FormField
                        id="lostPassportNumber"
                        label={t.fields.lostPassportNumber}
                        value={data.passport.lostPassportNumber}
                        onChange={(v) => updateField("passport", "lostPassportNumber", v)}
                        required
                      />
                      <FormField
                        id="lostPassportIssuingCountry"
                        label={t.fields.lostPassportIssuingCountry}
                        value={data.passport.lostPassportIssuingCountry}
                        onChange={(v) => updateField("passport", "lostPassportIssuingCountry", v)}
                        placeholder="TURKEY"
                        required
                      />
                      <FormField
                        id="lostPassportExplanation"
                        label={t.fields.lostPassportExplanation}
                        value={data.passport.lostPassportExplanation}
                        onChange={(v) => updateField("passport", "lostPassportExplanation", v)}
                        hint={t.fields.lostPassportExplanationHint}
                        as="textarea"
                        required
                      />
                    </div>
                  ) : null}
                </>
              ) : (
                <>
                  <div className="sm:col-span-2">
                    <FormField
                      id="tcKimlikNo"
                      label={t.fields.tcKimlikNo}
                      value={data.passport.tcKimlikNo}
                      onChange={(v) => updateField("passport", "tcKimlikNo", v.replace(/\D/g, "").slice(0, 11))}
                      hint={t.fields.tcKimlikNoHint}
                      inputMode="numeric"
                      maxLength={11}
                      required
                    />
                  </div>
                  <FormField
                    id="passportNumber"
                    label={t.fields.passportNumber}
                    value={data.passport.passportNumber}
                    onChange={(v) => updateField("passport", "passportNumber", v)}
                    required
                  />
                  <DateMaskField
                    id="issueDate"
                    label={t.fields.issueDate}
                    value={data.passport.issueDate}
                    onChange={(v) => updateField("passport", "issueDate", v)}
                    hint={t.fields.dateFormatHint}
                  />
                  <DateMaskField
                    id="expiryDate"
                    label={t.fields.expiryDate}
                    value={data.passport.expiryDate}
                    onChange={(v) => updateField("passport", "expiryDate", v)}
                    hint={t.fields.dateFormatHint}
                    required
                  />
                  <FormField
                    id="issuePlace"
                    label={t.fields.issuePlace}
                    value={data.passport.issuePlace}
                    onChange={(v) => updateField("passport", "issuePlace", v)}
                  />
                  <FormField
                    id="hasOldPassports"
                    label={t.fields.hasOldPassports}
                    value={data.passport.hasOldPassports}
                    onChange={(v) => updateField("passport", "hasOldPassports", v)}
                    as="select"
                    options={yesNo}
                  />
                  <div className="sm:col-span-2">
                    <FormField
                      id="oldPassportNotes"
                      label={t.fields.oldPassportNotes}
                      value={data.passport.oldPassportNotes}
                      onChange={(v) => updateField("passport", "oldPassportNotes", v)}
                      as="textarea"
                    />
                  </div>
                </>
              )}
            </div>
          ) : null}

          {currentStepId === "address" ? (
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              {isUsFlow ? (
                <>
                  <p className="sm:col-span-2 text-sm font-semibold text-navy-900 dark:text-slate-100">
                    {t.fields.homeAddressSection}
                  </p>
                  <div className="sm:col-span-2">
                    <FormField
                      id="homeAddressLine1"
                      label={t.fields.homeAddressLine1}
                      value={data.address.homeAddressLine1}
                      onChange={(v) => updateField("address", "homeAddressLine1", v)}
                      hint={t.fields.homeAddressLine1Hint}
                      required
                    />
                  </div>
                  <FormField
                    id="homeDistrict"
                    label={t.fields.homeDistrict}
                    value={data.address.homeDistrict}
                    onChange={(v) => updateField("address", "homeDistrict", v)}
                    required
                  />
                  <FormField
                    id="homeCity"
                    label={t.fields.homeCity}
                    value={data.address.homeCity}
                    onChange={(v) => updateField("address", "homeCity", v)}
                    required
                  />
                  <FormField
                    id="homePostalCode"
                    label={t.fields.homePostalCode}
                    value={data.address.homePostalCode}
                    onChange={(v) => updateField("address", "homePostalCode", v)}
                    required
                  />
                  <FormField
                    id="homeCountry"
                    label={t.fields.homeCountry}
                    value={data.address.homeCountry}
                    onChange={(v) => updateField("address", "homeCountry", v)}
                    required
                  />

                  <p className="sm:col-span-2 border-t border-slate-200 pt-4 text-sm font-semibold text-navy-900 dark:border-slate-700 dark:text-slate-100">
                    {t.fields.phoneSection}
                  </p>
                  <FormField
                    id="primaryPhone"
                    label={t.fields.primaryPhone}
                    type="tel"
                    value={data.address.primaryPhone}
                    onChange={(v) => updateField("address", "primaryPhone", v)}
                    required
                  />
                  <FormField
                    id="secondaryPhone"
                    label={t.fields.secondaryPhone}
                    type="tel"
                    value={data.address.secondaryPhone}
                    onChange={(v) => updateField("address", "secondaryPhone", v)}
                  />
                  <FormField
                    id="workPhone"
                    label={t.fields.workPhone}
                    type="tel"
                    value={data.address.workPhone}
                    onChange={(v) => updateField("address", "workPhone", v)}
                  />
                  <RadioYesNoField
                    id="otherPhonesLastFiveYears"
                    label={t.fields.otherPhonesLastFiveYears}
                    value={data.address.otherPhonesLastFiveYears}
                    onChange={(v) => {
                      updateField("address", "otherPhonesLastFiveYears", v);
                      if (v === "no") updateField("address", "otherPhonesDetails", "");
                    }}
                    yesLabel={t.options.yes}
                    noLabel={t.options.no}
                    required
                  />
                  {data.address.otherPhonesLastFiveYears === "yes" ? (
                    <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
                      <FormField
                        id="otherPhonesDetails"
                        label={t.fields.otherPhonesDetails}
                        value={data.address.otherPhonesDetails}
                        onChange={(v) => updateField("address", "otherPhonesDetails", v)}
                        as="textarea"
                        required
                      />
                    </div>
                  ) : null}

                  <p className="sm:col-span-2 border-t border-slate-200 pt-4 text-sm font-semibold text-navy-900 dark:border-slate-700 dark:text-slate-100">
                    {t.fields.emailSection}
                  </p>
                  <div className="sm:col-span-2">
                    <FormField
                      id="contactEmail"
                      label={t.fields.contactEmail}
                      type="email"
                      value={data.address.contactEmail}
                      onChange={(v) => updateField("address", "contactEmail", v)}
                      required
                    />
                  </div>
                  <RadioYesNoField
                    id="otherEmailsLastFiveYears"
                    label={t.fields.otherEmailsLastFiveYears}
                    value={data.address.otherEmailsLastFiveYears}
                    onChange={(v) => {
                      updateField("address", "otherEmailsLastFiveYears", v);
                      if (v === "no") updateField("address", "otherEmailsDetails", "");
                    }}
                    yesLabel={t.options.yes}
                    noLabel={t.options.no}
                    required
                  />
                  {data.address.otherEmailsLastFiveYears === "yes" ? (
                    <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
                      <FormField
                        id="otherEmailsDetails"
                        label={t.fields.otherEmailsDetails}
                        value={data.address.otherEmailsDetails}
                        onChange={(v) => updateField("address", "otherEmailsDetails", v)}
                        as="textarea"
                        required
                      />
                    </div>
                  ) : null}

                  <p className="sm:col-span-2 border-t border-slate-200 pt-4 text-sm font-semibold text-navy-900 dark:border-slate-700 dark:text-slate-100">
                    {t.fields.socialSection}
                  </p>
                  <SocialMediaAccountsEditor
                    accounts={data.address.socialMediaAccounts}
                    onChange={updateSocialMediaAccounts}
                    platformOptions={socialMediaOptions}
                    labels={{
                      accountTitle: t.fields.socialMediaAccountTitle,
                      platform: t.fields.socialMediaPlatform,
                      identifier: t.fields.socialMediaIdentifier,
                      identifierHint: t.fields.socialMediaIdentifierHint,
                      identifierNoneHint: t.fields.socialMediaIdentifierNoneHint,
                      addAccount: t.fields.socialMediaAddAccount,
                      removeAccount: t.fields.socialMediaRemoveAccount,
                    }}
                  />
                  <RadioYesNoField
                    id="otherWebsitesLastFiveYears"
                    label={t.fields.otherWebsitesLastFiveYears}
                    value={data.address.otherWebsitesLastFiveYears}
                    onChange={(v) => {
                      updateField("address", "otherWebsitesLastFiveYears", v);
                      if (v === "no") updateField("address", "otherWebsitesDetails", "");
                    }}
                    yesLabel={t.options.yes}
                    noLabel={t.options.no}
                    required
                  />
                  {data.address.otherWebsitesLastFiveYears === "yes" ? (
                    <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
                      <FormField
                        id="otherWebsitesDetails"
                        label={t.fields.otherWebsitesDetails}
                        value={data.address.otherWebsitesDetails}
                        onChange={(v) => updateField("address", "otherWebsitesDetails", v)}
                        as="textarea"
                        required
                      />
                    </div>
                  ) : null}
                </>
              ) : (
                <>
                  <div className="sm:col-span-2">
                    <FormField
                      id="street"
                      label={t.fields.street}
                      value={data.address.street}
                      onChange={(v) => updateField("address", "street", v)}
                      required
                    />
                  </div>
                  <FormField
                    id="city"
                    label={t.fields.city}
                    value={data.address.city}
                    onChange={(v) => updateField("address", "city", v)}
                    required
                  />
                  <FormField
                    id="country"
                    label={t.fields.country}
                    value={data.address.country}
                    onChange={(v) => updateField("address", "country", v)}
                    required
                  />
                  <FormField
                    id="postalCode"
                    label={t.fields.postalCode}
                    value={data.address.postalCode}
                    onChange={(v) => updateField("address", "postalCode", v)}
                  />
                  <FormField
                    id="yearsAtAddress"
                    label={t.fields.yearsAtAddress}
                    value={data.address.yearsAtAddress}
                    onChange={(v) => updateField("address", "yearsAtAddress", v)}
                  />
                </>
              )}
            </div>
          ) : null}

          {isUsFlow && currentStepId === "travel" ? (
            <UsTravelStep
              travel={data.travel}
              onChange={(key, value) => updateField("travel", key, value)}
              onVisitLocationsChange={(locations) => updateField("travel", "visitLocations", locations)}
              t={t}
            />
          ) : null}

          {isUsFlow && currentStepId === "travelCompanions" ? (
            <UsTravelCompanionsStep
              data={data.travelCompanions}
              onChange={(key, value) => updateField("travelCompanions", key, value)}
              onCompanionsChange={(companions) =>
                updateField("travelCompanions", "companions", companions)
              }
              t={t}
            />
          ) : null}

          {isUsFlow && currentStepId === "previousUsTravel" ? (
            <UsPreviousUsTravelStep
              data={data.previousUsTravel}
              onChange={(key, value) => updateField("previousUsTravel", key, value)}
              onVisitsChange={(visits) => updateField("previousUsTravel", "usVisits", visits)}
              t={t}
            />
          ) : null}

          {isUsFlow && currentStepId === "usContact" ? (
            <UsContactStep
              data={data.usContact}
              onChange={(key, value) => updateField("usContact", key, value)}
              t={t}
            />
          ) : null}

          {isUsFlow && currentStepId === "family" ? (
            <UsFamilyStep
              maritalStatus={data.personal.maritalStatus}
              maritalOptions={maritalOptions}
              onMaritalStatusChange={(v) => updateField("personal", "maritalStatus", v)}
              data={data.family}
              onChange={(key, value) => updateField("family", key, value)}
              onImmediateRelativesChange={(relatives) =>
                updateField("family", "immediateRelatives", relatives)
              }
              onFormerSpousesChange={(spouses) =>
                updateField("family", "formerSpouses", spouses)
              }
              t={t}
            />
          ) : null}

          {isUsFlow && currentStepId === "securityBackground" ? (
            <UsSecurityBackgroundStep
              data={data.securityBackground}
              onChange={(key, value) => updateField("securityBackground", key, value)}
              onReplace={(next) =>
                setData((prev) => ({ ...prev, securityBackground: next }))
              }
              t={t}
            />
          ) : null}

          {currentStepId === "profession" && !isUsFlow ? (
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              <FormField
                id="occupation"
                label={t.fields.occupation}
                value={data.profession.occupation}
                onChange={(v) => updateField("profession", "occupation", v)}
                required
              />
              <FormField
                id="employer"
                label={t.fields.employer}
                value={data.profession.employer}
                onChange={(v) => updateField("profession", "employer", v)}
              />
              <div className="sm:col-span-2">
                <FormField
                  id="employerAddress"
                  label={t.fields.employerAddress}
                  value={data.profession.employerAddress}
                  onChange={(v) => updateField("profession", "employerAddress", v)}
                />
              </div>
              <FormField
                id="monthlyIncome"
                label={t.fields.monthlyIncome}
                value={data.profession.monthlyIncome}
                onChange={(v) => updateField("profession", "monthlyIncome", v)}
              />
              <DateMaskField
                id="employmentStartDate"
                label={t.fields.employmentStartDate}
                value={data.profession.employmentStartDate}
                onChange={(v) => updateField("profession", "employmentStartDate", v)}
                hint={t.fields.dateFormatHint}
              />
            </div>
          ) : null}

          {currentStepId === "travel" && !isUsFlow ? (
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              <FormField
                id="purpose"
                label={t.fields.purpose}
                value={data.travel.purpose}
                onChange={(v) => updateField("travel", "purpose", v)}
              />
              <FormField
                id="destinationCountry"
                label={t.fields.destinationCountry}
                value={data.travel.destinationCountry}
                onChange={(v) => updateField("travel", "destinationCountry", v)}
                required
              />
              <DateMaskField
                id="arrivalDate"
                label={t.fields.arrivalDate}
                value={data.travel.arrivalDate}
                onChange={(v) => updateField("travel", "arrivalDate", v)}
                hint={t.fields.dateFormatHint}
                required
              />
              <DateMaskField
                id="departureDate"
                label={t.fields.departureDate}
                value={data.travel.departureDate}
                onChange={(v) => updateField("travel", "departureDate", v)}
                hint={t.fields.dateFormatHint}
                required
              />
              <div className="sm:col-span-2">
                <FormField
                  id="accommodation"
                  label={t.fields.accommodation}
                  value={data.travel.accommodation}
                  onChange={(v) => updateField("travel", "accommodation", v)}
                />
              </div>
              <FormField
                id="previousVisit"
                label={t.fields.previousVisit}
                value={data.travel.previousVisit}
                onChange={(v) => updateField("travel", "previousVisit", v)}
                as="select"
                options={yesNo}
              />
              <div className="sm:col-span-2">
                <FormField
                  id="previousVisitNotes"
                  label={t.fields.previousVisitNotes}
                  value={data.travel.previousVisitNotes}
                  onChange={(v) => updateField("travel", "previousVisitNotes", v)}
                  as="textarea"
                />
              </div>
            </div>
          ) : null}

          {currentStepId === "workEducation" && isUsFlow ? (
            <UsWorkEducationStep
              data={data.profession}
              onChange={(key, value) => updateField("profession", key, value)}
              onPreviousEmployersChange={(rows) =>
                updateField("profession", "previousEmployers", rows)
              }
              onInstitutionsChange={(rows) => updateField("profession", "institutions", rows)}
              onLanguagesChange={(rows) => updateField("profession", "languages", rows)}
              onTravelCountriesChange={(rows) =>
                updateField("profession", "travelCountries", rows)
              }
              onOrganizationsChange={(rows) => updateField("profession", "organizations", rows)}
              t={t}
            />
          ) : null}

          {currentStepId === "education" && !isUsFlow ? (
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              <FormField
                id="level"
                label={t.fields.level}
                value={data.education.level}
                onChange={(v) => updateField("education", "level", v)}
                required
              />
              <FormField
                id="schoolName"
                label={t.fields.schoolName}
                value={data.education.schoolName}
                onChange={(v) => updateField("education", "schoolName", v)}
              />
              <FormField
                id="graduationYear"
                label={t.fields.graduationYear}
                value={data.education.graduationYear}
                onChange={(v) => updateField("education", "graduationYear", v)}
              />
              <FormField
                id="fieldOfStudy"
                label={t.fields.fieldOfStudy}
                value={data.education.fieldOfStudy}
                onChange={(v) => updateField("education", "fieldOfStudy", v)}
              />
            </div>
          ) : null}

          {isUsFlow && isLast ? (
            <FormValidationSummary
              data={data}
              formFlow={formFlow}
              t={t}
              stepLabel={stepLabel}
            />
          ) : null}

          {isLast ? (
            <div className="mt-2 space-y-3">
              {isUsFlow ? (
                <FormReassuranceBanner>
                  <p className="font-medium">{t.reassurance.submitTitle}</p>
                  <p className="mt-2">{t.reassurance.submitBody}</p>
                  <p className="mt-3 text-xs opacity-90">{t.reassurance.submitTechnical}</p>
                </FormReassuranceBanner>
              ) : (
                <div className="rounded-md border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                  <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">{t.submit.title}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.submit.body}</p>
                  <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">{t.submit.pipelineNote}</p>
                </div>
              )}
            </div>
          ) : null}

          {stepError ? (
            <p className="mt-4 text-sm text-red-600 dark:text-red-400" role="alert">
              {stepError}
            </p>
          ) : null}
          {submitStatus ? (
            <p className="mt-4 text-sm text-emerald-600 dark:text-emerald-400" role="status">
              {submitStatus}
            </p>
          ) : null}
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleClear}
            className="touch-manipulation text-sm font-medium text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-slate-800 dark:text-slate-400"
          >
            {t.clearDraft}
          </button>
          <div className="flex flex-col gap-3 sm:flex-row">
            {step > 0 ? (
              <button
                type="button"
                onClick={handleBack}
                className="touch-manipulation min-h-[48px] rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy-900 dark:border-slate-600 dark:text-slate-100"
              >
                {t.nav.back}
              </button>
            ) : null}
            {isLast ? (
              <button
                type="button"
                onClick={handleSubmit}
                className="touch-manipulation min-h-[48px] rounded-md bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#20bd5a]"
              >
                {t.nav.submit}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="touch-manipulation min-h-[48px] rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white dark:bg-sky-600"
              >
                {t.nav.next}
              </button>
            )}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
