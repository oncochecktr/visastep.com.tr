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
export { runNetherlandsFamilyAssessment } from "./netherlands-family-engine";
export { runFranceFamilyAssessment } from "./france-family-engine";
export { runBelgiumFamilyAssessment } from "./belgium-family-engine";
export { runAustriaFamilyAssessment } from "./austria-family-engine";
export { runSwitzerlandFamilyAssessment } from "./switzerland-family-engine";
export { buildAssessmentWhatsAppMessage } from "./format-whatsapp";
export { HEDEF_TXT, ISTIHDAM_TXT } from "./labels";

export type {
  GermanyFamilyAssessmentInput,
  GermanyFamilyAssessmentResult,
  GermanyFamilyDocumentItem,
  GermanySpouseStatus,
} from "./germany-family-types";

export type {
  NetherlandsFamilyAssessmentInput,
  NetherlandsFamilyAssessmentResult,
  NetherlandsFamilyDocumentItem,
  NetherlandsSponsorStatus,
} from "./netherlands-family-types";

export type {
  FranceFamilyAssessmentInput,
  FranceFamilyAssessmentResult,
  FranceFamilyDocumentItem,
  FranceSpouseStatus,
} from "./france-family-types";

export type {
  BelgiumFamilyAssessmentInput,
  BelgiumFamilyAssessmentResult,
  BelgiumFamilyDocumentItem,
  BelgiumSpouseStatus,
} from "./belgium-family-types";

export type {
  AustriaFamilyAssessmentInput,
  AustriaFamilyAssessmentResult,
  AustriaFamilyDocumentItem,
  AustriaSpouseStatus,
} from "./austria-family-types";

export type {
  SwitzerlandFamilyAssessmentInput,
  SwitzerlandFamilyAssessmentResult,
  SwitzerlandFamilyDocumentItem,
  SwitzerlandSpouseStatus,
} from "./switzerland-family-types";
