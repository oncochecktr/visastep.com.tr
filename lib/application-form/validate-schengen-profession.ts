import type { ApplicationFormData } from "./types";

export function validateSchengenProfessionStep(data: ApplicationFormData): string[] {
  const p = data.profession;
  const missing: string[] = [];

  if (!p.occupation.trim()) missing.push("occupation");
  if (!p.employer.trim()) missing.push("employer");
  if (!p.employerAddress.trim()) missing.push("employerAddress");
  if (!p.employerPhone.trim()) missing.push("employerPhone");

  return missing;
}
