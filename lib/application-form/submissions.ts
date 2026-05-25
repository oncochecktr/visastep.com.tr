import { duplicateForNewApplicant } from "./duplicate-applicant";
import type { FormFlow } from "./flow";
import { mergeData, saveDraft } from "./storage";
import type { ApplicationExport, ApplicationFormData } from "./types";

export const SUBMISSIONS_STORAGE_KEY = "visastep-submissions-v1";
export const SUBMISSIONS_CHANGED_EVENT = "visastep-submissions-changed";
const MAX_SUBMISSIONS = 40;

export type StoredSubmission = {
  id: string;
  createdAt: string;
  updatedAt: string;
  formFlow: FormFlow;
  visaPurpose?: string;
  visaPurposeLabel?: string;
  /** Liste ve paylaşımda görünen kısa başlık */
  title: string;
  payload: ApplicationExport;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function sectionString(applicant: Record<string, unknown>, section: string, field: string): string {
  const block = applicant[section];
  if (!block || typeof block !== "object") return "";
  const value = (block as Record<string, unknown>)[field];
  return typeof value === "string" ? value.trim() : "";
}

export function buildSubmissionTitle(payload: ApplicationExport): string {
  const { applicant, meta } = payload;
  const first = sectionString(applicant, "personal", "firstName");
  const last = sectionString(applicant, "personal", "lastName");
  const name = [first, last].filter(Boolean).join(" ").trim();
  const purpose = meta.visaPurposeLabel || meta.visaPurpose || "";
  const flowLabel =
    meta.formFlow === "us" ? "ABD" : meta.formFlow === "schengen" ? "Schengen" : "Form";
  if (name && purpose) return `${name} — ${purpose}`;
  if (name) return `${name} — ${flowLabel}`;
  return `${flowLabel} — ${new Date(meta.exportedAt).toLocaleDateString("tr-TR")}`;
}

function parseSubmission(raw: unknown): StoredSubmission | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.id !== "string" || typeof raw.createdAt !== "string") return null;
  if (!isRecord(raw.payload)) return null;
  const payload = raw.payload as ApplicationExport;
  if (!isRecord(payload.meta) || !isRecord(payload.applicant)) return null;
  const formFlow =
    payload.meta.formFlow === "us" || payload.meta.formFlow === "schengen"
      ? payload.meta.formFlow
      : "general";
  return {
    id: raw.id,
    createdAt: raw.createdAt,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : raw.createdAt,
    formFlow,
    visaPurpose: typeof raw.visaPurpose === "string" ? raw.visaPurpose : payload.meta.visaPurpose,
    visaPurposeLabel:
      typeof raw.visaPurposeLabel === "string" ? raw.visaPurposeLabel : payload.meta.visaPurposeLabel,
    title: typeof raw.title === "string" ? raw.title : buildSubmissionTitle(payload),
    payload,
  };
}

export function listSubmissions(): StoredSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(parseSubmission)
      .filter((s): s is StoredSubmission => s !== null)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch {
    return [];
  }
}

export function getSubmission(id: string): StoredSubmission | null {
  return listSubmissions().find((s) => s.id === id) ?? null;
}

const EMPTY_SUBMISSIONS: StoredSubmission[] = [];

let cachedSnapshot: StoredSubmission[] = EMPTY_SUBMISSIONS;
let cachedStorageRaw: string | null = null;

function notifySubmissionsChanged(): void {
  if (typeof window === "undefined") return;
  cachedStorageRaw = null;
  window.dispatchEvent(new Event(SUBMISSIONS_CHANGED_EVENT));
}

/** useSyncExternalStore: depolama değişmedikçe aynı dizi referansı. */
export function subscribeSubmissions(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === SUBMISSIONS_STORAGE_KEY) {
      cachedStorageRaw = null;
      onStoreChange();
    }
  };
  const onLocalChange = () => {
    cachedStorageRaw = null;
    onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(SUBMISSIONS_CHANGED_EVENT, onLocalChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SUBMISSIONS_CHANGED_EVENT, onLocalChange);
  };
}

export function getSubmissionsSnapshot(): StoredSubmission[] {
  if (typeof window === "undefined") return EMPTY_SUBMISSIONS;
  try {
    const raw = window.localStorage.getItem(SUBMISSIONS_STORAGE_KEY) ?? "";
    if (raw === cachedStorageRaw) return cachedSnapshot;
    cachedStorageRaw = raw;
    cachedSnapshot = raw ? listSubmissions() : EMPTY_SUBMISSIONS;
    return cachedSnapshot;
  } catch {
    return EMPTY_SUBMISSIONS;
  }
}

export function getServerSubmissionsSnapshot(): StoredSubmission[] {
  return EMPTY_SUBMISSIONS;
}

export function saveSubmission(input: {
  payload: ApplicationExport;
  formFlow: FormFlow;
  visaPurpose?: string;
  visaPurposeLabel?: string;
}): StoredSubmission {
  const now = new Date().toISOString();
  const entry: StoredSubmission = {
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    formFlow: input.formFlow,
    visaPurpose: input.visaPurpose,
    visaPurposeLabel: input.visaPurposeLabel,
    title: buildSubmissionTitle(input.payload),
    payload: input.payload,
  };

  if (typeof window === "undefined") return entry;

  const existing = listSubmissions();
  const next = [entry, ...existing].slice(0, MAX_SUBMISSIONS);
  try {
    window.localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(next));
    notifySubmissionsChanged();
  } catch {
    /* quota */
  }
  return entry;
}

export function deleteSubmission(id: string): void {
  if (typeof window === "undefined") return;
  const next = listSubmissions().filter((s) => s.id !== id);
  try {
    if (next.length) {
      window.localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(next));
    } else {
      window.localStorage.removeItem(SUBMISSIONS_STORAGE_KEY);
    }
    notifySubmissionsChanged();
  } catch {
    /* ignore */
  }
}

export function applicationDataFromSubmission(sub: StoredSubmission): ApplicationFormData {
  return mergeData(sub.payload.applicant);
}

export function submissionCount(): number {
  return listSubmissions().length;
}

export function restoreSubmissionToDraft(sub: StoredSubmission, storageKey: string): void {
  saveDraft(
    {
      version: 1,
      currentStep: 0,
      updatedAt: new Date().toISOString(),
      data: applicationDataFromSubmission(sub),
    },
    storageKey,
  );
}

/** Kardeş / yeni başvuru sahibi: ortak alanlar kalır, kişisel ve pasaport sıfırlanır. */
export function duplicateSubmissionForNewApplicant(
  sub: StoredSubmission,
  storageKey: string,
): ApplicationFormData {
  const data = duplicateForNewApplicant(applicationDataFromSubmission(sub));
  saveDraft(
    {
      version: 1,
      currentStep: 0,
      updatedAt: new Date().toISOString(),
      data,
    },
    storageKey,
  );
  return data;
}

export const DUPLICATE_APPLICANT_HINT_KEY = "visastep-duplicate-applicant-hint";

export function formPathForFlow(flow: FormFlow, visaPurpose?: string): string {
  const base = flow === "us" ? "/basvuru/abd" : flow === "schengen" ? "/basvuru/schengen" : "/basvuru";
  if (!visaPurpose?.trim()) return base;
  return `${base}?amac=${encodeURIComponent(visaPurpose)}`;
}
