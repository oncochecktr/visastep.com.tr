import type { FormerSpouseEntry } from "./former-spouse";
import { emptyFormerSpouse } from "./former-spouse";
import type { FamilyInfo } from "./types";

/** Mevcut / vefat etmiş eş alanlarını temizler. */
export function emptyCurrentSpouseFields(): Pick<
  FamilyInfo,
  | "spouseSurname"
  | "spouseGivenNames"
  | "spouseBirthDate"
  | "spouseNationality"
  | "spouseBirthCity"
  | "spouseBirthCityDoesNotKnow"
  | "spouseBirthCountry"
  | "spouseAddressType"
> {
  return {
    spouseSurname: "",
    spouseGivenNames: "",
    spouseBirthDate: "",
    spouseNationality: "",
    spouseBirthCity: "",
    spouseBirthCityDoesNotKnow: "",
    spouseBirthCountry: "",
    spouseAddressType: "",
  };
}

/** Eski eş (boşanmış) alanlarını temizler. */
export function emptyFormerSpouseFields(): Pick<
  FamilyInfo,
  "numberOfFormerSpouses" | "formerSpouses"
> {
  return {
    numberOfFormerSpouses: "1",
    formerSpouses: [emptyFormerSpouse()],
  };
}

export function needsCurrentSpouse(maritalStatus: string): boolean {
  return maritalStatus === "married" || maritalStatus === "separated" || maritalStatus === "widowed";
}

export function needsFormerSpouse(maritalStatus: string): boolean {
  return maritalStatus === "divorced";
}

export function parseFormerSpouseCount(value: string): number {
  const n = parseInt(value, 10);
  if (Number.isNaN(n) || n < 1) return 1;
  return Math.min(n, 5);
}

export function isFormerSpouseComplete(entry: FormerSpouseEntry): boolean {
  return Boolean(
    entry.surname.trim() &&
      entry.givenNames.trim() &&
      entry.birthDate.trim() &&
      entry.nationality.trim() &&
      entry.birthCountry.trim() &&
      (entry.birthCityDoesNotKnow === "yes" || entry.birthCity.trim()) &&
      entry.marriageDate.trim() &&
      entry.marriageEndDate.trim() &&
      entry.marriageEndHow.trim() &&
      entry.marriageEndCountry.trim(),
  );
}
