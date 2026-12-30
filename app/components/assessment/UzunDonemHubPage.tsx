"use client";

import { AssessmentShell } from "@/app/components/assessment/AssessmentShell";
import { UzunDonemCountryGrid } from "@/app/components/assessment/UzunDonemCountryGrid";
export function UzunDonemHubPage() {
  return (
    <AssessmentShell
      crumbs={[{ label: "Uzun dönem" }]}
      title="Uzun dönem uygunluk testleri"
      subtitle="Ülke seçin; ardından çalışma izni veya aile birleşimi testine geçin. Almanya eş birleşimi testi resmi konsolosluk verisine dayanır."
      showDisclaimerBanner={false}
      currentPath="/degerlendirme/uzun-donem"
    >
      <UzunDonemCountryGrid />
    </AssessmentShell>
  );
}
