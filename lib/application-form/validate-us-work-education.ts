import { isInstitutionAttendanceComplete } from "./institution-attendance";
import { isPreviousEmployerComplete } from "./previous-employer";
import {
  occupationIsNotEmployed,
  occupationNeedsEmployerBlock,
} from "./us-occupations";
import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

/** ABD İş / Eğitim adımı. */
export function validateUsWorkEducationStep(data: ApplicationFormData): string[] {
  const p = data.profession;
  const missing: string[] = [];
  const occ = p.presentOccupation;

  if (blank(occ)) missing.push("presentOccupation");

  if (occupationIsNotEmployed(occ)) {
    if (blank(p.notEmployedExplain)) missing.push("notEmployedExplain");
  } else if (occupationNeedsEmployerBlock(occ)) {
    if (blank(p.employer)) missing.push("employer");
    if (blank(p.employerStreet1)) missing.push("employerStreet1");
    if (blank(p.employerCity)) missing.push("employerCity");
    if (p.employerStateDoesNotApply !== "yes" && blank(p.employerState)) {
      missing.push("employerState");
    }
    if (p.employerZipDoesNotApply !== "yes" && blank(p.employerZip)) {
      missing.push("employerZip");
    }
    if (blank(p.employerPhone)) missing.push("employerPhone");
    if (blank(p.employerCountry)) missing.push("employerCountry");
    if (blank(p.employmentStartDate)) missing.push("employmentStartDate");
    if (p.monthlyIncomeDoesNotApply !== "yes" && blank(p.monthlyIncome)) {
      missing.push("monthlyIncome");
    }
    if (blank(p.jobDuties)) missing.push("jobDuties");
  }

  if (blank(p.previouslyEmployed)) missing.push("previouslyEmployed");
  if (p.previouslyEmployed === "yes") {
    const valid = p.previousEmployers.some(isPreviousEmployerComplete);
    if (!valid) missing.push("previousEmployers");
  }

  if (blank(p.attendedSecondaryPlus)) missing.push("attendedSecondaryPlus");
  if (p.attendedSecondaryPlus === "yes") {
    const valid = p.institutions.some(isInstitutionAttendanceComplete);
    if (!valid) missing.push("institutions");
  }

  if (blank(p.belongsToClanOrTribe)) missing.push("belongsToClanOrTribe");
  if (p.belongsToClanOrTribe === "yes" && blank(p.clanOrTribeName)) {
    missing.push("clanOrTribeName");
  }

  if (!p.languages.some((l) => l.name.trim())) missing.push("languages");

  if (blank(p.traveledLastFiveYears)) missing.push("traveledLastFiveYears");
  if (p.traveledLastFiveYears === "yes") {
    if (!p.travelCountries.some((c) => c.country.trim())) missing.push("travelCountries");
  }

  if (blank(p.belongedToOrganization)) missing.push("belongedToOrganization");
  if (p.belongedToOrganization === "yes") {
    if (!p.organizations.some((o) => o.name.trim())) missing.push("organizations");
  }

  if (blank(p.specializedSkills)) missing.push("specializedSkills");
  if (p.specializedSkills === "yes" && blank(p.specializedSkillsExplain)) {
    missing.push("specializedSkillsExplain");
  }

  if (blank(p.servedInMilitary)) missing.push("servedInMilitary");
  if (p.servedInMilitary === "yes") {
    if (blank(p.militaryCountry)) missing.push("militaryCountry");
    if (blank(p.militaryBranch)) missing.push("militaryBranch");
    if (blank(p.militaryRank)) missing.push("militaryRank");
    if (blank(p.militarySpecialty)) missing.push("militarySpecialty");
    if (blank(p.militaryDateFrom)) missing.push("militaryDateFrom");
    if (blank(p.militaryDateTo)) missing.push("militaryDateTo");
  }

  if (blank(p.paramilitaryInvolvement)) missing.push("paramilitaryInvolvement");
  if (p.paramilitaryInvolvement === "yes" && blank(p.paramilitaryExplain)) {
    missing.push("paramilitaryExplain");
  }

  return missing;
}
