import type { FamilyReunificationCountryPack } from "./types";
import austriaSpouse from "./austria-spouse-reunification.json";
import switzerlandSpouse from "./switzerland-spouse-reunification.json";
import belgiumSpouse from "./belgium-spouse-reunification.json";
import franceSpouse from "./france-spouse-reunification.json";
import germanySpouse from "./germany-spouse-reunification.json";
import netherlandsSpouse from "./netherlands-spouse-reunification.json";

/** Ülke kodu → eş birleşimi paketi (yalnızca yüklenen ülkeler) */
export const familyReunificationPacks: Partial<Record<string, FamilyReunificationCountryPack>> = {
  de: germanySpouse as FamilyReunificationCountryPack,
  nl: netherlandsSpouse as FamilyReunificationCountryPack,
  fr: franceSpouse as FamilyReunificationCountryPack,
  be: belgiumSpouse as FamilyReunificationCountryPack,
  at: austriaSpouse as FamilyReunificationCountryPack,
  ch: switzerlandSpouse as FamilyReunificationCountryPack,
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
