import type { ApplicationFormCopy } from "@/lib/locales/application";
import type { SummarySectionLabels } from "./summary-html";

export function buildSummaryLabelsFromCopy(t: ApplicationFormCopy): SummarySectionLabels {
  const steps = t.steps as Record<string, string>;
  const usSteps = "stepsUs" in t ? (t.stepsUs as Record<string, string>) : {};
  const fields = t.fields as Record<string, string>;

  return {
    documentTitle: t.submissions.summaryDocumentTitle,
    flowUs: t.submissions.flowUs,
    flowSchengen: t.submissions.flowSchengen,
    flowGeneral: t.submissions.flowGeneral,
    exportedAt: t.submissions.exportedAt,
    reference: t.submissions.reference,
    visaPurpose: t.submissions.visaPurpose,
    completion: t.submissions.completion,
    sections: { ...steps, ...usSteps },
    fieldLabels: fields,
  };
}
