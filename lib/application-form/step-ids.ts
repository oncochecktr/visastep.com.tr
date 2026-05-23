import type { FormFlow } from "./flow";
import { FORM_STEP_IDS, type FormStepId, type SchengenFormStepId } from "./types";
import { US_FORM_STEP_IDS, type UsFormStepId } from "./us-steps";

export function getFormStepIds(flow: FormFlow): readonly FormStepId[] {
  return flow === "us" ? US_FORM_STEP_IDS : FORM_STEP_IDS;
}

export function isUsFormStepId(id: FormStepId): id is UsFormStepId {
  return (US_FORM_STEP_IDS as readonly string[]).includes(id);
}

export function isSchengenFormStepId(id: FormStepId): id is SchengenFormStepId {
  return (FORM_STEP_IDS as readonly string[]).includes(id);
}
