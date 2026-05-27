import type { FamilyReunificationCountryPack } from "./types";
import germanySpouse from "./germany-spouse-reunification.json";
import netherlandsSpouse from "./netherlands-spouse-reunification.json";

/** Ülke kodu → eş birleşimi paketi (yalnızca yüklenen ülkeler) */
export const familyReunificationPacks: Partial<Record<string, FamilyReunificationCountryPack>> = {
  de: germanySpouse as FamilyReunificationCountryPack,
  nl: netherlandsSpouse as FamilyReunificationCountryPack,
};

export function getFamilyReunificationPack(
  countryCode: string,
): FamilyReunificationCountryPack | null {
  return familyReunificationPacks[countryCode] ?? null;
}

export type {
  FamilyReunificationCountryPack,
  FamilyReunificationDoc,
  FamilyReunificationConditionalDocs,
} from "./types";
