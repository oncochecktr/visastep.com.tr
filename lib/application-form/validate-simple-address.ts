import type { ApplicationFormData } from "./types";

const ADDRESS_REQUIRED = ["street", "city", "country"] as const;

/** Schengen / genel akış: adres + kişisel iletişim (telefon, e-posta) */
export function validateSimpleAddressStep(data: ApplicationFormData): string[] {
  const missing: string[] = ADDRESS_REQUIRED.filter((key) => !data.address[key].trim());
  if (!data.personal.phone.trim()) missing.push("phone");
  if (!data.personal.email.trim()) missing.push("email");
  return missing;
}
