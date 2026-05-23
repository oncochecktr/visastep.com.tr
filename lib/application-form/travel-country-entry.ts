export type TravelCountryEntry = {
  country: string;
};

export const MAX_TRAVEL_COUNTRIES = 15;

export function emptyTravelCountry(): TravelCountryEntry {
  return { country: "" };
}

export function normalizeTravelCountries(raw: unknown): TravelCountryEntry[] {
  if (!Array.isArray(raw)) return [emptyTravelCountry()];
  const rows: TravelCountryEntry[] = [];
  for (const item of raw) {
    if (typeof item === "object" && item !== null) {
      const o = item as Record<string, unknown>;
      rows.push({ country: typeof o.country === "string" ? o.country : "" });
    } else if (typeof item === "string" && item.trim()) {
      rows.push({ country: item });
    }
  }
  const capped = rows.slice(0, MAX_TRAVEL_COUNTRIES);
  return capped.length ? capped : [emptyTravelCountry()];
}
