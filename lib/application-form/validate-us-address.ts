import { validateSocialMediaAccounts } from "./social-media-account";
import type { ApplicationFormData } from "./types";

function blank(value: string): boolean {
  return !value.trim();
}

/** ABD Adres ve iletişim adımı. */
export function validateUsAddressStep(data: ApplicationFormData): string[] {
  const a = data.address;
  const missing: string[] = [];

  const stringFields = [
    "homeAddressLine1",
    "homeDistrict",
    "homeCity",
    "homePostalCode",
    "homeCountry",
    "primaryPhone",
    "otherPhonesLastFiveYears",
    "contactEmail",
    "otherEmailsLastFiveYears",
    "otherWebsitesLastFiveYears",
  ] as const;

  for (const key of stringFields) {
    if (blank(a[key])) missing.push(key);
  }

  missing.push(...validateSocialMediaAccounts(a.socialMediaAccounts));

  if (a.otherPhonesLastFiveYears === "yes" && blank(a.otherPhonesDetails)) {
    missing.push("otherPhonesDetails");
  }
  if (a.otherEmailsLastFiveYears === "yes" && blank(a.otherEmailsDetails)) {
    missing.push("otherEmailsDetails");
  }
  if (a.otherWebsitesLastFiveYears === "yes" && blank(a.otherWebsitesDetails)) {
    missing.push("otherWebsitesDetails");
  }

  return missing;
}
