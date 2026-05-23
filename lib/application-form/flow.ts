/** ABD kartından gelen `amac` değerleri (DS-160). */
export const US_VISA_PURPOSES = [
  "B1/B2",
  "F1",
  "M1",
  "J1",
  "C1/D",
  "H1B",
  "L1",
  "O1",
  "R1",
  "OTHER",
] as const;

import { SCHENGEN_PURPOSE_VALUES } from "@/lib/locales/schengen-purposes";

/** Schengen kartından gelen `amac` değerleri. */
export const SCHENGEN_PURPOSES = SCHENGEN_PURPOSE_VALUES;

const US_SET = new Set<string>(US_VISA_PURPOSES);
const SCHENGEN_SET = new Set<string>(SCHENGEN_PURPOSES);

export type FormFlow = "general" | "us" | "schengen";

export function resolveFormFlow(amac: string | null): FormFlow {
  if (amac && US_SET.has(amac)) return "us";
  if (amac && SCHENGEN_SET.has(amac)) return "schengen";
  return "general";
}

export function isUsVisaPurpose(amac: string | null): boolean {
  return resolveFormFlow(amac) === "us";
}

export function isSchengenPurpose(amac: string | null): boolean {
  return resolveFormFlow(amac) === "schengen";
}
