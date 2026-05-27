import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";

export type AustriaSpouseStatus =
  | "austrian_citizen"
  | "rwr_or_blue_card"
  | "eu_eea_citizen"
  | "settlement_other"
  | "unsure";

export type AustriaMarriageStatus = "first_marriage" | "previous_marriage_exists";
export type AustriaA1CertificateStatus =
  | "yes_goethe_or_osd"
  | "yes_but_expired"
  | "yes_other_provider"
  | "no";
export type AustriaYesNoUnsure = "yes" | "no" | "unsure";
export type AustriaChildrenTraveling = "yes" | "no";
export type AustriaSoleCustody = "yes" | "no" | "not_applicable";

export type AustriaFamilyAssessmentInput = {
  spouse_status: AustriaSpouseStatus;
  marriage_status: AustriaMarriageStatus;
  a1_certificate: AustriaA1CertificateStatus;
  sponsor_income: AustriaYesNoUnsure;
  sponsor_housing: AustriaYesNoUnsure;
  children_traveling: AustriaChildrenTraveling;
  sole_custody: AustriaSoleCustody;
};

export type AustriaFamilyEligibility = "eligible" | "conditional" | "blocked";

export type AustriaFamilyDocumentItem = FamilyReunificationDoc & {
  inclusion_reason?: string;
};

export type AustriaFamilyAssessmentResult = {
  eligibility: AustriaFamilyEligibility;
  application_channel: "embassy_vfs";
  warnings: string[];
  required_documents: AustriaFamilyDocumentItem[];
  blocking_issues: string[];
  source_urls: string[];
  disclaimer_tr: string;
};
