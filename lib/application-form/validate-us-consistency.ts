import type { ApplicationFormData } from "./types";

/** i18n key under `consistency` in application locales */
export type UsConsistencyWarningCode =
  | "formerSpouseWhileSingle"
  | "spouseMissingWhileMarried"
  | "formerSpouseCountMismatch";

function parseFormerSpouseCount(raw: string): number {
  const n = parseInt(raw.trim(), 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function formerSpouseRowsWithData(data: ApplicationFormData): number {
  return data.family.formerSpouses.filter(
    (row) =>
      row.surname.trim() ||
      row.givenNames.trim() ||
      row.birthDate.trim() ||
      row.marriageDate.trim(),
  ).length;
}

/** DS-160 tutarlılık uyarıları (engel değil; export meta + UI). */
export function validateUsConsistency(data: ApplicationFormData): UsConsistencyWarningCode[] {
  const warnings: UsConsistencyWarningCode[] = [];
  const marital = data.personal.maritalStatus;
  const declaredCount = parseFormerSpouseCount(data.family.numberOfFormerSpouses);
  const filledRows = formerSpouseRowsWithData(data);

  if ((marital === "single" || marital === "") && (declaredCount > 0 || filledRows > 0)) {
    warnings.push("formerSpouseWhileSingle");
  }

  if (marital === "married") {
    if (!data.family.spouseSurname.trim() || !data.family.spouseGivenNames.trim()) {
      warnings.push("spouseMissingWhileMarried");
    }
  }

  if (declaredCount > 0 && filledRows > 0 && declaredCount !== filledRows) {
    warnings.push("formerSpouseCountMismatch");
  }

  return warnings;
}
