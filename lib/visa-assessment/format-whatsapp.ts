import type { AssessmentEngineResult, AssessmentFormData } from "./form-types";
import { HEDEF_TXT, ISTIHDAM_TXT } from "./labels";

export function buildAssessmentWhatsAppMessage(
  form: AssessmentFormData,
  result: AssessmentEngineResult,
): string {
  return (
    `Merhaba, VisaStep profil analizimi tamamladım.\n\n` +
    `Skor: ${result.sev}\n` +
    `Hedef: ${HEDEF_TXT[form.hedef]} — ${form.amac}\n` +
    `Profil: ${ISTIHDAM_TXT[form.istihdam]}\n\n` +
    `Dosyamı birlikte incelemek istiyorum.`
  );
}
