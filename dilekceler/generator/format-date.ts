import { LETTER_PHRASES } from "./letter-phrases";
import type { LetterLang } from "./types";

const TR_MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

const EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Mektup gövdesinde seyahat tarihleri: 15.06.2026 */
export function formatDateDots(iso: string, lang: LetterLang): string {
  if (!iso) return LETTER_PHRASES[lang].dateMissing;
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  const dd = String(parseInt(d, 10)).padStart(2, "0");
  const mm = String(parseInt(m, 10)).padStart(2, "0");
  return `${dd}.${mm}.${y}`;
}

export function formatLetterDate(iso: string, lang: LetterLang): string {
  if (!iso) return LETTER_PHRASES[lang].dateMissing;
  if (lang === "tr") {
    const [y, m, mo] = iso.split("-");
    const idx = parseInt(m, 10) - 1;
    if (Number.isNaN(idx) || idx < 0 || idx > 11) return iso;
    return `${parseInt(mo, 10)} ${TR_MONTHS[idx]} ${y}`;
  }
  if (lang === "en") {
    const [y, m, mo] = iso.split("-");
    const idx = parseInt(m, 10) - 1;
    if (Number.isNaN(idx) || idx < 0 || idx > 11) return iso;
    return `${EN_MONTHS[idx]} ${parseInt(mo, 10)}, ${y}`;
  }
  return formatDateDots(iso, lang);
}
