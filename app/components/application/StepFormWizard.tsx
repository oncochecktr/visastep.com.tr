"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SiteChrome } from "@/app/components/site/SiteChrome";
import { emptyApplicationForm } from "@/lib/application-form/defaults";
import { buildApplicationExport } from "@/lib/application-form/export";
import type { FormFlow } from "@/lib/application-form/flow";
import { SOCIAL_MEDIA_PLATFORMS } from "@/lib/application-form/social-media-platforms";
import { clearDraft, draftStorageKey, loadDraft, saveDraft } from "@/lib/application-form/storage";
import { getStayPurposeDetailsPlaceholder } from "@/lib/application-form/stay-purpose-placeholder";
import { getFormStepIds } from "@/lib/application-form/step-ids";
import { isUsStudentVisaPurpose } from "@/lib/locales/us-visa-purposes";
import type { ApplicationFormData, FormStepId } from "@/lib/application-form/types";
import { validateAll, validateStepForFlow } from "@/lib/application-form/validate";
import {
  applicationDataFromSubmission,
  DUPLICATE_APPLICANT_HINT_KEY,
  duplicateSubmissionForNewApplicant,
  restoreSubmissionToDraft,
  saveSubmission,
  type StoredSubmission,
} from "@/lib/application-form/submissions";
import { applicationCopy } from "@/lib/locales/application";
import type { Locale } from "@/lib/locales/home";
import {
  getSchengenPurposeLabel,
  normalizeSchengenPurpose,
  schengenPurposesEn,
  schengenPurposesRu,
  schengenPurposesTr,
} from "@/lib/locales/schengen-purposes";
import {
  getUsVisaPurposeLabel,
  getUsVisaPurposeOptions,
  normalizeUsVisaPurpose,
} from "@/lib/locales/us-visa-purposes";
import {
  getSchengenMemberStateLabel,
  getSchengenMemberStateOptions,
} from "@/lib/locales/schengen-member-states";
import { whatsappHref } from "@/lib/whatsapp";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import type { SocialMediaAccount } from "@/lib/application-form/social-media-account";
import { DateMaskField } from "./DateMaskField";
import {
  formButtonPrimaryClassName,
  formButtonSecondaryClassName,
  formButtonSuccessClassName,
} from "./form-button-styles";
import { FORM_CARD_SCHENGEN_CLASS, formStepNavButtonClass, FORM_CARD_CLASS } from "./form-shell-styles";
import { FormField } from "./FormField";
import { FormGuidedProgress, getGuidedStepIntro } from "./FormGuidedProgress";
import { RadioYesNoField } from "./RadioYesNoField";
import { SchengenTravelExpensesField } from "./SchengenTravelExpensesField";
import { SocialMediaAccountsEditor } from "./SocialMediaAccountsEditor";
import { toggleSubsistenceMean } from "@/lib/application-form/schengen-subsistence-means";
import { UsSecurityBackgroundStep } from "./UsSecurityBackgroundStep";
import { UsContactStep } from "./UsContactStep";
import { UsFamilyStep } from "./UsFamilyStep";
import { UsWorkEducationStep } from "./UsWorkEducationStep";
import { UsPreviousUsTravelStep } from "./UsPreviousUsTravelStep";
import { UsTravelCompanionsStep } from "./UsTravelCompanionsStep";
import { UsAdditionalPointOfContactStep } from "./UsAdditionalPointOfContactStep";
import { UsCrewVisaStep } from "./UsCrewVisaStep";
import { UsSevisStep } from "./UsSevisStep";
import { UsTravelStep } from "./UsTravelStep";
import { SubmissionCompletePanel } from "./SubmissionCompletePanel";
import { FormHelpNudge } from "./FormHelpNudge";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { FormSaveToast } from "./FormSaveToast";
import { FormValidationSummary } from "./FormValidationSummary";
import { isMinorApplicant } from "@/lib/application-form/age";

type StepFormWizardProps = {
  /** URL yolundan gelir: /basvuru/abd → us, /basvuru/schengen → schengen */
  formFlow: FormFlow;
  /** Sunucu sayfasında FormWizardPageIntro kullanılıyorsa çift H1 önlenir */
  hidePageHeading?: boolean;
};

const FORM_SHELL_CLASS =
  "mx-auto w-full max-w-5xl overflow-x-hidden px-4 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16";
const FORM_GRID_CLASS = "grid min-w-0 gap-4 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-5";
const FORM_GRID_FULL_CLASS = "sm:col-span-2";
const FORM_CARD_PADDING = "p-5 sm:p-8 lg:p-10";

const SCHENGEN_HELP_NUDGE_STEPS: FormStepId[] = ["address", "profession", "travel", "education"];

export function StepFormWizard({ formFlow, hidePageHeading = false }: StepFormWizardProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const visaPurpose = searchParams.get("amac");
  const storageKey = draftStorageKey(formFlow);
  const isUsFlow = formFlow === "us";
  const isSchengenFlow = formFlow === "schengen";

  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const urlSchengenPurposeKey = useMemo(
    () => (isSchengenFlow ? normalizeSchengenPurpose(visaPurpose) : null),
    [isSchengenFlow, visaPurpose],
  );
  const urlSchengenCountryKey = useMemo(() => {
    if (!isSchengenFlow) return null;
    const country = searchParams.get("ulke");
    if (!country) return null;
    const options = getSchengenMemberStateOptions(locale);
    return options.some((option) => option.value === country) ? country : null;
  }, [isSchengenFlow, locale, searchParams]);
  const urlUsVisaPurposeKey = useMemo(
    () => (isUsFlow ? normalizeUsVisaPurpose(visaPurpose) : null),
    [isUsFlow, visaPurpose],
  );
  const t = useMemo(() => applicationCopy[locale], [locale]);
  const gh = t.guided.fieldHints;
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

  const schengenMaritalOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "single", label: t.options.maritalSingle },
      { value: "married", label: t.options.maritalMarried },
      { value: "registered_union", label: t.options.maritalRegisteredUnion },
      { value: "separated", label: t.options.maritalSeparated },
      { value: "divorced", label: t.options.maritalDivorced },
      { value: "widowed", label: t.options.maritalWidowed },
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

  const schengenPassportTypeOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "ordinary", label: t.options.schengenPassportTypeOrdinary },
      { value: "diplomatic", label: t.options.schengenPassportTypeDiplomatic },
      { value: "service", label: t.options.schengenPassportTypeService },
      { value: "official", label: t.options.schengenPassportTypeOfficial },
      { value: "special", label: t.options.schengenPassportTypeSpecial },
      { value: "other", label: t.options.schengenPassportTypeOther },
    ],
    [t],
  );

  const euFamilyRelationshipOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "spouse", label: t.options.euFamilyRelSpouse },
      { value: "child", label: t.options.euFamilyRelChild },
      { value: "grandchild", label: t.options.euFamilyRelGrandchild },
      { value: "dependent_ascendant", label: t.options.euFamilyRelDependentAscendant },
      { value: "registered_partnership", label: t.options.euFamilyRelRegisteredPartnership },
      { value: "other", label: t.options.euFamilyRelOther },
    ],
    [t],
  );

  const schengenTravelPurposeOptions = useMemo(() => {
    const purposes =
      locale === "en" ? schengenPurposesEn : locale === "ru" ? schengenPurposesRu : schengenPurposesTr;
    return [
      { value: "", label: t.options.select },
      ...purposes.map((p) => ({ value: p.value, label: p.label })),
    ];
  }, [locale, t]);

  const usVisaPurposeOptions = useMemo(() => getUsVisaPurposeOptions(locale), [locale]);

  const schengenMemberStateOptions = useMemo(
    () => [{ value: "", label: t.options.select }, ...getSchengenMemberStateOptions(locale)],
    [locale, t],
  );

  const schengenRequestedEntriesOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "single", label: t.options.schengenEntrySingle },
      { value: "double", label: t.options.schengenEntryDouble },
      { value: "multiple", label: t.options.schengenEntryMultiple },
    ],
    [t],
  );

  const schengenInvitingTypeOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "person", label: t.options.schengenInvitingTypePerson },
      { value: "hotel", label: t.options.schengenInvitingTypeHotel },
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
      if (id === "address" && !isUsFlow) return t.steps.addressContact;
      if (id === "profession" && isSchengenFlow) return t.steps.professionSchengen;
      if (id === "education" && isSchengenFlow) return t.steps.educationSchengen;
      return t.steps[id as keyof typeof t.steps] ?? id;
    },
    [isUsFlow, isSchengenFlow, t],
  );

  const stepShortLabel = useCallback(
    (id: FormStepId) => {
      if (isUsFlow && id in t.stepsUsShort) {
        return t.stepsUsShort[id as keyof typeof t.stepsUsShort];
      }
      if (id === "address" && !isUsFlow) return t.stepsShort.addressContact;
      if (id === "profession" && isSchengenFlow) return t.stepsShort.profession;
      if (id === "education" && isSchengenFlow) return t.stepsShort.educationSchengen;
      return t.stepsShort[id as keyof typeof t.stepsShort] ?? id;
    },
    [isUsFlow, isSchengenFlow, t],
  );

  const [step, setStep] = useState(0);
  const [data, setData] = useState<ApplicationFormData>(emptyApplicationForm);
  const [hydrated, setHydrated] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [stepScrollHint, setStepScrollHint] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);
  const [completedSubmission, setCompletedSubmission] = useState<StoredSubmission | null>(null);
  const [showDuplicateBanner, setShowDuplicateBanner] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveFlashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepScrollHintTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const formStepRef = useRef<HTMLDivElement>(null);

  const activeUsVisaPurposeKey = useMemo(() => {
    const fromForm = data.travel.usVisaPurposeKey.trim();
    if (fromForm) return fromForm;
    return urlUsVisaPurposeKey ?? "";
  }, [data.travel.usVisaPurposeKey, urlUsVisaPurposeKey]);

  const stepIds = useMemo(
    () =>
      getFormStepIds(formFlow, {
        usVisaPurposeKey: isUsFlow ? activeUsVisaPurposeKey || undefined : undefined,
      }),
    [formFlow, isUsFlow, activeUsVisaPurposeKey],
  );

  useEffect(() => {
    if (!hydrated) return;
    const max = stepIds.length - 1;
    if (step > max) setStep(max);
  }, [hydrated, stepIds.length, step]);

  const displayUsVisaPurposeLabel = useMemo(() => {
    if (!activeUsVisaPurposeKey) return "";
    return getUsVisaPurposeLabel(activeUsVisaPurposeKey, locale);
  }, [activeUsVisaPurposeKey, data.travel.usVisaPurposeOther, locale]);

  const activeSchengenPurposeKey = useMemo(() => {
    const fromForm = data.travel.schengenPurposeKey.trim();
    if (fromForm) return fromForm;
    return urlSchengenPurposeKey ?? "";
  }, [data.travel.schengenPurposeKey, urlSchengenPurposeKey]);

  const displaySchengenPurposeLabel = useMemo(() => {
    if (!activeSchengenPurposeKey) return "";
    if (activeSchengenPurposeKey === "diger" && data.travel.schengenPurposeOther.trim()) {
      return data.travel.schengenPurposeOther.trim();
    }
    return getSchengenPurposeLabel(activeSchengenPurposeKey, locale);
  }, [activeSchengenPurposeKey, data.travel.schengenPurposeOther, locale]);

  const displaySchengenCountryLabel = useMemo(() => {
    if (!isSchengenFlow) return "";
    const fromForm = data.travel.destinationCountry.trim();
    if (fromForm) return fromForm;
    return urlSchengenCountryKey ? getSchengenMemberStateLabel(urlSchengenCountryKey, locale) : "";
  }, [isSchengenFlow, data.travel.destinationCountry, urlSchengenCountryKey, locale]);

  // Load draft once per storage key. Do NOT depend on stepIds: changing visa purpose
  // updates stepIds and would reload a stale draft before debounced save — wiping the selection.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    const draft = loadDraft(storageKey);
    if (draft) {
      setData(draft.data);
      setStep(draft.currentStep);
    }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (sessionStorage.getItem(DUPLICATE_APPLICANT_HINT_KEY)) {
        setShowDuplicateBanner(true);
        sessionStorage.removeItem(DUPLICATE_APPLICANT_HINT_KEY);
      }
    } catch {
      /* private mode */
    }
  }, [hydrated]);

  useEffect(() => {
    if (!hydrated || !isSchengenFlow || !urlSchengenPurposeKey) return;
    /* eslint-disable react-hooks/set-state-in-effect */
    setData((prev) => {
      if (prev.travel.schengenPurposeKey.trim()) return prev;
      const label = getSchengenPurposeLabel(urlSchengenPurposeKey, locale);
      return {
        ...prev,
        travel: {
          ...prev.travel,
          schengenPurposeKey: urlSchengenPurposeKey,
          purpose: prev.travel.purpose.trim() || label,
          ...(urlSchengenPurposeKey === "turistik" && !prev.travel.schengenInvitingType.trim()
            ? { schengenInvitingType: "hotel" }
            : {}),
        },
      };
    });
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [hydrated, isSchengenFlow, urlSchengenPurposeKey, locale]);

  useEffect(() => {
    if (!hydrated || !isSchengenFlow || !urlSchengenCountryKey) return;
    /* eslint-disable react-hooks/set-state-in-effect */
    setData((prev) => {
      if (prev.travel.mainDestinationMemberState.trim() || prev.travel.destinationCountry.trim()) return prev;
      const label = getSchengenMemberStateLabel(urlSchengenCountryKey, locale);
      return {
        ...prev,
        travel: {
          ...prev.travel,
          mainDestinationMemberState: urlSchengenCountryKey,
          destinationCountry: label,
        },
      };
    });
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [hydrated, isSchengenFlow, urlSchengenCountryKey, locale]);

  useEffect(() => {
    if (!hydrated || !isUsFlow || !urlUsVisaPurposeKey) return;
    /* eslint-disable react-hooks/set-state-in-effect */
    setData((prev) => {
      if (prev.travel.usVisaPurposeKey.trim()) return prev;
      const label = getUsVisaPurposeLabel(urlUsVisaPurposeKey, locale);
      return {
        ...prev,
        travel: {
          ...prev.travel,
          usVisaPurposeKey: urlUsVisaPurposeKey,
          purpose: prev.travel.purpose.trim() || label,
        },
      };
    });
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [hydrated, isUsFlow, urlUsVisaPurposeKey, locale]);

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
      if (saveFlashTimer.current) clearTimeout(saveFlashTimer.current);
      saveFlashTimer.current = setTimeout(() => setSavedFlash(false), 2200);
    },
    [storageKey],
  );

  const scrollToFormTop = useCallback(() => {
    formStepRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    return () => {
      if (saveFlashTimer.current) clearTimeout(saveFlashTimer.current);
      if (stepScrollHintTimer.current) clearTimeout(stepScrollHintTimer.current);
    };
  }, []);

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
        saveTimer.current = setTimeout(() => persist(next, step), 900);
        return next;
      });
      setStepError(null);
    },
    [persist, step],
  );

  const syncPurposeToUrl = useCallback(
    (purposeKey: string) => {
      if (!purposeKey) return;
      const normalized = isSchengenFlow
        ? normalizeSchengenPurpose(purposeKey) ?? purposeKey
        : isUsFlow
          ? normalizeUsVisaPurpose(purposeKey) ?? purposeKey
          : null;
      if (!normalized || searchParams.get("amac") === normalized) return;
      const params = new URLSearchParams(searchParams.toString());
      params.set("amac", normalized);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [isSchengenFlow, isUsFlow, pathname, router, searchParams],
  );

  const updateUsVisaPurposeKey = useCallback(
    (value: string) => {
      setData((prev) => {
        const next = {
          ...prev,
          travel: {
            ...prev.travel,
            usVisaPurposeKey: value,
            purpose: value ? getUsVisaPurposeLabel(value, locale) : prev.travel.purpose,
            usVisaPurposeOther: "",
          },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = null;
        persist(next, step);
        return next;
      });
      setStepError(null);
      if (value) syncPurposeToUrl(value);
    },
    [locale, persist, step, syncPurposeToUrl],
  );

  const updateSchengenPurposeKey = useCallback(
    (value: string) => {
      setData((prev) => {
        const fields = applicationCopy[locale].fields;
        const oldKey = prev.travel.schengenPurposeKey;
        const oldPlaceholder = getStayPurposeDetailsPlaceholder(oldKey, fields);
        const stay = prev.travel.stayPurposeDetails.trim();
        const refreshStay = !stay || stay === oldPlaceholder.trim();

        const next = {
          ...prev,
          travel: {
            ...prev.travel,
            schengenPurposeKey: value,
            purpose: value ? getSchengenPurposeLabel(value, locale) : prev.travel.purpose,
            ...(refreshStay ? { stayPurposeDetails: "" } : {}),
            ...(value === "turistik"
              ? {
                  schengenInvitingType: "hotel",
                  invitingPersonLastName: "",
                  invitingPersonFirstName: "",
                  invitingPostalAddress: "",
                  invitingOrganizationName: "",
                  invitingOrganizationAddress: "",
                  invitingOrgContactLastName: "",
                  invitingOrgContactFirstName: "",
                  invitingOrgContactAddress: "",
                  invitingOrgContactEmail: "",
                  invitingOrgContactPhone: "",
                  invitingOrganizationPhone: "",
                }
              : {}),
          },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 900);
        return next;
      });
      setStepError(null);
      syncPurposeToUrl(value);
    },
    [locale, persist, step, syncPurposeToUrl],
  );

  const updateMainDestinationMemberState = useCallback(
    (value: string) => {
      setData((prev) => {
        const next = {
          ...prev,
          travel: {
            ...prev.travel,
            mainDestinationMemberState: value,
            destinationCountry: value
              ? getSchengenMemberStateLabel(value, locale)
              : prev.travel.destinationCountry,
          },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 900);
        return next;
      });
      setStepError(null);
    },
    [locale, persist, step],
  );

  const updateSchengenFingerprintsTakenBefore = useCallback(
    (value: string) => {
      setData((prev) => {
        const next = {
          ...prev,
          travel: {
            ...prev.travel,
            schengenFingerprintsTakenBefore: value,
            ...(value !== "yes"
              ? {
                  schengenPreviousFingerprintDate: "",
                  schengenPreviousVisaStickerNumber: "",
                }
              : {}),
          },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 900);
        return next;
      });
      setStepError(null);
    },
    [persist, step],
  );

  const updateFinalDestinationEntryPermitRequired = useCallback(
    (value: string) => {
      setData((prev) => {
        const next = {
          ...prev,
          travel: {
            ...prev.travel,
            finalDestinationEntryPermitRequired: value,
            ...(value !== "yes"
              ? {
                  finalDestinationEntryPermitIssuedBy: "",
                  finalDestinationEntryPermitValidFrom: "",
                  finalDestinationEntryPermitValidUntil: "",
                }
              : {}),
          },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 900);
        return next;
      });
      setStepError(null);
    },
    [persist, step],
  );

  const updateSchengenTravelPlanNeedsHelp = useCallback(
    (value: string) => {
      setData((prev) => {
        const next = {
          ...prev,
          travel: {
            ...prev.travel,
            schengenTravelPlanNeedsHelp: value,
            ...(value === "yes"
              ? {
                  arrivalDate: "",
                  departureDate: "",
                  invitingHotelOrAccommodation: "",
                  invitingPersonLastName: "",
                  invitingPersonFirstName: "",
                  invitingPostalAddress: "",
                  invitingEmail: "",
                  invitingPhone: "",
                }
              : {}),
          },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 900);
        return next;
      });
      setStepError(null);
    },
    [persist, step],
  );

  const updateSchengenInvitingType = useCallback(
    (value: string) => {
      setData((prev) => {
        const next = {
          ...prev,
          travel: {
            ...prev.travel,
            schengenInvitingType: value,
            ...(value === "person"
              ? { invitingHotelOrAccommodation: "" }
              : value === "hotel"
                ? {
                    invitingPersonLastName: "",
                    invitingPersonFirstName: "",
                    invitingPostalAddress: "",
                  }
                : {
                    invitingPersonLastName: "",
                    invitingPersonFirstName: "",
                    invitingHotelOrAccommodation: "",
                    invitingPostalAddress: "",
                    invitingEmail: "",
                    invitingPhone: "",
                  }),
          },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 900);
        return next;
      });
      setStepError(null);
    },
    [persist, step],
  );

  const updateTravelExpensesCoveredBy = useCallback(
    (value: string) => {
      setData((prev) => {
        const next = {
          ...prev,
          travel: {
            ...prev.travel,
            travelExpensesCoveredBy: value,
            ...(value !== "sponsor" ? { travelExpensesSponsorDetails: "" } : {}),
          },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 900);
        return next;
      });
      setStepError(null);
    },
    [persist, step],
  );

  const updateTravelExpensesField = useCallback(
    (key: "travelExpensesSponsorDetails" | "subsistenceMeansOther", value: string) => {
      updateField("travel", key, value);
    },
    [updateField],
  );

  const handleToggleSubsistenceMean = useCallback(
    (key: Parameters<typeof toggleSubsistenceMean>[1], checked: boolean) => {
      setData((prev) => {
        const nextMeans = toggleSubsistenceMean(prev.travel.subsistenceMeans, key, checked);
        const next = {
          ...prev,
          travel: {
            ...prev.travel,
            subsistenceMeans: nextMeans,
            ...(key === "other" && !checked ? { subsistenceMeansOther: "" } : {}),
          },
        };
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => persist(next, step), 900);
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
        saveTimer.current = setTimeout(() => persist(next, step), 900);
        return next;
      });
      setStepError(null);
    },
    [persist, step],
  );

  const currentStepId = stepIds[step] ?? stepIds[0];
  const guidedStepIntro = useMemo(
    () => (isSchengenFlow ? getGuidedStepIntro(currentStepId, t) : null),
    [isSchengenFlow, currentStepId, t],
  );
  const requiredErrorMessage = isSchengenFlow ? t.guided.errorRequired : t.errors.required;
  const stepErrorMessage = isSchengenFlow ? t.guided.errorRequired : t.errors.step;

  const goStep = (index: number, options?: { showScrollHint?: boolean }) => {
    setStep(index);
    persist(data, index);
    setStepError(null);
    requestAnimationFrame(() => scrollToFormTop());
    if (options?.showScrollHint && typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) {
      setStepScrollHint(true);
      if (stepScrollHintTimer.current) clearTimeout(stepScrollHintTimer.current);
      stepScrollHintTimer.current = setTimeout(() => setStepScrollHint(false), 4500);
    }
  };

  const handleNext = () => {
    const miss = validateStepForFlow(currentStepId, data, formFlow);
    if (miss.length) {
      setStepError(stepErrorMessage);
      return;
    }
    if (step < stepIds.length - 1) goStep(step + 1, { showScrollHint: true });
  };

  const handleBack = () => {
    if (step > 0) goStep(step - 1, { showScrollHint: true });
  };

  const handleSubmit = () => {
    const allErrors = validateAll(data, formFlow, {
      usVisaPurposeKey: isUsFlow ? activeUsVisaPurposeKey || undefined : undefined,
    });
    if (Object.keys(allErrors).length > 0) {
      const first = stepIds.find((id) => allErrors[id]?.length);
      if (first) {
        const idx = stepIds.indexOf(first);
        goStep(idx);
      }
      setStepError(requiredErrorMessage);
      return;
    }

    const exportPurposeKey = isUsFlow
      ? activeUsVisaPurposeKey || visaPurpose
      : isSchengenFlow
        ? activeSchengenPurposeKey || visaPurpose
        : visaPurpose;
    const exportPurposeLabel = isUsFlow
      ? displayUsVisaPurposeLabel || undefined
      : isSchengenFlow
        ? displaySchengenPurposeLabel || undefined
        : undefined;
    const payload = buildApplicationExport(
      data,
      locale,
      exportPurposeKey ?? undefined,
      formFlow,
      exportPurposeLabel,
    );
    const saved = saveSubmission({
      payload,
      formFlow,
      visaPurpose: exportPurposeKey ?? undefined,
      visaPurposeLabel: exportPurposeLabel,
    });
    setCompletedSubmission(saved);
    setSubmitStatus(null);
    setStepError(null);
    persist(data, step);
    requestAnimationFrame(() => {
      formStepRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleEditCompletedSubmission = useCallback(() => {
    if (!completedSubmission) return;
    restoreSubmissionToDraft(completedSubmission, storageKey);
    setData(applicationDataFromSubmission(completedSubmission));
    setStep(0);
    setCompletedSubmission(null);
    setShowDuplicateBanner(false);
    setSubmitStatus(null);
    setStepError(null);
  }, [completedSubmission, storageKey]);

  const handleDuplicateFromCompletedSubmission = useCallback(() => {
    if (!completedSubmission) return;
    const nextData = duplicateSubmissionForNewApplicant(completedSubmission, storageKey);
    setData(nextData);
    setStep(0);
    setCompletedSubmission(null);
    setShowDuplicateBanner(true);
    setSubmitStatus(null);
    setStepError(null);
    requestAnimationFrame(() => {
      formStepRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [completedSubmission, storageKey]);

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
      <SiteChrome>
        <div className={FORM_SHELL_CLASS}>
          {hidePageHeading ? null : (
            <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] lg:text-3xl dark:text-slate-50">
              {isSchengenFlow ? t.guided.title : formTitle}
            </h1>
          )}
          <p className="mt-8 text-center text-slate-500" aria-live="polite">
            …
          </p>
        </div>
      </SiteChrome>
    );
  }

  const isLast = step === stepIds.length - 1;

  return (
    <SiteChrome>
      <div className={FORM_SHELL_CLASS}>
        <div className="flex flex-wrap items-start justify-between gap-4 lg:gap-6">
          <div className={hidePageHeading ? "min-w-0 flex-1" : undefined}>
            {hidePageHeading ? null : (
              <>
                <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] lg:text-3xl dark:text-slate-50">
                  {isSchengenFlow ? t.guided.title : formTitle}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {isSchengenFlow ? t.guided.subtitle : t.subtitle}
                </p>
              </>
            )}
            {isUsFlow && displayUsVisaPurposeLabel ? (
              <p className="mt-2 inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                {t.fields.usFlowBadge}: {displayUsVisaPurposeLabel}
              </p>
            ) : null}
            {isSchengenFlow && hydrated && displaySchengenPurposeLabel ? (
              <div className="mt-2 flex flex-wrap gap-2">
                <p className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                  {t.fields.schengenFlowBadge}: {displaySchengenPurposeLabel}
                </p>
                {displaySchengenCountryLabel ? (
                  <p className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                    {t.fields.destinationCountry}: {displaySchengenCountryLabel}
                  </p>
                ) : null}
              </div>
            ) : null}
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

        <nav className="mt-8 lg:mt-10" aria-label={t.title}>
          <ol
            className={`grid gap-2 sm:gap-2.5 lg:gap-3 ${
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
                    className={formStepNavButtonClass(active, done)}
                    aria-current={active ? "step" : undefined}
                  >
                    <span className="text-sm font-bold tabular-nums leading-none sm:text-base">
                      {index + 1}
                    </span>
                    <span className="mt-1 line-clamp-2 text-[10px] font-semibold leading-tight sm:text-xs lg:text-[0.8125rem] lg:leading-snug">
                      <span className="sm:hidden">{stepShortLabel(id)}</span>
                      <span className="hidden sm:line-clamp-2">{stepLabel(id)}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div
          ref={formStepRef}
          className={`mt-8 min-w-0 scroll-mt-24 overflow-x-hidden lg:mt-10 ${FORM_CARD_PADDING} ${
            isSchengenFlow ? FORM_CARD_SCHENGEN_CLASS : FORM_CARD_CLASS
          }`}
        >
          {stepScrollHint ? (
            <p
              className="mb-4 rounded-lg border border-sky-200/80 bg-sky-50/90 px-3.5 py-2.5 text-sm font-medium text-sky-900 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-200"
              role="status"
            >
              {t.stepScrollHint}
            </p>
          ) : null}

          {isSchengenFlow && SCHENGEN_HELP_NUDGE_STEPS.includes(currentStepId) ? (
            <FormHelpNudge
              className="mb-5"
              message={t.helpNudge.message}
              ctaLabel={t.helpNudge.cta}
              ctaHref={whatsappHref(t.helpNudge.whatsappMessage)}
            />
          ) : null}
          {isUsFlow || isSchengenFlow ? (
            <FormGuidedProgress
              step={step}
              totalSteps={stepIds.length}
              stepLabel={stepLabel(currentStepId)}
              stepIntro={guidedStepIntro}
              t={t}
            />
          ) : (
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {step + 1} / {stepIds.length} — {stepLabel(currentStepId)}
            </p>
          )}

          {isUsFlow && step === 0 ? (
            <FormReassuranceBanner className="mb-5">{t.reassurance.formStart}</FormReassuranceBanner>
          ) : null}
          {isSchengenFlow && step === 0 ? (
            <FormReassuranceBanner className="mb-5">{t.guided.formStart}</FormReassuranceBanner>
          ) : null}
          {showDuplicateBanner && step === 0 ? (
            <FormReassuranceBanner className="mb-5">{t.submissions.duplicateBanner}</FormReassuranceBanner>
          ) : null}

          {currentStepId === "personal" ? (
            <div className={FORM_GRID_CLASS}>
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
              {!isSchengenFlow ? (
                <>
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
                </>
              ) : null}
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
              ) : isSchengenFlow ? (
                <>
                  {isMinorApplicant(data.personal.birthDate) ? (
                    <div className="sm:col-span-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/40 dark:text-amber-100">
                      {t.fields.guardianMinorNotice}
                    </div>
                  ) : null}
                  <FormField
                    id="lastName"
                    fieldNumber={1}
                    label={t.fields.lastName}
                    value={data.personal.lastName}
                    onChange={(v) => updateField("personal", "lastName", v)}
                    hint={gh.passportMatch}
                    required
                  />
                  <FormField
                    id="maidenName"
                    fieldNumber={2}
                    label={t.fields.surnameAtBirth}
                    value={data.personal.maidenName}
                    onChange={(v) => updateField("personal", "maidenName", v)}
                    hint={gh.surnameAtBirth}
                  />
                  <FormField
                    id="firstName"
                    fieldNumber={3}
                    label={t.fields.firstName}
                    value={data.personal.firstName}
                    onChange={(v) => updateField("personal", "firstName", v)}
                    hint={gh.passportMatch}
                    required
                  />
                  <DateMaskField
                    id="birthDate"
                    fieldNumber={4}
                    label={t.fields.birthDate}
                    value={data.personal.birthDate}
                    onChange={(v) => updateField("personal", "birthDate", v)}
                    hint={gh.birthDate}
                    required
                  />
                  <FormField
                    id="birthPlace"
                    fieldNumber={5}
                    label={t.fields.birthPlace}
                    value={data.personal.birthPlace}
                    onChange={(v) => updateField("personal", "birthPlace", v)}
                    hint={gh.birthPlace}
                    required
                  />
                  <FormField
                    id="birthCountry"
                    fieldNumber={6}
                    label={t.fields.birthCountry}
                    value={data.personal.birthCountry}
                    onChange={(v) => updateField("personal", "birthCountry", v)}
                    hint={gh.birthCountry}
                    required
                  />
                  <FormField
                    id="nationality"
                    fieldNumber={7}
                    label={t.fields.nationalityCurrent}
                    value={data.personal.nationality}
                    onChange={(v) => updateField("personal", "nationality", v)}
                    hint={gh.nationality}
                    required
                  />
                  <div className="sm:col-span-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
                    <FormField
                      id="birthNationality"
                      label={t.fields.birthNationality}
                      value={data.personal.birthNationality}
                      onChange={(v) => updateField("personal", "birthNationality", v)}
                      hint={t.fields.birthNationalityHint}
                    />
                    <FormField
                      id="otherNationalities"
                      label={t.fields.otherNationalities}
                      value={data.personal.otherNationalities}
                      onChange={(v) => updateField("personal", "otherNationalities", v)}
                      hint={t.fields.otherNationalitiesHint}
                    />
                  </div>
                  <FormField
                    id="gender"
                    fieldNumber={8}
                    label={t.fields.gender}
                    value={data.personal.gender}
                    onChange={(v) => updateField("personal", "gender", v)}
                    as="select"
                    options={genderOptions}
                    required
                  />
                  <FormField
                    id="maritalStatus"
                    fieldNumber={9}
                    label={t.fields.maritalStatus}
                    value={data.personal.maritalStatus}
                    onChange={(v) => {
                      updateField("personal", "maritalStatus", v);
                      if (v !== "other") {
                        updateField("personal", "maritalStatusOther", "");
                      }
                    }}
                    as="select"
                    options={schengenMaritalOptions}
                    required
                  />
                  {data.personal.maritalStatus === "other" ? (
                    <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
                      <FormField
                        id="maritalStatusOther"
                        label={t.fields.maritalStatusOther}
                        value={data.personal.maritalStatusOther}
                        onChange={(v) => updateField("personal", "maritalStatusOther", v)}
                        required
                      />
                    </div>
                  ) : null}

                  <div className="sm:col-span-2 mt-2 rounded-md border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950/30">
                    <RadioYesNoField
                      id="hasEuFamilyMember"
                      label={t.fields.hasEuFamilyMember}
                      value={data.personal.hasEuFamilyMember}
                      onChange={(v) => {
                        updateField("personal", "hasEuFamilyMember", v);
                        if (v === "no") {
                          updateField("personal", "euFamilyLastName", "");
                          updateField("personal", "euFamilyFirstName", "");
                          updateField("personal", "euFamilyBirthDate", "");
                          updateField("personal", "euFamilyNationality", "");
                          updateField("personal", "euFamilyDocumentNumber", "");
                          updateField("personal", "euFamilyRelationship", "");
                          updateField("personal", "euFamilyRelationshipOther", "");
                        }
                      }}
                      yesLabel={t.options.yes}
                      noLabel={t.options.no}
                    />
                    {data.personal.hasEuFamilyMember === "yes" ? (
                      <div className="mt-4 space-y-4 border-t border-slate-200 pt-4 dark:border-slate-700">
                        <p className="form-section-label text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          {t.fields.euFamilySection}
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <FormField
                            id="euFamilyLastName"
                            fieldNumber={17}
                            label={t.fields.euFamilyLastName}
                            value={data.personal.euFamilyLastName}
                            onChange={(v) => updateField("personal", "euFamilyLastName", v)}
                            required
                          />
                          <FormField
                            id="euFamilyFirstName"
                            label={t.fields.euFamilyFirstName}
                            value={data.personal.euFamilyFirstName}
                            onChange={(v) => updateField("personal", "euFamilyFirstName", v)}
                            required
                          />
                          <DateMaskField
                            id="euFamilyBirthDate"
                            label={t.fields.euFamilyBirthDate}
                            value={data.personal.euFamilyBirthDate}
                            onChange={(v) => updateField("personal", "euFamilyBirthDate", v)}
                            hint={t.fields.dateFormatHint}
                            required
                          />
                          <FormField
                            id="euFamilyNationality"
                            label={t.fields.euFamilyNationality}
                            value={data.personal.euFamilyNationality}
                            onChange={(v) => updateField("personal", "euFamilyNationality", v)}
                            required
                          />
                          <div className="sm:col-span-2">
                            <FormField
                              id="euFamilyDocumentNumber"
                              label={t.fields.euFamilyDocumentNumber}
                              value={data.personal.euFamilyDocumentNumber}
                              onChange={(v) => updateField("personal", "euFamilyDocumentNumber", v)}
                              required
                            />
                          </div>
                          <FormField
                            id="euFamilyRelationship"
                            fieldNumber={18}
                            label={t.fields.euFamilyRelationship}
                            value={data.personal.euFamilyRelationship}
                            onChange={(v) => {
                              updateField("personal", "euFamilyRelationship", v);
                              if (v !== "other") updateField("personal", "euFamilyRelationshipOther", "");
                            }}
                            as="select"
                            options={euFamilyRelationshipOptions}
                            required
                          />
                          {data.personal.euFamilyRelationship === "other" ? (
                            <FormField
                              id="euFamilyRelationshipOther"
                              label={t.fields.euFamilyRelationshipOther}
                              value={data.personal.euFamilyRelationshipOther}
                              onChange={(v) => updateField("personal", "euFamilyRelationshipOther", v)}
                              required
                            />
                          ) : null}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {isMinorApplicant(data.personal.birthDate) ? (
                    <div className="sm:col-span-2 mt-2 rounded-md border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950/30">
                      <p className="mb-3 form-section-label text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {t.fields.guardianSection}
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          id="guardianLastName"
                          label={t.fields.guardianLastName}
                          value={data.personal.guardianLastName}
                          onChange={(v) => updateField("personal", "guardianLastName", v)}
                          required
                        />
                        <FormField
                          id="guardianFirstName"
                          label={t.fields.guardianFirstName}
                          value={data.personal.guardianFirstName}
                          onChange={(v) => updateField("personal", "guardianFirstName", v)}
                          required
                        />
                        <FormField
                          id="guardianNationality"
                          label={t.fields.guardianNationality}
                          value={data.personal.guardianNationality}
                          onChange={(v) => updateField("personal", "guardianNationality", v)}
                          required
                        />
                        <FormField
                          id="guardianAddressDifferent"
                          label={t.fields.guardianAddressDifferent}
                          value={data.personal.guardianAddressDifferent}
                          onChange={(v) => {
                            updateField("personal", "guardianAddressDifferent", v);
                            if (v !== "yes") {
                              updateField("personal", "guardianAddress", "");
                              updateField("personal", "guardianPhone", "");
                              updateField("personal", "guardianEmail", "");
                            }
                          }}
                          as="select"
                          options={yesNo}
                          required
                        />
                      </div>
                      {data.personal.guardianAddressDifferent === "yes" ? (
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          <div className="sm:col-span-2">
                            <FormField
                              id="guardianAddress"
                              label={t.fields.guardianAddress}
                              value={data.personal.guardianAddress}
                              onChange={(v) => updateField("personal", "guardianAddress", v)}
                              as="textarea"
                              required
                            />
                          </div>
                          <FormField
                            id="guardianPhone"
                            label={t.fields.guardianPhone}
                            value={data.personal.guardianPhone}
                            onChange={(v) => updateField("personal", "guardianPhone", v)}
                            type="tel"
                            required
                          />
                          <FormField
                            id="guardianEmail"
                            label={t.fields.guardianEmail}
                            value={data.personal.guardianEmail}
                            onChange={(v) => updateField("personal", "guardianEmail", v)}
                            type="email"
                            required
                          />
                        </div>
                      ) : null}
                    </div>
                  ) : null}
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
                </>
              )}
            </div>
          ) : null}

          {currentStepId === "passport" ? (
            <div className={FORM_GRID_CLASS}>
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
              ) : isSchengenFlow ? (
                <>
                  <FormField
                    id="tcKimlikNo"
                    label={t.fields.tcKimlikNo}
                    value={data.passport.tcKimlikNo}
                    onChange={(v) => updateField("passport", "tcKimlikNo", v.replace(/\D/g, "").slice(0, 11))}
                    hint={gh.tcKimlik}
                    inputMode="numeric"
                    maxLength={11}
                    required
                  />
                  <FormField
                    id="passportType"
                    fieldNumber={12}
                    label={t.fields.passportType}
                    value={data.passport.passportType}
                    onChange={(v) => {
                      updateField("passport", "passportType", v);
                      if (v !== "other") updateField("passport", "passportTypeOther", "");
                    }}
                    as="select"
                    options={schengenPassportTypeOptions}
                    required
                  />
                  {data.passport.passportType === "other" ? (
                    <div className="sm:col-span-2">
                      <FormField
                        id="passportTypeOther"
                        label={t.fields.passportTypeOther}
                        value={data.passport.passportTypeOther}
                        onChange={(v) => updateField("passport", "passportTypeOther", v)}
                        required
                      />
                    </div>
                  ) : null}
                  <FormField
                    id="passportNumber"
                    label={t.fields.passportNumber}
                    value={data.passport.passportNumber}
                    onChange={(v) => updateField("passport", "passportNumber", v)}
                    hint={gh.passportNumber}
                    required
                  />
                  <DateMaskField
                    id="issueDate"
                    label={t.fields.issueDate}
                    value={data.passport.issueDate}
                    onChange={(v) => updateField("passport", "issueDate", v)}
                    hint={gh.passportDate}
                  />
                  <DateMaskField
                    id="expiryDate"
                    label={t.fields.expiryDate}
                    value={data.passport.expiryDate}
                    onChange={(v) => updateField("passport", "expiryDate", v)}
                    hint={gh.passportDate}
                    required
                  />
                  <FormField
                    id="issuePlace"
                    label={t.fields.issuePlace}
                    value={data.passport.issuePlace}
                    onChange={(v) => updateField("passport", "issuePlace", v)}
                    hint={gh.issuePlace}
                  />
                </>
              ) : (
                <>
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
                  <FormField
                    id="passportType"
                    label={t.fields.passportType}
                    value={data.passport.passportType}
                    onChange={(v) => {
                      updateField("passport", "passportType", v);
                      if (v !== "other") updateField("passport", "passportTypeOther", "");
                    }}
                    as="select"
                    options={schengenPassportTypeOptions}
                    required
                  />
                  {data.passport.passportType === "other" ? (
                    <div className="sm:col-span-2">
                      <FormField
                        id="passportTypeOther"
                        label={t.fields.passportTypeOther}
                        value={data.passport.passportTypeOther}
                        onChange={(v) => updateField("passport", "passportTypeOther", v)}
                        required
                      />
                    </div>
                  ) : null}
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
                </>
              )}
            </div>
          ) : null}

          {currentStepId === "address" ? (
            <div className={FORM_GRID_CLASS}>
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
              ) : isSchengenFlow ? (
                <>
                  <div className="sm:col-span-2 rounded-md border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-950/30">
                    <RadioYesNoField
                      id="residesOutsideNationalityCountry"
                      fieldNumber={19}
                      label={t.fields.residesOutsideNationalityCountry}
                      value={data.personal.residesOutsideNationalityCountry}
                      onChange={(v) => {
                        updateField("personal", "residesOutsideNationalityCountry", v);
                        if (v === "no") {
                          updateField("personal", "residencePermitDocument", "");
                          updateField("personal", "residencePermitNumber", "");
                          updateField("personal", "residencePermitValidUntil", "");
                        }
                      }}
                      yesLabel={t.options.yes}
                      noLabel={t.options.no}
                      required
                    />
                    {data.personal.residesOutsideNationalityCountry === "yes" ? (
                      <div className="mt-4 grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2 dark:border-slate-700">
                        <FormField
                          id="residencePermitDocument"
                          label={t.fields.residencePermitDocument}
                          value={data.personal.residencePermitDocument}
                          onChange={(v) => updateField("personal", "residencePermitDocument", v)}
                          hint={t.fields.residencePermitDocumentHint}
                          required
                        />
                        <FormField
                          id="residencePermitNumber"
                          label={t.fields.residencePermitNumber}
                          value={data.personal.residencePermitNumber}
                          onChange={(v) => updateField("personal", "residencePermitNumber", v)}
                          required
                        />
                        <DateMaskField
                          id="residencePermitValidUntil"
                          label={t.fields.residencePermitValidUntil}
                          value={data.personal.residencePermitValidUntil}
                          onChange={(v) => updateField("personal", "residencePermitValidUntil", v)}
                          hint={t.fields.dateFormatHint}
                          required
                        />
                      </div>
                    ) : null}
                  </div>
                  <p className="form-section-label sm:col-span-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {t.fields.homeAddressSectionSchengen}
                  </p>
                  <div className="sm:col-span-2">
                    <FormField
                      id="street"
                      label={t.fields.street}
                      value={data.address.street}
                      onChange={(v) => updateField("address", "street", v)}
                      hint={gh.street}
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
                    hint={gh.postalCode}
                  />
                  <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700">
                    <p className="mb-3 form-section-label text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {t.fields.contactSection}
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        id="phone"
                        label={t.fields.phone}
                        type="tel"
                        value={data.personal.phone}
                        onChange={(v) => updateField("personal", "phone", v)}
                        hint={gh.phone}
                        required
                      />
                      <FormField
                        id="email"
                        label={t.fields.email}
                        type="email"
                        value={data.personal.email}
                        onChange={(v) => updateField("personal", "email", v)}
                        hint={gh.email}
                        required
                      />
                    </div>
                  </div>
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
                  <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700">
                    <p className="mb-3 form-section-label text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {t.fields.contactSection}
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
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
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : null}

          {isUsFlow && currentStepId === "travel" ? (
            <UsTravelStep
              travel={data.travel}
              onChange={(key, value) => updateField("travel", key, value)}
              onVisitLocationsChange={(locations) => updateField("travel", "visitLocations", locations)}
              onUsVisaPurposeKeyChange={updateUsVisaPurposeKey}
              usVisaPurposeOptions={usVisaPurposeOptions}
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
            isSchengenFlow ? (
              <div className={FORM_GRID_CLASS}>
                <div className="sm:col-span-2">
                  <FormField
                    id="occupation"
                    fieldNumber={21}
                    label={t.fields.schengenOccupation}
                    value={data.profession.occupation}
                    onChange={(v) => updateField("profession", "occupation", v)}
                    hint={gh.occupation}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <FormField
                    id="employer"
                    fieldNumber={22}
                    label={t.fields.schengenEmployerBlock}
                    value={data.profession.employer}
                    onChange={(v) => updateField("profession", "employer", v)}
                    hint={gh.employerBlock}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <FormField
                    id="employerAddress"
                    label={t.fields.schengenEmployerAddress}
                    value={data.profession.employerAddress}
                    onChange={(v) => updateField("profession", "employerAddress", v)}
                    required
                  />
                </div>
                <FormField
                  id="employerPhone"
                  label={t.fields.schengenEmployerPhone}
                  type="tel"
                  value={data.profession.employerPhone}
                  onChange={(v) => updateField("profession", "employerPhone", v)}
                  hint={gh.employerPhone}
                  required
                />
              </div>
            ) : (
              <div className={FORM_GRID_CLASS}>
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
            )
          ) : null}

          {currentStepId === "travel" && !isUsFlow ? (
            <div className={FORM_GRID_CLASS}>
              {!isSchengenFlow ? (
                <FormField
                  id="purpose"
                  label={t.fields.purpose}
                  value={data.travel.purpose}
                  onChange={(v) => updateField("travel", "purpose", v)}
                />
              ) : null}
              {isSchengenFlow ? (
                <>
                  <FormField
                    id="schengenPurposeKey"
                    fieldNumber={23}
                    label={t.fields.schengenTravelPurpose}
                    value={data.travel.schengenPurposeKey}
                    onChange={updateSchengenPurposeKey}
                    as="select"
                    options={schengenTravelPurposeOptions}
                    required
                  />
                  {data.travel.schengenPurposeKey === "diger" ? (
                    <FormField
                      id="schengenPurposeOther"
                      label={t.fields.schengenPurposeOther}
                      value={data.travel.schengenPurposeOther}
                      onChange={(v) => updateField("travel", "schengenPurposeOther", v)}
                      required
                    />
                  ) : (
                    <FormField
                      id="stayPurposeDetails"
                      fieldNumber={24}
                      label={t.fields.stayPurposeDetails}
                      value={data.travel.stayPurposeDetails}
                      onChange={(v) => updateField("travel", "stayPurposeDetails", v)}
                      placeholder={getStayPurposeDetailsPlaceholder(
                        data.travel.schengenPurposeKey,
                        t.fields,
                      )}
                      hint={gh.stayPurposeDetails}
                    />
                  )}
                  {data.travel.schengenPurposeKey === "diger" ? (
                    <div className={FORM_GRID_FULL_CLASS}>
                      <FormField
                        id="stayPurposeDetails"
                        fieldNumber={24}
                        label={t.fields.stayPurposeDetails}
                        value={data.travel.stayPurposeDetails}
                        onChange={(v) => updateField("travel", "stayPurposeDetails", v)}
                        placeholder={getStayPurposeDetailsPlaceholder(
                          data.travel.schengenPurposeKey,
                          t.fields,
                        )}
                        hint={gh.stayPurposeDetails}
                      />
                    </div>
                  ) : null}
                  <FormField
                    id="mainDestinationMemberState"
                    fieldNumber={25}
                    label={t.fields.schengenMainDestinationMemberState}
                    value={data.travel.mainDestinationMemberState}
                    onChange={updateMainDestinationMemberState}
                    as="select"
                    options={schengenMemberStateOptions}
                    hint={gh.mainDestination}
                    required
                  />
                  <FormField
                    id="otherDestinationMemberStates"
                    label={t.fields.schengenOtherDestinationMemberStates}
                    value={data.travel.otherDestinationMemberStates}
                    onChange={(v) => updateField("travel", "otherDestinationMemberStates", v)}
                    placeholder={t.fields.schengenOtherDestinationMemberStatesPlaceholder}
                    hint={gh.otherDestinations}
                  />
                  <FormField
                    id="firstEntryMemberState"
                    fieldNumber={26}
                    label={t.fields.schengenFirstEntryMemberState}
                    value={data.travel.firstEntryMemberState}
                    onChange={(v) => updateField("travel", "firstEntryMemberState", v)}
                    as="select"
                    options={schengenMemberStateOptions}
                    hint={gh.firstEntry}
                    required
                  />
                  <FormField
                    id="requestedEntries"
                    fieldNumber={27}
                    label={t.fields.schengenRequestedEntries}
                    value={data.travel.requestedEntries}
                    onChange={(v) => updateField("travel", "requestedEntries", v)}
                    as="select"
                    options={schengenRequestedEntriesOptions}
                    required
                  />
                  <RadioYesNoField
                    id="schengenTravelPlanNeedsHelp"
                    label={t.fields.schengenTravelPlanNeedsHelp}
                    value={data.travel.schengenTravelPlanNeedsHelp}
                    onChange={updateSchengenTravelPlanNeedsHelp}
                    yesLabel={t.options.travelPlanNeedsHelp}
                    noLabel={t.options.travelPlanKnown}
                    required
                  />
                  {data.travel.schengenTravelPlanNeedsHelp === "yes" ? (
                    <div className={FORM_GRID_FULL_CLASS}>
                      <FormReassuranceBanner>{t.reassurance.travelPlanNeedsHelp}</FormReassuranceBanner>
                    </div>
                  ) : null}
                  {data.travel.schengenTravelPlanNeedsHelp !== "yes" ? (
                    <>
                  <DateMaskField
                    id="arrivalDate"
                    label={t.fields.schengenArrivalDate}
                    value={data.travel.arrivalDate}
                    onChange={(v) => updateField("travel", "arrivalDate", v)}
                    hint={gh.travelDate}
                    required
                  />
                  <DateMaskField
                    id="departureDate"
                    label={t.fields.schengenDepartureDate}
                    value={data.travel.departureDate}
                    onChange={(v) => updateField("travel", "departureDate", v)}
                    hint={gh.travelDate}
                    required
                  />
                    </>
                  ) : null}
                  <RadioYesNoField
                    id="schengenFingerprintsTakenBefore"
                    fieldNumber={28}
                    label={t.fields.schengenFingerprintsTakenBefore}
                    value={data.travel.schengenFingerprintsTakenBefore}
                    onChange={updateSchengenFingerprintsTakenBefore}
                    yesLabel={t.options.yes}
                    noLabel={t.options.no}
                    required
                    span={1}
                  />
                  <RadioYesNoField
                    id="finalDestinationEntryPermitRequired"
                    fieldNumber={29}
                    label={t.fields.schengenFinalDestinationEntryPermit}
                    value={data.travel.finalDestinationEntryPermitRequired}
                    onChange={updateFinalDestinationEntryPermitRequired}
                    yesLabel={t.options.yes}
                    noLabel={t.options.no}
                    required
                    span={1}
                  />
                  {data.travel.schengenFingerprintsTakenBefore === "yes" ? (
                    <>
                      <DateMaskField
                        id="schengenPreviousFingerprintDate"
                        label={t.fields.schengenPreviousFingerprintDate}
                        value={data.travel.schengenPreviousFingerprintDate}
                        onChange={(v) => updateField("travel", "schengenPreviousFingerprintDate", v)}
                        hint={t.fields.dateFormatHint}
                      />
                      <FormField
                        id="schengenPreviousVisaStickerNumber"
                        label={t.fields.schengenPreviousVisaStickerNumber}
                        value={data.travel.schengenPreviousVisaStickerNumber}
                        onChange={(v) => updateField("travel", "schengenPreviousVisaStickerNumber", v)}
                      />
                    </>
                  ) : null}
                  {data.travel.finalDestinationEntryPermitRequired === "yes" ? (
                    <>
                      <FormField
                        id="finalDestinationEntryPermitIssuedBy"
                        label={t.fields.schengenFinalDestinationEntryPermitIssuedBy}
                        value={data.travel.finalDestinationEntryPermitIssuedBy}
                        onChange={(v) => updateField("travel", "finalDestinationEntryPermitIssuedBy", v)}
                        required
                      />
                      <DateMaskField
                        id="finalDestinationEntryPermitValidFrom"
                        label={t.fields.schengenFinalDestinationEntryPermitValidFrom}
                        value={data.travel.finalDestinationEntryPermitValidFrom}
                        onChange={(v) => updateField("travel", "finalDestinationEntryPermitValidFrom", v)}
                        hint={t.fields.dateFormatHint}
                        required
                      />
                      <DateMaskField
                        id="finalDestinationEntryPermitValidUntil"
                        label={t.fields.schengenFinalDestinationEntryPermitValidUntil}
                        value={data.travel.finalDestinationEntryPermitValidUntil}
                        onChange={(v) => updateField("travel", "finalDestinationEntryPermitValidUntil", v)}
                        hint={t.fields.dateFormatHint}
                        required
                      />
                    </>
                  ) : null}
                  {data.travel.schengenTravelPlanNeedsHelp !== "yes" &&
                  (data.travel.schengenPurposeKey !== "turistik" ? (
                    <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700">
                      <FormField
                        id="schengenInvitingType"
                        fieldNumber={30}
                        label={t.fields.schengenInvitingType}
                        value={data.travel.schengenInvitingType}
                        onChange={updateSchengenInvitingType}
                        as="select"
                        options={schengenInvitingTypeOptions}
                        required
                      />
                    </div>
                  ) : (
                    <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700">
                      <FormField
                        id="invitingHotelOrAccommodation"
                        fieldNumber={30}
                        label={t.fields.schengenInvitingHotelOrAccommodation}
                        value={data.travel.invitingHotelOrAccommodation}
                        onChange={(v) => updateField("travel", "invitingHotelOrAccommodation", v)}
                        as="textarea"
                        hint={gh.invitingHotel}
                        required
                      />
                    </div>
                  ))}
                  {data.travel.schengenTravelPlanNeedsHelp !== "yes" &&
                  data.travel.schengenPurposeKey !== "turistik" &&
                  data.travel.schengenInvitingType === "person" ? (
                    <>
                      <FormField
                        id="invitingPersonLastName"
                        label={t.fields.schengenInvitingPersonLastName}
                        value={data.travel.invitingPersonLastName}
                        onChange={(v) => updateField("travel", "invitingPersonLastName", v)}
                        required
                      />
                      <FormField
                        id="invitingPersonFirstName"
                        label={t.fields.schengenInvitingPersonFirstName}
                        value={data.travel.invitingPersonFirstName}
                        onChange={(v) => updateField("travel", "invitingPersonFirstName", v)}
                        required
                      />
                    </>
                  ) : null}
                  {data.travel.schengenTravelPlanNeedsHelp !== "yes" &&
                  data.travel.schengenPurposeKey !== "turistik" &&
                  data.travel.schengenInvitingType === "hotel" ? (
                    <div className="sm:col-span-2">
                      <FormField
                        id="invitingHotelOrAccommodation"
                        label={t.fields.schengenInvitingHotelOrAccommodation}
                        value={data.travel.invitingHotelOrAccommodation}
                        onChange={(v) => updateField("travel", "invitingHotelOrAccommodation", v)}
                        as="textarea"
                        hint={gh.invitingHotel}
                        required
                      />
                    </div>
                  ) : null}
                  {data.travel.schengenTravelPlanNeedsHelp !== "yes" &&
                  (data.travel.schengenPurposeKey === "turistik" ||
                  data.travel.schengenInvitingType === "person" ||
                  data.travel.schengenInvitingType === "hotel") ? (
                    <>
                      {data.travel.schengenInvitingType === "person" ? (
                        <div className="sm:col-span-2">
                          <FormField
                            id="invitingPostalAddress"
                            label={t.fields.schengenInvitingPostalAddress}
                            value={data.travel.invitingPostalAddress}
                            onChange={(v) => updateField("travel", "invitingPostalAddress", v)}
                            as="textarea"
                            required
                          />
                        </div>
                      ) : null}
                      <FormField
                        id="invitingEmail"
                        label={t.fields.schengenInvitingEmail}
                        type="email"
                        value={data.travel.invitingEmail}
                        onChange={(v) => updateField("travel", "invitingEmail", v)}
                      />
                      <FormField
                        id="invitingPhone"
                        label={t.fields.schengenInvitingPhone}
                        type="tel"
                        value={data.travel.invitingPhone}
                        onChange={(v) => updateField("travel", "invitingPhone", v)}
                        required
                      />
                    </>
                  ) : null}
                  {data.travel.schengenPurposeKey !== "turistik" ? (
                    <>
                  <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {t.fields.schengenInvitingOrganizationSection}
                      <span className="text-red-500"> *</span>
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <FormField
                      id="invitingOrganizationName"
                      label={t.fields.schengenInvitingOrganizationName}
                      value={data.travel.invitingOrganizationName}
                      onChange={(v) => updateField("travel", "invitingOrganizationName", v)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <FormField
                      id="invitingOrganizationAddress"
                      label={t.fields.schengenInvitingOrganizationAddress}
                      value={data.travel.invitingOrganizationAddress}
                      onChange={(v) => updateField("travel", "invitingOrganizationAddress", v)}
                      as="textarea"
                    />
                  </div>
                  <FormField
                    id="invitingOrgContactLastName"
                    label={t.fields.schengenInvitingOrgContactLastName}
                    value={data.travel.invitingOrgContactLastName}
                    onChange={(v) => updateField("travel", "invitingOrgContactLastName", v)}
                  />
                  <FormField
                    id="invitingOrgContactFirstName"
                    label={t.fields.schengenInvitingOrgContactFirstName}
                    value={data.travel.invitingOrgContactFirstName}
                    onChange={(v) => updateField("travel", "invitingOrgContactFirstName", v)}
                  />
                  <div className="sm:col-span-2">
                    <FormField
                      id="invitingOrgContactAddress"
                      label={t.fields.schengenInvitingOrgContactAddress}
                      value={data.travel.invitingOrgContactAddress}
                      onChange={(v) => updateField("travel", "invitingOrgContactAddress", v)}
                      as="textarea"
                    />
                  </div>
                  <FormField
                    id="invitingOrgContactEmail"
                    label={t.fields.schengenInvitingOrgContactEmail}
                    type="email"
                    value={data.travel.invitingOrgContactEmail}
                    onChange={(v) => updateField("travel", "invitingOrgContactEmail", v)}
                  />
                  <FormField
                    id="invitingOrgContactPhone"
                    label={t.fields.schengenInvitingOrgContactPhone}
                    type="tel"
                    value={data.travel.invitingOrgContactPhone}
                    onChange={(v) => updateField("travel", "invitingOrgContactPhone", v)}
                  />
                  <FormField
                    id="invitingOrganizationPhone"
                    label={t.fields.schengenInvitingOrganizationPhone}
                    type="tel"
                    value={data.travel.invitingOrganizationPhone}
                    onChange={(v) => updateField("travel", "invitingOrganizationPhone", v)}
                  />
                    </>
                  ) : null}
                </>
              ) : (
                <>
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
                </>
              )}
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

          {isUsFlow && currentStepId === "additionalPointOfContact" ? (
            <UsAdditionalPointOfContactStep
              contacts={data.additionalPointOfContact.contacts}
              onContactsChange={(contacts) =>
                updateField("additionalPointOfContact", "contacts", contacts)
              }
              t={t}
            />
          ) : null}

          {isUsFlow && currentStepId === "sevis" ? (
            <UsSevisStep
              data={data.sevis}
              visaPurposeKey={activeUsVisaPurposeKey}
              onChange={(key, value) => updateField("sevis", key, value)}
              t={t}
            />
          ) : null}

          {isUsFlow && currentStepId === "crewVisa" ? (
            <UsCrewVisaStep
              data={data.crewVisa}
              onChange={(key, value) => updateField("crewVisa", key, value)}
              t={t}
            />
          ) : null}

          {currentStepId === "education" && !isUsFlow ? (
            isSchengenFlow ? (
              <div className={FORM_GRID_CLASS}>
                <SchengenTravelExpensesField
                  travelExpensesCoveredBy={data.travel.travelExpensesCoveredBy}
                  travelExpensesSponsorDetails={data.travel.travelExpensesSponsorDetails}
                  subsistenceMeans={data.travel.subsistenceMeans}
                  subsistenceMeansOther={data.travel.subsistenceMeansOther}
                  onChange={(key, value) => {
                    if (key === "travelExpensesCoveredBy") {
                      updateTravelExpensesCoveredBy(value);
                    } else {
                      updateTravelExpensesField(key, value);
                    }
                  }}
                  onToggleSubsistenceMean={handleToggleSubsistenceMean}
                  t={t}
                />
              </div>
            ) : (
              <div className={FORM_GRID_CLASS}>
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
            )
          ) : null}

          {isLast && (isUsFlow || isSchengenFlow) ? (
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
              ) : isSchengenFlow ? (
                <FormReassuranceBanner>
                  <p className="font-medium">{t.guided.submitTitle}</p>
                  <p className="mt-2">{t.guided.submitBody}</p>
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

        {completedSubmission ? (
          <SubmissionCompletePanel
            submission={completedSubmission}
            t={t}
            onEdit={handleEditCompletedSubmission}
            onDuplicate={handleDuplicateFromCompletedSubmission}
          />
        ) : null}

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between lg:mt-10">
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
                className={formButtonSecondaryClassName}
              >
                {t.nav.back}
              </button>
            ) : null}
            {isLast ? (
              <button
                type="button"
                onClick={handleSubmit}
                className={formButtonSuccessClassName}
              >
                {t.guided.submitCta}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className={formButtonPrimaryClassName}
              >
                {t.nav.next}
              </button>
            )}
          </div>
        </div>
      </div>

      <FormSaveToast visible={savedFlash} label={t.savedHint} />
    </SiteChrome>
  );
}
