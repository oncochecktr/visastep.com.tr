import type { FeeRecord } from "../models/fee-record";

export type CacheEntry = {
  sourceId: string;
  records: FeeRecord[];
  fetchedAt: number;
  parserVersion?: string;
  lastError?: string;
};

export type CacheStore = {
  get: (sourceId: string) => CacheEntry | undefined;
  set: (sourceId: string, entry: Omit<CacheEntry, "sourceId">) => void;
  delete: (sourceId: string) => void;
};

function createMemoryStore(): CacheStore {
  const map = new Map<string, CacheEntry>();

  return {
    get(sourceId) {
      return map.get(sourceId);
    },
    set(sourceId, entry) {
      map.set(sourceId, { ...entry, sourceId });
    },
    delete(sourceId) {
      map.delete(sourceId);
    },
  };
}

/** Process-wide in-memory cache (SWR backing store). */
export const feeCache: CacheStore = createMemoryStore();
