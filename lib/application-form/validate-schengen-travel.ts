import type { ApplicationFormData } from "./types";

const TRAVEL_REQUIRED = [
  "schengenPurposeKey",
  "mainDestinationMemberState",
  "firstEntryMemberState",
  "requestedEntries",
  "arrivalDate",
  "departureDate",
  "schengenFingerprintsTakenBefore",
  "finalDestinationEntryPermitRequired",
] as const;

function schengenInvitingType(data: ApplicationFormData): string {
  if (data.travel.schengenPurposeKey === "turistik") return "hotel";
  return data.travel.schengenInvitingType;
}

const DATE_KEYS = ["arrivalDate", "departureDate"] as const;

export function validateSchengenTravelStep(data: ApplicationFormData): string[] {
  const t = data.travel;
  const needsHelp = t.schengenTravelPlanNeedsHelp === "yes";
  const isTuristik = t.schengenPurposeKey === "turistik";
  const invitingType = schengenInvitingType(data);
  const missing: string[] = [];

  if (!t.schengenTravelPlanNeedsHelp.trim()) {
    missing.push("schengenTravelPlanNeedsHelp");
  }

  for (const key of TRAVEL_REQUIRED) {
    if (needsHelp && (DATE_KEYS as readonly string[]).includes(key)) continue;
    if (!t[key].trim()) missing.push(key);
  }

  if (t.schengenPurposeKey === "diger" && !t.schengenPurposeOther.trim()) {
    missing.push("schengenPurposeOther");
  }

  if (!isTuristik && !needsHelp && !t.schengenInvitingType.trim()) {
    missing.push("schengenInvitingType");
  }

  if (t.finalDestinationEntryPermitRequired === "yes") {
    if (!t.finalDestinationEntryPermitIssuedBy.trim()) {
      missing.push("finalDestinationEntryPermitIssuedBy");
    }
    if (!t.finalDestinationEntryPermitValidFrom.trim()) {
      missing.push("finalDestinationEntryPermitValidFrom");
    }
    if (!t.finalDestinationEntryPermitValidUntil.trim()) {
      missing.push("finalDestinationEntryPermitValidUntil");
    }
  }

  if (!needsHelp) {
    if (invitingType === "person") {
      if (!t.invitingPersonLastName.trim()) missing.push("invitingPersonLastName");
      if (!t.invitingPersonFirstName.trim()) missing.push("invitingPersonFirstName");
    } else if (invitingType === "hotel") {
      if (!t.invitingHotelOrAccommodation.trim()) missing.push("invitingHotelOrAccommodation");
    }

    if (invitingType === "person") {
      if (!t.invitingPostalAddress.trim()) missing.push("invitingPostalAddress");
      if (!t.invitingPhone.trim()) missing.push("invitingPhone");
    } else if (invitingType === "hotel") {
      if (!t.invitingPhone.trim()) missing.push("invitingPhone");
    }
  }

  if (!isTuristik) {
    const hasOrganizationInvite = t.invitingOrganizationName.trim().length > 0;
    if (hasOrganizationInvite && !t.invitingOrganizationAddress.trim()) {
      missing.push("invitingOrganizationAddress");
    }
  }

  return missing;
}
