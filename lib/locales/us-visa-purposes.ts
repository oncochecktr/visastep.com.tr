import type { Locale } from "@/lib/locales/home";

/** DS-160 formda desteklenen vize türleri (koşullu adımlar tanımlı). */
export const US_VISA_PURPOSE_VALUES = [
  "B1/B2",
  "F1",
  "M1",
  "J1",
  "C1/D",
] as const;

export type UsVisaPurposeValue = (typeof US_VISA_PURPOSE_VALUES)[number];

export type UsVisaPurposeOption = { value: UsVisaPurposeValue; label: string };

export const usVisaPurposesTr: UsVisaPurposeOption[] = [
  { value: "B1/B2", label: "B1/B2 – İş + turistik" },
  { value: "F1", label: "F1 – Öğrenci" },
  { value: "M1", label: "M1 – Mesleki eğitim" },
  { value: "J1", label: "J1 – Değişim programı" },
  { value: "C1/D", label: "C1/D – Mürettebat (gemi / uçuş)" },
];

export const usVisaPurposesEn: UsVisaPurposeOption[] = [
  { value: "B1/B2", label: "B1/B2 – Business + tourism" },
  { value: "F1", label: "F1 – Student" },
  { value: "M1", label: "M1 – Vocational" },
  { value: "J1", label: "J1 – Exchange" },
  { value: "C1/D", label: "C1/D – Crew (sea / air)" },
];

export const usVisaPurposesRu: UsVisaPurposeOption[] = [
  { value: "B1/B2", label: "B1/B2 – Бизнес + туризм" },
  { value: "F1", label: "F1 – Студент" },
  { value: "M1", label: "M1 – Профобразование" },
  { value: "J1", label: "J1 – Обмен" },
  { value: "C1/D", label: "C1/D – Экипаж" },
];

const US_SET = new Set<string>(US_VISA_PURPOSE_VALUES);

export function normalizeUsVisaPurpose(raw: string | null): UsVisaPurposeValue | null {
  if (!raw) return null;
  const decoded = decodeURIComponent(raw).trim();
  return US_SET.has(decoded) ? (decoded as UsVisaPurposeValue) : null;
}

export function getUsVisaPurposeLabel(value: string, locale: Locale): string {
  const list =
    locale === "en" ? usVisaPurposesEn : locale === "ru" ? usVisaPurposesRu : usVisaPurposesTr;
  return list.find((p) => p.value === value)?.label ?? value;
}

export function getUsVisaPurposeOptions(locale: Locale): UsVisaPurposeOption[] {
  return locale === "en" ? usVisaPurposesEn : locale === "ru" ? usVisaPurposesRu : usVisaPurposesTr;
}

/** DS-160: Additional Point of Contact — F, M, J applicants only */
export const US_STUDENT_VISA_PURPOSE_KEYS = ["F1", "M1", "J1"] as const;
export type UsStudentVisaPurposeKey = (typeof US_STUDENT_VISA_PURPOSE_KEYS)[number];

const US_STUDENT_SET = new Set<string>(US_STUDENT_VISA_PURPOSE_KEYS);

export function isUsStudentVisaPurpose(key: string | null | undefined): boolean {
  if (!key) return false;
  return US_STUDENT_SET.has(key.trim());
}

/** DS-160: SEVIS Information — F and M visa applicants only */
export const US_FM_VISA_PURPOSE_KEYS = ["F1", "M1"] as const;
export type UsFmVisaPurposeKey = (typeof US_FM_VISA_PURPOSE_KEYS)[number];

const US_FM_SET = new Set<string>(US_FM_VISA_PURPOSE_KEYS);

export function isUsFmVisaPurpose(key: string | null | undefined): boolean {
  if (!key) return false;
  return US_FM_SET.has(key.trim());
}

/** DS-160: SEVIS Information — F, M, and J applicants */
export function isUsSevisVisaPurpose(key: string | null | undefined): boolean {
  return isUsStudentVisaPurpose(key);
}

export function isUsJ1VisaPurpose(key: string | null | undefined): boolean {
  if (!key) return false;
  return key.trim() === "J1";
}

/** DS-160: Crew Visa Information — C1/D applicants */
export const US_CREW_VISA_PURPOSE_KEY = "C1/D" as const;

export function isUsCrewVisaPurpose(key: string | null | undefined): boolean {
  if (!key) return false;
  return key.trim() === US_CREW_VISA_PURPOSE_KEY;
}
