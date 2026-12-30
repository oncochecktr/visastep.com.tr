"use client";

import { AssessmentComingSoon } from "@/app/components/assessment/AssessmentComingSoon";
import { AssessmentShell } from "@/app/components/assessment/AssessmentShell";
import { SpainWorkPermitAssessment } from "@/app/components/assessment/work-permit/SpainWorkPermitAssessment";
import { CzechiaWorkPermitAssessment } from "@/app/components/assessment/work-permit/CzechiaWorkPermitAssessment";
import { NetherlandsWorkPermitAssessment } from "@/app/components/assessment/work-permit/NetherlandsWorkPermitAssessment";
import { PolandWorkPermitAssessment } from "@/app/components/assessment/work-permit/PolandWorkPermitAssessment";
import { ItalyWorkPermitAssessment } from "@/app/components/assessment/work-permit/ItalyWorkPermitAssessment";
import { PortugalWorkPermitAssessment } from "@/app/components/assessment/work-permit/PortugalWorkPermitAssessment";
import { NorwayWorkPermitAssessment } from "@/app/components/assessment/work-permit/NorwayWorkPermitAssessment";
import { DenmarkWorkPermitAssessment } from "@/app/components/assessment/work-permit/DenmarkWorkPermitAssessment";
import { SwedenWorkPermitAssessment } from "@/app/components/assessment/work-permit/SwedenWorkPermitAssessment";
import { FinlandWorkPermitAssessment } from "@/app/components/assessment/work-permit/FinlandWorkPermitAssessment";
import { IcelandWorkPermitAssessment } from "@/app/components/assessment/work-permit/IcelandWorkPermitAssessment";
import { HungaryWorkPermitAssessment } from "@/app/components/assessment/work-permit/HungaryWorkPermitAssessment";
import { GreeceWorkPermitAssessment } from "@/app/components/assessment/work-permit/GreeceWorkPermitAssessment";
import { CroatiaWorkPermitAssessment } from "@/app/components/assessment/work-permit/CroatiaWorkPermitAssessment";
import { SlovakiaWorkPermitAssessment } from "@/app/components/assessment/work-permit/SlovakiaWorkPermitAssessment";
import { SloveniaWorkPermitAssessment } from "@/app/components/assessment/work-permit/SloveniaWorkPermitAssessment";
import { EstoniaWorkPermitAssessment } from "@/app/components/assessment/work-permit/EstoniaWorkPermitAssessment";
import { LatviaWorkPermitAssessment } from "@/app/components/assessment/work-permit/LatviaWorkPermitAssessment";
import { LithuaniaWorkPermitAssessment } from "@/app/components/assessment/work-permit/LithuaniaWorkPermitAssessment";
import { MaltaWorkPermitAssessment } from "@/app/components/assessment/work-permit/MaltaWorkPermitAssessment";
import { LuxembourgWorkPermitAssessment } from "@/app/components/assessment/work-permit/LuxembourgWorkPermitAssessment";
import { NorthMacedoniaWorkPermitAssessment } from "@/app/components/assessment/work-permit/NorthMacedoniaWorkPermitAssessment";
import { UsaWorkPermitAssessment } from "@/app/components/assessment/work-permit/UsaWorkPermitAssessment";
import { GermanyWorkPermitAssessment } from "@/app/components/assessment/work-permit/GermanyWorkPermitAssessment";
import { FranceWorkPermitAssessment } from "@/app/components/assessment/work-permit/FranceWorkPermitAssessment";
import { AustriaWorkPermitAssessment } from "@/app/components/assessment/work-permit/AustriaWorkPermitAssessment";
import { SwitzerlandWorkPermitAssessment } from "@/app/components/assessment/work-permit/SwitzerlandWorkPermitAssessment";
import {
  DEGERLENDIRME_PATHS,
  uzunDonemCountryPath,
  uzunDonemTestPath,
  type UzunDonemCountry,
} from "@/lib/assessment/navigation";
import { buildHomeWorkPermitHrefFromSlug } from "@/lib/home-section-nav";

export function CalismaIzniAssessmentPage({ country }: { country: UzunDonemCountry }) {
  const countryHref = uzunDonemCountryPath(country.slug);
  const homeWorkPermitHref = buildHomeWorkPermitHrefFromSlug(country.slug);

  return (
    <AssessmentShell
      crumbs={[
        { label: "Uzun dönem", href: DEGERLENDIRME_PATHS.uzunDonem },
        { label: country.name, href: countryHref },
        { label: "Çalışma izni" },
      ]}
      title={`${country.name} — çalışma izni uygunluk testi`}
      showDisclaimerBanner={false}
      backHref={homeWorkPermitHref}
      backLabel="← Ana sayfaya dön (çalışma izni)"
      currentPath={uzunDonemTestPath(country.slug, "calisma-izni")}
    >
      {country.slug === "ispanya" ? (
        <SpainWorkPermitAssessment />
      ) : country.slug === "abd" ? (
        <UsaWorkPermitAssessment />
      ) : country.slug === "cekya" ? (
        <CzechiaWorkPermitAssessment />
      ) : country.slug === "hollanda" ? (
        <NetherlandsWorkPermitAssessment />
      ) : country.slug === "polonya" ? (
        <PolandWorkPermitAssessment />
      ) : country.slug === "italya" ? (
        <ItalyWorkPermitAssessment />
      ) : country.slug === "portekiz" ? (
        <PortugalWorkPermitAssessment />
      ) : country.slug === "norvec" ? (
        <NorwayWorkPermitAssessment />
      ) : country.slug === "danimarka" ? (
        <DenmarkWorkPermitAssessment />
      ) : country.slug === "isvec" ? (
        <SwedenWorkPermitAssessment />
      ) : country.slug === "finlandiya" ? (
        <FinlandWorkPermitAssessment />
      ) : country.slug === "izlanda" ? (
        <IcelandWorkPermitAssessment />
      ) : country.slug === "macaristan" ? (
        <HungaryWorkPermitAssessment />
      ) : country.slug === "yunanistan" ? (
        <GreeceWorkPermitAssessment />
      ) : country.slug === "hirvatistan" ? (
        <CroatiaWorkPermitAssessment />
      ) : country.slug === "slovakya" ? (
        <SlovakiaWorkPermitAssessment />
      ) : country.slug === "slovenya" ? (
        <SloveniaWorkPermitAssessment />
      ) : country.slug === "estonya" ? (
        <EstoniaWorkPermitAssessment />
      ) : country.slug === "letonya" ? (
        <LatviaWorkPermitAssessment />
      ) : country.slug === "litvanya" ? (
        <LithuaniaWorkPermitAssessment />
      ) : country.slug === "malta" ? (
        <MaltaWorkPermitAssessment />
      ) : country.slug === "luksemburg" ? (
        <LuxembourgWorkPermitAssessment />
      ) : country.slug === "kuzey-makedonya" ? (
        <NorthMacedoniaWorkPermitAssessment />
      ) : country.slug === "almanya" ? (
        <GermanyWorkPermitAssessment />
      ) : country.slug === "fransa" ? (
        <FranceWorkPermitAssessment />
      ) : country.slug === "avusturya" ? (
        <AustriaWorkPermitAssessment />
      ) : country.slug === "isvicre" ? (
        <SwitzerlandWorkPermitAssessment />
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
