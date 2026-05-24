import { SCHENGEN_PURPOSE_VALUES } from "@/lib/locales/schengen-purposes";
import {
  normalizeUsVisaPurpose,
  US_VISA_PURPOSE_VALUES,
} from "@/lib/locales/us-visa-purposes";

/** ABD kartından gelen `amac` değerleri (DS-160). */
export { US_VISA_PURPOSE_VALUES };
export { normalizeUsVisaPurpose };

/** Schengen kartından gelen `amac` değerleri. */
export const SCHENGEN_PURPOSES = SCHENGEN_PURPOSE_VALUES;

const SCHENGEN_SET = new Set<string>(SCHENGEN_PURPOSES);

export type FormFlow = "general" | "us" | "schengen";

export function resolveFormFlow(amac: string | null): FormFlow {
  if (normalizeUsVisaPurpose(amac)) return "us";
  if (amac && SCHENGEN_SET.has(amac)) return "schengen";
  return "general";
}

export function isUsVisaPurpose(amac: string | null): boolean {
  return resolveFormFlow(amac) === "us";
}

export function isSchengenPurpose(amac: string | null): boolean {
  return resolveFormFlow(amac) === "schengen";
}
