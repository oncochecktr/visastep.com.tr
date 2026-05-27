import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";

export type SwitzerlandSpouseStatus =
  | "swiss_citizen"
  | "permit_b_c"
  | "permit_l"
  | "eu_eea_citizen"
  | "unsure";

export type SwitzerlandMarriageStatus = "first_marriage" | "previous_marriage_exists";

export type SwitzerlandLanguageStatus =
  | "yes_a1_certificate"
  | "course_enrolled"
  | "yes_but_expired"
  | "no";

export type SwitzerlandYesNoUnsure = "yes" | "no" | "unsure";
export type SwitzerlandChildrenTraveling = "yes" | "no";
export type SwitzerlandSoleCustody = "yes" | "no" | "not_applicable";

export type SwitzerlandFamilyAssessmentInput = {
  spouse_status: SwitzerlandSpouseStatus;
  marriage_status: SwitzerlandMarriageStatus;
  language_status: SwitzerlandLanguageStatus;
  sponsor_income: SwitzerlandYesNoUnsure;
  sponsor_housing: SwitzerlandYesNoUnsure;
  children_traveling: SwitzerlandChildrenTraveling;
  sole_custody: SwitzerlandSoleCustody;
};

export type SwitzerlandFamilyEligibility = "eligible" | "conditional" | "blocked";

export type SwitzerlandFamilyDocumentItem = FamilyReunificationDoc & {
  inclusion_reason?: string;
};

export type SwitzerlandFamilyAssessmentResult = {
  eligibility: SwitzerlandFamilyEligibility;
  application_channel: "embassy_vfs";
  warnings: string[];
  required_documents: SwitzerlandFamilyDocumentItem[];
  blocking_issues: string[];
  source_urls: string[];
  disclaimer_tr: string;
};
