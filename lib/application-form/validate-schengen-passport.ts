import type { ApplicationFormData } from "./types";

const SCHENGEN_PASSPORT_REQUIRED = ["tcKimlikNo", "passportType", "passportNumber", "expiryDate"] as const;

export function validateSchengenPassportStep(data: ApplicationFormData): string[] {
  const p = data.passport;
  const missing: string[] = SCHENGEN_PASSPORT_REQUIRED.filter((key) => !p[key].trim());
  if (p.passportType === "other" && !p.passportTypeOther.trim()) {
    missing.push("passportTypeOther");
  }
  return missing;
}
