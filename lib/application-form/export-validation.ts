import type { FormFlow } from "./flow";
import { getFormStepIds } from "./step-ids";
import type { ApplicationFormData, FormStepId } from "./types";
import { validateAll } from "./validate";
import { validateUsConsistency, type UsConsistencyWarningCode } from "./validate-us-consistency";

export type ExportValidationMeta = {
  completionPercent: number;
  stepsComplete: number;
  stepsTotal: number;
  missingByStep: Partial<Record<FormStepId, string[]>>;
  missingFields: string[];
  warnings: UsConsistencyWarningCode[];
  readyToSubmit: boolean;
};

export function buildFormValidationMeta(
  data: ApplicationFormData,
  flow: FormFlow,
): ExportValidationMeta {
  const usPurpose =
    flow === "us" ? data.travel.usVisaPurposeKey.trim() || undefined : undefined;
  const steps = getFormStepIds(flow, { usVisaPurposeKey: usPurpose });
  const missingByStep = validateAll(data, flow, { usVisaPurposeKey: usPurpose });
  const missingFields: string[] = [];

  for (const stepId of steps) {
    const miss = missingByStep[stepId];
    if (!miss?.length) continue;
    for (const field of miss) {
      missingFields.push(`${stepId}.${field}`);
    }
  }

  const stepsComplete = steps.filter((id) => !missingByStep[id]?.length).length;
  const stepsTotal = steps.length;
  const completionPercent =
    stepsTotal === 0 ? 0 : Math.round((stepsComplete / stepsTotal) * 100);

  const warnings = flow === "us" ? validateUsConsistency(data) : [];

  return {
    completionPercent,
    stepsComplete,
    stepsTotal,
    missingByStep,
    missingFields,
    warnings,
    readyToSubmit: missingFields.length === 0,
  };
}
