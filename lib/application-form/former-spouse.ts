export type FormerSpouseEntry = {
  surname: string;
  givenNames: string;
  birthDate: string;
  nationality: string;
  birthCity: string;
  birthCityDoesNotKnow: string;
  birthCountry: string;
  marriageDate: string;
  marriageEndDate: string;
  marriageEndHow: string;
  marriageEndCountry: string;
};

export const MAX_FORMER_SPOUSES = 5;

export function emptyFormerSpouse(): FormerSpouseEntry {
  return {
    surname: "",
    givenNames: "",
    birthDate: "",
    nationality: "",
    birthCity: "",
    birthCityDoesNotKnow: "",
    birthCountry: "",
    marriageDate: "",
    marriageEndDate: "",
    marriageEndHow: "",
    marriageEndCountry: "",
  };
}

export function normalizeFormerSpouses(raw: unknown): FormerSpouseEntry[] {
  if (!Array.isArray(raw)) return [emptyFormerSpouse()];
  const rows: FormerSpouseEntry[] = [];
  for (const item of raw) {
    if (typeof item !== "object" || item === null) continue;
    const o = item as Record<string, unknown>;
    rows.push({
      surname: typeof o.surname === "string" ? o.surname : "",
      givenNames: typeof o.givenNames === "string" ? o.givenNames : "",
      birthDate: typeof o.birthDate === "string" ? o.birthDate : "",
      nationality: typeof o.nationality === "string" ? o.nationality : "",
      birthCity: typeof o.birthCity === "string" ? o.birthCity : "",
      birthCityDoesNotKnow:
        typeof o.birthCityDoesNotKnow === "string" ? o.birthCityDoesNotKnow : "",
      birthCountry: typeof o.birthCountry === "string" ? o.birthCountry : "",
      marriageDate: typeof o.marriageDate === "string" ? o.marriageDate : "",
      marriageEndDate: typeof o.marriageEndDate === "string" ? o.marriageEndDate : "",
      marriageEndHow: typeof o.marriageEndHow === "string" ? o.marriageEndHow : "",
      marriageEndCountry: typeof o.marriageEndCountry === "string" ? o.marriageEndCountry : "",
    });
  }
  const capped = rows.slice(0, MAX_FORMER_SPOUSES);
  return capped.length ? capped : [emptyFormerSpouse()];
}

export function resizeFormerSpouses(
  current: FormerSpouseEntry[],
  count: number,
): FormerSpouseEntry[] {
  const n = Math.min(Math.max(1, count), MAX_FORMER_SPOUSES);
  const next = current.slice(0, n);
  while (next.length < n) next.push(emptyFormerSpouse());
  return next;
}

/** Taslak: düz alanlardan dizi. */
export function formerSpouseFromLegacy(saved: Record<string, unknown>): FormerSpouseEntry[] | null {
  const surname = saved.formerSpouseSurname;
  if (typeof surname !== "string" || !surname.trim()) return null;
  return [
    {
      surname,
      givenNames: typeof saved.formerSpouseGivenNames === "string" ? saved.formerSpouseGivenNames : "",
      birthDate: typeof saved.formerSpouseBirthDate === "string" ? saved.formerSpouseBirthDate : "",
      nationality:
        typeof saved.formerSpouseNationality === "string" ? saved.formerSpouseNationality : "",
      birthCity: typeof saved.formerSpouseBirthCity === "string" ? saved.formerSpouseBirthCity : "",
      birthCityDoesNotKnow:
        typeof saved.formerSpouseBirthCityDoesNotKnow === "string"
          ? saved.formerSpouseBirthCityDoesNotKnow
          : "",
      birthCountry:
        typeof saved.formerSpouseBirthCountry === "string" ? saved.formerSpouseBirthCountry : "",
      marriageDate: "",
      marriageEndDate:
        typeof saved.formerSpouseMarriageEndDate === "string"
          ? saved.formerSpouseMarriageEndDate
          : "",
      marriageEndHow:
        typeof saved.formerSpouseMarriageEndHow === "string" ? saved.formerSpouseMarriageEndHow : "",
      marriageEndCountry:
        typeof saved.formerSpouseMarriageEndCountry === "string"
          ? saved.formerSpouseMarriageEndCountry
          : "",
    },
  ];
}
