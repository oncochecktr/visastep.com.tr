export type UsVisitEntry = {
  dateArrived: string;
  lengthOfStay: string;
  lengthOfStayUnit: string;
};

export const MAX_US_VISITS = 5;

export function emptyUsVisit(): UsVisitEntry {
  return { dateArrived: "", lengthOfStay: "", lengthOfStayUnit: "D" };
}

export function normalizeUsVisits(raw: unknown): UsVisitEntry[] {
  if (!Array.isArray(raw)) return [emptyUsVisit()];
  const rows: UsVisitEntry[] = [];
  for (const item of raw) {
    if (typeof item !== "object" || item === null) continue;
    const o = item as Record<string, unknown>;
    rows.push({
      dateArrived: typeof o.dateArrived === "string" ? o.dateArrived : "",
      lengthOfStay: typeof o.lengthOfStay === "string" ? o.lengthOfStay : "",
      lengthOfStayUnit:
        typeof o.lengthOfStayUnit === "string" && o.lengthOfStayUnit ? o.lengthOfStayUnit : "D",
    });
  }
  const capped = rows.slice(0, MAX_US_VISITS);
  return capped.length ? capped : [emptyUsVisit()];
}
