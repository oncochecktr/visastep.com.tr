export type TravelCompanionEntry = {
  surname: string;
  givenNames: string;
  relationship: string;
};

export function emptyTravelCompanion(): TravelCompanionEntry {
  return { surname: "", givenNames: "", relationship: "" };
}

export function normalizeCompanions(raw: unknown): TravelCompanionEntry[] {
  if (!Array.isArray(raw)) return [emptyTravelCompanion()];
  const rows: TravelCompanionEntry[] = [];
  for (const item of raw) {
    if (typeof item !== "object" || item === null) continue;
    const o = item as Record<string, unknown>;
    rows.push({
      surname: typeof o.surname === "string" ? o.surname : "",
      givenNames: typeof o.givenNames === "string" ? o.givenNames : "",
      relationship: typeof o.relationship === "string" ? o.relationship : "",
    });
  }
  return rows.length ? rows : [emptyTravelCompanion()];
}
