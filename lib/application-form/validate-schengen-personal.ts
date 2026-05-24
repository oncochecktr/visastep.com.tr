import type { ApplicationFormData } from "./types";
import { isMinorApplicant } from "./age";

const SCHENGEN_PERSONAL_REQUIRED = [
  "firstName",
  "lastName",
  "birthDate",
  "birthPlace",
  "birthCountry",
  "gender",
  "nationality",
  "maritalStatus",
] as const;

export function validateSchengenPersonalStep(data: ApplicationFormData): string[] {
  const p = data.personal;
  const missing: string[] = SCHENGEN_PERSONAL_REQUIRED.filter((key) => !p[key].trim());
  if (p.maritalStatus === "other" && !p.maritalStatusOther.trim()) {
    missing.push("maritalStatusOther");
  }
  if (isMinorApplicant(p.birthDate)) {
    if (!p.guardianLastName.trim()) missing.push("guardianLastName");
    if (!p.guardianFirstName.trim()) missing.push("guardianFirstName");
    if (!p.guardianAddressDifferent.trim()) missing.push("guardianAddressDifferent");
    if (!p.guardianNationality.trim()) missing.push("guardianNationality");
    if (p.guardianAddressDifferent === "yes") {
      if (!p.guardianAddress.trim()) missing.push("guardianAddress");
      if (!p.guardianPhone.trim()) missing.push("guardianPhone");
      if (!p.guardianEmail.trim()) missing.push("guardianEmail");
    }
  }
  if (p.hasEuFamilyMember === "yes") {
    if (!p.euFamilyLastName.trim()) missing.push("euFamilyLastName");
    if (!p.euFamilyFirstName.trim()) missing.push("euFamilyFirstName");
    if (!p.euFamilyBirthDate.trim()) missing.push("euFamilyBirthDate");
    if (!p.euFamilyNationality.trim()) missing.push("euFamilyNationality");
    if (!p.euFamilyDocumentNumber.trim()) missing.push("euFamilyDocumentNumber");
    if (!p.euFamilyRelationship.trim()) missing.push("euFamilyRelationship");
    if (p.euFamilyRelationship === "other" && !p.euFamilyRelationshipOther.trim()) {
      missing.push("euFamilyRelationshipOther");
    }
  }
  return missing;
}
