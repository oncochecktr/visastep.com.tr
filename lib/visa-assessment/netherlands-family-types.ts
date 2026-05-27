import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";

/** Hollanda'daki sponsor statüsü */
export type NetherlandsSponsorStatus =
  | "dutch_citizen"
  | "eu_eea_citizen"
  | "residence_permit_holder"
  | "refugee_status";

export type NetherlandsRelationshipType = "married" | "registered_partnership" | "unmarried_partner";

export type NetherlandsInburgeringStatus = "passed" | "exempt" | "not_yet" | "unknown";

export type NetherlandsIncomeStatus = "yes" | "no" | "not_applicable";

export type NetherlandsMvvStatus = "mvv_required" | "mvv_exempt" | "unsure";

export type NetherlandsChildrenTraveling = "yes" | "no";

export type NetherlandsSoleCustody = "yes" | "no" | "not_applicable";

/** Motor v1 — evli partner, standart MVV (route_groups: standard_partner) */
export type NetherlandsFamilyAssessmentInput = {
  sponsor_status: NetherlandsSponsorStatus;
  relationship_type: NetherlandsRelationshipType;
  inburgering: NetherlandsInburgeringStatus;
  sponsor_income: NetherlandsIncomeStatus;
  mvv_status: NetherlandsMvvStatus;
  children_traveling: NetherlandsChildrenTraveling;
  sole_custody: NetherlandsSoleCustody;
};

export type NetherlandsFamilyEligibility = "eligible" | "conditional" | "blocked";

export type NetherlandsApplicationChannel =
  | "embassy_mvv_then_ind"
  | "ind_sponsor"
  | "eu_verification";

export type NetherlandsFamilyDocumentItem = FamilyReunificationDoc & {
  inclusion_reason?: string;
};

export type NetherlandsFamilyAssessmentResult = {
  eligibility: NetherlandsFamilyEligibility;
  application_channel: NetherlandsApplicationChannel;
  process_type: "ind_driven";
  active_route_groups: readonly ["standard_partner"];
  warnings: string[];
  blocking_issues: string[];
  required_documents: NetherlandsFamilyDocumentItem[];
  source_urls: string[];
  disclaimer_tr: string;
};
