"use client";

import { AssessmentComingSoon } from "@/app/components/assessment/AssessmentComingSoon";
import { AssessmentShell } from "@/app/components/assessment/AssessmentShell";
import { GermanyFamilyAssessment } from "@/app/components/assessment/GermanyFamilyAssessment";
import { NetherlandsFamilyAssessment } from "@/app/components/assessment/NetherlandsFamilyAssessment";
import {
  DEGERLENDIRME_PATHS,
  uzunDonemCountryPath,
  type UzunDonemCountry,
} from "@/lib/assessment/navigation";

const SUBTITLES: Partial<Record<UzunDonemCountry["code"], string>> = {
  de: "Yanıtlarınız Alman Dışişleri Bakanlığı Türkiye temsilciliğinin resmi bilgi notlarına göre değerlendirilir; nihai karar yetkili makamdadır.",
  nl: "Yanıtlarınız IND ve Netherlands Worldwide resmi kaynaklarına göre değerlendirilir; MVV + oturum süreci IND odaklıdır. Nihai karar IND ve büyükelçiliktedir.",
};

export function AileBirlesimiAssessmentPage({ country }: { country: UzunDonemCountry }) {
  const countryHref = uzunDonemCountryPath(country.slug);

  if (!country.familyTestAvailable) {
    return (
      <AssessmentShell
        crumbs={[
          { label: "Uzun dönem", href: DEGERLENDIRME_PATHS.uzunDonem },
          { label: country.name, href: countryHref },
          { label: "Aile birleşimi" },
        ]}
        title={`${country.name} — aile birleşimi`}
        showDisclaimerBanner={false}
      >
        <AssessmentComingSoon
          title="Bu ülke için test hazırlanıyor"
          body={`${country.name} aile birleşimi uygunluk testi ve resmi evrak listesi yakında eklenecek.`}
          backHref={countryHref}
          backLabel={`← ${country.name} testleri`}
        />
      </AssessmentShell>
    );
  }

  return (
    <AssessmentShell
      crumbs={[
        { label: "Uzun dönem", href: DEGERLENDIRME_PATHS.uzunDonem },
        { label: country.name, href: countryHref },
        { label: "Aile birleşimi" },
      ]}
      title={`${country.name} — eş birleşimi uygunluk testi`}
      subtitle={SUBTITLES[country.code]}
    >
      {country.code === "nl" ? <NetherlandsFamilyAssessment /> : <GermanyFamilyAssessment />}
    </AssessmentShell>
  );
}
