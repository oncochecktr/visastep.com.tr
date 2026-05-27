/** İsviçre aile birleşimi — kısaltmalar */

const GLOSSARY: Record<string, string> = {
  sem: "SEM — İsviçre Göç Bürosu (State Secretariat for Migration)",
  permitB: "B izni — Aufenthaltsbewilligung (oturma izni)",
  permitC: "C izni — Niederlassungsbewilligung (yerleşim izni)",
  permitL: "L izni — Kurzaufenthaltsbewilligung (kısa süreli)",
  eda: "EDA — İsviçre Dışişleri Bakanlığı",
  kanton: "Kanton — İsviçre eyaleti (dil ve oturma kuralları kantona göre değişir)",
};

export function chTerm(key: keyof typeof GLOSSARY): string {
  return GLOSSARY[key] ?? key;
}
