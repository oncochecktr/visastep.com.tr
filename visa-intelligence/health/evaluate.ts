import type { FetchStatus, SourceHealth } from "../models/fee-record";

export function evaluateSourceHealth(
  fetchStatus: FetchStatus,
  hasCache: boolean,
  parseSucceeded: boolean,
): SourceHealth {
  if (fetchStatus === "success" && parseSucceeded) return "healthy";
  if (hasCache && (fetchStatus === "stale" || fetchStatus === "success")) return "degraded";
  return "offline";
}

export function resolveFetchStatus(
  freshFetchOk: boolean,
  hasValidCache: boolean,
  withinStaleTolerance: boolean,
): FetchStatus {
  if (freshFetchOk) return "success";
  if (hasValidCache && withinStaleTolerance) return "stale";
  return "failed";
}
