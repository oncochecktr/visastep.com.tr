import type { ApplicationFormData } from "./types";
import { validateSimpleAddressStep } from "./validate-simple-address";

export function validateSchengenAddressStep(data: ApplicationFormData): string[] {
  const missing = validateSimpleAddressStep(data);
  const p = data.personal;

  if (!p.residesOutsideNationalityCountry.trim()) {
    missing.push("residesOutsideNationalityCountry");
  }
  if (p.residesOutsideNationalityCountry === "yes") {
    if (!p.residencePermitDocument.trim()) missing.push("residencePermitDocument");
    if (!p.residencePermitNumber.trim()) missing.push("residencePermitNumber");
    if (!p.residencePermitValidUntil.trim()) missing.push("residencePermitValidUntil");
  }

  return missing;
}
