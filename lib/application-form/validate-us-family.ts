import {
  isFormerSpouseComplete,
  needsCurrentSpouse,
  needsFormerSpouse,
  parseFormerSpouseCount,
} from "./family-spouse";
import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

function parentFieldMissing(
  value: string,
  doesNotKnow: string,
  key: string,
  missing: string[],
): void {
  if (doesNotKnow !== "yes" && blank(value)) missing.push(key);
}

/** ABD Aile adımı (DS-160 — ebeveynler ve yakın akraba). */
export function validateUsFamilyStep(data: ApplicationFormData): string[] {
  const f = data.family;
  const missing: string[] = [];

  parentFieldMissing(f.fatherSurname, f.fatherSurnameDoesNotKnow, "fatherSurname", missing);
  parentFieldMissing(f.fatherGivenNames, f.fatherGivenNamesDoesNotKnow, "fatherGivenNames", missing);
  parentFieldMissing(f.fatherBirthDate, f.fatherBirthDateDoesNotKnow, "fatherBirthDate", missing);
  if (blank(f.fatherInUs)) missing.push("fatherInUs");

  parentFieldMissing(f.motherSurname, f.motherSurnameDoesNotKnow, "motherSurname", missing);
  parentFieldMissing(f.motherGivenNames, f.motherGivenNamesDoesNotKnow, "motherGivenNames", missing);
  parentFieldMissing(f.motherBirthDate, f.motherBirthDateDoesNotKnow, "motherBirthDate", missing);
  if (blank(f.motherInUs)) missing.push("motherInUs");
  if (f.motherInUs === "yes" && blank(f.motherStatus)) missing.push("motherStatus");

  if (blank(f.immediateRelativesInUs)) missing.push("immediateRelativesInUs");

  if (f.immediateRelativesInUs === "yes") {
    const valid = f.immediateRelatives.some(
      (r) =>
        r.surname.trim() &&
        r.givenNames.trim() &&
        r.relationship.trim() &&
        r.statusInUs.trim(),
    );
    if (!valid) missing.push("immediateRelatives");
  }

  if (blank(f.otherRelativesInUs)) missing.push("otherRelativesInUs");

  const marital = data.personal.maritalStatus;

  if (needsCurrentSpouse(marital)) {
    if (blank(f.spouseSurname)) missing.push("spouseSurname");
    if (blank(f.spouseGivenNames)) missing.push("spouseGivenNames");
    if (blank(f.spouseBirthDate)) missing.push("spouseBirthDate");
    if (blank(f.spouseNationality)) missing.push("spouseNationality");
    if (f.spouseBirthCityDoesNotKnow !== "yes" && blank(f.spouseBirthCity)) {
      missing.push("spouseBirthCity");
    }
    if (blank(f.spouseBirthCountry)) missing.push("spouseBirthCountry");
    if (blank(f.spouseAddressType)) missing.push("spouseAddressType");
  }

  if (needsFormerSpouse(marital)) {
    if (blank(f.numberOfFormerSpouses)) missing.push("numberOfFormerSpouses");
    const count = parseFormerSpouseCount(f.numberOfFormerSpouses);
    const slice = f.formerSpouses.slice(0, count);
    if (slice.length < count || !slice.every(isFormerSpouseComplete)) {
      missing.push("formerSpouses");
    }
  }

  return missing;
}
