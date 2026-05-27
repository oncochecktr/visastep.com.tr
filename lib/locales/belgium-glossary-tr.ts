/** Belçika aile birleşimi — kısaltmalar (KISALTMA — açıklama) */

const GLOSSARY: Record<string, string> = {
  ibz: "IBZ — Belçika Göç Dairesi (Immigration Office)",
  vow: "VOW — Visa On Web (resmi çevrimiçi vize formu)",
  visaD: "Visa D — ulusal uzun süreli vize (90 günden fazla)",
  vfs: "VFS — vize başvuru merkezi (Türkiye'de randevu)",
};

export function beTerm(key: keyof typeof GLOSSARY): string {
  return GLOSSARY[key] ?? key;
}
