export type ImmediateRelativeEntry = {
  surname: string;
  givenNames: string;
  relationship: string;
  statusInUs: string;
};

export function emptyImmediateRelative(): ImmediateRelativeEntry {
  return { surname: "", givenNames: "", relationship: "", statusInUs: "" };
}

export function normalizeImmediateRelatives(raw: unknown): ImmediateRelativeEntry[] {
  if (!Array.isArray(raw)) return [emptyImmediateRelative()];
  const rows: ImmediateRelativeEntry[] = [];
  for (const item of raw) {
    if (typeof item !== "object" || item === null) continue;
    const o = item as Record<string, unknown>;
    rows.push({
      surname: typeof o.surname === "string" ? o.surname : "",
      givenNames: typeof o.givenNames === "string" ? o.givenNames : "",
      relationship: typeof o.relationship === "string" ? o.relationship : "",
      statusInUs: typeof o.statusInUs === "string" ? o.statusInUs : "",
    });
  }
  return rows.length ? rows : [emptyImmediateRelative()];
}
