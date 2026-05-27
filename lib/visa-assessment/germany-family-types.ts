import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";

/** Almanya'daki eş / sponsor statüsü */
export type GermanySpouseStatus =
  | "german_citizen"
  | "turkish_national_residence_permit"
  | "foreign_national_residence_permit"
  | "refugee_status"
  | "eu_eea_citizen";

export type GermanyMarriageStatus = "first_marriage" | "previous_marriage_exists";

export type GermanyA1CertificateStatus =
  | "yes_goethe_or_osd"
  | "yes_but_expired"
  | "yes_other_provider"
  | "no";

export type GermanyChildrenTraveling = "yes" | "no";

export type GermanySoleCustody = "yes" | "no" | "not_applicable";

export type GermanyFamilyAssessmentInput = {
  spouse_status: GermanySpouseStatus;
  marriage_status: GermanyMarriageStatus;
  a1_certificate: GermanyA1CertificateStatus;
  children_traveling: GermanyChildrenTraveling;
  sole_custody: GermanySoleCustody;
};

export type GermanyFamilyEligibility = "eligible" | "conditional" | "blocked";

export type GermanyApplicationChannel = "digital.diplo.de" | "idata";

export type GermanyFamilyDocumentItem = FamilyReunificationDoc & {
  /** Motorun bu belgeyi listeye alma gerekçesi */
  inclusion_reason?: string;
};

export type GermanyFamilyAssessmentResult = {
  eligibility: GermanyFamilyEligibility;
  application_channel: GermanyApplicationChannel;
  warnings: string[];
  required_documents: GermanyFamilyDocumentItem[];
  blocking_issues: string[];
  /** Resmi kaynak — tahmin değil */
  source_urls: string[];
  disclaimer_tr: string;
};
