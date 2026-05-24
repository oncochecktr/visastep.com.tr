import type { FeeRecord, FetchStatus, SourceHealth } from "../models/fee-record";
import type { SourceDefinition } from "../models/source-definition";
import type { ParsedFeeRow, ParseResult } from "../parsers/types";
import { isoNow } from "../utils/duration";

function toFeeCurrency(raw: string): FeeRecord["currency"] | null {
  const upper = raw.toUpperCase();
  if (upper === "EUR" || upper === "USD" || upper === "GBP" || upper === "TRY") {
    return upper;
  }
  return null;
}

export function normalizeFeeRows(
  rows: ParsedFeeRow[],
  source: SourceDefinition,
  parseResult: ParseResult,
  fetchStatus: FetchStatus,
  sourceHealth: SourceHealth,
  fetchedAt: string,
): FeeRecord[] {
  const verified = parseResult.confidence >= 0.6 && fetchStatus === "success";

  return rows
    .map((row) => {
      const currency = toFeeCurrency(row.currency);
      if (!currency || !row.visa_type.trim()) return null;

      return {
        country: source.country,
        visa_type: row.visa_type.trim(),
        amount: row.amount,
        currency,
        source_name: source.source_name,
        source_url: source.official_url,
        last_checked: fetchedAt || isoNow(),
        verified,
        fetch_status: fetchStatus,
        source_health: sourceHealth,
      } satisfies FeeRecord;
    })
    .filter((r): r is FeeRecord => r != null);
}
