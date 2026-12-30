import { feeCache } from "../cache/store";
import { connect } from "../connectors";
import { getExchangeRates, toTry } from "../exchange/tcmb";
import { evaluateSourceHealth, resolveFetchStatus } from "../health/evaluate";
import type { FeeRecord, FeesMeta, FeesResult } from "../models/fee-record";
import type { SourceDefinition } from "../models/source-definition";
import { normalizeFeeRows } from "../normalizers/fee-normalizer";
import { getParser } from "../parsers/registry";
import { getEnabledFeeSources } from "../registry";
import { isoNow, parseDuration } from "../utils/duration";
import { resolveFetchUrls } from "../utils/cloudflare";

type GetFeesOptions = {
  forceRefresh?: boolean;
};

async function fetchSourceRecords(source: SourceDefinition): Promise<{
  records: FeeRecord[];
  fetchedAt: string;
  parserVersion?: string;
}> {
  const parser = getParser(source.parser);
  if (!parser) {
    throw new Error(`Parser not found: ${source.parser}`);
  }

  let fetchedAt = isoNow();
  let parsed;
  let usedSnapshot = false;

  try {
    const raw = await connect(source.connector, resolveFetchUrls(source));
    fetchedAt = raw.fetchedAt;
    parsed = parser.parse(raw.body, { source, fetchedAt: raw.fetchedAt });
  } catch {
    parsed = { rows: [], parser_version: "fetch-error", confidence: 0 };
  }

  if (parsed.rows.length === 0 && source.snapshot?.length) {
    parsed = {
      rows: source.snapshot,
      parser_version: `${parser.version}+snapshot`,
      confidence: 0.75,
    };
    usedSnapshot = true;
  }

  const fetchStatus: FeeRecord["fetch_status"] =
    usedSnapshot || parsed.parser_version.includes("snapshot")
      ? "stale"
      : parsed.rows.length > 0
        ? "success"
        : "failed";

  const sourceHealth = usedSnapshot
    ? "degraded"
    : evaluateSourceHealth(fetchStatus, false, parsed.rows.length > 0);

  const records = normalizeFeeRows(
    parsed.rows,
    source,
    parsed,
    fetchStatus,
    sourceHealth,
    fetchedAt,
  );

  return {
    records,
    fetchedAt,
    parserVersion: parsed.parser_version,
  };
}

async function resolveSource(
  source: SourceDefinition,
  forceRefresh: boolean,
): Promise<FeeRecord[]> {
  const cached = feeCache.get(source.id);
  const now = Date.now();
  const refreshMs = parseDuration(source.refresh_interval);
  const staleMs = parseDuration(source.stale_tolerance);
  const cacheAge = cached ? now - cached.fetchedAt : Infinity;
  const needsRefresh = forceRefresh || !cached || cacheAge > refreshMs;
  const withinStale = cached != null && cacheAge <= staleMs;

  if (!needsRefresh && cached) {
    return cached.records.map((r) => ({
      ...r,
      fetch_status: "success" as const,
      source_health: "healthy" as const,
    }));
  }

  if (needsRefresh) {
    try {
      const fresh = await fetchSourceRecords(source);
      feeCache.set(source.id, {
        records: fresh.records,
        fetchedAt: Date.now(),
        parserVersion: fresh.parserVersion,
      });
      return fresh.records;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown fetch error";
      if (cached && withinStale) {
        feeCache.set(source.id, {
          ...cached,
          lastError: message,
        });
        const fetchStatus = resolveFetchStatus(false, true, withinStale);
        const sourceHealth = evaluateSourceHealth(fetchStatus, true, cached.records.length > 0);
        return cached.records.map((r) => ({
          ...r,
          fetch_status: fetchStatus,
          source_health: sourceHealth,
          last_checked: new Date(cached.fetchedAt).toISOString(),
        }));
      }
      throw err;
    }
  }

  return cached?.records ?? [];
}

async function enrichWithTry(records: FeeRecord[]): Promise<FeeRecord[]> {
  const rates = await getExchangeRates();
  return records.map((record) => ({
    ...record,
    amount_try: toTry(record.amount, record.currency, rates),
  }));
}

function buildMeta(records: FeeRecord[], sourceCount: number): FeesMeta {
  const hasStale = records.some((r) => r.fetch_status === "stale");
  const hasSuccess = records.some((r) => r.fetch_status === "success");

  let cache_status: FeesMeta["cache_status"] = "empty";
  if (records.length > 0) {
    cache_status = hasStale && !hasSuccess ? "stale" : hasStale ? "stale" : "fresh";
  }

  return {
    fetched_at: isoNow(),
    cache_status,
    source_count: sourceCount,
    record_count: records.length,
  };
}

export async function getFees(options: GetFeesOptions = {}): Promise<FeesResult> {
  const sources = getEnabledFeeSources();
  const forceRefresh = options.forceRefresh ?? false;

  if (sources.length === 0) {
    return {
      records: [],
      meta: {
        fetched_at: isoNow(),
        cache_status: "empty",
        source_count: 0,
        record_count: 0,
      },
    };
  }

  const batches = await Promise.allSettled(
    sources.map((source) => resolveSource(source, forceRefresh)),
  );

  const records: FeeRecord[] = [];
  for (const batch of batches) {
    if (batch.status === "fulfilled") {
      records.push(...batch.value);
    }
  }

  const enriched = await enrichWithTry(records);
  return {
    records: enriched,
    meta: buildMeta(enriched, sources.length),
  };
}

/**
 * Ana sayfa ticker için ağ çağrısı yapmadan snapshot harçları.
 * Canlı kaynak çekimi `/guncel-harclar` ve `/api/fees` üzerinde kalır.
 */
export async function getSnapshotFees(): Promise<FeesResult> {
  const sources = getEnabledFeeSources();
  const fetchedAt = isoNow();
  const records: FeeRecord[] = [];

  for (const source of sources) {
    if (!source.snapshot?.length) continue;
    const parsed = {
      rows: source.snapshot,
      parser_version: "snapshot",
      confidence: 0.75,
    };
    records.push(
      ...normalizeFeeRows(parsed.rows, source, parsed, "stale", "degraded", fetchedAt),
    );
  }

  const enriched = await enrichWithTry(records);
  return {
    records: enriched,
    meta: buildMeta(enriched, sources.length),
  };
}

/** Arka plan yenileme — cache varsa hemen döner, stale ise fetch dener. */
export async function refreshFeesIfStale(): Promise<FeesResult> {
  return getFees({ forceRefresh: false });
}

export async function forceRefreshFees(): Promise<FeesResult> {
  return getFees({ forceRefresh: true });
}
