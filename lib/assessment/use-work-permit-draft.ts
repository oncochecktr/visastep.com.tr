"use client";

import { useEffect, useState } from "react";
import { loadWorkPermitDraft, saveWorkPermitDraft } from "@/lib/assessment/work-permit-draft";

export function useWorkPermitDraft<TAnswers>(
  storageKey: string,
  defaultAnswers: TAnswers,
) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<TAnswers>(defaultAnswers);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const draft = loadWorkPermitDraft<TAnswers>(storageKey);
    if (draft) {
      setStep(Math.max(0, draft.step));
      setAnswers(draft.answers);
    }
    setReady(true);
  }, [storageKey]);

  useEffect(() => {
    if (!ready) return;
    saveWorkPermitDraft(storageKey, { step, answers });
  }, [storageKey, step, answers, ready]);

  return { step, setStep, answers, setAnswers, ready };
}
