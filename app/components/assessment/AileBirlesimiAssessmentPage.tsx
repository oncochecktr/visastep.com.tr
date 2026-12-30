"use client";

import { AssessmentComingSoon } from "@/app/components/assessment/AssessmentComingSoon";
import { AssessmentShell } from "@/app/components/assessment/AssessmentShell";
import { GermanyFamilyAssessment } from "@/app/components/assessment/GermanyFamilyAssessment";
import { AustriaFamilyAssessment } from "@/app/components/assessment/AustriaFamilyAssessment";
import { SwitzerlandFamilyAssessment } from "@/app/components/assessment/SwitzerlandFamilyAssessment";
import { BelgiumFamilyAssessment } from "@/app/components/assessment/BelgiumFamilyAssessment";
import { FranceFamilyAssessment } from "@/app/components/assessment/FranceFamilyAssessment";
import { NetherlandsFamilyAssessment } from "@/app/components/assessment/NetherlandsFamilyAssessment";
import { atTerm } from "@/lib/locales/austria-glossary-tr";
import { chTerm } from "@/lib/locales/switzerland-glossary-tr";
import { beTerm } from "@/lib/locales/belgium-glossary-tr";
import {
  DEGERLENDIRME_PATHS,
  uzunDonemCountryPath,
  uzunDonemTestPath,
  type UzunDonemCountry,
} from "@/lib/assessment/navigation";
import { buildHomeFamilyHref } from "@/lib/home-section-nav";
import { frTerm } from "@/lib/locales/france-glossary-tr";
import { nlTerm } from "@/lib/locales/netherlands-glossary-tr";

const SUBTITLES: Partial<Record<UzunDonemCountry["code"], string>> = {
  de: "Yanıtlarınız Alman Dışişleri Bakanlığı Türkiye temsilciliğinin resmi bilgi notlarına göre değerlendirilir; nihai karar yetkili makamdadır.",
  nl: `Yanıtlarınız ${nlTerm("ind")} ve ${nlTerm("nww")} resmi kaynaklarına göre değerlendirilir; ${nlTerm("mvvResidence")} süreci ${nlTerm("ind")} odaklıdır. Nihai karar ${nlTerm("ind")} ve büyükelçiliktedir.`,
  fr: `Yanıtlarınız ${frTerm("ofii")} ve ${frTerm("franceVisas")} resmi kaynaklarına göre değerlendirilir. Form çevrimiçidir; nihai karar valilik ve konsolosluktadır.`,
  be: `Yanıtlarınız ${beTerm("ibz")}, ${beTerm("vow")} ve ${beTerm("vfs")} resmi kaynaklarına göre değerlendirilir. Nihai karar konsolosluk ve Göç Dairesi'ndedir.`,
  at: `Yanıtlarınız migration.gv.at ve ${atTerm("bmeia")} resmi kaynaklarına göre değerlendirilir. İlk başvuru VFS/konsoloslukta şahsendir; nihai karar ${atTerm("landesbehoerde")} ve konsolosluktadır.`,
  ch: `Yanıtlarınız ${chTerm("sem")} ve ${chTerm("eda")} resmi kaynaklarına göre değerlendirilir. Dil ve konut kuralları ${chTerm("kanton")}a göre değişir; nihai karar kanton göç makamı ve konsolosluktadır.`,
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
        currentPath={uzunDonemTestPath(country.slug, "aile-birlesimi")}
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
      backHref={buildHomeFamilyHref(country.code)}
      backLabel="← Ana sayfaya dön (aile birleşimi)"
      currentPath={uzunDonemTestPath(country.slug, "aile-birlesimi")}
    >
      {country.code === "nl" ? (
        <NetherlandsFamilyAssessment />
      ) : country.code === "fr" ? (
        <FranceFamilyAssessment />
      ) : country.code === "be" ? (
        <BelgiumFamilyAssessment />
      ) : country.code === "at" ? (
        <AustriaFamilyAssessment />
      ) : country.code === "ch" ? (
        <SwitzerlandFamilyAssessment />
      ) : (
        <GermanyFamilyAssessment />
      )}
    </AssessmentShell>
  );
}
