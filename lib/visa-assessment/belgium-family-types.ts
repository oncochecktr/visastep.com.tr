import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";

export type BelgiumSpouseStatus =
  | "belgian_citizen"
  | "foreign_residence"
  | "eu_eea_citizen"
  | "refugee_status"
  | "unsure";

export type BelgiumMarriageStatus = "first_marriage" | "previous_marriage_exists";
export type BelgiumYesNoUnsure = "yes" | "no" | "unsure";
export type BelgiumChildrenTraveling = "yes" | "no";
export type BelgiumSoleCustody = "yes" | "no" | "not_applicable";

export type BelgiumFamilyAssessmentInput = {
  spouse_status: BelgiumSpouseStatus;
  marriage_status: BelgiumMarriageStatus;
  sponsor_income: BelgiumYesNoUnsure;
  sponsor_housing: BelgiumYesNoUnsure;
  children_traveling: BelgiumChildrenTraveling;
  sole_custody: BelgiumSoleCustody;
};

export type BelgiumFamilyEligibility = "eligible" | "conditional" | "blocked";

export type BelgiumFamilyDocumentItem = FamilyReunificationDoc & {
  inclusion_reason?: string;
};

export type BelgiumFamilyAssessmentResult = {
  eligibility: BelgiumFamilyEligibility;
  application_channel: "visa_on_web_vfs";
  warnings: string[];
  required_documents: BelgiumFamilyDocumentItem[];
  blocking_issues: string[];
  source_urls: string[];
  disclaimer_tr: string;
};
