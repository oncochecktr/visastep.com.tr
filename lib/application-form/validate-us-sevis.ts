import {
  isUsFmVisaPurpose,
  isUsJ1VisaPurpose,
  isUsSevisVisaPurpose,
} from "@/lib/locales/us-visa-purposes";
import type { ApplicationFormData } from "./types";

function blank(s: string): boolean {
  return !s.trim();
}

function validateSchoolFields(s: ApplicationFormData["sevis"], missing: string[]): void {
  if (blank(s.schoolName)) missing.push("schoolName");
  if (blank(s.courseOfStudy)) missing.push("courseOfStudy");
  if (blank(s.schoolStreet1)) missing.push("schoolStreet1");
  if (blank(s.schoolCity)) missing.push("schoolCity");
  if (blank(s.schoolState)) missing.push("schoolState");
  if (blank(s.schoolZip)) missing.push("schoolZip");
}

export function validateUsSevisStep(data: ApplicationFormData): string[] {
  const purposeKey = data.travel.usVisaPurposeKey.trim();
  if (!isUsSevisVisaPurpose(purposeKey)) return [];

  const s = data.sevis;
  const missing: string[] = [];
  if (blank(s.sevisId)) missing.push("sevisId");

  if (isUsJ1VisaPurpose(purposeKey)) {
    if (blank(s.programNumber)) missing.push("programNumber");
    if (blank(s.intendToStudyInUs)) missing.push("intendToStudyInUs");
    if (s.intendToStudyInUs === "yes") validateSchoolFields(s, missing);
    return missing;
  }

  if (isUsFmVisaPurpose(purposeKey)) validateSchoolFields(s, missing);
  return missing;
}
