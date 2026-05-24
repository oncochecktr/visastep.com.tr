import { isUsCrewVisaPurpose } from "@/lib/locales/us-visa-purposes";
import type { ApplicationFormData } from "./types";

function blank(s: string): boolean {
  return !s.trim();
}

export function validateUsCrewVisaStep(data: ApplicationFormData): string[] {
  if (!isUsCrewVisaPurpose(data.travel.usVisaPurposeKey)) return [];

  const c = data.crewVisa;
  const missing: string[] = [];

  if (blank(c.jobTitle)) missing.push("jobTitle");
  if (blank(c.ownerCompanyName)) missing.push("ownerCompanyName");
  if (blank(c.ownerCompanyPhone)) missing.push("ownerCompanyPhone");
  if (blank(c.usedRecruitingAgency)) missing.push("usedRecruitingAgency");
  if (blank(c.servingSeagoingVessel)) missing.push("servingSeagoingVessel");

  if (c.usedRecruitingAgency === "yes") {
    if (blank(c.agencyName)) missing.push("agencyName");
    if (blank(c.agencyContactSurname)) missing.push("agencyContactSurname");
    if (blank(c.agencyContactGivenNames)) missing.push("agencyContactGivenNames");
    if (blank(c.agencyStreet1)) missing.push("agencyStreet1");
    if (blank(c.agencyCity)) missing.push("agencyCity");
    if (blank(c.agencyCountry)) missing.push("agencyCountry");
    if (c.agencyStateDoesNotApply !== "yes" && blank(c.agencyState)) missing.push("agencyState");
    if (c.agencyPostalDoesNotApply !== "yes" && blank(c.agencyPostalCode)) {
      missing.push("agencyPostalCode");
    }
    if (blank(c.agencyPhone)) missing.push("agencyPhone");
  }

  if (c.servingSeagoingVessel === "yes") {
    if (blank(c.vesselName)) missing.push("vesselName");
    if (blank(c.vesselIdentificationNumber)) missing.push("vesselIdentificationNumber");
  }

  return missing;
}
