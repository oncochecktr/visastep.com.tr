/** Avusturya aile birleşimi — kısaltmalar */

const GLOSSARY: Record<string, string> = {
  rwrPlus: "RWR+ — Rot-Weiß-Rot Karte Plus (aile oturma izni)",
  rwr: "RWR — Rot-Weiß-Rot Karte (çalışma oturumu)",
  euBlueCard: "AB Mavi Kart — EU Blue Card",
  bmeia: "BMEIA — Avusturya Dışişleri Bakanlığı",
  landesbehoerde: "Landesbehörde — eyalet oturma makamı (karar)",
};

export function atTerm(key: keyof typeof GLOSSARY): string {
  return GLOSSARY[key] ?? key;
}
