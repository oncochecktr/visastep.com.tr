import type { FormFlow } from "./flow";
import {
  isUsCrewVisaPurpose,
  isUsSevisVisaPurpose,
  isUsStudentVisaPurpose,
} from "@/lib/locales/us-visa-purposes";
import { FORM_STEP_IDS, type FormStepId, type SchengenFormStepId } from "./types";
import { US_FORM_STEP_IDS, type UsFormStepId } from "./us-steps";

export type GetFormStepIdsOptions = {
  /** When set, F1/M1/J1 includes the additional point of contact step */
  usVisaPurposeKey?: string;
};

export function getFormStepIds(
  flow: FormFlow,
  options?: GetFormStepIdsOptions,
): readonly FormStepId[] {
  if (flow !== "us") return FORM_STEP_IDS;
  const key = options?.usVisaPurposeKey;
  return US_FORM_STEP_IDS.filter((id) => {
    if (id === "additionalPointOfContact" && !isUsStudentVisaPurpose(key)) return false;
    if (id === "sevis" && !isUsSevisVisaPurpose(key)) return false;
    if (id === "crewVisa" && !isUsCrewVisaPurpose(key)) return false;
    return true;
  });
}

export function isUsFormStepId(id: FormStepId): id is UsFormStepId {
  return (US_FORM_STEP_IDS as readonly string[]).includes(id);
}

export function isSchengenFormStepId(id: FormStepId): id is SchengenFormStepId {
  return (FORM_STEP_IDS as readonly string[]).includes(id);
}
