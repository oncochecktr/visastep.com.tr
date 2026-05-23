import { isCompleteDateMask } from "./date-mask";
import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

/** ABD Pasaport adımı — zorunlu ve koşullu alanlar. */
export function validateUsPassportStep(data: ApplicationFormData): string[] {
  const p = data.passport;
  const missing: string[] = [];

  const always: (keyof typeof p)[] = [
    "passportType",
    "passportNumber",
    "issuingAuthority",
    "issueCity",
    "issueCountryRegion",
    "issueDate",
    "expiryDate",
    "hasLostOrStolenPassport",
  ];

  for (const key of always) {
    if (key === "issueDate" || key === "expiryDate") {
      if (!isCompleteDateMask(p[key])) missing.push(key);
      continue;
    }
    if (blank(p[key])) missing.push(key);
  }

  if (p.hasLostOrStolenPassport === "yes") {
    if (blank(p.lostPassportNumber)) missing.push("lostPassportNumber");
    if (blank(p.lostPassportIssuingCountry)) missing.push("lostPassportIssuingCountry");
    if (blank(p.lostPassportExplanation)) missing.push("lostPassportExplanation");
  }

  return missing;
}
