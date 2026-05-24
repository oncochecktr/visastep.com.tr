import type { AdditionalPointOfContactEntry } from "./additional-point-of-contact";
import type { ApplicationFormData } from "./types";
import { isUsStudentVisaPurpose } from "@/lib/locales/us-visa-purposes";

function blank(s: string): boolean {
  return !s.trim();
}

function validateContact(entry: AdditionalPointOfContactEntry, index: number): string[] {
  const missing: string[] = [];
  const p = `contact${index}_`;
  if (blank(entry.surname)) missing.push(`${p}surname`);
  if (blank(entry.givenNames)) missing.push(`${p}givenNames`);
  if (blank(entry.street1)) missing.push(`${p}street1`);
  if (blank(entry.city)) missing.push(`${p}city`);
  if (blank(entry.country)) missing.push(`${p}country`);
  if (entry.stateDoesNotApply !== "yes" && blank(entry.state)) missing.push(`${p}state`);
  if (entry.postalDoesNotApply !== "yes" && blank(entry.postalCode)) missing.push(`${p}postalCode`);
  if (entry.phoneDoesNotApply !== "yes" && blank(entry.phone)) missing.push(`${p}phone`);
  if (entry.emailDoesNotApply !== "yes" && blank(entry.email)) missing.push(`${p}email`);
  return missing;
}

export function validateUsAdditionalPointOfContactStep(data: ApplicationFormData): string[] {
  if (!isUsStudentVisaPurpose(data.travel.usVisaPurposeKey)) return [];
  const contacts = data.additionalPointOfContact.contacts;
  const missing: string[] = [];
  contacts.forEach((entry, index) => {
    missing.push(...validateContact(entry, index));
  });
  return missing;
}
