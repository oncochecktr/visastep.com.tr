export const SCHENGEN_SUBSISTENCE_MEAN_KEYS = [
  "indicated_30_31",
  "cash",
  "travellers_cheques",
  "credit_card",
  "prepaid_accommodation",
  "prepaid_transport",
  "accommodation_provided",
  "all_expenses_covered",
  "other",
] as const;

export type SchengenSubsistenceMeanKey = (typeof SCHENGEN_SUBSISTENCE_MEAN_KEYS)[number];

export function parseSubsistenceMeans(value: string): SchengenSubsistenceMeanKey[] {
  if (!value.trim()) return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter((s): s is SchengenSubsistenceMeanKey =>
      (SCHENGEN_SUBSISTENCE_MEAN_KEYS as readonly string[]).includes(s),
    );
}

export function hasSubsistenceMean(value: string, key: SchengenSubsistenceMeanKey): boolean {
  return parseSubsistenceMeans(value).includes(key);
}

export function toggleSubsistenceMean(
  current: string,
  key: SchengenSubsistenceMeanKey,
  checked: boolean,
): string {
  const set = new Set(parseSubsistenceMeans(current));
  if (checked) set.add(key);
  else set.delete(key);
  return Array.from(set).join(",");
}
