import type { FormFlow } from "./flow";
import type { ApplicationFormData } from "./types";

function isBlankValue(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return !value.trim();
  return false;
}

function isBlankRecord(record: Record<string, unknown>): boolean {
  return Object.values(record).every((v) => {
    if (Array.isArray(v)) return v.length === 0 || v.every((item) => isBlankValue(item));
    return isBlankValue(v);
  });
}

function pruneArray(arr: unknown[]): unknown[] | undefined {
  const pruned = arr
    .map((item) => {
      if (typeof item === "string") return item.trim() ? item : undefined;
      if (item && typeof item === "object" && !Array.isArray(item)) {
        const cleaned = deepOmitEmpty(item as Record<string, unknown>);
        return cleaned;
      }
      return item;
    })
    .filter((item) => item !== undefined);

  const withoutBlankObjects = pruned.filter((item) => {
    if (item && typeof item === "object" && !Array.isArray(item)) {
      return !isBlankRecord(item as Record<string, unknown>);
    }
    return true;
  });

  return withoutBlankObjects.length > 0 ? withoutBlankObjects : undefined;
}

function deepOmitEmpty(input: Record<string, unknown>): Record<string, unknown> | undefined {
  const out: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(input)) {
    if (Array.isArray(value)) {
      const pruned = pruneArray(value);
      if (pruned !== undefined) out[key] = pruned;
      continue;
    }
    if (value && typeof value === "object") {
      const nested = deepOmitEmpty(value as Record<string, unknown>);
      if (nested !== undefined) out[key] = nested;
      continue;
    }
    if (!isBlankValue(value)) out[key] = value;
  }

  return Object.keys(out).length > 0 ? out : undefined;
}

function applyUsConditionalRules(applicant: Record<string, unknown>): void {
  const profession = applicant.profession as Record<string, unknown> | undefined;
  if (profession) {
    if (profession.previouslyEmployed === "no") delete profession.previousEmployers;
    if (profession.attendedSecondaryPlus === "no") delete profession.institutions;
    if (profession.traveledLastFiveYears === "no") delete profession.travelCountries;
    if (profession.belongedToOrganization === "no") delete profession.organizations;
    if (profession.belongsToClanOrTribe === "no") delete profession.clanOrTribeName;
    if (profession.servedInMilitary === "no") {
      delete profession.militaryCountry;
      delete profession.militaryBranch;
      delete profession.militaryRank;
      delete profession.militarySpecialty;
      delete profession.militaryDateFrom;
      delete profession.militaryDateTo;
    }
    if (profession.specializedSkills === "no") delete profession.specializedSkillsExplain;
    if (profession.paramilitaryInvolvement === "no") delete profession.paramilitaryExplain;
  }

  const travelCompanions = applicant.travelCompanions as Record<string, unknown> | undefined;
  if (travelCompanions) {
    if (travelCompanions.othersTraveling === "no") {
      delete travelCompanions.companions;
      delete travelCompanions.groupName;
    }
    if (travelCompanions.travelingAsGroup === "no") delete travelCompanions.groupName;
  }

  const previousUsTravel = applicant.previousUsTravel as Record<string, unknown> | undefined;
  if (previousUsTravel?.everBeenInUs === "no") delete previousUsTravel.usVisits;

  const security = applicant.securityBackground as Record<string, unknown> | undefined;
  if (security) {
    for (const key of Object.keys(security)) {
      if (key.endsWith("Explain") && isBlankValue(security[key])) {
        delete security[key];
      }
    }
  }

  const address = applicant.address as Record<string, unknown> | undefined;
  if (address?.socialMediaAccounts && Array.isArray(address.socialMediaAccounts)) {
    if ((address.socialMediaAccounts as unknown[]).length > 0) {
      delete address.socialMediaPlatform;
    }
  }
}

const US_EXPORT_SECTIONS = [
  "personal",
  "passport",
  "address",
  "profession",
  "travel",
  "travelCompanions",
  "previousUsTravel",
  "usContact",
  "family",
  "securityBackground",
] as const;

const SCHENGEN_EXPORT_SECTIONS = [
  "personal",
  "passport",
  "address",
  "profession",
  "travel",
  "education",
] as const;

function pickSections(
  data: ApplicationFormData,
  sections: readonly (keyof ApplicationFormData)[],
): Record<string, unknown> {
  const picked: Record<string, unknown> = {};
  for (const key of sections) {
    picked[key] = structuredClone(data[key]) as unknown;
  }
  return picked;
}

export function sanitizeApplicantForExport(
  data: ApplicationFormData,
  flow: FormFlow,
): Record<string, unknown> {
  let raw: Record<string, unknown>;

  if (flow === "us") {
    raw = pickSections(data, US_EXPORT_SECTIONS);
    applyUsConditionalRules(raw);
  } else if (flow === "schengen") {
    raw = pickSections(data, SCHENGEN_EXPORT_SECTIONS);
  } else {
    raw = structuredClone(data) as unknown as Record<string, unknown>;
  }

  const sanitized = deepOmitEmpty(raw);
  return sanitized ?? {};
}
