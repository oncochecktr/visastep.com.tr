import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

/** ABD Önceki ABD Seyahati adımı (DS-160). */
export function validateUsPreviousTravelStep(data: ApplicationFormData): string[] {
  const p = data.previousUsTravel;
  const missing: string[] = [];

  if (blank(p.everBeenInUs)) missing.push("everBeenInUs");
  if (blank(p.everIssuedUsVisa)) missing.push("everIssuedUsVisa");
  if (blank(p.everRefused)) missing.push("everRefused");
  if (blank(p.immigrantPetition)) missing.push("immigrantPetition");

  if (p.everBeenInUs === "yes") {
    if (blank(p.usDriversLicense)) missing.push("usDriversLicense");
    const validVisit = p.usVisits.some(
      (v) => v.dateArrived.trim() && v.lengthOfStay.trim() && v.lengthOfStayUnit.trim(),
    );
    if (!validVisit) missing.push("usVisits");
  }

  if (p.everIssuedUsVisa === "yes") {
    if (blank(p.lastVisaIssueDate)) missing.push("lastVisaIssueDate");
    if (p.visaNumberUnknown !== "yes" && blank(p.visaNumber)) missing.push("visaNumber");
    if (blank(p.applyingSameVisaType)) missing.push("applyingSameVisaType");
    if (blank(p.applyingSameCountryLocation)) missing.push("applyingSameCountryLocation");
    if (blank(p.tenPrinted)) missing.push("tenPrinted");
    if (blank(p.visaLostOrStolen)) missing.push("visaLostOrStolen");
    if (p.visaLostOrStolen === "yes") {
      if (blank(p.visaLostOrStolenYear)) missing.push("visaLostOrStolenYear");
      if (blank(p.visaLostOrStolenExplain)) missing.push("visaLostOrStolenExplain");
    }
    if (blank(p.visaCancelledOrRevoked)) missing.push("visaCancelledOrRevoked");
    if (p.visaCancelledOrRevoked === "yes" && blank(p.visaCancelledOrRevokedExplain)) {
      missing.push("visaCancelledOrRevokedExplain");
    }
  }

  if (p.everRefused === "yes" && blank(p.refusedExplain)) {
    missing.push("refusedExplain");
  }

  if (p.immigrantPetition === "yes" && blank(p.immigrantPetitionExplain)) {
    missing.push("immigrantPetitionExplain");
  }

  return missing;
}
