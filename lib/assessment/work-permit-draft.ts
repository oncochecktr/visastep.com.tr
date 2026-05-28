const VERSION = 1;

export type WorkPermitDraft<TAnswers> = {
  version: number;
  step: number;
  answers: TAnswers;
  updatedAt: string;
};

export function workPermitDraftKey(countrySlug: string): string {
  return `visastep-work-permit-draft-v${VERSION}-${countrySlug}`;
}

export function loadWorkPermitDraft<TAnswers>(
  storageKey: string,
): Pick<WorkPermitDraft<TAnswers>, "step" | "answers"> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WorkPermitDraft<TAnswers>;
    if (parsed.version !== VERSION) return null;
    if (typeof parsed.step !== "number" || parsed.answers === undefined) return null;
    return { step: parsed.step, answers: parsed.answers };
  } catch {
    return null;
  }
}

export function saveWorkPermitDraft<TAnswers>(
  storageKey: string,
  draft: Pick<WorkPermitDraft<TAnswers>, "step" | "answers">,
): void {
  if (typeof window === "undefined") return;
  const payload: WorkPermitDraft<TAnswers> = {
    version: VERSION,
    step: draft.step,
    answers: draft.answers,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(payload));
  } catch {
    /* quota / private mode */
  }
}

export function clearWorkPermitDraft(storageKey: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    /* ignore */
  }
}
