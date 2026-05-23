/** DS-160 Security and Background — Parts 1–5 (27 Yes/No questions). */
export const US_SECURITY_PARTS = [
  {
    part: 1,
    keys: ["communicableDisease", "disorderThreat", "drugAbuse"] as const,
  },
  {
    part: 2,
    keys: [
      "arrestedOrConvicted",
      "controlledSubstances",
      "prostitution",
      "moneyLaundering",
      "humanTrafficking",
      "aidedHumanTrafficking",
      "familyHumanTraffickingBenefit",
    ] as const,
  },
  {
    part: 3,
    keys: [
      "espionageOrIllegalActivity",
      "terroristActivities",
      "terroristSupport",
      "terroristOrganizationMember",
      "terroristFamilyMember",
      "genocide",
      "torture",
      "extrajudicialKillings",
      "childSoldiers",
      "religiousFreedomViolations",
      "forcedAbortionSterilization",
      "organTransplantation",
    ] as const,
  },
  {
    part: 4,
    keys: ["immigrationFraud", "deportedFromCountry"] as const,
  },
  {
    part: 5,
    keys: ["withheldUsChildCustody", "illegalUsVoting", "renouncedUsCitizenshipTax"] as const,
  },
] as const;

export const US_SECURITY_QUESTION_KEYS = US_SECURITY_PARTS.flatMap((p) => [...p.keys]);

export type SecurityQuestionKey = (typeof US_SECURITY_QUESTION_KEYS)[number];

export type SecurityExplainKey = `${SecurityQuestionKey}Explain`;

export type SecurityBackgroundInfo = Record<SecurityQuestionKey | SecurityExplainKey, string>;

export function emptySecurityBackground(): SecurityBackgroundInfo {
  const out = {} as SecurityBackgroundInfo;
  for (const key of US_SECURITY_QUESTION_KEYS) {
    out[key] = "";
    out[`${key}Explain`] = "";
  }
  return out;
}

export function securityExplainKey(key: SecurityQuestionKey): SecurityExplainKey {
  return `${key}Explain`;
}

/** Tüm güvenlik sorularını Hayır + açıklamaları temizle. */
export function allSecurityAnswersNo(current: SecurityBackgroundInfo): SecurityBackgroundInfo {
  const next = { ...current };
  for (const key of US_SECURITY_QUESTION_KEYS) {
    next[key] = "no";
    next[securityExplainKey(key)] = "";
  }
  return next;
}
