import { dateMaskFromParts, normalizeStoredDate } from "./date-mask";
import { emptyApplicationForm } from "./defaults";
import type { FormFlow } from "./flow";
import {
  emptySocialMediaAccount,
  normalizeSocialMediaAccounts,
  type SocialMediaAccount,
} from "./social-media-account";
import { normalizeAdditionalPointsOfContact } from "./additional-point-of-contact";
import { normalizeUsVisaPurpose } from "@/lib/locales/us-visa-purposes";
import { normalizeCompanions } from "./travel-companion";
import { formerSpouseFromLegacy, normalizeFormerSpouses } from "./former-spouse";
import { normalizeInstitutionAttendances } from "./institution-attendance";
import { normalizeLanguages } from "./language-entry";
import { normalizeOrganizations } from "./organization-entry";
import { normalizePreviousEmployers } from "./previous-employer";
import { normalizeTravelCountries } from "./travel-country-entry";
import { normalizeImmediateRelatives } from "./immediate-relative";
import { normalizeUsVisits } from "./us-visit";
import type {
  AddressInfo,
  FamilyInfo,
  PreviousUsTravelInfo,
  ProfessionInfo,
  TravelCompanionsInfo,
  TravelInfo,
} from "./types";
import {
  APPLICATION_FORM_VERSION,
  type ApplicationFormData,
  type ApplicationFormDraft,
  type FormStepId,
} from "./types";

export const APPLICATION_STORAGE_KEY = "visastep-application-draft-v1";

export function draftStorageKey(flow: FormFlow): string {
  if (flow === "us") return "visastep-application-draft-v1-abd";
  if (flow === "schengen") return "visastep-application-draft-v1-schengen";
  return APPLICATION_STORAGE_KEY;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function mergeSection<T extends Record<string, string>>(defaults: T, saved: unknown): T {
  if (!isRecord(saved)) return defaults;
  const next = { ...defaults };
  for (const key of Object.keys(defaults)) {
    const val = saved[key];
    if (typeof val === "string") (next as Record<string, string>)[key] = val;
  }
  return next;
}

function parseSocialAccounts(saved: unknown): SocialMediaAccount[] | undefined {
  if (!Array.isArray(saved)) return undefined;
  const rows: SocialMediaAccount[] = [];
  for (const item of saved) {
    if (!isRecord(item)) continue;
    rows.push({
      platform: typeof item.platform === "string" ? item.platform : "",
      identifier: typeof item.identifier === "string" ? item.identifier : "",
    });
  }
  return rows.length ? rows : undefined;
}

function mergeProfession(defaults: ProfessionInfo, saved: unknown): ProfessionInfo {
  const next = { ...defaults };
  if (isRecord(saved)) {
    for (const key of Object.keys(defaults) as (keyof ProfessionInfo)[]) {
      if (
        key === "previousEmployers" ||
        key === "institutions" ||
        key === "languages" ||
        key === "travelCountries" ||
        key === "organizations"
      ) {
        continue;
      }
      const val = saved[key];
      if (typeof val === "string") next[key] = val;
    }
  }
  next.previousEmployers = normalizePreviousEmployers(
    isRecord(saved) ? saved.previousEmployers : undefined,
  ).map((e) => ({
    ...e,
    dateFrom: normalizeStoredDate(e.dateFrom),
    dateTo: normalizeStoredDate(e.dateTo),
  }));
  next.institutions = normalizeInstitutionAttendances(
    isRecord(saved) ? saved.institutions : undefined,
  ).map((e) => ({
    ...e,
    dateFrom: normalizeStoredDate(e.dateFrom),
    dateTo: normalizeStoredDate(e.dateTo),
  }));
  next.employmentStartDate = normalizeStoredDate(next.employmentStartDate);
  next.languages = normalizeLanguages(isRecord(saved) ? saved.languages : undefined);
  next.travelCountries = normalizeTravelCountries(
    isRecord(saved) ? saved.travelCountries : undefined,
  );
  next.organizations = normalizeOrganizations(isRecord(saved) ? saved.organizations : undefined);
  next.militaryDateFrom = normalizeStoredDate(next.militaryDateFrom);
  next.militaryDateTo = normalizeStoredDate(next.militaryDateTo);
  return next;
}

function mergeFamily(defaults: FamilyInfo, saved: unknown): FamilyInfo {
  const next = { ...defaults };
  if (!isRecord(saved)) return next;
  for (const key of Object.keys(defaults) as (keyof FamilyInfo)[]) {
    if (key === "immediateRelatives" || key === "formerSpouses") continue;
    const val = saved[key];
    if (typeof val === "string") next[key] = val;
  }
  next.immediateRelatives = normalizeImmediateRelatives(saved.immediateRelatives);
  const legacyFormer = isRecord(saved) ? formerSpouseFromLegacy(saved) : null;
  next.formerSpouses = legacyFormer ?? normalizeFormerSpouses(saved.formerSpouses);
  next.formerSpouses = next.formerSpouses.map((s) => ({
    ...s,
    birthDate: normalizeStoredDate(s.birthDate),
    marriageDate: normalizeStoredDate(s.marriageDate),
    marriageEndDate: normalizeStoredDate(s.marriageEndDate),
  }));
  if (!next.numberOfFormerSpouses && next.formerSpouses.length) {
    next.numberOfFormerSpouses = String(next.formerSpouses.length);
  }
  next.fatherBirthDate = normalizeStoredDate(next.fatherBirthDate);
  next.motherBirthDate = normalizeStoredDate(next.motherBirthDate);
  next.spouseBirthDate = normalizeStoredDate(next.spouseBirthDate);
  return next;
}

function mergePreviousUsTravel(defaults: PreviousUsTravelInfo, saved: unknown): PreviousUsTravelInfo {
  const next = { ...defaults };
  if (!isRecord(saved)) return next;
  for (const key of Object.keys(defaults) as (keyof PreviousUsTravelInfo)[]) {
    if (key === "usVisits") continue;
    const val = saved[key];
    if (typeof val === "string") next[key] = val;
  }
  next.usVisits = normalizeUsVisits(saved.usVisits).map((v) => ({
    ...v,
    dateArrived: normalizeStoredDate(v.dateArrived),
  }));
  next.lastVisaIssueDate = normalizeStoredDate(next.lastVisaIssueDate);
  return next;
}

function mergeTravelCompanions(defaults: TravelCompanionsInfo, saved: unknown): TravelCompanionsInfo {
  const next = { ...defaults };
  if (!isRecord(saved)) return next;
  for (const key of Object.keys(defaults) as (keyof TravelCompanionsInfo)[]) {
    if (key === "companions") continue;
    const val = saved[key];
    if (typeof val === "string") next[key] = val;
  }
  next.companions = normalizeCompanions(saved.companions);
  return next;
}

function mergeTravel(defaults: TravelInfo, saved: unknown): TravelInfo {
  const next = { ...defaults };
  if (!isRecord(saved)) return next;
  for (const key of Object.keys(defaults) as (keyof TravelInfo)[]) {
    if (key === "visitLocations") continue;
    const val = saved[key];
    if (typeof val === "string") next[key] = val;
  }
  if (Array.isArray(saved.visitLocations)) {
    const locations = saved.visitLocations.filter((x): x is string => typeof x === "string");
    next.visitLocations = locations.length ? locations : [""];
  }

  if (isRecord(saved)) {
    if (!next.arrivalDate && typeof saved.arrivalDay === "string") {
      next.arrivalDate = dateMaskFromParts(
        saved.arrivalDay,
        typeof saved.arrivalMonth === "string" ? saved.arrivalMonth : "",
        typeof saved.arrivalYear === "string" ? saved.arrivalYear : "",
      );
    }
    if (!next.itineraryArrivalDate && typeof saved.itineraryArrivalDay === "string") {
      next.itineraryArrivalDate = dateMaskFromParts(
        saved.itineraryArrivalDay,
        typeof saved.itineraryArrivalMonth === "string" ? saved.itineraryArrivalMonth : "",
        typeof saved.itineraryArrivalYear === "string" ? saved.itineraryArrivalYear : "",
      );
    }
    if (!next.itineraryDepartureDate && typeof saved.itineraryDepartureDay === "string") {
      next.itineraryDepartureDate = dateMaskFromParts(
        saved.itineraryDepartureDay,
        typeof saved.itineraryDepartureMonth === "string" ? saved.itineraryDepartureMonth : "",
        typeof saved.itineraryDepartureYear === "string" ? saved.itineraryDepartureYear : "",
      );
    }
  }

  next.arrivalDate = normalizeStoredDate(next.arrivalDate);
  next.departureDate = normalizeStoredDate(next.departureDate);
  next.itineraryArrivalDate = normalizeStoredDate(next.itineraryArrivalDate);
  next.itineraryDepartureDate = normalizeStoredDate(next.itineraryDepartureDate);

  if (next.usVisaPurposeKey.trim() && !normalizeUsVisaPurpose(next.usVisaPurposeKey)) {
    next.usVisaPurposeKey = "";
    next.usVisaPurposeOther = "";
  }

  return next;
}

function mergeAddress(defaults: AddressInfo, saved: unknown): AddressInfo {
  const next = { ...defaults };
  if (isRecord(saved)) {
    for (const key of Object.keys(defaults) as (keyof AddressInfo)[]) {
      if (key === "socialMediaAccounts") continue;
      const val = saved[key];
      if (typeof val === "string") next[key] = val;
    }
  }
  const legacyPlatform =
    isRecord(saved) && typeof saved.socialMediaPlatform === "string"
      ? saved.socialMediaPlatform
      : next.socialMediaPlatform;
  const accounts = normalizeSocialMediaAccounts(
    isRecord(saved) ? parseSocialAccounts(saved.socialMediaAccounts) : undefined,
    legacyPlatform,
  );
  return {
    ...next,
    socialMediaAccounts: accounts.length ? accounts : [emptySocialMediaAccount()],
  };
}

export function mergeData(saved: unknown): ApplicationFormData {
  const base = emptyApplicationForm();
  if (!isRecord(saved)) return base;
  return {
    personal: (() => {
      const personal = mergeSection(base.personal, saved.personal);
      return { ...personal, birthDate: normalizeStoredDate(personal.birthDate) };
    })(),
    passport: (() => {
      const passport = mergeSection(base.passport, saved.passport);
      return {
        ...passport,
        issueDate: normalizeStoredDate(passport.issueDate),
        expiryDate: normalizeStoredDate(passport.expiryDate),
      };
    })(),
    address: mergeAddress(base.address, saved.address),
    profession: mergeProfession(base.profession, saved.profession),
    travel: mergeTravel(base.travel, saved.travel),
    education: mergeSection(base.education, saved.education),
    travelCompanions: mergeTravelCompanions(base.travelCompanions, saved.travelCompanions),
    previousUsTravel: mergePreviousUsTravel(base.previousUsTravel, saved.previousUsTravel),
    usContact: mergeSection(base.usContact, saved.usContact),
    family: mergeFamily(base.family, saved.family),
    additionalPointOfContact: {
      contacts: normalizeAdditionalPointsOfContact(
        isRecord(saved.additionalPointOfContact) &&
          Array.isArray((saved.additionalPointOfContact as Record<string, unknown>).contacts)
          ? (saved.additionalPointOfContact as Record<string, unknown>).contacts
          : undefined,
      ),
    },
    sevis: mergeSection(base.sevis, saved.sevis),
    crewVisa: mergeSection(base.crewVisa, saved.crewVisa),
    securityBackground: mergeSection(base.securityBackground, saved.securityBackground),
  };
}

export function loadDraft(storageKey = APPLICATION_STORAGE_KEY): ApplicationFormDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== APPLICATION_FORM_VERSION) return null;
    const currentStep = typeof parsed.currentStep === "number" ? parsed.currentStep : 0;
    return {
      version: APPLICATION_FORM_VERSION,
      currentStep: Math.min(Math.max(0, currentStep), 20),
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
      data: mergeData(parsed.data),
    };
  } catch {
    return null;
  }
}

export function saveDraft(draft: ApplicationFormDraft, storageKey = APPLICATION_STORAGE_KEY): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify({ ...draft, updatedAt: new Date().toISOString() }),
    );
  } catch {
    /* quota / private mode */
  }
}

export function clearDraft(storageKey = APPLICATION_STORAGE_KEY): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    /* ignore */
  }
}

export function stepIndex(stepId: FormStepId): number {
  const ids: FormStepId[] = ["personal", "passport", "address", "profession", "travel", "education"];
  return ids.indexOf(stepId);
}
