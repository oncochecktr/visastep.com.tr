import { isCompleteDateMask } from "./date-mask";
import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

/** ABD Seyahat (Travel) adımı. */
export function validateUsTravelStep(data: ApplicationFormData): string[] {
  const t = data.travel;
  const missing: string[] = [];

  if (blank(t.usVisaPurposeKey)) missing.push("usVisaPurposeKey");

  if (blank(t.specificTravelPlans)) {
    missing.push("specificTravelPlans");
    return missing;
  }

  if (blank(t.tripPayer)) missing.push("tripPayer");

  if (t.tripPayer === "O") {
    if (blank(t.tripPayerOtherSurname)) missing.push("tripPayerOtherSurname");
    if (blank(t.tripPayerOtherGivenNames)) missing.push("tripPayerOtherGivenNames");
    if (blank(t.tripPayerOtherPhone)) missing.push("tripPayerOtherPhone");
    if (t.tripPayerOtherEmailDoesNotApply !== "yes" && blank(t.tripPayerOtherEmail)) {
      missing.push("tripPayerOtherEmail");
    }
    if (blank(t.tripPayerOtherRelationship)) missing.push("tripPayerOtherRelationship");
    if (blank(t.tripPayerAddressSameAsHome)) missing.push("tripPayerAddressSameAsHome");
    if (t.tripPayerAddressSameAsHome === "no") {
      if (blank(t.tripPayerAddressStreet1)) missing.push("tripPayerAddressStreet1");
      if (blank(t.tripPayerAddressCity)) missing.push("tripPayerAddressCity");
      if (blank(t.tripPayerAddressCountry)) missing.push("tripPayerAddressCountry");
      if (t.tripPayerAddressStateDoesNotApply !== "yes" && blank(t.tripPayerAddressState)) {
        missing.push("tripPayerAddressState");
      }
      if (t.tripPayerAddressPostalDoesNotApply !== "yes" && blank(t.tripPayerAddressPostalCode)) {
        missing.push("tripPayerAddressPostalCode");
      }
    }
  }

  if (t.specificTravelPlans === "yes") {
    if (!isCompleteDateMask(t.itineraryArrivalDate)) missing.push("itineraryArrivalDate");
    if (blank(t.itineraryArrivalCity)) missing.push("itineraryArrivalCity");
    if (!isCompleteDateMask(t.itineraryDepartureDate)) missing.push("itineraryDepartureDate");
    if (blank(t.itineraryDepartureCity)) missing.push("itineraryDepartureCity");
    if (!t.visitLocations.some((loc) => loc.trim().length > 0)) missing.push("visitLocations");
    return missing;
  }

  if (!isCompleteDateMask(t.arrivalDate)) missing.push("arrivalDate");
  if (blank(t.lengthOfStay)) missing.push("lengthOfStay");
  if (blank(t.lengthOfStayUnit)) missing.push("lengthOfStayUnit");
  if (blank(t.usStayStreet1)) missing.push("usStayStreet1");
  if (blank(t.usStayCity)) missing.push("usStayCity");
  if (blank(t.usStayState)) missing.push("usStayState");

  return missing;
}
