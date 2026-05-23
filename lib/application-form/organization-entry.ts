export type OrganizationEntry = {
  name: string;
};

export const MAX_ORGANIZATIONS = 8;

export function emptyOrganization(): OrganizationEntry {
  return { name: "" };
}

export function normalizeOrganizations(raw: unknown): OrganizationEntry[] {
  if (!Array.isArray(raw)) return [emptyOrganization()];
  const rows: OrganizationEntry[] = [];
  for (const item of raw) {
    if (typeof item === "object" && item !== null) {
      const o = item as Record<string, unknown>;
      rows.push({ name: typeof o.name === "string" ? o.name : "" });
    } else if (typeof item === "string" && item.trim()) {
      rows.push({ name: item });
    }
  }
  const capped = rows.slice(0, MAX_ORGANIZATIONS);
  return capped.length ? capped : [emptyOrganization()];
}
