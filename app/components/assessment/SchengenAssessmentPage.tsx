"use client";

import { AssessmentShell } from "@/app/components/assessment/AssessmentShell";
import { RiskAnaliz } from "@/app/components/assessment/RiskAnaliz";
export function SchengenAssessmentPage() {
  return (
    <AssessmentShell
      crumbs={[{ label: "Schengen — kısa dönem" }]}
      title="Schengen kısa dönem uygunluk testi"
      currentPath="/degerlendirme/schengen"
      subtitle="Turistik, ticari veya kısa süreli Schengen başvuruları için profil ve hazırlık özeti. Olasılık modeline dayalıdır; resmi vize kararı değildir."
    >
      <RiskAnaliz />
    </AssessmentShell>
  );
}
