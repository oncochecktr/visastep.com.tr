import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

/** ABD İrtibat adımı (DS-160). */
export function validateUsContactStep(data: ApplicationFormData): string[] {
  const c = data.usContact;
  const missing: string[] = [];

  const personKnown = c.contactPersonDoesNotKnow !== "yes";

  if (personKnown) {
    if (blank(c.contactSurname)) missing.push("contactSurname");
    if (blank(c.contactGivenNames)) missing.push("contactGivenNames");
  }

  const needsOrgName =
    c.contactPersonDoesNotKnow === "yes" || c.organizationDoesNotKnow !== "yes";

  if (needsOrgName && blank(c.organizationName)) {
    missing.push("organizationName");
  }

  if (c.contactPersonDoesNotKnow === "yes" && c.organizationDoesNotKnow === "yes") {
    missing.push("organizationName");
  }

  if (blank(c.relationship)) missing.push("relationship");
  if (blank(c.usStreet1)) missing.push("usStreet1");
  if (blank(c.usCity)) missing.push("usCity");
  if (blank(c.usState)) missing.push("usState");
  if (blank(c.phone)) missing.push("phone");
  if (c.emailDoesNotApply !== "yes" && blank(c.email)) missing.push("email");

  return missing;
}
