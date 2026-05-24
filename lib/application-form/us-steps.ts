/** ABD DS-160 adım sırası (Getting Started hariç — 10 adım). */
export const US_FORM_STEP_IDS = [
  "personal",
  "travel",
  "travelCompanions",
  "previousUsTravel",
  "address",
  "passport",
  "usContact",
  "family",
  "workEducation",
  "additionalPointOfContact",
  "sevis",
  "crewVisa",
  "securityBackground",
] as const;

export type UsFormStepId = (typeof US_FORM_STEP_IDS)[number];
