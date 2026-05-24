import type { FormFlow } from "./flow";
import { buildFormValidationMeta } from "./export-validation";
import { sanitizeApplicantForExport } from "./sanitize-export";
import type { ApplicationExport, ApplicationFormData } from "./types";
import { APPLICATION_FORM_VERSION } from "./types";

export function buildApplicationExport(
  data: ApplicationFormData,
  locale: string,
  visaPurpose?: string | null,
  formFlow: FormFlow = "general",
  visaPurposeLabel?: string | null,
): ApplicationExport {
  const validation = buildFormValidationMeta(data, formFlow);

  return {
    meta: {
      version: APPLICATION_FORM_VERSION,
      exportSchema: 2,
      exportedAt: new Date().toISOString(),
      source: "visastep-web",
      locale,
      ...(formFlow !== "general" ? { formFlow } : {}),
      ...(visaPurpose ? { visaPurpose } : {}),
      ...(visaPurposeLabel ? { visaPurposeLabel } : {}),
      validation: {
        completionPercent: validation.completionPercent,
        stepsComplete: validation.stepsComplete,
        stepsTotal: validation.stepsTotal,
        missingFields: validation.missingFields,
        warnings: validation.warnings,
        readyToSubmit: validation.readyToSubmit,
      },
    },
    applicant: sanitizeApplicantForExport(data, formFlow),
  };
}

export function exportToJsonString(payload: ApplicationExport, pretty = true): string {
  return JSON.stringify(payload, null, pretty ? 2 : 0);
}

export function downloadJsonFile(json: string, filename?: string): void {
  const name =
    filename ?? `visastep-basvuru-${new Date().toISOString().slice(0, 10)}.json`;
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
}

export async function copyJsonToClipboard(json: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(json);
    return true;
  } catch {
    return false;
  }
}
