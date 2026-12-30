"use client";

import { AssessmentShell } from "@/app/components/assessment/AssessmentShell";
import { UzunDonemCountryTests } from "@/app/components/assessment/UzunDonemCountryTests";
import { DEGERLENDIRME_PATHS, uzunDonemCountryPath, type UzunDonemCountry } from "@/lib/assessment/navigation";

export function UzunDonemCountryPage({ country }: { country: UzunDonemCountry }) {
  return (
    <AssessmentShell
      crumbs={[
        { label: "Uzun dönem", href: DEGERLENDIRME_PATHS.uzunDonem },
        { label: country.name },
      ]}
      title={`${country.name} — uzun dönem`}
      subtitle="Çalışma izni veya aile birleşimi için ayrı testler. Her biri ilgili ülkenin resmi süreçlerine göre genişletilir."
      showDisclaimerBanner={false}
      currentPath={uzunDonemCountryPath(country.slug)}
    >
      <UzunDonemCountryTests country={country} />
    </AssessmentShell>
  );
}
