/** Görünen format: GG/AA/YYYY */
export const DATE_MASK_PLACEHOLDER = "GG/AA/YYYY";

const MONTH_TO_NUM: Record<string, string> = {
  JAN: "01",
  FEB: "02",
  MAR: "03",
  APR: "04",
  MAY: "05",
  JUN: "06",
  JUL: "07",
  AUG: "08",
  SEP: "09",
  OCT: "10",
  NOV: "11",
  DEC: "12",
};

/** Kullanıcı girişini GG/AA/YYYY maskesine çevirir. */
export function formatDateMaskInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export function isCompleteDateMask(value: string): boolean {
  return /^\d{2}\/\d{2}\/\d{4}$/.test(value.trim());
}

/** HTML date (YYYY-MM-DD) → GG/AA/YYYY */
export function isoToDateMask(iso: string): string {
  const m = iso.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

/** Eski gün + ay (JAN) + yıl alanlarından tek tarih. */
export function dateMaskFromParts(day: string, month: string, year: string): string {
  if (!day.trim() || !year.trim()) return "";
  const monthRaw = month.trim().toUpperCase();
  const monthNum =
    MONTH_TO_NUM[monthRaw] ??
    (monthRaw.length <= 2 ? monthRaw.replace(/\D/g, "").padStart(2, "0") : "");
  if (!monthNum) return "";
  return `${day.replace(/\D/g, "").padStart(2, "0")}/${monthNum}/${year.replace(/\D/g, "")}`;
}

export function normalizeStoredDate(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return isoToDateMask(trimmed);
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(trimmed)) return trimmed;
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 8) return formatDateMaskInput(digits);
  return trimmed;
}
