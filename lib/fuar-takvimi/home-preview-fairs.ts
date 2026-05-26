/** Ana sayfa önizlemesi — statik 10 kayıt, ek fetch yok */

export type HomePreviewFair = {
  id: string;
  title: string;
  city: string;
  sector: string;
  dateLabel: string;
};

const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

function firstSector(sector: string | null): string {
  if (!sector) return "Trade fair";
  const first = sector.split("|")[0]?.trim() ?? sector;
  return first.length > 32 ? `${first.slice(0, 32)}…` : first;
}

function shortDateLabel(date: string | null): string {
  if (!date) return "";
  const m = date.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/);
  if (m) {
    const month = Number(m[1]);
    const year = m[3];
    if (month >= 1 && month <= 12) return `${MONTH_SHORT[month - 1]} ${year}`;
  }
  if (/april/i.test(date)) return "Apr 2026";
  if (/may/i.test(date)) return "May 2026";
  return date.split("·")[0]?.trim().slice(0, 12) ?? "";
}

/** build-fair-bundles ile uyumlu ilk 10 DE fuar */
export const HOME_PREVIEW_FAIRS: HomePreviewFair[] = [
  { id: "euroshop-801", title: "EUROSHOP", city: "Düsseldorf", sector: firstSector("Retail & Shop Fitting Equipment & Service | Marketing & Selling"), dateLabel: shortDateLabel("02/22/2026 · 5 days") },
  { id: "roof-timber-international-18796", title: "ROOF+TIMBER INTERNATIONAL", city: "Cologne", sector: firstSector("Building & Construction | Wood Working Industries"), dateLabel: shortDateLabel("02/24/2026 · 4 days") },
  { id: "fachdental-leipzig-938", title: "FACHDENTAL LEIPZIG", city: "Leipzig", sector: firstSector("Stomatology - Dentistry"), dateLabel: shortDateLabel("02/27/2026 · 2 days") },
  { id: "international-hardware-fair-practical-word-586", title: "INTERNATIONAL HARDWARE FAIR", city: "Cologne", sector: firstSector("Building & Construction | Home Show"), dateLabel: shortDateLabel("03/03/2026 · 4 days") },
  { id: "shk-e-essen-10252", title: "SHK+E ESSEN", city: "Essen", sector: firstSector("Heating - Air Conditioning"), dateLabel: shortDateLabel("03/17/2026 · 4 days") },
  { id: "gartentraume-ulm-18972", title: "GARTENTRÄUME ULM", city: "Ulm", sector: firstSector("Gardening"), dateLabel: shortDateLabel("03/20/2026 · 3 days") },
  { id: "analytica-102", title: "ANALYTICA", city: "Munich", sector: firstSector("Laboratory Equipment & Technologies"), dateLabel: shortDateLabel("03/24/2026 · 4 days") },
  { id: "ceramitec-406", title: "CERAMITEC", city: "Munich", sector: firstSector("Stone, Marble & Ceramics"), dateLabel: shortDateLabel("03/24/2026 · 3 days") },
  { id: "faf-farbe-ausbau-fassade-949", title: "FAF", city: "Cologne", sector: firstSector("Building & Construction"), dateLabel: shortDateLabel("03/24/2026 · 4 days") },
  { id: "fensterbau-frontale-968", title: "FENSTERBAU FRONTALE", city: "Nuremberg", sector: firstSector("Building & Construction"), dateLabel: shortDateLabel("03/24/2026 · 4 days") },
];
