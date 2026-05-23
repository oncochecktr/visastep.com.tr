import { isCompleteDateMask } from "./date-mask";
import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

/** ABD Kişisel Bilgiler — zorunlu ve koşullu alanlar. */
export function validateUsPersonalStep(data: ApplicationFormData): string[] {
  const p = data.personal;
  const missing: string[] = [];

  const always: (keyof typeof p)[] = [
    "visaApplicationLocation",
    "firstName",
    "lastName",
    "fullNameNativeAlphabet",
    "gender",
    "maritalStatus",
    "birthDate",
    "birthPlace",
    "birthCountry",
    "nationality",
    "hasOtherNationality",
    "permanentResidentElsewhere",
    "nationalIdNumber",
  ];

  for (const key of always) {
    if (key === "birthDate") {
      if (!isCompleteDateMask(p.birthDate)) missing.push("birthDate");
      continue;
    }
    if (blank(p[key])) missing.push(key);
  }

  if (p.hasOtherNationality === "yes") {
    if (blank(p.otherNationalityHasPassport)) missing.push("otherNationalityHasPassport");
    if (p.otherNationalityHasPassport === "yes" && blank(p.otherNationalityPassportNumber)) {
      missing.push("otherNationalityPassportNumber");
    }
  }

  if (p.permanentResidentElsewhere === "yes" && blank(p.permanentResidentCountry)) {
    missing.push("permanentResidentCountry");
  }

  return missing;
}
