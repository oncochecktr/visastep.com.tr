import {
  US_SECURITY_QUESTION_KEYS,
  securityExplainKey,
} from "./security-background-questions";
import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

/** ABD Güvenlik ve geçmiş — tüm Evet/Hayır + Evet ise açıklama. */
export function validateUsSecurityBackgroundStep(data: ApplicationFormData): string[] {
  const s = data.securityBackground;
  const missing: string[] = [];

  for (const key of US_SECURITY_QUESTION_KEYS) {
    const answer = s[key] ?? "";
    if (blank(answer)) {
      missing.push(key);
      continue;
    }
    if (answer === "yes" && blank(s[securityExplainKey(key)] ?? "")) {
      missing.push(securityExplainKey(key));
    }
  }

  return missing;
}
