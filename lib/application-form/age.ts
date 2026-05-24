import { isCompleteDateMask } from "./date-mask";

type DateParts = { day: number; month: number; year: number };

function parseDateMask(value: string): DateParts | null {
  const v = value.trim();
  if (!isCompleteDateMask(v)) return null;
  const m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return null;
  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);
  if (!Number.isFinite(day) || !Number.isFinite(month) || !Number.isFinite(year)) return null;
  if (year < 1900 || year > 2100) return null;
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > 31) return null;
  return { day, month, year };
}

export function getAgeYears(birthDateMask: string, now = new Date()): number | null {
  const parts = parseDateMask(birthDateMask);
  if (!parts) return null;
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  let age = y - parts.year;
  if (m < parts.month || (m === parts.month && d < parts.day)) age -= 1;
  if (age < 0 || age > 130) return null;
  return age;
}

export function isMinorApplicant(birthDateMask: string): boolean {
  const age = getAgeYears(birthDateMask);
  return age != null && age < 18;
}

