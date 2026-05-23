import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

/** ABD Seyahat Arkadaşları adımı. */
export function validateUsTravelCompanionsStep(data: ApplicationFormData): string[] {
  const c = data.travelCompanions;
  const missing: string[] = [];

  if (blank(c.othersTraveling)) missing.push("othersTraveling");
  if (blank(c.travelingAsGroup)) missing.push("travelingAsGroup");

  if (c.othersTraveling === "yes") {
    const valid = c.companions.some(
      (p) => p.surname.trim() && p.givenNames.trim() && p.relationship.trim(),
    );
    if (!valid) missing.push("companions");
  }

  if (c.travelingAsGroup === "yes" && blank(c.groupName)) {
    missing.push("groupName");
  }

  return missing;
}
