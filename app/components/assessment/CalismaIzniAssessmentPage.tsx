"use client";

import { AssessmentComingSoon } from "@/app/components/assessment/AssessmentComingSoon";
import { AssessmentShell } from "@/app/components/assessment/AssessmentShell";
import { SpainWorkPermitAssessment } from "@/app/components/assessment/work-permit/SpainWorkPermitAssessment";
import {
  DEGERLENDIRME_PATHS,
  uzunDonemCountryPath,
  type UzunDonemCountry,
} from "@/lib/assessment/navigation";

export function CalismaIzniAssessmentPage({ country }: { country: UzunDonemCountry }) {
  const countryHref = uzunDonemCountryPath(country.slug);

  return (
    <AssessmentShell
      crumbs={[
        { label: "Uzun dönem", href: DEGERLENDIRME_PATHS.uzunDonem },
        { label: country.name, href: countryHref },
        { label: "Çalışma izni" },
      ]}
      title={`${country.name} — çalışma izni uygunluk testi`}
      showDisclaimerBanner={false}
    >
      {country.slug === "ispanya" ? (
        <SpainWorkPermitAssessment />
      ) : country.workTestAvailable ? (
        <p className="text-sm text-slate-600">Test yükleniyor…</p>
      ) : (
        <AssessmentComingSoon
          title="Çalışma izni testi yakında"
          body={`${country.name} için çalışma izni uygunluk motoru ve resmi evrak listesi henüz eklenmedi.`}
          backHref={countryHref}
          backLabel={`← ${country.name} testleri`}
        />
      )}
    </AssessmentShell>
  );
}
