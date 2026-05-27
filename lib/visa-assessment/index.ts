/**
 * Profil analizi — public API
 * Kod taşındıktan sonra runAssessment buradan export edilir.
 */

export type {
  AssessmentBand,
  AssessmentFactor,
  AssessmentFlow,
  AssessmentInput,
  AssessmentResult,
  AssessmentScenario,
  StoredAssessment,
} from "./types";

export type {
  AssessmentEngineResult,
  AssessmentFormData,
  AssessmentSeverity,
} from "./form-types";

export { runAssessment } from "./engine";
export { runGermanyFamilyAssessment } from "./germany-family-engine";
export { buildAssessmentWhatsAppMessage } from "./format-whatsapp";
export { HEDEF_TXT, ISTIHDAM_TXT } from "./labels";

export type {
  GermanyFamilyAssessmentInput,
  GermanyFamilyAssessmentResult,
  GermanyFamilyDocumentItem,
  GermanySpouseStatus,
} from "./germany-family-types";
