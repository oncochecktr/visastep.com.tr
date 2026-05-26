import type { FairFilters, FairListItem } from "./types";

const MONTH_NAMES: Record<string, number> = {
  jan: 1,
  january: 1,
  ocak: 1,
  feb: 2,
  february: 2,
  subat: 2,
  şubat: 2,
  mar: 3,
  march: 3,
  mart: 3,
  apr: 4,
  april: 4,
  nisan: 4,
  may: 5,
  mayis: 5,
  haziran: 6,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  temmuz: 7,
  aug: 8,
  august: 8,
  agustos: 8,
  ağustos: 8,
  sep: 9,
  september: 9,
  eylul: 9,
  eyül: 9,
  oct: 10,
  october: 10,
  ekim: 10,
  nov: 11,
  november: 11,
  kasim: 11,
  aralık: 12,
  dec: 12,
  december: 12,
};

function parseMonthFromDate(date: string | null): number | null {
  if (!date) return null;
  const lower = date.toLowerCase();

  const slash = lower.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{2,4})\b/);
  if (slash) return Number(slash[1]);

  for (const [name, num] of Object.entries(MONTH_NAMES)) {
    if (lower.includes(name)) return num;
  }
  return null;
}

function uniqueSorted(values: (string | null | undefined)[]): string[] {
  return [...new Set(values.filter((v): v is string => Boolean(v && v.trim())))]
    .map((v) => v.trim())
    .sort((a, b) => a.localeCompare(b, "tr"));
}

export function filterFairs(items: FairListItem[], filters: FairFilters): FairListItem[] {
  const city = filters.city?.trim().toLowerCase();
  const sector = filters.sector?.trim().toLowerCase();
  const month = filters.month ? Number(filters.month) : null;
  const query = filters.query?.trim().toLowerCase();

  return items.filter((item) => {
    if (city && (item.city?.toLowerCase() ?? "") !== city) return false;
    if (sector) {
      const hay = `${item.sector ?? ""} ${item.searchText}`.toLowerCase();
      if (!hay.includes(sector)) return false;
    }
    if (month && parseMonthFromDate(item.date) !== month) return false;
    if (query && !item.searchText.includes(query) && !item.title.toLowerCase().includes(query)) {
      return false;
    }
    return true;
  });
}

export function buildFilterOptions(items: FairListItem[]) {
  const cities = uniqueSorted(items.map((i) => i.city));
  const sectors = uniqueSorted(
    items.flatMap((i) => (i.sector ? i.sector.split("|").map((s) => s.trim()) : [])),
  );
  const months = new Set<number>();
  for (const item of items) {
    const m = parseMonthFromDate(item.date);
    if (m) months.add(m);
  }
  return {
    cities,
    sectors,
    months: [...months].sort((a, b) => a - b),
  };
}

export function monthLabel(month: number): string {
  const labels = [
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
  return labels[month - 1] ?? String(month);
}
