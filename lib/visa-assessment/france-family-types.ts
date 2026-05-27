import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";

export type FranceSpouseStatus =
  | "french_citizen"
  | "eu_eea_citizen"
  | "foreign_titre_18_months"
  | "refugee_status"
  | "unsure";

export type FranceMarriageStatus = "first_marriage" | "previous_marriage_exists";

export type FranceYesNoUnsure = "yes" | "no" | "unsure";

export type FranceChildrenTraveling = "yes" | "no";

export type FranceSoleCustody = "yes" | "no" | "not_applicable";

export type FranceFamilyAssessmentInput = {
  spouse_status: FranceSpouseStatus;
  marriage_status: FranceMarriageStatus;
  sponsor_residence_18_months: FranceYesNoUnsure;
  sponsor_income: FranceYesNoUnsure;
  sponsor_housing: FranceYesNoUnsure;
  children_traveling: FranceChildrenTraveling;
  sole_custody: FranceSoleCustody;
};

export type FranceApplicationChannel =
  | "vie_privee_france_visas"
  | "regroupement_ofii_then_visas"
  | "eu_family_route";

export type FranceFamilyDocumentItem = FamilyReunificationDoc & {
  inclusion_reason?: string;
};

export type FranceProcessStep = {
  order: number;
  title_tr: string;
  body_tr: string;
};

export type FranceFamilyAssessmentResult = {
  eligibility: "eligible" | "conditional" | "blocked";
  application_channel: FranceApplicationChannel;
  process_type: "ofii_driven";
  active_route_groups: string[];
  process_steps: FranceProcessStep[];
  warnings: string[];
  required_documents: FranceFamilyDocumentItem[];
  blocking_issues: string[];
  source_urls: string[];
  disclaimer_tr: string;
};
