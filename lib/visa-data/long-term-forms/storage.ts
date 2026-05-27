export const LONG_TERM_DRAFT_VERSION = 1;

export type LongTermFormDraft = {
  version: typeof LONG_TERM_DRAFT_VERSION;
  currentStep: number;
  values: Record<string, string>;
  done: boolean;
  updatedAt: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isLegacyValuesOnly(parsed: Record<string, unknown>): boolean {
  return !("version" in parsed) && !("values" in parsed) && !("currentStep" in parsed);
}

export function loadLongTermDraft(storageKey: string): LongTermFormDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return null;

    if (parsed.version === LONG_TERM_DRAFT_VERSION && isRecord(parsed.values)) {
      const currentStep = typeof parsed.currentStep === "number" ? parsed.currentStep : 0;
      return {
        version: LONG_TERM_DRAFT_VERSION,
        currentStep: Math.max(0, currentStep),
        values: parsed.values as Record<string, string>,
        done: parsed.done === true,
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
      };
    }

    if (isLegacyValuesOnly(parsed)) {
      const legacyValues: Record<string, string> = {};
      for (const [key, val] of Object.entries(parsed)) {
        if (typeof val === "string") legacyValues[key] = val;
      }
      return {
        version: LONG_TERM_DRAFT_VERSION,
        currentStep: 0,
        values: legacyValues,
        done: false,
        updatedAt: new Date().toISOString(),
      };
    }

    return null;
  } catch {
    return null;
  }
}

export function saveLongTermDraft(
  storageKey: string,
  draft: Omit<LongTermFormDraft, "updatedAt">,
): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify({ ...draft, updatedAt: new Date().toISOString() }),
    );
  } catch {
    /* quota / private mode */
  }
}

export function clearLongTermDraft(storageKey: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    /* ignore */
  }
}
