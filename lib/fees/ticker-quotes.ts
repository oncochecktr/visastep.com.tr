import type { FeeRecord } from "@/visa-intelligence/models/fee-record";
import type { FeeCountryItem } from "./countries";

export type FeeTickerQuote = {
  countryId: string;
  countryLabel: string;
  amount: number;
  currency: FeeRecord["currency"];
  amountTry?: number;
};

function headlineScore(record: FeeRecord): number {
  const type = record.visa_type.toLowerCase();

  if (/vfs|bls hizmet|hizmet bedeli|service bedeli|kosmos|idata|hizmet harç|vac başvurusu/.test(type)) {
    return -50;
  }
  if (record.amount <= 0) return -20;
  if (
    /standart|12\+|18\+|adult|age 12|ordinary|normal ücret|petition gerektirmeyen|mrv — petition gerektirmeyen/.test(
      type,
    )
  ) {
    return 100;
  }
  if (/b1|turist|visitor|schengen — standart/.test(type)) return 90;
  if (/6–|6-/.test(type)) return 40;
  return 10;
}

function pickHeadlineRecord(records: FeeRecord[]): FeeRecord | undefined {
  let best: FeeRecord | undefined;

  for (const record of records) {
    const score = headlineScore(record);
    if (score < 0) continue;

    if (!best || score > headlineScore(best)) {
      best = record;
      continue;
    }

    if (score === headlineScore(best) && record.amount > best.amount) {
      best = record;
    }
  }

  return best;
}

export function buildFeeTickerQuotes(
  records: FeeRecord[],
  countries: FeeCountryItem[],
): FeeTickerQuote[] {
  const grouped = new Map<string, FeeRecord[]>();

  for (const record of records) {
    const id = record.country.toLowerCase();
    const list = grouped.get(id) ?? [];
    list.push(record);
    grouped.set(id, list);
  }

  const quotes: FeeTickerQuote[] = [];

  for (const country of countries) {
    const countryRecords = grouped.get(country.id.toLowerCase());
    if (!countryRecords?.length) continue;

    const headline = pickHeadlineRecord(countryRecords);
    if (!headline || headline.amount <= 0) continue;

    quotes.push({
      countryId: country.id,
      countryLabel: country.label,
      amount: headline.amount,
      currency: headline.currency,
      amountTry: headline.amount_try,
    });
  }

  return quotes;
}
