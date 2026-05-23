export type LanguageEntry = {
  name: string;
};

export const MAX_LANGUAGES = 10;

export function emptyLanguage(): LanguageEntry {
  return { name: "" };
}

export function normalizeLanguages(raw: unknown): LanguageEntry[] {
  if (!Array.isArray(raw)) return [emptyLanguage()];
  const rows: LanguageEntry[] = [];
  for (const item of raw) {
    if (typeof item === "object" && item !== null) {
      const o = item as Record<string, unknown>;
      rows.push({ name: typeof o.name === "string" ? o.name : "" });
    } else if (typeof item === "string" && item.trim()) {
      rows.push({ name: item });
    }
  }
  const capped = rows.slice(0, MAX_LANGUAGES);
  return capped.length ? capped : [emptyLanguage()];
}
