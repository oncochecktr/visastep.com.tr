import { FAIR_REFRESH_COOLDOWN_MS } from "../constants";

export function canRefreshList(lastSyncedAt: string | null, now = Date.now()): boolean {
  if (!lastSyncedAt) return true;
  const t = Date.parse(lastSyncedAt);
  if (Number.isNaN(t)) return true;
  return now - t >= FAIR_REFRESH_COOLDOWN_MS;
}

export function nextRefreshAvailableAt(lastSyncedAt: string | null): Date | null {
  if (!lastSyncedAt) return null;
  const t = Date.parse(lastSyncedAt);
  if (Number.isNaN(t)) return null;
  return new Date(t + FAIR_REFRESH_COOLDOWN_MS);
}
