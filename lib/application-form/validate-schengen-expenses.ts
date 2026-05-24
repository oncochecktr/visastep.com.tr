import type { ApplicationFormData } from "./types";
import { hasSubsistenceMean, parseSubsistenceMeans } from "./schengen-subsistence-means";

const EXPENSES_REQUIRED = ["travelExpensesCoveredBy"] as const;

export function validateSchengenExpensesStep(data: ApplicationFormData): string[] {
  const t = data.travel;
  const missing: string[] = EXPENSES_REQUIRED.filter((key) => !t[key].trim());

  if (t.travelExpensesCoveredBy === "sponsor" && !t.travelExpensesSponsorDetails.trim()) {
    missing.push("travelExpensesSponsorDetails");
  }

  if (parseSubsistenceMeans(t.subsistenceMeans).length === 0) {
    missing.push("subsistenceMeans");
  }

  if (hasSubsistenceMean(t.subsistenceMeans, "other") && !t.subsistenceMeansOther.trim()) {
    missing.push("subsistenceMeansOther");
  }

  return missing;
}
